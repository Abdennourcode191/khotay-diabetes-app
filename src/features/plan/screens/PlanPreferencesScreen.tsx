import { useState } from "react";
import { View } from "react-native";
import { usePlanNext } from "../hooks/usePlanNext";
import { OnboardingStepLayout } from "../../onboarding/components/OnboardingStepLayout";
import { PreferenceRow } from "../../onboarding/components/PreferenceRow";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { FOLLOW_UP_OPTIONS, FollowUpPreferences, NO_FOLLOW_UP } from "../../../constants/followUp";
import { useProfile } from "../../profile/ProfileContext";
import { saveFollowUpPreferences } from "../../profile/services/profileService";

export function PlanPreferencesScreen() {
  const goNext = usePlanNext();
  const { profile } = useProfile();
  // Starts from what the patient chose during onboarding
  const [prefs, setPrefs] = useState<FollowUpPreferences>(() => ({
    ...NO_FOLLOW_UP,
    ...profile?.followUpPreferences,
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function next(withAnswers: boolean) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      if (withAnswers) await saveFollowUpPreferences(prefs);
      goNext("/plan-reminders");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <OnboardingStepLayout
      step={4}
      label="إعداد خطتك"
      linkTone="primary"
      title={"ما الذي تودّ\nمتابعته بانتظام؟"}
      subtitle="اختر ما يفيدك. يمكنك تغيير هذه الاختيارات أو تخطّيها."
      primaryLabel="متابعة"
      onPrimary={() => next(true)}
      primaryLoading={saving}
      secondaryLabel="سأخصّصها لاحقًا"
      onSecondary={() => next(false)}
      error={error}
    >
      <View className="gap-2.5">
        {FOLLOW_UP_OPTIONS.map((o) => (
          <PreferenceRow
            key={o.key}
            tone="primary"
            icon={o.icon}
            label={o.key === "medication" ? "الالتزام بالدواء" : o.label}
            selected={prefs[o.key]}
            onPress={() => setPrefs((p) => ({ ...p, [o.key]: !p[o.key] }))}
          />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
