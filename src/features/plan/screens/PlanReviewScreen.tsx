import { useCallback, useState } from "react";
import { View } from "react-native";
import { Href, useFocusEffect, useRouter } from "expo-router";
import { OnboardingStepLayout } from "../../onboarding/components/OnboardingStepLayout";
import { useMedications } from "../../medications/hooks/useMedications";
import { useProfile } from "../../profile/ProfileContext";
import { useReminders } from "../../reminders/hooks/useReminders";
import { ReviewRow } from "../components/ReviewRow";
import { usePlan } from "../hooks/usePlan";
import { usePlanFlow } from "../PlanFlowContext";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { setPlanStatus } from "../services/planService";
import {
  appointmentSummary,
  instructionsSummary,
  medicationsSummary,
  notesSummary,
  preferencesSummary,
  remindersSummary,
} from "../summary";

export function PlanReviewScreen() {
  const router = useRouter();
  const { startEditing, stopEditing } = usePlanFlow();
  const { profile } = useProfile();
  const { plan } = usePlan();
  const { medications } = useMedications();
  const { reminders } = useReminders();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function confirmPlan() {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await setPlanStatus("done");
      router.push("/plan-saved");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      stopEditing();
    }, [stopEditing])
  );

  function edit(href: Href) {
    startEditing("/plan-review");
    router.push(href);
  }

  const rows: { title: string; summary: string; href: Href }[] = [
    {
      title: "تعليمات الطبيب",
      summary: instructionsSummary(plan?.doctorInstructions),
      href: "/doctor-instructions",
    },
    {
      title: "الموعد القادم",
      summary: appointmentSummary(plan?.appointmentDate),
      href: "/doctor-instructions",
    },
    { title: "الأدوية", summary: medicationsSummary(medications), href: "/medications" },
    {
      title: "تفضيلات المتابعة",
      summary: preferencesSummary(profile?.followUpPreferences),
      href: "/plan-preferences",
    },
    {
      title: "التذكيرات",
      summary: remindersSummary(
        profile?.reminderPreference?.enabled ?? true,
        reminders,
        medications
      ),
      href: "/plan-reminders",
    },
    {
      title: "ملاحظاتك الشخصية",
      summary: notesSummary(plan?.personalNotes),
      href: "/doctor-instructions",
    },
  ];

  return (
    <OnboardingStepLayout
      step={6}
      label="إعداد خطتك"
      titleSize="md"
      title="راجع خطتك بهدوء"
      subtitle="يمكنك تعديل أي معلومة قبل التأكيد."
      primaryLabel="تأكيد خطتي"
      onPrimary={confirmPlan}
      primaryLoading={saving}
      error={error}
    >
      <View className="mt-3 gap-2.5">
        {rows.map((r) => (
          <ReviewRow key={r.title} title={r.title} summary={r.summary} onEdit={() => edit(r.href)} />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
