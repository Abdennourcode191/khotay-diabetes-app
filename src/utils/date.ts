// "20122026" typed digit by digit becomes "20 / 12 / 2026"
export function formatDateInput(text: string) {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)]
    .filter(Boolean)
    .join(" / ");
}

// Empty means "no date". Otherwise the date must be real, and in the future (default) or not after today ("past").
export function parseDateInput(
  text: string,
  range: "future" | "past" = "future"
): { iso: string | null; error?: string } {
  const digits = text.replace(/\D/g, "");
  if (digits.length === 0) return { iso: null };
  if (digits.length !== 8) {
    return { iso: null, error: "اكتب التاريخ كاملًا: يوم / شهر / سنة." };
  }

  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));
  const date = new Date(year, month - 1, day);
  const isReal =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  if (!isReal) return { iso: null, error: "هذا التاريخ غير صحيح." };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (range === "future" && date < today) return { iso: null, error: "اختر تاريخًا قادمًا." };
  if (range === "past" && date > today) {
    return { iso: null, error: "اختر تاريخًا لا يتجاوز اليوم." };
  }

  const pad = (n: number) => String(n).padStart(2, "0");
  return { iso: `${year}-${pad(month)}-${pad(day)}` };
}

// "2026-12-20" becomes "20 / 12 / 2026"
export function isoToDisplay(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day} / ${month} / ${year}`;
}

const WEEKDAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const MONTHS = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
];

// "الاثنين، 15 يونيو 2026"
export function formatLongDate(date: Date) {
  return `${WEEKDAYS[date.getDay()]}، ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// "15 يونيو 2026"
export function formatDayMonthYear(date: Date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

// Today as "YYYY-MM-DD" in the patient's own time zone
export function todayKey(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// "14 يونيو"
export function formatDayMonth(date: Date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

// "8–14 يونيو 2026", or across months "28 مايو – 3 يونيو 2026"
export function formatRange(start: Date, end: Date) {
  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = sameYear && start.getMonth() === end.getMonth();
  if (sameMonth) return `${start.getDate()}–${end.getDate()} ${MONTHS[end.getMonth()]} ${end.getFullYear()}`;
  if (sameYear) {
    return `${start.getDate()} ${MONTHS[start.getMonth()]} – ${end.getDate()} ${MONTHS[end.getMonth()]} ${end.getFullYear()}`;
  }
  return `${formatDayMonthYear(start)} – ${formatDayMonthYear(end)}`;
}