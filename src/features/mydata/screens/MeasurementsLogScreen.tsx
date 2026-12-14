import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { formatDayMonth, formatRange, todayKey } from "../../../utils/date";
import { readingsText } from "../../../utils/plural";
import { useGlucoseRecords } from "../../glucose/hooks/useGlucoseRecords";
import { ReadingRow } from "../components/ReadingRow";

export function MeasurementsLogScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { records, loading, error } = useGlucoseRecords(7);
  const [onlyToday, setOnlyToday] = useState(false);

  const today = new Date();
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 6);
  const shown = onlyToday ? records.filter((r) => todayKey(r.measuredAt) === todayKey()) : records;
  const isEmpty = !loading && !error && shown.length === 0;

  const contexts = shown.map((r) => r.context);
  const sharedContext =
    shown.length > 0 && contexts[0] && contexts.every((c) => c === contexts[0]) ? contexts[0] : null;

  const logReading = () =>
    router.push({ pathname: "/log-glucose", params: { returnTo: "/measurements" } });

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
          <BackButton fallback="/my-data" />
          <Text className="mt-1.5 flex-1 font-tajawal-bold text-[26px] leading-[34px] text-text-primary">
            {isEmpty ? "لا توجد قياسات" : "سجل القياسات"}
          </Text>
        </View>

        {error ? (
          <View className="mt-8 gap-3">
            <Text className="font-tajawal text-base leading-[22px] text-text-secondary">
              تعذر تحميل سجل القياسات. تحقق من اتصالك وحاول مجددًا.
            </Text>
            <Button title="العودة إلى بياناتي" onPress={() => router.replace("/my-data")} />
          </View>
        ) : isEmpty ? (
          <View className="mt-8 gap-3">
            <View className="h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
              <Ionicons name="heart-outline" size={24} color="#173a63" />
              <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
                {onlyToday ? "لا توجد قياسات اليوم" : "لا توجد قياسات سابقة"}
              </Text>
              <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">
                {`اليوم، ${formatDayMonth(today)}. أضف قراءتك الأولى.`}
              </Text>
            </View>
            <Button title="تسجيل قراءة السكر" onPress={logReading} />
            <Button
              variant="secondary"
              title={onlyToday ? "العودة إلى سجل الأسبوع" : "العودة إلى بياناتي"}
              onPress={() => (onlyToday ? setOnlyToday(false) : router.replace("/my-data"))}
            />
          </View>
        ) : (
          <View className="mt-8">
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">
              {`${onlyToday ? "اليوم" : formatRange(weekStart, today)} · ${readingsText(shown.length)}`}
            </Text>
            <Text className="mt-1.5 font-tajawal text-[13px] leading-[18px] text-text-secondary">
              {sharedContext ? `mg/dL · جميع القراءات ${sharedContext}` : "mg/dL"}
            </Text>

            <View className="mt-1.5 gap-[3px]">
              {shown.map((r) => (
                <ReadingRow
                  key={r.id}
                  record={r}
                  onPress={() =>
                    router.push({ pathname: "/measurement-details", params: { id: r.id } })
                  }
                />
              ))}
            </View>

            <View className="mt-4">
              <Button title="تسجيل قراءة جديدة" onPress={logReading} />
            </View>
            <View className="mt-2">
              <Button
                variant="secondary"
                title={onlyToday ? "عرض سجل الأسبوع" : "عرض قياسات اليوم"}
                onPress={() => setOnlyToday(!onlyToday)}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </MainScreen>
  );
}
