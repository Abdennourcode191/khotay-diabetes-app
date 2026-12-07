import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { useAuth } from "../../auth/AuthContext";
import type { Medication } from "../types";

export function useMedications() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [state, setState] = useState<{ medications: Medication[]; loading: boolean }>({
    medications: [],
    loading: true,
  });

  useEffect(() => {
    if (!uid) {
      setState({ medications: [], loading: false });
      return;
    }

    // Only medications that were not deleted from the list
    const q = query(collection(db, "users", uid, "medications"), where("active", "==", true));

    return onSnapshot(
      q,
      (snap) => {
        const medications = snap.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              name: data.name ?? "",
              instructions: data.instructions ?? null,
              reminderTimes: data.reminderTimes ?? [],
              note: data.note ?? null,
              createdAtMs: data.createdAt?.toMillis?.() ?? Date.now(),
            } as Medication;
          })
          .sort((a, b) => a.createdAtMs - b.createdAtMs);
        setState({ medications, loading: false });
      },
      () => setState({ medications: [], loading: false })
    );
  }, [uid]);

  return state;
}
