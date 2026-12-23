import { a as createServerFn, o as TSS_SERVER_FUNCTION } from "./server-rphssLpt.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/admin.functions-B9QSpA7F.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var ADMIN_EMAIL = "lokmaneheguehoug2@gmail.com";
var ADMIN_CLAIM_KEY = "lokmaneheguehoug2_at_gmail_com";
var claimSchema = objectType({ idToken: stringType().min(100).max(1e4) });
function isAdminEmail(value) {
	return typeof value === "string" && value.trim().toLowerCase() === ADMIN_EMAIL;
}
var claimAdminByEmail_createServerFn_handler = createServerRpc({
	id: "411d32d0eccc1fcb0b5866267afa9fbddf0fa57f74c028b98cb267f64da0ad45",
	name: "claimAdminByEmail",
	filename: "src/lib/api/admin.functions.ts"
}, (opts) => claimAdminByEmail.__executeServer(opts));
var claimAdminByEmail = createServerFn({ method: "POST" }).validator((input) => claimSchema.parse(input)).handler(claimAdminByEmail_createServerFn_handler, async ({ data }) => {
	try {
		const { getFirebaseAdminServices } = await import("./firebase-admin.server-Cn6UrzNr.mjs");
		const { auth, database } = getFirebaseAdminServices();
		const decoded = await auth.verifyIdToken(data.idToken, true);
		if (decoded.firebase?.sign_in_provider === "anonymous" || !isAdminEmail(decoded.email) || decoded.email_verified !== true) return {
			ok: false,
			reason: "not-eligible"
		};
		const firebaseUser = await auth.getUser(decoded.uid);
		if (firebaseUser.disabled || !isAdminEmail(firebaseUser.email) || firebaseUser.emailVerified !== true) return {
			ok: false,
			reason: "not-eligible"
		};
		const currentProfileRef = database.ref(`users/${decoded.uid}`);
		const currentProfile = (await currentProfileRef.get()).val();
		if (currentProfile) {
			if (currentProfile.id !== decoded.uid || currentProfile.is_banned === true) return {
				ok: false,
				reason: "profile-denied"
			};
		}
		if (!(await database.ref(`system/adminEmailClaims/${ADMIN_CLAIM_KEY}`).transaction((current) => {
			if (current && current.uid !== decoded.uid) return;
			return current ?? {
				uid: decoded.uid,
				claimedAt: Date.now()
			};
		})).committed) return {
			ok: false,
			reason: "already-claimed"
		};
		const now = Date.now();
		if (!currentProfile) await currentProfileRef.set({
			id: decoded.uid,
			email: ADMIN_EMAIL,
			phone: "",
			first_name: "Admin",
			last_name: "GRAND Auto Luxe",
			subscription_status: "active",
			trial_started_at: now,
			created_at: now,
			is_banned: false,
			role: "admin"
		});
		else await currentProfileRef.update({
			email: ADMIN_EMAIL,
			is_banned: false,
			role: "admin"
		});
		await auth.setCustomUserClaims(decoded.uid, {
			...firebaseUser.customClaims,
			admin: true
		});
		return { ok: true };
	} catch (error) {
		const code = error instanceof Error ? error.message : typeof error === "object" && error !== null && "code" in error ? String(error.code) : "unknown";
		if (code === "firebase-admin-not-configured" || code === "firebase-admin-project-mismatch") return {
			ok: false,
			reason: "not-configured"
		};
		console.error("[firebase-admin] admin email claim failed", code);
		return {
			ok: false,
			reason: "claim-failed"
		};
	}
});
export { claimAdminByEmail_createServerFn_handler };
