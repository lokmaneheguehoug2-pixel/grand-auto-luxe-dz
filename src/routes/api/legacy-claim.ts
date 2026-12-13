import { createFileRoute } from "@tanstack/react-router";
import type { UserRecord } from "firebase-admin/auth";

const ADMIN_PHONE_E164 = "+213781606765";
const ADMIN_LEGACY_PROFILE_KEY = "781606765";
const PROFILE_FIELDS = [
  "first_name",
  "last_name",
  "phone",
  "bio",
  "showroom_name",
  "avatar_url",
  "avatar_updated_at",
] as const;
const PUBLIC_PROFILE_FIELDS = [
  "first_name",
  "last_name",
  "phone",
  "bio",
  "showroom_name",
  "avatar_url",
  "avatar_updated_at",
] as const;

type LegacyRecord = Record<string, unknown> & {
  _legacyMigration?: {
    migrated?: boolean;
    migratedToUid?: string;
    phoneE164?: string | null;
    emailNormalized?: string | null;
    linkedVehicleLikes?: Record<string, boolean>;
    claimLock?: { uid?: string; startedAt?: number };
  };
};

const RELATED_COLLECTION_FIELDS = {
  messages: { senderId: "legacySenderId", recipientId: "legacyRecipientId" },
  vehicle_inquiries: { inquirer_id: "legacyInquirerId" },
  bids: { bidderId: "legacyBidderId" },
  feedback: { userId: "legacyUserId" },
  appointments: { seller_id: "legacySellerId" },
  subscriptions: { userId: "legacyUserId" },
  vehicle_favorites: { user_id: "legacyUserId" },
  vehicle_likes: { user_id: "legacyUserId" },
};

function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function normalizeAlgerianPhone(
  value: unknown,
): { e164: string; local: string } | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  let digits = String(value).replace(/\D/g, "");
  if (digits.startsWith("00213")) digits = digits.slice(5);
  else if (digits.startsWith("213")) digits = digits.slice(3);
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length !== 9) return null;
  return { e164: `+213${digits}`, local: `0${digits}` };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function hasValue(value: unknown): boolean {
  return value !== undefined && value !== null && value !== "";
}

function safeText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= maxLength ? trimmed : null;
}

function safeDatabaseKey(value: string): boolean {
  return (
    value.length > 0 &&
    ![".", "#", "$", "[", "]", "/"].some((character) =>
      value.includes(character),
    )
  );
}

function authUserHasVerifiedEmail(
  decoded: { email?: string; email_verified?: boolean },
  user: UserRecord,
): string {
  if (
    decoded.email_verified !== true ||
    user.emailVerified !== true ||
    !decoded.email ||
    !user.email
  )
    return "";
  const tokenEmail = normalizeEmail(decoded.email);
  return tokenEmail && tokenEmail === normalizeEmail(user.email)
    ? tokenEmail
    : "";
}

function authUserHasVerifiedPhone(
  decoded: { phone_number?: string },
  user: UserRecord,
): { e164: string; local: string } | null {
  if (
    !decoded.phone_number ||
    !user.phoneNumber ||
    decoded.phone_number !== user.phoneNumber
  )
    return null;
  return normalizeAlgerianPhone(decoded.phone_number);
}

