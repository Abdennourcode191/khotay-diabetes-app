// "20122026" typed digit by digit becomes "20 / 12 / 2026"
export function formatDateInput(text: string) {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)]
    .filter(Boolean)
    .join(" / ");
}

// Empty means "no date". Otherwise the date must be real and not in the past.
export function parseDateInput(text: string): { iso: string | null; error?: string } {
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
  if (date < today) return { iso: null, error: "اختر تاريخًا قادمًا." };

  const pad = (n: number) => String(n).padStart(2, "0");
  return { iso: `${year}-${pad(month)}-${pad(day)}` };
}

// "2026-12-20" becomes "20 / 12 / 2026"
export function isoToDisplay(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day} / ${month} / ${year}`;
}