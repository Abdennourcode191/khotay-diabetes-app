export const REMINDER_TIMES = [
  { value: "08:00", label: "8:00 صباحًا" },
  { value: "12:00", label: "12:00 ظهرًا" },
  { value: "20:00", label: "8:00 مساءً" },
  { value: "21:00", label: "9:00 مساءً" },
];

export function timeLabel(value: string) {
  const known = REMINDER_TIMES.find((t) => t.value === value);
  if (known) return known.label;

  const [hour, minute] = value.split(":").map(Number);
  const period = hour >= 12 ? "مساءً" : "صباحًا";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}