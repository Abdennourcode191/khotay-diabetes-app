import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";
import { useAuth } from "../../auth/AuthContext";

export function useTodayGlucose() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [snapshot, setSnapshot] = useState<{ uid: string; count: number } | null>(null);

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "users", uid, "glucoseRecords"), where("date", "==", todayKey()));
    return onSnapshot(
      q,
      (snap) => setSnapshot({ uid, count: snap.size }),
      () => setSnapshot({ uid, count: 0 })
    );
  }, [uid]);

  const matchedSnapshot = snapshot && snapshot.uid === uid ? snapshot : null;
  const count = matchedSnapshot?.count ?? 0;
  return { count };
}
