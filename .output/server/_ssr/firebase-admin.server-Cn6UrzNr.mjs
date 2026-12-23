import { a as initializeApp, i as getApps, n as getAuth, r as cert, t as getDatabase } from "../_libs/firebase-admin+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/firebase-admin.server-Cn6UrzNr.js
var PROJECT_ID = "grand-auto-luxe";
var DATABASE_URL = "https://grand-auto-luxe-default-rtdb.firebaseio.com";
function getFirebaseAdminServices() {
	const rawCredentials = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
	if (!rawCredentials) throw new Error("firebase-admin-not-configured");
	let credentials;
	try {
		credentials = JSON.parse(rawCredentials);
	} catch {
		throw new Error("firebase-admin-not-configured");
	}
	if (credentials.project_id !== PROJECT_ID) throw new Error("firebase-admin-project-mismatch");
	const app = getApps().find((app) => app.name === "grand-auto-luxe-admin") ?? initializeApp({
		credential: cert(credentials),
		databaseURL: DATABASE_URL
	}, "grand-auto-luxe-admin");
	return {
		auth: getAuth(app),
		database: getDatabase(app)
	};
}
export { getFirebaseAdminServices };
