import { addDoc, collection, deleteDoc, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import type { ReminderCategory } from "../categories";

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

// A reminder the patient chose themselves. The app never suggests a time.
export async function addReminder(category: ReminderCategory, time: string) {
  await addDoc(collection(db, "users", requireUid(), "reminders"), {
    category,
    time,
    enabled: true,
    source: "user",
    createdAt: serverTimestamp(),
  });
}

export async function deleteReminder(id: string) {
  await deleteDoc(doc(db, "users", requireUid(), "reminders", id));
}

// The master switch: the same field onboarding used. merge keeps the daily time.
export async function saveRemindersEnabled(enabled: boolean) {
  await setDoc(
    doc(db, "users", requireUid()),
    { reminderPreference: { enabled }, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
