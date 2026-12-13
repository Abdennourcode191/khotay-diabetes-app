import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";

export type NoteTag = "sleep" | "meals" | "activity" | "other";

export async function saveDailyNote(input: { text: string; tag: NoteTag | null }) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");

  const date = todayKey();
  await setDoc(
    doc(db, "users", uid, "dailyNotes", date),
    {
      date,
      text: input.text.trim(),
      tag: input.tag,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}
