import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getDatabase } from "firebase-admin/database";

const PROJECT_ID = "grand-auto-luxe";
const DATABASE_URL = "https://grand-auto-luxe-default-rtdb.firebaseio.com";
const EXPECTED_LEGACY_RECORDS = 83;
const APPLY = process.argv.includes("--apply");
const SENSITIVE_FIELD =
  /password|passwd|pass_hash|credential|token|secret|api.?key|private.?key|salt|hash/i;

function normalizeAlgerianPhone(value) {
  if (typeof value !== "string" && typeof value !== "number") return null;
  let digits = String(value).replace(/\D/g, "");
  if (digits.startsWith("00213")) digits = digits.slice(5);
  else if (digits.startsWith("213")) digits = digits.slice(3);
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length !== 9) return null;
  return { e164: `+213${digits}`, local: `0${digits}` };
}

function sensitiveFreeCopy(value, stats) {
  if (Array.isArray(value))
    return value.map((item) => sensitiveFreeCopy(item, stats));
  if (!value || typeof value !== "object") return value;
  const copy = {};
  for (const [key, child] of Object.entries(value)) {
    if (SENSITIVE_FIELD.test(key)) {
      stats.sensitiveFieldsOmittedFromArchive += 1;
      continue;
    }
    copy[key] = sensitiveFreeCopy(child, stats);
  }
  return copy;
}

function emailFrom(record) {
  for (const key of ["email", "emailAddress", "email_address", "mail"]) {
    if (typeof record?.[key] === "string" && record[key].trim())
      return record[key].trim();
  }
  return "";
}

function phoneFrom(record) {
  for (const key of [
    "phone",
    "phoneNumber",
    "phone_number",
    "mobile",
    "mobileNumber",
    "mobile_number",
  ]) {
    if (typeof record?.[key] === "string" && record[key].trim())
      return record[key].trim();
  }
  return "";
}

function isSafeKey(key) {
  return (
    typeof key === "string" &&
    key.length > 0 &&
    ![".", "#", "$", "[", "]", "/"].some((character) => key.includes(character))
  );
}

