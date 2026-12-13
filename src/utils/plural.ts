// Arabic counting: 1, 2, 3-10, 11+
export function readingsText(n: number) {
  if (n === 1) return "قراءة واحدة";
  if (n === 2) return "قراءتان";
  return n <= 10 ? `${n} قراءات` : `${n} قراءة`;
}

// The word that follows a number of days: "7 أيام", "14 يومًا"
export function daysWord(n: number) {
  return n > 10 ? "يومًا" : "أيام";
}

// "يوم واحد", "يومان", "5 أيام", "14 يومًا"
export function daysText(n: number) {
  if (n === 1) return "يوم واحد";
  if (n === 2) return "يومان";
  return `${n} ${daysWord(n)}`;
}