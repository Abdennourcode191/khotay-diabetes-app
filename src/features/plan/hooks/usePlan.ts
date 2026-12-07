import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { useAuth } from "../../auth/AuthContext";

export type PlanData = {
  doctorInstructions: string | null;
  appointmentDate: string | null;
  personalNotes: string | null;
};

export function usePlan() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [state, setState] = useState<{ plan: PlanData | null; loading: boolean }>({
    plan: null,
    loading: true,
  });

  useEffect(() => {
    if (!uid) {
      setState({ plan: null, loading: false });
      return;
    }
    return onSnapshot(
      doc(db, "users", uid, "plan", "current"),
      (snap) => {
        const d = snap.data();
        setState({
          plan: d
            ? {
                doctorInstructions: d.doctorInstructions ?? null,
                appointmentDate: d.appointmentDate ?? null,
                personalNotes: d.personalNotes ?? null,
              }
            : null,
          loading: false,
        });
      },
      () => setState({ plan: null, loading: false })
    );
  }, [uid]);

  return state;
}
