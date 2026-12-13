import { todayKey } from "../../utils/date";
import type { Range } from "./ranges";

export type GlucoseRec = {
  id: string;
  value: number;
  measuredAt: Date;
  context: string | null;
  date: string;
};
export type MedLog = {
  date: string;
  medicationId: string;
  status: "taken" | "postponed" | "skipped";
  createdAtMs: number;
};
export type ActivityRec = { date: string; minutes: number | null };
export type RawData = {
  glucose: GlucoseRec[];
  medLogs: MedLog[];
  activity: ActivityRec[];
  habits: string[];
};

export type DayStatus = "taken" | "skipped" | "none";

export type Summary = {
  glucose: {
    count: number;
    average: number | null;
    min: number | null;
    max: number | null;
    perDay: ({ value: number; recordId: string } | null)[];
    latest: GlucoseRec | null;
  };
  medication: { statuses: DayStatus[]; taken: number; skipped: number; none: number; hasAny: boolean };
  activity: { perDay: number[]; totalMinutes: number; activeDays: number };
  habits: { recorded: boolean[]; days: number };
  recordedDays: number;
};

export const glucoseAxisMax = (max: number | null) => Math.max(160, Math.ceil((max ?? 0) / 20) * 20);
export const activityAxisMax = (max: number) => Math.max(40, Math.ceil(max / 10) * 10);

export function summarize(range: Range, raw: RawData): Summary {
  const keys = range.days.map((d) => todayKey(d));
  const newestFirst = (a: GlucoseRec, b: GlucoseRec) => b.measuredAt.getTime() - a.measuredAt.getTime();

  const byDay: Record<string, GlucoseRec[]> = {};
  raw.glucose.forEach((g) => {
    (byDay[g.date] = byDay[g.date] ?? []).push(g);
  });
  const perDay = keys.map((k) => {
    const list = byDay[k];
    if (!list || list.length === 0) return null;
    const average = Math.round(list.reduce((sum, g) => sum + g.value, 0) / list.length);
    return { value: average, recordId: [...list].sort(newestFirst)[0].id };
  });
  const values = raw.glucose.map((g) => g.value);
  const count = values.length;

  const latestOf: Record<string, MedLog> = {};
  raw.medLogs.forEach((l) => {
    const k = `${l.date}|${l.medicationId}`;
    const current = latestOf[k];
    if (!current || l.createdAtMs >= current.createdAtMs) latestOf[k] = l;
  });
  const dayStatuses: Record<string, string[]> = {};
  Object.values(latestOf).forEach((l) => {
    (dayStatuses[l.date] = dayStatuses[l.date] ?? []).push(l.status);
  });
  const statuses = keys.map((k): DayStatus => {
    const list = dayStatuses[k];
    if (!list) return "none";
    if (list.includes("skipped")) return "skipped";
    if (list.includes("taken")) return "taken";
    return "none";
  });

  const minutesOf: Record<string, number> = {};
  raw.activity.forEach((a) => {
    minutesOf[a.date] = a.minutes ?? 0;
  });
  const activityDays = keys.map((k) => k in minutesOf);
  const habitDays = keys.map((k) => raw.habits.includes(k));
  const medDays = new Set(raw.medLogs.map((l) => l.date));

  return {
    glucose: {
      count,
      average: count ? Math.round(values.reduce((a, b) => a + b, 0) / count) : null,
      min: count ? Math.min(...values) : null,
      max: count ? Math.max(...values) : null,
      perDay,
      latest: [...raw.glucose].sort(newestFirst)[0] ?? null,
    },
    medication: {
      statuses,
      taken: statuses.filter((s) => s === "taken").length,
      skipped: statuses.filter((s) => s === "skipped").length,
      none: statuses.filter((s) => s === "none").length,
      hasAny: raw.medLogs.length > 0,
    },
    activity: {
      perDay: keys.map((k) => minutesOf[k] ?? 0),
      totalMinutes: keys.reduce((sum, k) => sum + (minutesOf[k] ?? 0), 0),
      activeDays: activityDays.filter(Boolean).length,
    },
    habits: { recorded: habitDays, days: habitDays.filter(Boolean).length },
    recordedDays: keys.filter(
      (k, i) => perDay[i] || medDays.has(k) || activityDays[i] || habitDays[i]
    ).length,
  };
}