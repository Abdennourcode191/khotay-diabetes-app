import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OnboardingStepLayout } from "../../onboarding/components/OnboardingStepLayout";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { Button } from "../../../components/ui/Button";
import { timeLabel } from "../../../constants/times";
import { useProfile } from "../../profile/ProfileContext";
import { ReminderToggleCard } from "../../reminders/components/ReminderToggleCard";
import { ReminderSheet } from "../../reminders/components/ReminderSheet";
import {
  categoryTitle,
  REMINDER_CATEGORIES,
  ReminderCategory,
} from "../../reminders/categories";
import { useReminders } from "../../reminders/hooks/useReminders";
import {
  addReminder,
  deleteReminder,
  saveRemindersEnabled,
} from "../../reminders/services/reminderService";
import { requestNotificationPermission } from "../../reminders/notifications";
import { usePlanNext } from "../hooks/usePlanNext";

export function PlanRemindersScreen() {
  const goNext = usePlanNext();
  const { profile } = useProfile();
  const { reminders } = useReminders();
  const [enabled, setEnabled] = useState(profile?.reminderPreference?.enabled ?? true);
  const [category, setCategory] = useState<ReminderCategory>("glucose");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function proceed(save: boolean) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      if (save) {
        if (enabled) await requestNotificationPermission();
        await saveRemindersEnabled(enabled);
      }
      goNext("/plan-review");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setError("");
    try {
      await deleteReminder(id);
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    }
  }

  return (
    <>
      <OnboardingStepLayout
        step={5}
        label="إعداد خطتك"
        titleSize={enabled ? "md" : "lg"}
        linkTone="primary"
        title={enabled ? "تذكيرات على راحتك" : "المتابعة مريحة،\nمع تذكير أو بدونه"}
        subtitle={
          enabled
            ? "اختر ما تحب أن تتذكّره، وفي الوقت الذي تختاره بنفسك."
            : "يمكنك تفعيل التذكيرات لاحقًا. تبقى معلومات خطتك محفوظة."
        }
        primaryLabel={enabled ? "حفظ التذكيرات" : "المتابعة دون تذكيرات"}
        onPrimary={() => proceed(true)}
        primaryLoading={saving}
        secondaryLabel={enabled ? "المتابعة دون تذكيرات" : "إعداد تذكير الآن"}
        onSecondary={() => (enabled ? proceed(false) : setEnabled(true))}
        error={error}
      >
        <ReminderToggleCard enabled={enabled} onToggle={() => setEnabled(!enabled)} />

        {enabled ? (
          <>
            <Text className="mt-6 font-tajawal-medium text-sm text-text-primary">أريد تذكيرًا بمتابعة:</Text>
            <View className="mt-3 flex-row gap-[11px]">
              {REMINDER_CATEGORIES.map((c) => {
                const selected = category === c.value;
                return (
                  <Pressable
                    key={c.value}
                    onPress={() => setCategory(c.value)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    className={`h-11 flex-1 items-center justify-center rounded-xl border ${
                      selected ? "border-action bg-surface-soft" : "border-border bg-white"
                    }`}
                  >
                    <Text
                      className={`text-[15px] text-text-primary ${
                        selected ? "font-tajawal-bold" : "font-tajawal"
                      }`}
                    >
                      {c.chip}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {reminders.length > 0 ? (
              <View className="mt-8 gap-3">
                {reminders.map((r) => (
                  <View
                    key={r.id}
                    className="h-[88px] flex-row items-center gap-3.5 rounded-2xl bg-white px-[19px]"
                  >
                    <Ionicons name="notifications-outline" size={24} color="#173a63" />
                    <View className="flex-1">
                      <Text className="font-tajawal-medium text-[17px] leading-6 text-text-primary">
                        {categoryTitle(r.category)}
                      </Text>
                      <Text className="mt-1 font-tajawal text-sm text-text-secondary">
                        {`${timeLabel(r.time)} · من اختيارك`}
                      </Text>
                    </View>
                    <Pressable onPress={() => handleDelete(r.id)} hitSlop={10}>
                      <Text className="font-tajawal-medium text-sm text-danger">حذف</Text>
                    </Pressable>
                  </View>
                ))}
              </View>
            ) : null}

            <View className={reminders.length > 0 ? "mt-6" : "mt-8"}>
              <Button variant="secondary" title="إضافة تذكير" onPress={() => setSheetOpen(true)} />
            </View>
            <Text className="mt-3.5 font-tajawal text-sm text-text-secondary">
              تذكير الدواء يأتي فقط من الوقت الذي أدخلته في صفحة الدواء. لا نضيف مواعيد علاج تلقائيًا.
            </Text>
          </>
        ) : (
          <View className="mt-10 h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
            <Ionicons name="heart-outline" size={24} color="#173a63" />
            <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
              لا توجد تذكيرات مفعّلة
            </Text>
            <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">
              لن نرسل إشعارات متابعة. القرار لك دائمًا.
            </Text>
          </View>
        )}
      </OnboardingStepLayout>

      <ReminderSheet
        visible={sheetOpen}
        categoryTitle={categoryTitle(category)}
        onSave={async (time) => {
          await requestNotificationPermission();
          await addReminder(category, time);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}
