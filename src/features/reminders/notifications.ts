import { Platform } from "react-native";
import { AndroidImportance } from "expo-notifications";
import * as Notifications from "expo-notifications";
import type { Medication } from "../medications/types";
import type { Reminder } from "./hooks/useReminders";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const CHANNEL = "reminders";

async function ensureChannel() {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync(CHANNEL, {
    name: "التذكيرات",
    importance: AndroidImportance.DEFAULT,
  });
}

export async function requestNotificationPermission() {
  if (Platform.OS === "web") return false;
  await ensureChannel();
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const next = await Notifications.requestPermissionsAsync();
  return next.granted;
}

async function cancelManaged() {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    all
      .filter((n) => n.content.data?.managed === true)
      .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier))
  );
}

type Item = { time: string; title: string; body: string; route: string };

export async function syncReminders(input: {
  enabled: boolean;
  dailyTime: string | null;
  prefs: { medication: boolean; glucose: boolean; activity: boolean };
  medications: Medication[];
  reminders: Reminder[];
}) {
  if (Platform.OS === "web") return;

  const permission = await Notifications.getPermissionsAsync();
  await cancelManaged();
  if (!permission.granted || !input.enabled) return;
  await ensureChannel();

  const items: Item[] = [];

  if (input.dailyTime) {
    items.push({
      time: input.dailyTime,
      title: "متابعة يومك",
      body: "خطوة صغيرة اليوم، على طريقتك.",
      route: "/my-day",
    });
  }
  if (input.prefs.medication) {
    for (const m of input.medications) {
      for (const t of m.reminderTimes) {
        items.push({
          time: t,
          title: "تذكير الدواء",
          body: `حان وقت متابعة ${m.name} كما دوّنته.`,
          route: "/medication-follow-up",
        });
      }
    }
  }
  for (const r of input.reminders) {
    if (r.category === "glucose" && input.prefs.glucose) {
      items.push({
        time: r.time,
        title: "تذكير تسجيل السكر",
        body: "إن كان مناسبًا لك، أضف قراءتك الآن.",
        route: "/log-glucose",
      });
    }
    if ((r.category === "activity" || r.category === "habits") && input.prefs.activity) {
      items.push({
        time: r.time,
        title: "تذكير النشاط والعادات",
        body: "سجّل نشاطك وعاداتك لهذا اليوم إن رغبت.",
        route: "/log-activity",
      });
    }
  }

  for (const item of items) {
    const [hour, minute] = item.time.split(":").map(Number);
    await Notifications.scheduleNotificationAsync({
      content: { title: item.title, body: item.body, data: { managed: true, route: item.route } },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        channelId: CHANNEL,
      },
    });
  }

  // Sunday 9 PM: the weekly summary, which opens the notifications tab
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "ملخص أسبوعك جاهز",
      body: "تابع ملخصك الوصفي من الإشعارات.",
      data: { managed: true, route: "/notifications" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: 1, // Sunday
      hour: 21,
      minute: 0,
      channelId: CHANNEL,
    },
  });
}

export async function schedulePostponedReminder(name: string, minutes: number) {
  if (!(await requestNotificationPermission())) return;
  await ensureChannel();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "تذكيرك المؤجّل",
      body: name,
      data: { managed: false, route: "/medication-follow-up" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: minutes * 60,
      channelId: CHANNEL,
    },
  });
}
