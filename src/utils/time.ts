// "745" typed digit by digit becomes "7:45"
export function formatTimeInput(text: string) {
  const digits = text.replace(/\D/g, "").slice(0, 4);
  return digits.length <= 2 ? digits : `${digits.slice(0, digits.length - 2)}:${digits.slice(-2)}`;
}

// Turns what was typed + صباحًا/مساءً into the stored 24-hour form "19:45"
export function parseTimeInput(
  text: string,
  period: "am" | "pm"
): { time: string | null; error?: string } {
  const digits = text.replace(/\D/g, "");
  if (digits.length === 0) return { time: null, error: "اكتب الوقت أولًا." };

  const hour = digits.length <= 2 ? Number(digits) : Number(digits.slice(0, digits.length - 2));
  const minute = digits.length <= 2 ? 0 : Number(digits.slice(-2));
  if (hour < 1 || hour > 12 || minute > 59) {
    return { time: null, error: "اكتب وقتًا صحيحًا، مثل 7:45." };
  }

  const hour24 = period === "am" ? hour % 12 : (hour % 12) + 12;
  return { time: `${String(hour24).padStart(2, "0")}:${String(minute).padStart(2, "0")}` };
}

// 19:45 for a Date, in the 24-hour form we store
export function toHHmm(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
