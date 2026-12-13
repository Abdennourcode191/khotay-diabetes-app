import { categoryTitle } from "./categories";
import type { Reminder } from "./hooks/useReminders";
import type { Medication } from "../medications/types";

export type UpcomingReminder = { time: string; label: string };

const minutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// The first time after now. If all of today's times have passed, the earliest one tomorrow.
export function nextReminder(
  reminders: Reminder[],
  medications: Medication[],
  now = new Date()
): UpcomingReminder | null {
  const items: UpcomingReminder[] = [
    ...reminders.map((r) => ({ time: r.time, label: categoryTitle(r.category) })),
    ...medications.flatMap((m) => m.reminderTimes.map((t) => ({ time: t, label: m.name }))),
  ];
  if (items.length === 0) return null;

  const sorted = [...items].sort((a, b) => minutes(a.time) - minutes(b.time));
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return sorted.find((i) => minutes(i.time) > nowMinutes) ?? sorted[0];
}
