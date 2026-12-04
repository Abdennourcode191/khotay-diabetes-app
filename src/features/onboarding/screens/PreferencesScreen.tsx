import { ComponentProps, useState } from "react";
import { View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { OnboardingStepLayout } from "../components/OnboardingStepLayout";
import { PreferenceRow } from "../components/PreferenceRow";
import { SAVE_ERROR_MESSAGE, saveStep } from "../services/onboardingService";
import { useRouter } from "expo-router";
type PrefKey = "glucose" | "medication" | "activity" | "habits" | "notes";
type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

const OPTIONS: { key: PrefKey; icon: IconName; label: string }[] = [
  { key: "glucose", icon: "water-outline", label: "قراءات السكر" },
  { key: "medication", icon: "pill", label: "روتين الدواء" },
  { key: "activity", icon: "pulse", label: "النشاط اليومي" },
  { key: "habits", icon: "white-balance-sunny", label: "العادات اليومية" },
  { key: "notes", icon: "note-text-outline", label: "ملاحظات وتفاصيل" },
];

export function PreferencesScreen() {
  const router = useRouter();
  const [prefs, setPrefs] = useState<Record<PrefKey, boolean>>({
    glucose: false,
    medication: false,
    activity: false,
    habits: false,
    notes: false,
  });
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
        {OPTIONS.map((o) => (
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