import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { ConfirmationCard } from "../../../components/ui/ConfirmationCard";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { timeLabel } from "../../../constants/times";
import { useMedications } from "../../medications/hooks/useMedications";
import { useProfile } from "../../profile/ProfileContext";
import { useReminders } from "../../reminders/hooks/useReminders";

export function NotificationSettingsSavedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const { medications } = useMedications();
  const { reminders } = useReminders();

  const prefs = { medication: true, glucose: true, activity: true, ...profile?.notificationPreferences };

  const timesText = (times: string[]) =>
    times.length > 0
      ? Array.from(new Set(times))
          .sort()
          .map(timeLabel)
          .join("، ")
      : "دون وقت محدد";

  const cards = [
    {
      title: "الدواء",
      on: prefs.medication,
      times: timesText(medications.flatMap((m) => m.reminderTimes)),
    },
    {
      title: "السكر",
      on: prefs.glucose,
      times: timesText(reminders.filter((r) => r.category === "glucose").map((r) => r.time)),
    },
    {
      title: "النشاط والعادات",
      on: prefs.activity,
      times: timesText(
        reminders
          .filter((r) => r.category === "activity" || r.category === "habits")
          .map((r) => r.time)
      ),
    },
  ];

  return (
    <MainScreen active="notifications">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title="حُفظت تفضيلات التذكير" fallback="/my-data" />

        <View className="mt-8 gap-3">
          <ConfirmationCard title="حُفظت تفضيلات التذكير" body="ستظهر التذكيرات وفق ما اخترته." />

          {cards.map((c) => (
            <View key={c.title} className="gap-1.5 rounded-2xl bg-white px-4 py-2.5">
              <Text className="font-tajawal-bold text-base leading-[22px] text-text-primary">
                {c.title}
              </Text>
              <Text
                className={`font-tajawal text-sm leading-5 ${c.on ? "text-action" : "text-text-secondary"}`}
              >
                {c.on ? "مفعّل" : "متوقف"}
              </Text>
              <Text className="font-tajawal text-sm leading-5 text-text-secondary">{c.times}</Text>
            </View>
          ))}

          <Button title="العودة إلى الإشعارات" onPress={() => router.replace("/notifications")} />
          <Button
            variant="secondary"
            title="مراجعة التفضيلات"
            onPress={() => router.replace("/notification-settings")}
          />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
