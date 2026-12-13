import { useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button } from "../../../components/ui/Button";
import { daysWord } from "../../../utils/plural";
import { DayStrip } from "../components/DayStrip";
import { InsightsFrame } from "../components/InsightsFrame";
import { usePeriodData } from "../hooks/usePeriodData";
import { completedRange, Period } from "../ranges";

const COLORS = { taken: "#2563eb", skipped: "#a9c8f0", none: "#d3dfee" } as const;

export function InsightsMedicationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ period?: string }>();
  const [period, setPeriod] = useState<Period>(params.period === "month" ? "month" : "week");
  const range = completedRange(period);
  const { summary, loading } = usePeriodData(range);
  const m = summary?.medication;
  const days = range.days.length;
  const back = () => (router.canGoBack() ? router.back() : router.replace("/insights"));

  return (
    <InsightsFrame title={period === "week" ? "متابعة الدواء أسبوعيًا" : "متابعة الدواء شهريًا"} period={period} onPeriodChange={setPeriod} rangeLabel={range.label}>
      {loading ? null : !m || !m.hasAny ? (
        <>
          <Text className="font-tajawal text-base leading-[22px] text-muted">لا توجد سجلات دواء في هذه الفترة.</Text>
          <Button title="فتح متابعة الدواء الحالية" onPress={() => router.push("/medication-follow-up")} />
          <Button variant="secondary" title="العودة إلى الملخص" onPress={back} />
        </>
      ) : (
        <>
          <View className="gap-1.5 rounded-2xl bg-soft px-4 py-3">
            <Text className="font-tajawal-bold text-[32px] leading-[45px] text-primary">{`${m.taken} / ${days} ${daysWord(days)}`}</Text>
            <Text className="font-tajawal-bold text-[17px] leading-6 text-ink">تم تسجيل أخذ الدواء</Text>
            <Text className="font-tajawal text-sm leading-5 text-muted">{`${m.skipped} ${daysWord(m.skipped)}: لم يؤخذ · ${m.none} ${daysWord(m.none)}: بلا تسجيل`}</Text>
            <DayStrip colors={m.statuses.map((s) => COLORS[s])} height={30} />
            <Text className="font-tajawal text-xs leading-[17px] text-muted">أزرق: تم الأخذ · فاتح: لم يؤخذ · رمادي: بلا تسجيل</Text>
          </View>
          <View className="gap-1.5 rounded-2xl bg-white px-4 py-3">
            <Text className="font-tajawal-bold text-lg leading-[25px] text-ink">التأجيل ليس أخذًا للدواء</Text>
            <Text className="font-tajawal text-sm leading-5 text-muted">لا يدخل التأجيل في عدد الأيام المسجّلة كـ«تم الأخذ».</Text>
          </View>
          <Text className="font-tajawal text-[13px] leading-[18px] text-muted">ملخص هذه الفترة مستقل عن متابعة اليوم.</Text>
          <Button title="فتح متابعة الدواء الحالية" onPress={() => router.push("/medication-follow-up")} />
          <Button variant="secondary" title="العودة إلى الملخص" onPress={back} />
        </>
      )}
    </InsightsFrame>
  );
}