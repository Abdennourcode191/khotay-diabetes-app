import { doc, serverTimestamp, updateDoc, writeBatch } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

export async function markNotificationRead(id: string) {
  await updateDoc(doc(db, "users", requireUid(), "notifications", id), {
    readAt: serverTimestamp(),
  });
}

export async function markAllNotificationsRead(ids: string[]) {
  const uid = requireUid();
  const batch = writeBatch(db);
  ids.forEach((id) =>
    batch.update(doc(db, "users", uid, "notifications", id), { readAt: serverTimestamp() })
  );
  await batch.commit();
}