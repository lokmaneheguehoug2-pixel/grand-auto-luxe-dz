import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ADMIN_PHONE_E164 = "+213781606765";
const ADMIN_LEGACY_PROFILE_KEY = "781606765";
const ADMIN_PHONE_KEY = "0781606765";

const claimSchema = z.object({ idToken: z.string().min(100).max(10_000) });

function isAdminPhone(value: unknown): value is string {
  return typeof value === "string" && value === ADMIN_PHONE_E164;
}

function normalizeAlgerianPhone(value: unknown): string {
  if (typeof value !== "string") return "";
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("00213")) return `+213${digits.slice(5)}`;
  if (digits.startsWith("213") && digits.length === 12) return `+${digits}`;
  if (digits.startsWith("0") && digits.length === 10)
    return `+213${digits.slice(1)}`;
  if (digits.length === 9) return `+213${digits}`;
  return "";
}

export const claimLegacyAdmin = createServerFn({ method: "POST" })
  .validator((input: unknown) => claimSchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const { getFirebaseAdminServices } =
        await import("@/lib/firebase-admin.server");
      const { auth, database } = getFirebaseAdminServices();
      const decoded = await auth.verifyIdToken(data.idToken, true);
      if (!isAdminPhone(decoded.phone_number)) {
        throw new Error("admin-phone-verification-required");
      }

      const firebaseUser = await auth.getUser(decoded.uid);
      if (!isAdminPhone(firebaseUser.phoneNumber)) {
        throw new Error("admin-phone-verification-required");
      }

      const legacySnapshot = await database
        .ref(`users/${ADMIN_LEGACY_PROFILE_KEY}`)
        .get();
      const legacyProfile = legacySnapshot.val() as Record<
        string,
        unknown
      > | null;
      if (
        !legacyProfile ||
        normalizeAlgerianPhone(
          legacyProfile.phone_e164 ??
            legacyProfile.phone_local ??
            legacyProfile.phone,
        ) !== ADMIN_PHONE_E164
      ) {
        throw new Error("legacy-admin-profile-not-found");
      }

      const currentProfileRef = database.ref(`users/${decoded.uid}`);
      const currentProfileSnapshot = await currentProfileRef.get();
      const currentProfile = currentProfileSnapshot.val() as Record<
        string,
        unknown
      > | null;
      if (
        !currentProfile ||
        currentProfile.id !== decoded.uid ||
        normalizeAlgerianPhone(currentProfile.phone) !== ADMIN_PHONE_E164 ||
        currentProfile.is_banned === true
      ) {
        throw new Error("admin-current-profile-mismatch");
      }

      const claimRef = database.ref(
        `system/adminPhoneClaims/${ADMIN_PHONE_KEY}`,
      );
      const reservation = await claimRef.transaction((current) => {
        if (current && current.uid !== decoded.uid) return;
        return current ?? { uid: decoded.uid, claimedAt: Date.now() };
      });
      if (!reservation.committed) {
        throw new Error("admin-phone-already-claimed");
      }

      await currentProfileRef.update({
        phone: ADMIN_PHONE_KEY,
        is_banned: false,
        role: "admin",
      });
      await auth.setCustomUserClaims(decoded.uid, {
        ...firebaseUser.customClaims,
        admin: true,
      });

      return { ok: true as const };
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "admin-phone-verification-required"
      ) {
        throw error;
      }
      const code =
        typeof error === "object" && error !== null && "code" in error
          ? String(error.code)
          : "unknown";
      console.error("[firebase-admin] legacy admin claim failed", code);
      throw new Error("admin-claim-failed");
    }
  });
