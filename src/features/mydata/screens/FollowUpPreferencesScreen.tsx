import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { FollowUpPreferences, NO_FOLLOW_UP } from "../../../constants/followUp";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { useProfile } from "../../profile/ProfileContext";
import { saveFollowUpPreferences } from "../../profile/services/profileService";

const ITEMS: { key: "glucose" | "medication" | "activity" | "habits"; title: string }[] = [
  { key: "glucose", title: "سجل السكر" },
  { key: "medication", title: "متابعة الدواء" },
  { key: "activity", title: "النشاط اليومي" },
  { key: "habits", title: "العادات اليومية" },
];

export function FollowUpPreferencesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const [prefs, setPrefs] = useState<FollowUpPreferences>(() => ({
    ...NO_FOLLOW_UP,
    ...profile?.followUpPreferences,
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await saveFollowUpPreferences(prefs); // the notes choice is part of prefs and stays as it was
      router.replace("/follow-up-preferences-saved");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <MainScreen active="my-data">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title="تفضيلات المتابعة" fallback="/my-data" />

        <View className="mt-8 gap-3">
          <Text className="font-tajawal text-sm leading-5 text-text-secondary">
            اختر تفضيلاتك؛ لا يغيّر ذلك سجلات اليوم.
          </Text>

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

          {error ? <Text className="font-tajawal text-sm text-danger">{error}</Text> : null}
          <Button title="حفظ التفضيلات" onPress={save} loading={saving} />
          <Button variant="secondary" title="إلغاء دون حفظ" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
