import { ScrollView, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { timeLabel } from "../../../constants/times";
import { formatDayMonthYear } from "../../../utils/date";
import { toHHmm } from "../../../utils/time";
import { useGlucoseRecord } from "../../glucose/hooks/useGlucoseRecords";

export function MeasurementDetailsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { record, loading, error } = useGlucoseRecord(id);

  const backToLog = () => (router.canGoBack() ? router.back() : router.replace("/measurements"));

  return (
    <MainScreen active="my-data">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <View className="flex-row items-start gap-3">
          <BackButton fallback="/measurements" />
          <Text className="mt-1.5 flex-1 font-tajawal-bold text-[26px] leading-[34px] text-text-primary">
            تفاصيل القياس
          </Text>
        </View>

        {error ? (
          <View className="mt-8 gap-3">
            <Text className="font-tajawal text-base leading-[22px] text-text-secondary">
              تعذر تحميل تفاصيل القياس. تحقق من اتصالك وحاول مجددًا.
            </Text>
            <Button title="العودة إلى سجل القياسات" onPress={backToLog} />
          </View>
        ) : !loading && !record ? (
          <View className="mt-8 gap-3">
            <Text className="font-tajawal text-base leading-[22px] text-text-secondary">
              لم نجد هذه القراءة. ربما لم تعد محفوظة.
            </Text>
            <Button title="العودة إلى سجل القياسات" onPress={backToLog} />
          </View>
        ) : record ? (
          <View className="mt-8 gap-3">
            <View className="gap-1.5 rounded-2xl bg-surface-soft px-4 py-3.5">
              <Text className="font-tajawal-bold text-base leading-[22px] text-text-primary">قراءة السكر</Text>
              <Text className="font-tajawal-bold text-4xl leading-[50px] text-action">
                {`${record.value} ${record.unit}`}
              </Text>
              <Text className="font-tajawal text-[15px] leading-[21px] text-text-secondary">
                {`${formatDayMonthYear(record.measuredAt)} · ${timeLabel(toHHmm(record.measuredAt))}`}
              </Text>
            </View>

            <View className="gap-1.5 rounded-2xl bg-white px-4 py-3.5">
              <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">سياق القراءة</Text>
              <Text className="font-tajawal text-base leading-[22px] text-text-primary">
                {record.context ?? "لم تضف سياقًا"}
              </Text>
              <Text className="font-tajawal text-sm leading-5 text-text-secondary">
                المصدر: إدخال يدوي من جهاز القياس
              </Text>
            </View>

            <Text className="font-tajawal text-sm leading-5 text-text-secondary">
              وصف للسجل فقط، دون تفسير طبي أو توصيات علاجية.
            </Text>

            <Button title="العودة إلى سجل القياسات" onPress={backToLog} />
            <Button
              variant="secondary"
              title="تسجيل قراءة أخرى"
              onPress={() =>
                router.push({ pathname: "/log-glucose", params: { returnTo: "/measurements" } })
              }
            />
          </View>
        ) : null}
      </ScrollView>
    </MainScreen>
  );
}
