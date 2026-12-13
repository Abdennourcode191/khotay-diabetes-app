export type NotificationType = "medication" | "glucose" | "activity" | "weekly-summary";

export type AppNotification = {
  id: string;
  type: NotificationType;
  refId: string | null;
  label: string | null;
  at: Date;
  read: boolean;
  summary: { rangeText: string; text: string } | null;
};

export function notificationTitle(n: AppNotification) {
  switch (n.type) {
    case "medication":
      return `${n.label ?? "الدواء"} · متابعة الدواء`;
    case "glucose":
      return "حان وقت تسجيل السكر";
    case "activity":
      return "سجّل نشاطك وعاداتك";
    default:
      return "ملخص الأسبوع جاهز";
  }
}