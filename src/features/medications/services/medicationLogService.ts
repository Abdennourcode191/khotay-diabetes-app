import { addDoc, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";
import type { MedicationLogStatus } from "../hooks/useTodayMedicationLogs";
import type { Medication } from "../types";

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

export async function addMedicationLog(input: {
  medication: Medication;
  status: MedicationLogStatus;
  note?: string;
  postponedUntil?: string;
}) {
  const ref = await addDoc(collection(db, "users", requireUid(), "medicationLogs"), {
    medicationId: input.medication.id,
    medicationName: input.medication.name,
    date: todayKey(),
    status: input.status,
    note: input.note?.trim() || null,
    postponedUntil: input.postponedUntil ?? null,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function setMedicationLogNote(id: string, note: string) {
  await updateDoc(doc(db, "users", requireUid(), "medicationLogs", id), {
    note: note.trim() || null,
  });
}
