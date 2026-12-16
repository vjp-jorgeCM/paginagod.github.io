const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();

async function requireAdmin(request) {
  if (!request.auth) throw new HttpsError("unauthenticated", "Debes iniciar sesión.");
  const snap = await db.doc(`users/${request.auth.uid}`).get();
  if (!snap.exists || snap.data().role !== "admin") {
    throw new HttpsError("permission-denied", "Se requieren permisos de administrador.");
  }
}

exports.adminListUsers = onCall(async (request) => {
  await requireAdmin(request);
  const result = await getAuth().listUsers(1000);
  const users = await Promise.all(result.users.map(async (u) => {
    const profile = await db.doc(`users/${u.uid}`).get();
    const data = profile.exists ? profile.data() : {};
    return { uid: u.uid, email: u.email || "", name: data.name || "", phone: data.phone || "", role: data.role || "user" };
  }));
  return { users };
});

exports.adminDeleteUser = onCall(async (request) => {
  await requireAdmin(request);
  const uid = request.data?.uid;
  if (typeof uid !== "string" || !uid || uid === request.auth.uid) {
    throw new HttpsError("invalid-argument", "Identificador de usuario no válido.");
  }
  await getAuth().deleteUser(uid);
  await db.doc(`users/${uid}`).delete();
  return { success: true };
});
