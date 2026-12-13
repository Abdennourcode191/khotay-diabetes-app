import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";
import { useAuth } from "../../auth/AuthContext";

export type ActivityToday = { minutes: number | null; details: string | null };
export type HabitsToday = { details: string | null };

export function useTodayLifestyle() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [snapshot, setSnapshot] = useState<{
    uid: string;
    activity: ActivityToday | null;
    habits: HabitsToday | null;
    activityLoaded: boolean;
    habitsLoaded: boolean;
  } | null>(null);

  useEffect(() => {
    if (!uid) return;
    const date = todayKey();
    let activityLoaded = false;
    let habitsLoaded = false;
    let activity: ActivityToday | null = null;
    let habits: HabitsToday | null = null;

    const publish = () => {
      setSnapshot({
        uid,
        activity,
        habits,
        activityLoaded,
        habitsLoaded,
      });
    };

    const stopActivity = onSnapshot(
      doc(db, "users", uid, "activityLogs", date),
      (snap) => {
        const d = snap.data();
        activity = d ? { minutes: d.minutes ?? null, details: d.details ?? null } : null;
        activityLoaded = true;
        publish();
      },
      () => {
        activity = null;
        activityLoaded = true;
        publish();
      }
    );
    const stopHabits = onSnapshot(
      doc(db, "users", uid, "habitLogs", date),
      (snap) => {
        const d = snap.data();
        habits = d ? { details: d.details ?? null } : null;
        habitsLoaded = true;
        publish();
      },
      () => {
        habits = null;
        habitsLoaded = true;
        publish();
      }
    );

    return () => {
      stopActivity();
      stopHabits();
    };
  }, [uid]);

  const matched = snapshot && snapshot.uid === uid ? snapshot : null;
  return {
    activity: matched?.activity ?? null,
    habits: matched?.habits ?? null,
    loaded: !!matched?.activityLoaded && !!matched?.habitsLoaded,
  };
}
