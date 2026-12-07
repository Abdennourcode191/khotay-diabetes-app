import { addDoc, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";

export type MedicationInput = {
  name: string;
  instructions: string;
  reminderTimes: string[]; // "HH:mm", chosen by the patient
  note: string;
};

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

// The patient copies their prescription by hand. The app never suggests doses or times.
export async function addMedication(input: MedicationInput) {
  await addDoc(collection(db, "users", requireUid(), "medications"), {
    name: input.name.trim(),
    instructions: input.instructions.trim() || null,
    reminderTimes: input.reminderTimes,
    note: input.note.trim() || null,
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

// "Delete" hides the medication from the list but keeps the document,
// so later records that point to it (taken, skipped) stay valid.
export async function deleteMedication(id: string) {
  await updateDoc(doc(db, "users", requireUid(), "medications", id), {
    active: false,
    deletedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateMedication(id: string, input: MedicationInput) {
  await updateDoc(doc(db, "users", requireUid(), "medications", id), {
    name: input.name.trim(),
    instructions: input.instructions.trim() || null,
    reminderTimes: input.reminderTimes,
    note: input.note.trim() || null,
    updatedAt: serverTimestamp(),
  });
}