export const Route = createFileRoute("/api/legacy-claim")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authorization = request.headers.get("authorization") ?? "";
        const match = authorization.match(/^Bearer\s+([^\s]+)$/i);
        if (!match || match[1].length > 10_000) {
          return Response.json(
            { ok: false, status: "unauthorized" },
            { status: 401 },
          );
        }

        try {
          const { auth, database } = (
            await import("@/lib/firebase-admin.server")
          ).getFirebaseAdminServices();
          const decoded = await auth
            .verifyIdToken(match[1], true)
            .catch(() => null);
          if (!decoded) {
            return Response.json(
              { ok: false, status: "unauthorized" },
              { status: 401 },
            );
          }
          if (decoded.firebase?.sign_in_provider === "anonymous") {
            return Response.json(
              { ok: false, status: "verified-login-required" },
              { status: 403 },
            );
          }
          const firebaseUser = await auth.getUser(decoded.uid);
          if (firebaseUser.disabled) {
            return Response.json(
              { ok: false, status: "account-disabled" },
              { status: 403 },
            );
          }

          const verifiedEmail = authUserHasVerifiedEmail(decoded, firebaseUser);
          const verifiedPhone = authUserHasVerifiedPhone(decoded, firebaseUser);
          if (!verifiedEmail && !verifiedPhone) {
            return Response.json(
              { ok: true, status: "verification-required" },
              { status: 200 },
            );
          }
          let verifiedAdminClaim = false;
          if (verifiedPhone?.e164 === ADMIN_PHONE_E164) {
            const [adminProfileSnapshot, reservationSnapshot] =
              await Promise.all([
                database.ref(`users/${decoded.uid}`).get(),
                database.ref("system/adminPhoneClaims/0781606765").get(),
              ]);
            const adminProfile = adminProfileSnapshot.val();
            const reservation = reservationSnapshot.val();
            verifiedAdminClaim =
              decoded.admin === true &&
              firebaseUser.customClaims?.admin === true &&
              isPlainRecord(adminProfile) &&
              adminProfile.role === "admin" &&
              adminProfile.is_banned !== true &&
              isPlainRecord(reservation) &&
              reservation.uid === decoded.uid;
            if (!verifiedAdminClaim) {
              return Response.json(
                { ok: true, status: "admin-flow-required" },
                { status: 200 },
              );
            }
          }

          const legacySnapshot = await database.ref("legacyUsers").get();
          const legacyUsers = legacySnapshot.val();
          if (!isPlainRecord(legacyUsers)) {
            return Response.json(
              { ok: true, status: "no-match" },
              { status: 200 },
            );
          }

          const entries = Object.entries(legacyUsers).filter(
            ([key, value]) => safeDatabaseKey(key) && isPlainRecord(value),
          ) as Array<[string, LegacyRecord]>;
          const emailMatches = verifiedAdminClaim
            ? []
            : verifiedEmail
              ? entries.filter(
                  ([, value]) =>
                    normalizeEmail(
                      value.email_normalized ??
                        value._legacyMigration?.emailNormalized,
                    ) === verifiedEmail,
                )
              : [];
          const phoneMatches = verifiedAdminClaim
            ? []
            : verifiedPhone
              ? entries.filter(([, value]) => {
                  const storedPhone = normalizeAlgerianPhone(
                    value.phone_e164 ??
                      value._legacyMigration?.phoneE164 ??
                      value.phone_local ??
                      value.phone,
                  );
                  return storedPhone?.e164 === verifiedPhone.e164;
                })
              : [];

          if (emailMatches.length > 1 || phoneMatches.length > 1) {
            return Response.json(
              { ok: true, status: "ambiguous-match" },
              { status: 409 },
            );
          }
          if (
            emailMatches.length &&
            phoneMatches.length &&
            emailMatches[0][0] !== phoneMatches[0][0]
          ) {
            return Response.json(
              { ok: true, status: "conflicting-identifiers" },
              { status: 409 },
            );
          }
          const adminCandidate = verifiedAdminClaim
            ? entries.find(([key]) => key === ADMIN_LEGACY_PROFILE_KEY)
            : undefined;
          const candidate = verifiedAdminClaim
            ? adminCandidate
            : (emailMatches[0] ?? phoneMatches[0]);
          if (!candidate)
            return Response.json(
              {
                ok: true,
                status: verifiedAdminClaim
                  ? "admin-legacy-not-found"
                  : "no-match",
              },
              { status: verifiedAdminClaim ? 409 : 200 },
            );

          const [legacyKey, legacyRecord] = candidate;
          const legacyPhone = normalizeAlgerianPhone(
            legacyRecord.phone_e164 ??
              legacyRecord._legacyMigration?.phoneE164 ??
              legacyRecord.phone_local ??
              legacyRecord.phone,
          );
          const isAdminLegacyRecord =
            legacyKey === ADMIN_LEGACY_PROFILE_KEY ||
            legacyPhone?.e164 === ADMIN_PHONE_E164;
          if (
            (isAdminLegacyRecord &&
              (!verifiedAdminClaim ||
                legacyKey !== ADMIN_LEGACY_PROFILE_KEY)) ||
            (verifiedAdminClaim &&
              (legacyKey !== ADMIN_LEGACY_PROFILE_KEY ||
                legacyPhone?.e164 !== ADMIN_PHONE_E164))
          ) {
            return Response.json(
              { ok: true, status: "admin-flow-required" },
              { status: 200 },
            );
          }
          if (legacyRecord._legacyMigration?.migrated === true) {
            return legacyRecord._legacyMigration.migratedToUid === decoded.uid
              ? Response.json(
                  { ok: true, status: "already-migrated" },
                  { status: 200 },
                )
              : Response.json(
                  { ok: true, status: "already-claimed" },
                  { status: 409 },
                );
          }

          const [profileSnapshot, publicProfileSnapshot] = await Promise.all([
            database.ref(`users/${decoded.uid}`).get(),
            database.ref(`publicProfiles/${decoded.uid}`).get(),
          ]);
          const currentProfile = profileSnapshot.val();
          const currentPublicProfile = publicProfileSnapshot.val();
          if (profileSnapshot.exists() && !isPlainRecord(currentProfile)) {
            return Response.json(
              { ok: false, status: "profile-conflict" },
              { status: 409 },
            );
          }
          if (
            isPlainRecord(currentProfile) &&
            currentProfile.legacyUserKey &&
            currentProfile.legacyUserKey !== legacyKey
          ) {
            return Response.json(
              { ok: false, status: "profile-conflict" },
              { status: 409 },
            );
          }

          const migrationRef = database.ref(
            `legacyUsers/${legacyKey}/_legacyMigration`,
          );
          const lock = await migrationRef
            .child("claimLock")
            .transaction((current) => {
              if (current && current.uid !== decoded.uid) return;
              return current ?? { uid: decoded.uid, startedAt: Date.now() };
            });
          if (!lock.committed) {
            return Response.json(
              { ok: true, status: "already-claimed" },
              { status: 409 },
            );
          }

          const relatedPaths = Object.keys(RELATED_COLLECTION_FIELDS);
          const [
            vehiclesSnapshot,
            reelsSnapshot,
            vehicleLikesSnapshot,
            ...relatedSnapshots
          ] = await Promise.all([
            database.ref("vehicles").get(),
            database.ref("reels").get(),
            database.ref("vehicleLikes").get(),
            ...relatedPaths.map((path) => database.ref(path).get()),
          ]);
          const relatedData = Object.fromEntries(
            relatedPaths.map((path, index) => [
              path,
              relatedSnapshots[index].val(),
            ]),
          );
          const existingProfile = isPlainRecord(currentProfile)
            ? currentProfile
            : {};
          const existingPublicProfile = isPlainRecord(currentPublicProfile)
            ? currentPublicProfile
            : {};
          const now = Date.now();
          const profilePatch: Record<string, unknown> = {};
          if (!profileSnapshot.exists()) {
            Object.assign(profilePatch, {
              id: decoded.uid,
              role: "user",
              is_banned: false,
              subscription_status: "locked",
              trial_started_at: now,
              created_at: now,
            });
          } else {
            if (!hasValue(existingProfile.id)) profilePatch.id = decoded.uid;
            if (!hasValue(existingProfile.role)) profilePatch.role = "user";
            if (!hasValue(existingProfile.is_banned))
              profilePatch.is_banned = false;
            if (!hasValue(existingProfile.subscription_status))
              profilePatch.subscription_status = "locked";
            if (!hasValue(existingProfile.trial_started_at))
              profilePatch.trial_started_at = now;
            if (!hasValue(existingProfile.created_at))
              profilePatch.created_at = now;
          }
          for (const field of PROFILE_FIELDS) {
            const limit =
              field === "bio"
                ? 1000
                : field === "avatar_url"
                  ? 2048
                  : field === "showroom_name"
                    ? 100
                    : field === "phone"
                      ? 30
                      : field === "avatar_updated_at"
                        ? 40
                        : 80;
            const value = safeText(legacyRecord[field], limit);
            if (!hasValue(existingProfile[field]) && value)
              profilePatch[field] = value;
          }
          const legacyPhoneValue =
            legacyPhone?.local ?? safeText(legacyRecord.phone, 30);
          if (!hasValue(existingProfile.phone) && legacyPhoneValue)
            profilePatch.phone = legacyPhoneValue;
          if (!hasValue(existingProfile.legacyUserKey))
            profilePatch.legacyUserKey = legacyKey;
          if (verifiedPhone) {
            if (!hasValue(existingProfile.phone_e164))
              profilePatch.phone_e164 = verifiedPhone.e164;
            if (!hasValue(existingProfile.phone_local))
              profilePatch.phone_local = verifiedPhone.local;
          }

          const publicProfilePatch: Record<string, unknown> = {};
          for (const field of PUBLIC_PROFILE_FIELDS) {
            const limit =
              field === "bio"
                ? 1000
                : field === "avatar_url"
                  ? 2048
                  : field === "showroom_name"
                    ? 100
                    : field === "phone"
                      ? 30
                      : field === "avatar_updated_at"
                        ? 40
                        : 80;
            const value = safeText(legacyRecord[field], limit);
            if (!hasValue(existingPublicProfile[field]) && value)
              publicProfilePatch[field] = value;
          }
          if (!hasValue(existingPublicProfile.phone) && legacyPhoneValue)
            publicProfilePatch.phone = legacyPhoneValue;

          const updates: Record<string, unknown> = {
            [`legacyUsers/${legacyKey}/_legacyMigration/migrated`]: true,
            [`legacyUsers/${legacyKey}/_legacyMigration/migratedToUid`]:
              decoded.uid,
            [`legacyUsers/${legacyKey}/_legacyMigration/migratedAt`]: now,
            [`legacyUsers/${legacyKey}/_legacyMigration/claimMethod`]:
              emailMatches.length ? "verified-email" : "verified-phone",
          };
          for (const [field, value] of Object.entries(profilePatch)) {
            updates[`users/${decoded.uid}/${field}`] = value;
          }
          for (const [field, value] of Object.entries(publicProfilePatch)) {
            updates[`publicProfiles/${decoded.uid}/${field}`] = value;
          }
          const vehicles = vehiclesSnapshot.val();
          const reels = reelsSnapshot.val();
          let vehiclesReassigned = 0;
          let reelsReassigned = 0;
          if (isPlainRecord(vehicles)) {
            for (const [id, vehicle] of Object.entries(vehicles)) {
              if (!safeDatabaseKey(id) || !isPlainRecord(vehicle)) continue;
              if (
                vehicle.legacyOwnerKey !== legacyKey &&
                vehicle.sellerId !== legacyKey
              )
                continue;
              if (
                vehicle.legacyOwnerKey &&
                vehicle.legacyOwnerKey !== legacyKey
              )
                continue;
              updates[`vehicles/${id}/legacyOwnerKey`] = legacyKey;
              if (vehicle.sellerId !== decoded.uid) {
                updates[`vehicles/${id}/legacySellerId`] =
                  vehicle.legacySellerId ?? vehicle.sellerId ?? null;
                updates[`vehicles/${id}/sellerId`] = decoded.uid;
                vehiclesReassigned += 1;
              }
              updates[`vehicles/${id}/legacyOwnerMigrated`] = true;
              updates[`vehicles/${id}/legacyOwnerMigratedToUid`] = decoded.uid;
            }
          }
          if (isPlainRecord(reels)) {
            for (const [id, reel] of Object.entries(reels)) {
              if (!safeDatabaseKey(id) || !isPlainRecord(reel)) continue;
              if (
                reel.legacyOwnerKey !== legacyKey &&
                reel.authorId !== legacyKey
              )
                continue;
              if (reel.legacyOwnerKey && reel.legacyOwnerKey !== legacyKey)
                continue;
              updates[`reels/${id}/legacyOwnerKey`] = legacyKey;
              if (reel.authorId !== decoded.uid) {
                updates[`reels/${id}/legacyAuthorId`] =
                  reel.legacyAuthorId ?? reel.authorId ?? null;
                updates[`reels/${id}/authorId`] = decoded.uid;
                reelsReassigned += 1;
              }
              updates[`reels/${id}/legacyOwnerMigrated`] = true;
              updates[`reels/${id}/legacyOwnerMigratedToUid`] = decoded.uid;
            }
          }

          const relatedRecordsReassigned: Record<string, number> = {};
          for (const [collection, fieldMap] of Object.entries(
            RELATED_COLLECTION_FIELDS,
          )) {
            const changedRecords = new Set<string>();
            const walk = (value: unknown, segments: string[]) => {
              if (!isPlainRecord(value)) return;
              for (const [field, legacyField] of Object.entries(fieldMap)) {
                if (
                  value[field] !== legacyKey &&
                  value[legacyField] !== legacyKey
                )
                  continue;
                if (value[legacyField] && value[legacyField] !== legacyKey)
                  continue;
                const recordPath = `${collection}/${segments.join("/")}`;
                if (value[field] !== decoded.uid) {
                  updates[`${recordPath}/${legacyField}`] = legacyKey;
                  updates[`${recordPath}/${field}`] = decoded.uid;
                  changedRecords.add(recordPath);
                }
              }
              for (const [childKey, child] of Object.entries(value)) {
                if (!safeDatabaseKey(childKey) || !isPlainRecord(child))
                  continue;
                walk(child, [...segments, childKey]);
              }
            };
            const collectionData = relatedData[collection];
            if (isPlainRecord(collectionData)) {
              for (const [recordKey, record] of Object.entries(
                collectionData,
              )) {
                if (safeDatabaseKey(recordKey)) walk(record, [recordKey]);
              }
            }
            relatedRecordsReassigned[collection] = changedRecords.size;
          }

          const linkedVehicleLikes =
            legacyRecord._legacyMigration?.linkedVehicleLikes;
          if (linkedVehicleLikes) {
            for (const [vehicleId, liked] of Object.entries(
              linkedVehicleLikes,
            )) {
              if (liked && safeDatabaseKey(vehicleId)) {
                updates[`vehicleLikes/${vehicleId}/${decoded.uid}`] = true;
              }
            }
          }

          await database.ref().update(updates);
          await migrationRef
            .child("claimLock")
            .update({ status: "completed", completedAt: now });
          return Response.json(
            {
              ok: true,
              status: "migrated",
              vehiclesReassigned,
              reelsReassigned,
              relatedRecordsReassigned,
            },
            { status: 200 },
          );
        } catch (error) {
          const code =
            typeof error === "object" && error !== null && "code" in error
              ? String(error.code)
              : "unknown";
          console.error("[legacy-claim] request failed", code);
          return Response.json(
            { ok: false, status: "migration-unavailable" },
            { status: 503 },
          );
        }
      },
    },
  },
});
