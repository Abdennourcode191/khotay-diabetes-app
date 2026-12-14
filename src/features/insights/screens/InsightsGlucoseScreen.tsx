import { useState } from "react";
import { Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button } from "../../../components/ui/Button";
import { timeLabel } from "../../../constants/times";
import { toHHmm } from "../../../utils/time";
import { daysText, readingsText } from "../../../utils/plural";
import { glucoseAxisMax } from "../compute";
import { BarChart } from "../components/BarChart";
import { InsightsFrame } from "../components/InsightsFrame";
import { usePeriodData } from "../hooks/usePeriodData";
import { completedRange, Period } from "../ranges";

export function InsightsGlucoseScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ period?: string }>();
  const [period, setPeriod] = useState<Period>(params.period === "month" ? "month" : "week");
  const range = completedRange(period);
  const { summary, loading } = usePeriodData(range);
  const g = summary?.glucose;
  const days = range.days.length;
  const back = () => (router.canGoBack() ? router.back() : router.replace("/insights"));

  return (
    <InsightsFrame title={period === "week" ? "السكر خلال الأسبوع" : "السكر خلال الشهر"} period={period} onPeriodChange={setPeriod} rangeLabel={range.label}>
      {loading ? null : !g || g.count === 0 ? (
        <>
          <Text className="font-tajawal text-base leading-[22px] text-text-secondary">لا توجد قراءات في هذه الفترة.</Text>
          <Button title="تسجيل قراءة جديدة" onPress={() => router.push("/log-glucose")} />
          <Button variant="secondary" title="العودة إلى الملخص" onPress={back} />
        </>
      ) : (
        <>
          <View className="gap-1.5 rounded-2xl bg-surface-soft px-4 py-2.5">
            <Text className="font-tajawal-bold text-[21px] leading-[29px] text-text-primary">{`متوسط القراءات: ${g.average} mg/dL`}</Text>
            <Text className="font-tajawal text-sm leading-5 text-text-secondary">{`${readingsText(g.count)} خلال ${daysText(days)}`}</Text>
            <BarChart
              gap={period === "week" ? 7 : 3}
              max={glucoseAxisMax(g.max)}
              bars={g.perDay.map((d, i) => ({
                label: String(range.days[i].getDate()),
                value: d?.value ?? null,
                onPress: d ? () => router.push({ pathname: "/measurement-details", params: { id: d.recordId } }) : undefined,
              }))}
            />
            <Text className="font-tajawal text-xs leading-[17px] text-text-secondary">اضغط أي عمود لفتح القراءة.</Text>
          </View>
          <View className="gap-1.5 rounded-2xl bg-white px-4 py-2.5">
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{`أقل قيمة مسجّلة: ${g.min} mg/dL`}</Text>
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{`أعلى قيمة مسجّلة: ${g.max} mg/dL`}</Text>
            {g.latest?.context ? (
              <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
                {`السياق: ${g.latest.context}، ${timeLabel(toHHmm(g.latest.measuredAt))}`}
              </Text>
            ) : null}
          </View>
          <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
            الارتفاع النسبي للأعمدة يصف القيم فقط؛ لا توجد حدود علاجية أو استنتاجات طبية.
          </Text>
          <Button title="سجل الأسبوع الأخير" onPress={() => router.push("/measurements")} />
          <Button variant="secondary" title="تسجيل قراءة جديدة" onPress={() => router.push("/log-glucose")} />
        </>
      )}
    </InsightsFrame>
  );
}