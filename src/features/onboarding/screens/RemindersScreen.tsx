import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OnboardingStepLayout } from "../components/OnboardingStepLayout";
import { OptionSheet } from "../components/OptionSheet";
import { Toggle } from "../../../components/ui/Toggle";
import { SAVE_ERROR_MESSAGE, saveStep } from "../services/onboardingService";
import { useRouter } from "expo-router";
import { REMINDER_TIMES as TIMES } from "../../../constants/times";
import { requestNotificationPermission } from "../../reminders/notifications";

export function RemindersScreen() {
  const router = useRouter();
  const [enabled, setEnabled] = useState(true);
  const [time, setTime] = useState("20:00");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const timeLabel = TIMES.find((t) => t.value === time)?.label;

  async function next(withAnswers: boolean) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      if (withAnswers && enabled) await requestNotificationPermission();
      await saveStep(
        "privacy",
        withAnswers ? { reminderPreference: { enabled, time: enabled ? time : null } } : {}
      );
      router.push("/privacy");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <OnboardingStepLayout
        step={4}
        title={"تذكير لطيف،\nبلا ضغط."}
        subtitle="هل يفيدك تذكير يومي لطيف؟ اختر الوقت، أو تابع دون تذكيرات."
        primaryLabel="حفظ التفضيل"
        onPrimary={() => next(true)}
        primaryLoading={saving}
        secondaryLabel="ليس الآن"
        onSecondary={() => next(false)}
        error={error}
      >
        <Pressable
          onPress={() => setEnabled(!enabled)}
          accessibilityRole="switch"
          accessibilityState={{ checked: enabled }}
          className="mt-2 h-20 flex-row items-center gap-3.5 rounded-[20px] bg-surface-soft px-[18px]"
        >
          <Ionicons name="notifications-outline" size={28} color="#173a63" />
          <View className="flex-1">
            <Text className="font-tajawal-medium text-[17px] leading-6 text-text-primary">متابعة يومية</Text>
            <Text className="mt-px font-tajawal text-sm text-text-secondary">تذكير واحد بلطف</Text>
          </View>
          <Toggle value={enabled} />
        </Pressable>

        <View className={enabled ? "" : "opacity-40"} pointerEvents={enabled ? "auto" : "none"}>
          <Text className="mt-[34px] font-tajawal-medium text-sm text-text-primary">الوقت المناسب لك</Text>
          <Pressable
            onPress={() => setSheetOpen(true)}
            className="mt-3 h-[72px] flex-row items-center justify-between rounded-2xl border border-border bg-white pe-[17px] ps-[21px]"
          >
            <Text className="font-tajawal-medium text-[28px] leading-[39px] text-text-primary">
              {timeLabel}
            </Text>
            <Ionicons name="chevron-down" size={24} color="#4d657c" />
          </Pressable>
          <Text className="mt-5 font-tajawal text-sm text-text-secondary">
            حسب توقيتك المحلي. يمكنك تغييره لاحقًا.
          </Text>
        </View>

        <View className="mt-[39px] flex-row items-start gap-3">
          <Ionicons name="shield-checkmark-outline" size={24} color="#4d657c" />
          <Text className="flex-1 font-tajawal text-sm leading-[19.6px] text-text-secondary">
            {"سنطلب إذن الإشعارات فقط\nعندما تكون مستعدًا لتفعيلها."}
          </Text>
        </View>
      </OnboardingStepLayout>

      <OptionSheet
        visible={sheetOpen}
        title="وقت يناسب يومك"
        options={TIMES}
        onSelect={(value) => {
          setTime(value);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}