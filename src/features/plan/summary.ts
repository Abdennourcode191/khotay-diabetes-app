import { FollowUpPreferences, PrefKey } from "../../constants/followUp";
import { timeLabel } from "../../constants/times";
import { isoToDisplay } from "../../utils/date";
import type { Medication } from "../medications/types";
import type { Reminder } from "../reminders/hooks/useReminders";

const PREF_SHORT: Record<PrefKey, string> = {
  glucose: "السكر",
  medication: "الدواء",
  activity: "النشاط",
  habits: "العادات",
  notes: "الملاحظات",
};

const CATEGORY_SHORT = { glucose: "متابعة", activity: "نشاط", habits: "عادات" } as const;

export function instructionsSummary(text?: string | null) {
  return text?.trim() ? text.trim() : "لم تضف تعليمات بعد";
}

export function appointmentSummary(iso?: string | null) {
  return iso ? isoToDisplay(iso) : "لم تحدد موعدًا بعد";
}

export function medicationsSummary(medications: Medication[]) {
  if (medications.length === 0) return "لم تضف أدوية بعد";
  return `${medications.map((m) => m.name).join("، ")} · إدخال يدوي`;
}

export function preferencesSummary(prefs?: Partial<FollowUpPreferences>) {
  const chosen = (Object.keys(PREF_SHORT) as PrefKey[]).filter((k) => prefs?.[k]);
  return chosen.length > 0 ? chosen.map((k) => PREF_SHORT[k]).join("، ") : "لم تختر تفضيلات بعد";
}

export function remindersSummary(enabled: boolean, reminders: Reminder[], medications: Medication[]) {
  if (!enabled) return "دون تذكيرات";

  const parts = reminders.map((r) => `${CATEGORY_SHORT[r.category]} ${timeLabel(r.time)}`);
  const medicationTimes = Array.from(new Set(medications.flatMap((m) => m.reminderTimes))).sort();
  parts.push(...medicationTimes.map((t) => `دواء ${timeLabel(t)}`));

  return parts.length > 0 ? parts.join(" · ") : "لم تضف تذكيرات بعد";
}

export function notesSummary(note?: string | null) {
  return note?.trim() ? note.trim() : "لم تضف ملاحظات — وهذا اختياري";
}
