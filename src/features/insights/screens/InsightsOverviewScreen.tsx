import { useState } from "react";
import { Pressable, Text } from "react-native";
import { useRouter } from "expo-router";
import { daysWord, readingsText } from "../../../utils/plural";
import { glucoseAxisMax } from "../compute";
import { BarChart } from "../components/BarChart";
import { InsightsFrame } from "../components/InsightsFrame";
import { InsufficientBlock } from "../components/InsufficientBlock";
import { usePeriodData } from "../hooks/usePeriodData";
import { completedRange, Period } from "../ranges";

export function InsightsOverviewScreen() {
  const router = useRouter();
  const [period, setPeriod] = useState<Period>("week");
  const range = completedRange(period);
  const { summary, loading } = usePeriodData(range);
  const days = range.days.length;
  const hasData =
    !!summary &&
    (summary.glucose.count > 0 ||
      summary.medication.hasAny ||
      summary.activity.activeDays > 0 ||
      summary.habits.days > 0);
  const open = (pathname: "/insights-glucose" | "/insights-medication" | "/insights-activity") =>
    router.push({ pathname: pathname as "/insights", params: { period } });

  return (
    <InsightsFrame
      title={period === "week" ? "الرؤى الأسبوعية" : "الرؤى الشهرية"}
      fallback="/my-day"
      period={period}
      onPeriodChange={setPeriod}
      rangeLabel={range.label}
    >
      {loading ? null : !hasData || !summary ? (
        <InsufficientBlock
          body={
            period === "week"
              ? "ستظهر الرؤى بعد أن تكمل أسبوعًا من التسجيل."
              : "ستظهر الرؤى الشهرية بعد بضعة أيام من التسجيل."
          }
        />
      ) : (
        <>
          <Pressable onPress={() => open("/insights-glucose")} className="gap-1.5 rounded-2xl bg-surface-soft px-4 py-3 active:opacity-90">
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{"السكر المسجّل  ‹"}</Text>
            {summary.glucose.count > 0 ? (
              <>
                <Text className="font-tajawal-bold text-[30px] leading-[42px] text-action">
                  {`${summary.glucose.average} mg/dL`}
                </Text>
                <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
                  {`${readingsText(summary.glucose.count)} · المتوسط الحسابي`}
                </Text>
                <BarChart
                  gap={period === "week" ? 7 : 3}
                  max={glucoseAxisMax(summary.glucose.max)}
                  bars={summary.glucose.perDay.map((d, i) => ({
                    label: String(range.days[i].getDate()),
                    value: d?.value ?? null,
                  }))}
                />
              </>
            ) : (
              <Text className="font-tajawal text-sm leading-5 text-text-secondary">لا توجد قراءات في هذه الفترة.</Text>
            )}
          </Pressable>

          <Pressable onPress={() => open("/insights-medication")} className="gap-1.5 rounded-2xl bg-white px-4 py-3 active:opacity-90">
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{"متابعة الدواء  ‹"}</Text>
            <Text className="font-tajawal text-sm leading-5 text-text-secondary">
              {summary.medication.hasAny
                ? `${summary.medication.taken} من ${days} ${daysWord(days)}: تم الأخذ`
                : "لا توجد سجلات دواء في هذه الفترة."}
            </Text>
          </Pressable>

          <Pressable onPress={() => open("/insights-activity")} className="gap-1.5 rounded-2xl bg-white px-4 py-3 active:opacity-90">
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{"النشاط والعادات  ‹"}</Text>
            <Text className="font-tajawal text-sm leading-5 text-text-secondary">
              {summary.activity.activeDays > 0 || summary.habits.days > 0
                ? `${summary.activity.totalMinutes} دقيقة نشاط · العادات ${summary.habits.days} من ${days}`
                : "لا يوجد نشاط أو عادات مسجّلة في هذه الفترة."}
            </Text>
          </Pressable>

          {period === "week" ? (
            <Pressable onPress={() => router.push("/insights-current" as "/insights")} className="active:opacity-60">
              <Text className="font-tajawal-bold text-sm leading-5 text-action">{"الأسبوع الحالي · البيانات غير كافية  ‹"}</Text>
            </Pressable>
          ) : null}
          <Text className="font-tajawal text-xs leading-[17px] text-text-secondary">ملخص وصفي للسجلات فقط، لا تقييم طبي.</Text>
        </>
      )}
    </InsightsFrame>
  );
}