import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { OnboardingStepLayout } from "../components/OnboardingStepLayout";
import { PreferenceRow } from "../components/PreferenceRow";
import { SAVE_ERROR_MESSAGE, saveStep } from "../services/onboardingService";
import { FOLLOW_UP_OPTIONS, FollowUpPreferences, NO_FOLLOW_UP } from "../../../constants/followUp";

export function PreferencesScreen() {
  const router = useRouter();
  const [prefs, setPrefs] = useState<FollowUpPreferences>(NO_FOLLOW_UP);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function next(withAnswers: boolean) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await saveStep("reminders", withAnswers ? { followUpPreferences: prefs } : {});
      router.push("/reminders");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <OnboardingStepLayout
      step={3}
      title={"بماذا تحب\nأن نساندك؟"}
      subtitle="اختر ما يناسبك، أو اتركه لوقت لاحق. لا يوجد روتين مثالي."
      primaryLabel="متابعة"
      onPrimary={() => next(true)}
      primaryLoading={saving}
      secondaryLabel="تخطّي الآن"
      onSecondary={() => next(false)}
      error={error}
    >
      <View className="gap-2.5">
        {FOLLOW_UP_OPTIONS.map((o) => (
          <PreferenceRow
            key={o.key}
            icon={o.icon}
            label={o.label}
            selected={prefs[o.key]}
            onPress={() => setPrefs((p) => ({ ...p, [o.key]: !p[o.key] }))}
          />
        ))}
      </View>
    </OnboardingStepLayout>
  );
}
