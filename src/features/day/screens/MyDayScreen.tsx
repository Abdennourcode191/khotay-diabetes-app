import { useEffect, useState } from "react";
import { ScrollView, Pressable, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MainScreen } from "../../../components/ui/MainScreen";
import { timeLabel } from "../../../constants/times";
import { formatLongDate } from "../../../utils/date";
import { signOutUser } from "../../auth/services/authService";
import { useTodayLifestyle } from "../../activity/hooks/useTodayLifestyle";
import { useTodayGlucose } from "../../glucose/hooks/useTodayGlucose";
import { useMedications } from "../../medications/hooks/useMedications";
import { useTodayMedicationLogs } from "../../medications/hooks/useTodayMedicationLogs";
import { summarizeToday } from "../../medications/status";
import { useProfile } from "../../profile/ProfileContext";
import { useReminders } from "../../reminders/hooks/useReminders";
import { nextReminder } from "../../reminders/next";
import { ActionCard } from "../components/ActionCard";
import { ProgressCard } from "../components/ProgressCard";
import { useDaySteps } from "../hooks/useDaySteps";

const BANNERS: Record<string, string> = {
  glucose: "✓  تم حفظ القراءة",
  lifestyle: "✓  تم حفظ المتابعة",
  note: "✓  تم حفظ الملاحظة",
};