async function main() {
  const rawCredentials = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!rawCredentials) throw new Error("service-account-unavailable");
  const credentials = JSON.parse(rawCredentials);
  if (credentials.project_id !== PROJECT_ID)
    throw new Error("project-mismatch");

  const app = initializeApp(
    { credential: cert(credentials), databaseURL: DATABASE_URL },
    "legacy-user-preparation",
  );
  try {
    const auth = getAuth(app);
    const database = getDatabase(app);
    const authUids = new Set();
    let pageToken;
    do {
      const page = await auth.listUsers(1000, pageToken);
      page.users.forEach((user) => authUids.add(user.uid));
      pageToken = page.pageToken;
    } while (pageToken);

    const relatedPaths = [
      "messages",
      "vehicle_inquiries",
      "bids",
      "feedback",
      "appointments",
      "subscriptions",
      "vehicle_favorites",
      "vehicle_likes",
    ];
    const [
      usersSnapshot,
      legacySnapshot,
      vehiclesSnapshot,
      reelsSnapshot,
      vehicleLikesSnapshot,
      ...relatedSnapshots
    ] = await Promise.all([
      database.ref("users").get(),
      database.ref("legacyUsers").get(),
      database.ref("vehicles").get(),
      database.ref("reels").get(),
      database.ref("vehicleLikes").get(),
      ...relatedPaths.map((path) => database.ref(path).get()),
    ]);
    const users = usersSnapshot.val() ?? {};
    const legacyArchive = legacySnapshot.val() ?? {};
    const vehicles = vehiclesSnapshot.val() ?? {};
    const reels = reelsSnapshot.val() ?? {};
    const vehicleLikes = vehicleLikesSnapshot.val() ?? {};
    const relatedData = Object.fromEntries(
      relatedPaths.map((path, index) => [
        path,
        relatedSnapshots[index].val() ?? {},
      ]),
    );
    const legacyRecords = Object.entries(users).filter(
      ([key, value]) =>
        !authUids.has(key) &&
        !authUids.has(value?.id) &&
        !authUids.has(value?.uid) &&
        !authUids.has(value?.userId) &&
        !authUids.has(value?.user_id),
    );

    if (legacyRecords.length !== EXPECTED_LEGACY_RECORDS) {
      throw new Error(`legacy-record-count-changed:${legacyRecords.length}`);
    }
    if (Object.keys(legacyArchive).length > EXPECTED_LEGACY_RECORDS) {
      throw new Error("legacy-archive-count-exceeds-expected");
    }

    const report = {
      mode: APPLY ? "apply" : "dry-run",
      legacyRecords: legacyRecords.length,
      emailPresent: 0,
      emailAndPhone: 0,
      phoneOnly: 0,
      neitherEmailNorPhone: 0,
      canonicalPhones: 0,
      duplicatePhoneGroups: 0,
      archiveCopies: 0,
      archiveAlreadyPresent: 0,
      vehiclesLinkedByLegacyKey: 0,
      reelsLinkedByLegacyKey: 0,
      relatedRecordsLinked: {},
      vehicleLikesLinked: 0,
      conflictingVehicleLinks: 0,
      conflictingReelLinks: 0,
      conflictingRelatedReferences: 0,
      sensitiveFieldsOmittedFromArchive: 0,
    };
    const updates = {};
    const phoneOwners = new Map();
    const legacyKeys = new Set(legacyRecords.map(([key]) => key));
    const linkedVehicleLikes = new Map();
    for (const [vehicleId, usersById] of Object.entries(vehicleLikes)) {
      if (!isSafeKey(vehicleId) || !usersById || typeof usersById !== "object")
        continue;
      for (const legacyKey of Object.keys(usersById)) {
        if (!legacyKeys.has(legacyKey)) continue;
        linkedVehicleLikes.set(legacyKey, [
          ...(linkedVehicleLikes.get(legacyKey) ?? []),
          vehicleId,
        ]);
      }
    }

    for (const [key, value] of legacyRecords) {
      if (!isSafeKey(key)) throw new Error("unsafe-legacy-key");
      const originalPhone = phoneFrom(value);
      const phone = normalizeAlgerianPhone(originalPhone);
      const rawEmail = emailFrom(value);
      const emailNormalized = rawEmail.toLowerCase();
      if (rawEmail) report.emailPresent += 1;
      if (rawEmail && phone) report.emailAndPhone += 1;
      else if (phone) report.phoneOnly += 1;
      else if (!rawEmail) report.neitherEmailNorPhone += 1;
      if (phone) {
        report.canonicalPhones += 1;
        phoneOwners.set(phone.e164, [
          ...(phoneOwners.get(phone.e164) ?? []),
          key,
        ]);
      }

      const archivePath = `legacyUsers/${key}`;
      const existingArchive = legacyArchive[key];
      if (existingArchive) {
        if (existingArchive._legacyMigration?.sourcePath !== `users/${key}`) {
          throw new Error("legacy-archive-conflict");
        }
        report.archiveAlreadyPresent += 1;
      } else {
        const archive = sensitiveFreeCopy(value, report);
        if (phone) {
          archive.phone_original = originalPhone;
          archive.phone = phone.e164;
          archive.phone_e164 = phone.e164;
          archive.phone_local = phone.local;
        }
        if (rawEmail) archive.email_normalized = emailNormalized;
        archive._legacyMigration = {
          version: 1,
          sourcePath: `users/${key}`,
          prepared: true,
          migrated: false,
          preparedAt: Date.now(),
          phoneE164: phone?.e164 ?? null,
          phoneLocal: phone?.local ?? null,
          emailNormalized: emailNormalized || null,
          linkedVehicleLikes: Object.fromEntries(
            (linkedVehicleLikes.get(key) ?? []).map((vehicleId) => [
              vehicleId,
              true,
            ]),
          ),
        };
        updates[archivePath] = archive;
        report.archiveCopies += 1;
      }

      const sourcePatch = {};
      if (phone) {
        sourcePatch.phone_original = value.phone_original ?? originalPhone;
        sourcePatch.phone = phone.e164;
        sourcePatch.phone_e164 = phone.e164;
        sourcePatch.phone_local = phone.local;
      }
      if (rawEmail) sourcePatch.email_normalized = emailNormalized;
      for (const [field, fieldValue] of Object.entries(sourcePatch)) {
        updates[`users/${key}/${field}`] = fieldValue;
      }
    }

    report.duplicatePhoneGroups = [...phoneOwners.values()].filter(
      (keys) => keys.length > 1,
    ).length;
    const linkContent = (
      collection,
      records,
      ownerIdField,
      ownerPhoneField,
      countKey,
      conflictKey,
    ) => {
      for (const [recordKey, record] of Object.entries(records)) {
        if (!record || typeof record !== "object" || !isSafeKey(recordKey))
          continue;
        let legacyKey = legacyKeys.has(record[ownerIdField])
          ? record[ownerIdField]
          : null;
        if (!legacyKey) {
          const phone = normalizeAlgerianPhone(
            record[ownerPhoneField] ?? record[ownerIdField],
          );
          const matches = phone ? (phoneOwners.get(phone.e164) ?? []) : [];
          if (matches.length === 1) legacyKey = matches[0];
        }
        if (!legacyKey) continue;
        if (record.legacyOwnerKey && record.legacyOwnerKey !== legacyKey) {
          report[conflictKey] += 1;
          continue;
        }
        if (record.legacyOwnerKey === legacyKey) continue;
        updates[`${collection}/${recordKey}/legacyOwnerKey`] = legacyKey;
        updates[`${collection}/${recordKey}/legacyOwnerMatch`] =
          "legacy-key-or-unique-phone";
        updates[`${collection}/${recordKey}/legacyOwnerMigrated`] = false;
        report[countKey] += 1;
      }
    };

    linkContent(
      "vehicles",
      vehicles,
      "sellerId",
      "sellerPhone",
      "vehiclesLinkedByLegacyKey",
      "conflictingVehicleLinks",
    );
    linkContent(
      "reels",
      reels,
      "authorId",
      "authorPhone",
      "reelsLinkedByLegacyKey",
      "conflictingReelLinks",
    );

    const relatedFields = {
      messages: {
        senderId: "legacySenderId",
        recipientId: "legacyRecipientId",
      },
      vehicle_inquiries: { inquirer_id: "legacyInquirerId" },
      bids: { bidderId: "legacyBidderId" },
      feedback: { userId: "legacyUserId" },
      appointments: { seller_id: "legacySellerId" },
      subscriptions: { userId: "legacyUserId" },
      vehicle_favorites: { user_id: "legacyUserId" },
      vehicle_likes: { user_id: "legacyUserId" },
    };
    for (const [collection, fieldMap] of Object.entries(relatedFields)) {
      const linkedRecords = new Set();
      const walk = (value, segments) => {
        if (!value || typeof value !== "object" || Array.isArray(value)) return;
        for (const [field, legacyField] of Object.entries(fieldMap)) {
          const legacyKey = value[field];
          if (typeof legacyKey !== "string" || !legacyKeys.has(legacyKey))
            continue;
          if (value[legacyField] && value[legacyField] !== legacyKey) {
            report.conflictingRelatedReferences += 1;
            continue;
          }
          if (value[legacyField] === legacyKey) continue;
          const recordPath = `${collection}/${segments.join("/")}`;
          updates[`${recordPath}/${legacyField}`] = legacyKey;
          linkedRecords.add(recordPath);
        }
        for (const [childKey, child] of Object.entries(value)) {
          if (!isSafeKey(childKey) || !child || typeof child !== "object")
            continue;
          walk(child, [...segments, childKey]);
        }
      };
      for (const [recordKey, record] of Object.entries(
        relatedData[collection] ?? {},
      )) {
        if (isSafeKey(recordKey)) walk(record, [recordKey]);
      }
      report.relatedRecordsLinked[collection] = linkedRecords.size;
    }
    report.vehicleLikesLinked = [...linkedVehicleLikes.values()].reduce(
      (total, ids) => total + ids.length,
      0,
    );
    if (
      report.conflictingVehicleLinks ||
      report.conflictingReelLinks ||
      report.conflictingRelatedReferences
    ) {
      throw new Error("associated-data-conflict");
    }

    if (APPLY && Object.keys(updates).length) {
      await database.ref().update(updates);
    }
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await app.delete();
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : "unknown-error";
  console.error(`legacy-preparation-failed:${message.split(":")[0]}`);
  process.exitCode = 1;
});
