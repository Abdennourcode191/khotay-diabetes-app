import { useEffect } from "react";
import { Href, useRouter } from "expo-router";
import * as Notifications from "expo-notifications";
import { useMedications } from "../../medications/hooks/useMedications";
import { useProfile } from "../../profile/ProfileContext";
import { syncReminders } from "../notifications";
import { useReminders } from "./useReminders";

export function useReminderScheduler() {
  const { profile } = useProfile();
  const { medications } = useMedications();
  const { reminders } = useReminders();

  const enabled = profile?.reminderPreference?.enabled !== false;
  const dailyTime = profile?.reminderPreference?.time ?? null;
  const prefs = { medication: true, glucose: true, activity: true, ...profile?.notificationPreferences };

  const signature = JSON.stringify({
    enabled,
    dailyTime,
    prefs,
    meds: medications.map((m) => [m.id, m.name, m.reminderTimes]),
    reminders: reminders.map((r) => [r.id, r.category, r.time]),
  });

  useEffect(() => {
    syncReminders({ enabled, dailyTime, prefs, medications, reminders }).catch((error: unknown) => {
      console.error("Unable to synchronize scheduled reminders", error);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);
}

export function NativeNotificationResponse() {
  const router = useRouter();
  const lastResponse = Notifications.useLastNotificationResponse();

  useEffect(() => {
    const route = lastResponse?.notification.request.content.data?.route;
    if (typeof route === "string") {
      router.push(route as Href);
      Notifications.clearLastNotificationResponse();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastResponse]);

  return null;
}