export function MyDayScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const { medications } = useMedications();
  const { reminders } = useReminders();
  const { total, done } = useDaySteps();
  const { activity: todayActivity, habits: todayHabits } = useTodayLifestyle();
  const lifestyleCount = (todayActivity ? 1 : 0) + (todayHabits ? 1 : 0);
  const lifestyleText =
    lifestyleCount === 2
      ? "تم تسجيل الخطوتين اليوم"
      : lifestyleCount === 1
        ? "تم تسجيل خطوة واحدة اليوم"
        : "سجّل نشاطك وعاداتك اليوم";
  const { saved } = useLocalSearchParams<{ saved?: string }>();
  const [banner, setBanner] = useState("");
  const { latest } = useTodayMedicationLogs();
  const { count: glucoseCount } = useTodayGlucose();

  // A short confirmation after coming back from a logging screen
  useEffect(() => {
    if (!saved) return;
    const kind = saved.split(":")[0];
    const showTimer = setTimeout(
      () => setBanner(BANNERS[kind] ?? ""),
      0
    );
    const hideTimer = setTimeout(() => setBanner(""), 3500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [saved]);

  const now = new Date();
  const greeting = now.getHours() < 12 ? "صباح الخير" : "مساء الخير";
  const firstName = profile?.fullName?.trim().split(/\s+/)[0];
  const planLater = profile?.planStatus !== "done";
  const remindersOn = profile?.reminderPreference?.enabled !== false;
  const upcoming = remindersOn ? nextReminder(reminders, medications, now) : null;

  const medicationTimes = medications.flatMap((m) => m.reminderTimes).sort();
  const statusToday = summarizeToday(medications, latest);
  const medicationDetail = medicationTimes.length
    ? `تذكيري: ${timeLabel(medicationTimes[0])} · ${statusToday}`
    : `دون وقت تذكير · ${statusToday}`;

  return (
    <MainScreen>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 17,
          paddingBottom: 24,
        }}
      >
        <Text className="font-tajawal-bold text-[32px] leading-[45px] text-text-primary">
          {firstName ? `${greeting}، ${firstName}` : greeting}
        </Text>
        <Text className="mt-[3px] font-tajawal text-sm text-text-secondary">{formatLongDate(now)}</Text>

        <View className="mt-[18px] gap-4">
          {banner ? (
            <View className="h-[34px] justify-center rounded-[10px] bg-surface-soft px-3">
              <Text className="font-tajawal-bold text-[15px] text-action">{banner}</Text>
            </View>
          ) : null}

          {planLater ? (
            <ActionCard
              tone="soft"
              minHeight={132}
              title="ابدأ بما يناسب يومك"
              titleClass="font-tajawal-bold text-[20px] leading-7 text-text-primary"
              subtitle="يمكنك التسجيل الآن، وإعداد خطة متابعتك في وقت لاحق."
              subtitleClass="mt-3.5 font-tajawal text-base leading-[22px] text-text-secondary"
              onPress={() => router.push("/doctor-instructions")}
            />
          ) : (
            <ProgressCard
              title="خطواتك اليوم"
              value={total === 0 ? "اختر ما تودّ متابعته من خطتك" : `${done} من ${total} خطوات مسجّلة`}
              fraction={total === 0 ? 0 : done / total}
              onPress={() => router.push("/daily-follow-up")}
            />
          )}

          <ActionCard
            minHeight={84}
            icon={<MaterialCommunityIcons name="water-outline" size={24} color="#173a63" />}
            iconTop={6}
            title="سجّل قراءة السكر"
            subtitle={glucoseCount > 0
              ? `تم تسجيل ${glucoseCount} ${glucoseCount === 1 ? "قراءة" : "قراءات"} اليوم`
              : "إضافة سريعة، في الوقت المناسب لك"}
            onPress={() => router.push("/log-glucose")}
          />

          {medications.length > 0 ? (
            <ActionCard
              minHeight={126}
              icon={<MaterialCommunityIcons name="pill" size={24} color="#173a63" />}
              title={medications.length === 1 ? medications[0].name : `${medications.length} أدوية`}
              subtitle="الجدول كما أدخلته من وصفتي"
              subtitleClass="mt-2 font-tajawal text-[15px] leading-[21px] text-text-secondary"
              detail={medicationDetail}
              onPress={() => router.push("/medication-follow-up")}
            />
          ) : planLater ? (
            <ActionCard
              minHeight={126}
              title="خطتك، عندما تكون جاهزًا"
              subtitle="أضف معلومات طبيبك وأدويتك يدويًا، أو تابع يومك دونها الآن."
              subtitleClass="mt-3 font-tajawal text-base leading-[22px] text-text-secondary"
              onPress={() => router.push("/doctor-instructions")}
            />
          ) : null}

          <ActionCard
            tone="soft"
            compact
            minHeight={72}
            icon={<MaterialCommunityIcons name="pulse" size={24} color="#173a63" />}
            iconTop={14}
            title="النشاط والعادات"
            titleClass="font-tajawal-bold text-[17px] leading-6 text-text-primary"
            subtitle={lifestyleText}
            subtitleClass="mt-1 font-tajawal text-sm leading-5 text-text-secondary"
            onPress={() => router.push("/log-activity")}
          />

          {upcoming ? (
            <ActionCard
              compact
              minHeight={64}
              icon={<Ionicons name="notifications-outline" size={24} color="#173a63" />}
              iconTop={10}
              title={`تذكيرك القادم · ${timeLabel(upcoming.time)}`}
              titleClass="font-tajawal-medium text-base leading-[22px] text-text-primary"
              subtitle={`${upcoming.label} · وقت اخترته أنت`}
              subtitleClass="mt-1 font-tajawal text-sm leading-5 text-text-secondary"
            />
          ) : (
            <View className="min-h-16 justify-center rounded-2xl border border-border bg-white px-5">
              <Text className="font-tajawal-medium text-base text-text-secondary">لا توجد تذكيرات مفعّلة</Text>
            </View>
          )}
        </View>

        <Pressable
          onPress={() => router.push("/daily-notes")}
          className="mt-1 h-11 justify-center active:opacity-60"
        >
          <Text className="font-tajawal-bold text-base text-action">ملاحظة سريعة</Text>
        </Pressable>

        {/* TEMPORARY: the real sign-out will live in Settings */}
        <Pressable onPress={() => signOutUser()} className="mt-4 items-center active:opacity-60">
          <Text className="font-tajawal text-sm text-text-secondary">تسجيل الخروج (مؤقت)</Text>
        </Pressable>
      </ScrollView>
    </MainScreen>
  );
}
