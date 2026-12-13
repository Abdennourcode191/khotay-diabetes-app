import { useEffect, useState } from "react";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { useAuth } from "../../auth/AuthContext";
import type { AppNotification } from "../types";

export function useNotifications() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [state, setState] = useState<{ notifications: AppNotification[]; loading: boolean }>({
    notifications: [],
    loading: true,
  });

  useEffect(() => {
    if (!uid) {
      setState({ notifications: [], loading: false });
      return;
    }
    const q = query(
      collection(db, "users", uid, "notifications"),
      orderBy("at", "desc"),
      limit(100)
    );
    return onSnapshot(
      q,
      (snap) =>
        setState({
          notifications: snap.docs.map((d) => {
            const x = d.data();
            return {
              id: d.id,
              type: x.type,
              refId: x.refId ?? null,
              label: x.label ?? null,
              at: x.at?.toDate?.() ?? new Date(),
              read: !!x.readAt,
              summary: x.summary ?? null,
            } as AppNotification;
          }),
          loading: false,
        }),
      () => setState({ notifications: [], loading: false })
    );
  }, [uid]);

  return state;
}