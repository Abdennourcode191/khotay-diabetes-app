import type { MedicationLog, MedicationLogStatus } from "./hooks/useTodayMedicationLogs";
import type { Medication } from "./types";

export const STATUS_TEXT: Record<MedicationLogStatus, string> = {
  taken: "تمّ تسجيل المتابعة",
  postponed: "تأجّل التذكير",
  skipped: "سُجّل ما حدث",
};

export function summarizeToday(medications: Medication[], latest: Record<string, MedicationLog>) {
  const logged = medications.filter((m) => latest[m.id]);
  if (logged.length === 0) return "لم يُسجّل بعد";
  if (logged.length < medications.length) return `سُجّل ${logged.length} من ${medications.length}`;
  return medications.length === 1
    ? STATUS_TEXT[latest[medications[0].id].status]
    : "تمّ تسجيل المتابعة";
}

export function isMedicationStepDone(
  medications: Medication[],
  latest: Record<string, MedicationLog>
) {
  return (
    medications.length > 0 &&
    medications.every((m) => latest[m.id] && latest[m.id].status !== "postponed")
  );
}
