import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { useAuth } from "../../auth/AuthContext";
import type { ReminderCategory } from "../categories";

export type Reminder = { id: string; category: ReminderCategory; time: string };

export function useReminders() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!uid) {
      setReminders([]);
      setLoaded(true);
      return;
    }
    return onSnapshot(
      collection(db, "users", uid, "reminders"),
      (snap) => {
        const list = snap.docs
          .map((d) => ({ id: d.id, category: d.data().category, time: d.data().time }) as Reminder)
          .sort((a, b) => a.time.localeCompare(b.time));
        setReminders(list);
        setLoaded(true);
      },
      () => {
        setReminders([]);
        setLoaded(true);
      }
    );
  }, [uid]);

  return { reminders, loaded };
}
