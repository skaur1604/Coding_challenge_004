import admin from "firebase-admin";

function initFirebase() {
  if (admin.apps.length) return admin;

  const b64 = process.env.FIREBASE_SERVICE_ACCOUNT_B64;
  if (b64 && b64.trim() !== "") {
    const json = Buffer.from(b64, "base64").toString("utf-8");
    const creds = JSON.parse(json);
    admin.initializeApp({ credential: admin.credential.cert(creds) });
  } else {
    admin.initializeApp({ credential: admin.credential.applicationDefault() });
  }
  return admin;
}

const app = initFirebase();

export const auth = app.auth();
