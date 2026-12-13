import { useTodayLifestyle } from "../../activity/hooks/useTodayLifestyle";
import { useTodayGlucose } from "../../glucose/hooks/useTodayGlucose";
import { useMedications } from "../../medications/hooks/useMedications";
import { useTodayMedicationLogs } from "../../medications/hooks/useTodayMedicationLogs";
import { isMedicationStepDone } from "../../medications/status";
import { useProfile } from "../../profile/ProfileContext";

// The steps of a day = what the patient chose to follow regularly
export function useDaySteps() {
  const { profile } = useProfile();
  const { medications } = useMedications();
  const { latest } = useTodayMedicationLogs();
  const { count: glucoseCount } = useTodayGlucose();
  const { activity, habits } = useTodayLifestyle();
  const prefs = profile?.followUpPreferences;

  const glucoseStep = !!prefs?.glucose;
  const medicationStep = !!prefs?.medication && medications.length > 0;
  const activityStep = !!prefs?.activity;
  const habitsStep = !!prefs?.habits;
  const total = [glucoseStep, medicationStep, activityStep, habitsStep].filter(Boolean).length;

  const done =
    (glucoseStep && glucoseCount > 0 ? 1 : 0) +
    (medicationStep && isMedicationStepDone(medications, latest) ? 1 : 0) +
    (activityStep && activity ? 1 : 0) +
    (habitsStep && habits ? 1 : 0);

  return { total, done };
}
