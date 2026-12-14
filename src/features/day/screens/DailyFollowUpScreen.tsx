import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { MainScreen } from "../../../components/ui/MainScreen";
import { timeLabel } from "../../../constants/times";
import { useTodayLifestyle } from "../../activity/hooks/useTodayLifestyle";
import { useTodayGlucose } from "../../glucose/hooks/useTodayGlucose";
import { useMedications } from "../../medications/hooks/useMedications";
import { useTodayMedicationLogs } from "../../medications/hooks/useTodayMedicationLogs";
import { isMedicationStepDone, summarizeToday } from "../../medications/status";
import { useTodayNote } from "../../notes/hooks/useTodayNote";
import { useProfile } from "../../profile/ProfileContext";
import { FollowUpTaskRow } from "../components/FollowUpTaskRow";
import { ProgressCard } from "../components/ProgressCard";

type Row = { key: string; title: string; detail: string; done: boolean; onPress: () => void };

export function DailyFollowUpScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const { medications } = useMedications();
  const { latest } = useTodayMedicationLogs();
  const { count: glucoseCount } = useTodayGlucose();
  const { activity, habits } = useTodayLifestyle();
  const { note } = useTodayNote();
  const prefs = profile?.followUpPreferences;

  const medicationTimes = medications.flatMap((m) => m.reminderTimes).sort();
  const medicationStatus = summarizeToday(medications, latest);

  const rows: Row[] = [];
  if (prefs?.glucose) {
    rows.push({
      key: "glucose",
      title: "تسجيل قراءة السكر",
      detail: glucoseCount > 0 ? "تم حفظ القراءة اليوم" : "لم تُسجّل بعد · أضفها عندما يناسبك",
      done: glucoseCount > 0,
      onPress: () => router.push("/log-glucose"),
    });
  }
  if (prefs?.medication && medications.length > 0) {
    rows.push({
      key: "medication",
      title: medications.length === 1 ? `متابعة ${medications[0].name}` : "متابعة أدويتك",
      detail: medicationTimes.length
        ? `تذكيري: ${timeLabel(medicationTimes[0])} · ${medicationStatus}`
        : `دون وقت تذكير · ${medicationStatus}`,
      done: isMedicationStepDone(medications, latest),
      onPress: () => router.push("/medication-follow-up"),
    });
  }
  if (prefs?.activity) {
    const extra = activity
      ? [activity.minutes ? `${activity.minutes} دقيقة` : null, activity.details]
          .filter(Boolean)
          .join(" ")
      : "";
    rows.push({
      key: "activity",
      title: "نشاطي اليوم",
      detail: activity
        ? ["تم التسجيل", extra].filter(Boolean).join(" · ")
        : "لم يُسجّل بعد · أضفه عندما يناسبك",
      done: !!activity,
      onPress: () => router.push("/log-activity"),
    });
  }
  if (prefs?.habits) {
    rows.push({
      key: "habits",
      title: "عادتي اليومية",
      detail: habits
        ? ["تم التسجيل", habits.details].filter(Boolean).join(" · ")
        : "لم يُسجّل بعد · أضفه عندما يناسبك",
      done: !!habits,
      onPress: () => router.push("/log-activity"),
    });
  }

  const total = rows.length;
  const done = rows.filter((r) => r.done).length;
  const complete = total > 0 && done === total;

  return (
    <MainScreen>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <View className="flex-row items-start gap-[18px]">
          <BackButton fallback="/my-day" />
          <Text className="mt-2 flex-1 font-tajawal-bold text-[32px] leading-[45px] text-text-primary">
            {complete ? "خطواتك مسجّلة" : "متابعة اليوم"}
          </Text>
        </View>
        <Text className="mt-[3px] font-tajawal text-sm text-text-secondary">
          {complete ? "شكرًا لاهتمامك بيومك، على طريقتك" : "خطوات بسيطة، وبالوتيرة التي تناسبك"}
        </Text>

        <View className="mt-[26px]">
          <ProgressCard
            title={complete ? "متابعة اليوم" : "خطواتك اليوم"}
            value={total === 0 ? "اختر ما تودّ متابعته من خطتك" : `${done} من ${total} خطوات مسجّلة`}
            fraction={total === 0 ? 0 : done / total}
          />
        </View>

        {total === 0 ? (
          <Pressable
            onPress={() => router.push("/plan-preferences")}
            className="mt-4 rounded-2xl border border-border bg-white px-5 py-4 active:opacity-80"
          >
            <Text className="font-tajawal-medium text-[17px] leading-6 text-text-primary">
              لم تختر خطوات للمتابعة بعد
            </Text>
            <Text className="mt-1 font-tajawal text-sm leading-5 text-action">
              اختر ما يناسبك من تفضيلات المتابعة
            </Text>
          </Pressable>
        ) : (
          <View className="mt-4 gap-2.5">
            {rows.map((r) => (
              <FollowUpTaskRow
                key={r.key}
                title={r.title}
                detail={r.detail}
                done={r.done}
                onPress={r.onPress}
              />
            ))}
          </View>
        )}

        <Pressable
          onPress={() => router.push("/daily-notes")}
          className="mt-6 h-11 justify-center active:opacity-60"
        >
          <Text className="font-tajawal-bold text-base text-action">
            {note ? "عدّل ملاحظة يومك" : "أضف ملاحظة ليومك (اختياري)"}
          </Text>
        </Pressable>
      </ScrollView>
    </MainScreen>
  );
}
