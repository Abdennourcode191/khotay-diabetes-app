import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { daysText } from "../../../utils/plural";
import { InsufficientBlock } from "../components/InsufficientBlock";
import { usePeriodData } from "../hooks/usePeriodData";
import { currentWeekRange } from "../ranges";

export function InsightsCurrentScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const range = currentWeekRange();
  const { summary } = usePeriodData(range);
  const recorded = summary?.recordedDays ?? 0;

  return (
    <MainScreen active="insights">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title="بيانات غير كافية" fallback="/insights" />
        <View className="mt-8 gap-3">
          <Text className="font-tajawal-bold text-base leading-[22px] text-text-primary">{range.label}</Text>
          <InsufficientBlock
            body={
              recorded > 0
                ? `سجّلت ${daysText(recorded)} حتى الآن. سيكتمل ملخص الأسبوع عند انتهائه.`
                : "بدأ الأسبوع للتو. تابع التسجيل لتكوين ملخص."
            }
            third={{ label: "عرض آخر أسبوع مكتمل", onPress: () => router.replace("/insights") }}
          />
        </View>
      </ScrollView>
    </MainScreen>
  );
}