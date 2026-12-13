import { addDoc, collection, serverTimestamp, Timestamp } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

export async function addGlucoseRecord(input: {
  value: number;
  measuredAt: Date;
  context: string;
}) {
  await addDoc(collection(db, "users", requireUid(), "glucoseRecords"), {
    value: input.value,
    unit: "mg/dL",
    measuredAt: Timestamp.fromDate(input.measuredAt),
    date: todayKey(input.measuredAt),
    context: input.context.trim() || null,
    createdAt: serverTimestamp(),
  });
}
