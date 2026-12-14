import { useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button } from "../../../components/ui/Button";
import { daysWord } from "../../../utils/plural";
import { activityAxisMax } from "../compute";
import { BarChart } from "../components/BarChart";
import { DayStrip } from "../components/DayStrip";
import { InsightsFrame } from "../components/InsightsFrame";
import { usePeriodData } from "../hooks/usePeriodData";
import { completedRange, Period } from "../ranges";

export function InsightsActivityScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ period?: string }>();
  const [period, setPeriod] = useState<Period>(params.period === "month" ? "month" : "week");
  const range = completedRange(period);
  const { summary, loading } = usePeriodData(range);
  const days = range.days.length;
  const back = () => (router.canGoBack() ? router.back() : router.replace("/insights"));
  const empty = !summary || (summary.activity.activeDays === 0 && summary.habits.days === 0);

  return (
    <InsightsFrame
      title={period === "week" ? "النشاط والعادات أسبوعيًا" : "النشاط والعادات شهريًا"}
      small
      period={period}
      onPeriodChange={setPeriod}
      rangeLabel={range.label}
    >
      {loading ? null : empty || !summary ? (
        <>
          <Text className="font-tajawal text-base leading-[22px] text-text-secondary">لا يوجد نشاط أو عادات مسجّلة في هذه الفترة.</Text>
          <Button title="تسجيل نشاط أو عادة" onPress={() => router.push("/log-activity")} />
          <Button variant="secondary" title="العودة إلى الملخص" onPress={back} />
        </>
      ) : (
        <>
          <View className="gap-1.5 rounded-2xl bg-surface-soft px-4 py-3">
            <Text className="font-tajawal-bold text-[28px] leading-[39px] text-action">{`${summary.activity.totalMinutes} دقيقة نشاط`}</Text>
            <Text className="font-tajawal text-sm leading-5 text-text-secondary">{`نشاط مسجّل في ${summary.activity.activeDays} من ${days} ${daysWord(days)}`}</Text>
            <BarChart
              gap={period === "week" ? 7 : 3}
              max={activityAxisMax(Math.max(0, ...summary.activity.perDay))}
              bars={summary.activity.perDay.map((minutes, i) => ({
                label: String(range.days[i].getDate()),
                value: minutes,
              }))}
            />
            <Text className="font-tajawal text-xs leading-[17px] text-text-secondary">الصفر يعني عدم وجود نشاط مسجّل.</Text>
          </View>
          <View className="gap-1.5 rounded-2xl bg-white px-4 py-2.5">
            <Text className="font-tajawal-bold text-lg leading-[25px] text-text-primary">العادات المسجّلة</Text>
            <Text className="font-tajawal-bold text-xl leading-7 text-action">{`${summary.habits.days} من ${days} ${daysWord(days)}`}</Text>
            <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">غياب التسجيل لا يعني أنك لم تمارس العادة.</Text>
            <DayStrip colors={summary.habits.recorded.map((r) => (r ? "#2563eb" : "#d5e3ed"))} height={18} />
            <Text className="font-tajawal text-xs leading-[17px] text-text-secondary">الأزرق: يوم مسجّل · الرمادي: بلا تسجيل</Text>
          </View>
          <Button title="تسجيل نشاط أو عادة" onPress={() => router.push("/log-activity")} />
          <Button variant="secondary" title="العودة إلى الملخص" onPress={back} />
        </>
      )}
    </InsightsFrame>
  );
}