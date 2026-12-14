import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { usePlanFlow } from "../../plan/PlanFlowContext";
import { useProfile } from "../../profile/ProfileContext";
import {
  saveNotificationPreferences,
  type NotificationPreferences,
} from "../../profile/services/profileService";

const ITEMS: { key: keyof NotificationPreferences; title: string }[] = [
  { key: "medication", title: "تذكيرات متابعة الدواء" },
  { key: "glucose", title: "تذكيرات تسجيل السكر" },
  { key: "activity", title: "تذكيرات النشاط والعادات" },
];

export function NotificationSettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const { startEditing, stopEditing } = usePlanFlow();
  const [prefs, setPrefs] = useState<NotificationPreferences>(() => ({
    medication: true,
    glucose: true,
    activity: true,
    ...profile?.notificationPreferences,
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useFocusEffect(
    useCallback(() => {
      stopEditing();
    }, [stopEditing])
  );

  async function save() {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await saveNotificationPreferences(prefs);
      router.replace("/notification-settings-saved");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <MainScreen active="notifications">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title="تفضيلات الإشعارات" fallback="/my-data" />

        <View className="mt-8 gap-3">
          <Text className="font-tajawal text-sm leading-5 text-text-secondary">
            اضغط الفئة لتفعيلها أو إيقافها.
          </Text>
          {profile?.reminderPreference?.enabled === false ? (
            <Text className="font-tajawal text-sm leading-5 text-action">
              التذكيرات متوقفة حاليًا من خطتك. فعّلها من «إدارة أوقات التذكير».
            </Text>
          ) : null}

          {ITEMS.map((item) => {
            const on = prefs[item.key];
            return (
              <Pressable
                key={item.key}
                onPress={() => setPrefs((p) => ({ ...p, [item.key]: !p[item.key] }))}
                accessibilityRole="switch"
                accessibilityState={{ checked: on }}
                className="gap-1.5 rounded-2xl bg-white px-4 py-2.5 active:opacity-80"
              >
                <Text className="font-tajawal-bold text-base leading-[22px] text-text-primary">
                  {item.title}
                </Text>
                <Text
                  className={`font-tajawal text-sm leading-5 ${on ? "text-action" : "text-text-secondary"}`}
                >
                  {on ? "مفعّل" : "متوقف"}
                </Text>
              </Pressable>
            );
          })}

          <Button
            variant="secondary"
            title="تعديل أوقات التذكير"
            onPress={() => {
              startEditing("/notification-settings");
              router.push("/plan-reminders");
            }}
          />
          <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
            الأوقات تخص التذكير فقط، وليست مواعيد علاج مقترحة.
          </Text>

          {error ? <Text className="font-tajawal text-sm text-danger">{error}</Text> : null}
          <Button title="حفظ التفضيلات" onPress={save} loading={saving} />
          <Button variant="secondary" title="إلغاء دون حفظ" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
