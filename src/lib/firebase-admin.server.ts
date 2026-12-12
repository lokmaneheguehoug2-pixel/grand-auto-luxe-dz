import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getDatabase } from "firebase-admin/database";

const PROJECT_ID = "grand-auto-luxe";
const DATABASE_URL = "https://grand-auto-luxe-default-rtdb.firebaseio.com";

export function getFirebaseAdminServices() {
  const rawCredentials = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!rawCredentials) throw new Error("firebase-admin-not-configured");

  let credentials: Record<string, unknown>;
  try {
    credentials = JSON.parse(rawCredentials) as Record<string, unknown>;
  } catch {
    throw new Error("firebase-admin-not-configured");
  }

  if (credentials.project_id !== PROJECT_ID) {
    throw new Error("firebase-admin-project-mismatch");
  }

  const existingApp = getApps().find(
    (app) => app.name === "grand-auto-luxe-admin",
  );
  const app =
    existingApp ??
    initializeApp(
      {
        credential: cert(credentials as Parameters<typeof cert>[0]),
        databaseURL: DATABASE_URL,
      },
      "grand-auto-luxe-admin",
    );

  return { auth: getAuth(app), database: getDatabase(app) };
}
