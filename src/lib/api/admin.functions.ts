import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ADMIN_EMAIL = "lokmaneheguehoug2@gmail.com";
const ADMIN_CLAIM_KEY = "lokmaneheguehoug2_at_gmail_com";

const claimSchema = z.object({ idToken: z.string().min(100).max(10_000) });

function isAdminEmail(value: unknown): value is string {
  return (
    typeof value === "string" && value.trim().toLowerCase() === ADMIN_EMAIL
  );
}

export const claimAdminByEmail = createServerFn({ method: "POST" })
  .validator((input: unknown) => claimSchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const { getFirebaseAdminServices } =
        await import("@/lib/firebase-admin.server");
      const { auth, database } = getFirebaseAdminServices();
      const decoded = await auth.verifyIdToken(data.idToken, true);

      if (
        decoded.firebase?.sign_in_provider === "anonymous" ||
        !isAdminEmail(decoded.email) ||
        decoded.email_verified !== true
      ) {
        return { ok: false as const, reason: "not-eligible" as const };
      }

      const firebaseUser = await auth.getUser(decoded.uid);
      if (
        firebaseUser.disabled ||
        !isAdminEmail(firebaseUser.email) ||
        firebaseUser.emailVerified !== true
      ) {
        return { ok: false as const, reason: "not-eligible" as const };
      }

      const currentProfileRef = database.ref(`users/${decoded.uid}`);
      const currentProfileSnapshot = await currentProfileRef.get();
      const currentProfile = currentProfileSnapshot.val() as Record<
        string,
        unknown
      > | null;

      if (currentProfile) {
        if (
          currentProfile.id !== decoded.uid ||
          currentProfile.is_banned === true
        ) {
          return { ok: false as const, reason: "profile-denied" as const };
        }
      }

      const claimRef = database.ref(
        `system/adminEmailClaims/${ADMIN_CLAIM_KEY}`,
      );
      const reservation = await claimRef.transaction((current) => {
        if (current && current.uid !== decoded.uid) return;
        return current ?? { uid: decoded.uid, claimedAt: Date.now() };
      });
      if (!reservation.committed) {
        return { ok: false as const, reason: "already-claimed" as const };
      }

      const now = Date.now();
      if (!currentProfile) {
        await currentProfileRef.set({
          id: decoded.uid,
          email: ADMIN_EMAIL,
          phone: "",
          first_name: "Admin",
          last_name: "GRAND Auto Luxe",
          subscription_status: "active",
          trial_started_at: now,
          created_at: now,
          is_banned: false,
          role: "admin",
        });
      } else {
        await currentProfileRef.update({
          email: ADMIN_EMAIL,
          is_banned: false,
          role: "admin",
        });
      }

      await auth.setCustomUserClaims(decoded.uid, {
        ...firebaseUser.customClaims,
        admin: true,
      });

      return { ok: true as const };
    } catch (error) {
      const code =
        error instanceof Error
          ? error.message
          : typeof error === "object" && error !== null && "code" in error
            ? String(error.code)
            : "unknown";
      if (
        code === "firebase-admin-not-configured" ||
        code === "firebase-admin-project-mismatch"
      ) {
        return { ok: false as const, reason: "not-configured" as const };
      }
      console.error("[firebase-admin] admin email claim failed", code);
      return { ok: false as const, reason: "claim-failed" as const };
    }
  });
