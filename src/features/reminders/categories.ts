export type ReminderCategory = "glucose" | "activity" | "habits";

export const REMINDER_CATEGORIES: { value: ReminderCategory; chip: string; title: string }[] = [
  { value: "glucose", chip: "سكر الدم", title: "متابعة السكر" },
  { value: "activity", chip: "النشاط", title: "متابعة النشاط" },
  { value: "habits", chip: "العادات", title: "متابعة العادات" },
];

export function categoryTitle(category: ReminderCategory) {
  return REMINDER_CATEGORIES.find((c) => c.value === category)?.title ?? "";
}
