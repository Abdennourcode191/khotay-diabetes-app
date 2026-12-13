import { formatRange } from "../../utils/date";

export type Period = "week" | "month";
export type Range = { start: Date; end: Date; days: Date[]; label: string };

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

function build(start: Date, end: Date, suffix: string): Range {
  const days: Date[] = [];
  for (let d = start; d <= end; d = addDays(d, 1)) days.push(d);
  return { start, end, days, label: `${formatRange(start, end)} · ${suffix}` };
}

export function completedRange(period: Period, now = new Date()): Range {
  const today = startOfDay(now);

  if (period === "week") {
    const end = addDays(today, -(today.getDay() === 0 ? 7 : today.getDay()));
    return build(addDays(end, -6), end, "أسبوع مكتمل");
  }
  if (today.getDate() === 1) {
    const start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    return build(start, addDays(today, -1), "شهر مكتمل");
  }
  return build(
    new Date(today.getFullYear(), today.getMonth(), 1),
    addDays(today, -1),
    "حتى آخر يوم مكتمل"
  );
}

export function currentWeekRange(now = new Date()): Range {
  const today = startOfDay(now);
  const monday = addDays(today, -((today.getDay() + 6) % 7));
  return build(monday, addDays(monday, 6), "الأسبوع الحالي");
}