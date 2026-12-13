import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

export async function saveLifestyle(input: {
  activity: { minutes: number | null; details: string } | null;
  habits: { details: string } | null;
}) {
  const uid = requireUid();
  const date = todayKey();

  if (input.activity) {
    await setDoc(
      doc(db, "users", uid, "activityLogs", date),
      {
        date,
        minutes: input.activity.minutes,
        details: input.activity.details.trim() || null,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }
  if (input.habits) {
    await setDoc(
      doc(db, "users", uid, "habitLogs", date),
      {
        date,
        details: input.habits.details.trim() || null,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }
}
