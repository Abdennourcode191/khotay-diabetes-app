import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";

export type PlanStatus = "skipped" | "done";

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

export async function setPlanStatus(status: PlanStatus) {
  await setDoc(
    doc(db, "users", requireUid()),
    { planStatus: status, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

// Everything the patient copied from their doctor. All of it is optional.
export async function saveDoctorInstructions(data: {
  instructions: string;
  appointmentDate: string | null; // YYYY-MM-DD
  notes: string;
}) {
  await setDoc(
    doc(db, "users", requireUid(), "plan", "current"),
    {
      doctorInstructions: data.instructions.trim() || null,
      appointmentDate: data.appointmentDate,
      personalNotes: data.notes.trim() || null,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}