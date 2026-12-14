import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OnboardingStepLayout } from "../components/OnboardingStepLayout";
import { ChoiceRow } from "../components/ChoiceRow";
import { OptionSheet } from "../components/OptionSheet";
import { useRouter } from "expo-router"
import {
  DiabetesType,
  DiagnosisTimeframe,
  SAVE_ERROR_MESSAGE,
  saveStep,
} from "../services/onboardingService";

const TYPES: { value: DiabetesType; label: string }[] = [
  { value: "type1", label: "النوع الأول" },
  { value: "type2", label: "النوع الثاني" },
  { value: "other", label: "نوع آخر" },
  { value: "unsure", label: "لست متأكدًا" },
];

const TIMEFRAMES: { value: DiagnosisTimeframe; label: string }[] = [
  { value: "last-year", label: "خلال السنة الماضية" },
  { value: "1-5-years", label: "من سنة إلى 5 سنوات" },
  { value: "over-5-years", label: "منذ أكثر من 5 سنوات" },
  { value: "prefer-not", label: "أفضل عدم الإجابة" },
];

export function DiabetesProfileScreen() {
  const router = useRouter();
  const [type, setType] = useState<DiabetesType | null>(null);
  const [timeframe, setTimeframe] = useState<DiagnosisTimeframe>("prefer-not");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const timeframeLabel = TIMEFRAMES.find((t) => t.value === timeframe)?.label;

  async function next(withAnswers: boolean) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await saveStep(
        "preferences",
        withAnswers ? { diabetesProfile: { type, diagnosisTimeframe: timeframe } } : {}
      );
      router.push("/preferences")
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <OnboardingStepLayout
        step={2}
        title={"لنتعرّف قليلًا\nعلى حالتك"}
        subtitle="شارك ما يناسبك فقط، لنساعدك في تخصيص تجربة المتابعة."
        primaryLabel="متابعة"
        onPrimary={() => next(true)}
        primaryLoading={saving}
        secondaryLabel="تخطّي الآن"
        onSecondary={() => next(false)}
        error={error}
      >
        <View className="gap-1.5">
          {TYPES.map((t) => (
            <ChoiceRow
              key={t.value}
              label={t.label}
              selected={type === t.value}
              onPress={() => setType(t.value)}
            />
          ))}
        </View>

        <Text className="mt-6 font-tajawal-medium text-sm text-text-primary">
          متى تم تشخيصك؟ (اختياري)
        </Text>
        <Pressable
          onPress={() => setSheetOpen(true)}
          className="mt-[9px] h-14 flex-row items-center justify-between rounded-[14px] border border-border bg-white px-4"
        >
          <Text
            className={`font-tajawal text-base ${
              timeframe === "prefer-not" ? "text-text-secondary" : "text-text-primary"
            }`}
          >
            {timeframeLabel}
          </Text>
          <Ionicons name="chevron-down" size={24} color="#4d657c" />
        </Pressable>
      </OnboardingStepLayout>

      <OptionSheet
        visible={sheetOpen}
        title="متى تم تشخيصك؟"
        options={TIMEFRAMES}
        onSelect={(value) => {
          setTimeframe(value);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}