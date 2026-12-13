import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";
import { useAuth } from "../../auth/AuthContext";

export type MedicationLogStatus = "taken" | "postponed" | "skipped";

export type MedicationLog = {
  id: string;
  medicationId: string;
  status: MedicationLogStatus;
  note: string | null;
  postponedUntil: string | null;
  createdAtMs: number;
};

// Today's latest record for each medication (a postponed one can later become taken)
export function useTodayMedicationLogs() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [snapshot, setSnapshot] = useState<{
    uid: string;
    logs: Record<string, MedicationLog>;
  } | null>(null);

  useEffect(() => {
    if (!uid) return;
    const q = query(
      collection(db, "users", uid, "medicationLogs"),
      where("date", "==", todayKey())
    );
    return onSnapshot(
      q,
      (snap) => {
        const result: Record<string, MedicationLog> = {};
        snap.docs.forEach((d) => {
          const data = d.data();
          const log: MedicationLog = {
            id: d.id,
            medicationId: data.medicationId,
            status: data.status,
            note: data.note ?? null,
            postponedUntil: data.postponedUntil ?? null,
            createdAtMs: data.createdAt?.toMillis?.() ?? Date.now(),
          };
          const current = result[log.medicationId];
          if (!current || log.createdAtMs >= current.createdAtMs) result[log.medicationId] = log;
        });
        setSnapshot({ uid, logs: result });
      },
      () => setSnapshot({ uid, logs: {} })
    );
  }, [uid]);

  const latest = snapshot && snapshot.uid === uid ? snapshot.logs : {};
  return { latest };
}
