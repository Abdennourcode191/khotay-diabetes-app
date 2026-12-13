import { useEffect, useRef } from "react";
import { AppState } from "react-native";
import { useAuth } from "../../auth/AuthContext";
import { useMedications } from "../../medications/hooks/useMedications";
import { useProfile } from "../../profile/ProfileContext";
import { useReminders } from "../../reminders/hooks/useReminders";
import { runFeed } from "../feed";

export function useNotificationFeed() {
  const { user } = useAuth();
  const { profile } = useProfile();
  const { medications, loading: medicationsLoading } = useMedications();
  const { reminders, loaded: remindersLoaded } = useReminders();

  const uid = user?.uid;
  const ready = !!uid && !medicationsLoading && remindersLoaded;

  const latest = useRef<Parameters<typeof runFeed>[0] | null>(null);
  latest.current = uid
    ? {
        uid,
        enabled: profile?.reminderPreference?.enabled !== false,
        prefs: { medication: true, glucose: true, activity: true, ...profile?.notificationPreferences },
        medications,
        reminders,
      }
    : null;

  useEffect(() => {
    if (!ready) return;
    let running = false;

    const run = async () => {
      if (running || !latest.current) return;
      running = true;
      try {
        await runFeed(latest.current);
      } catch {
        // tries again at the next check
      } finally {
        running = false;
      }
    };

    run();
    const timer = setInterval(run, 30000);
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") run();
    });
    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, [ready, uid]);
}