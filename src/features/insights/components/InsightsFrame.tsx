import { ReactNode } from "react";
import { ScrollView, Text, View } from "react-native";
import { Href } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import type { Period } from "../ranges";
import { PeriodToggle } from "./PeriodToggle";

type Props = {
  title: string;
  small?: boolean;
  fallback?: Href;
  period: Period;
  onPeriodChange: (p: Period) => void;
  rangeLabel: string;
  children: ReactNode;
};

export function InsightsFrame({
  title,
  small,
  fallback = "/insights",
  period,
  onPeriodChange,
  rangeLabel,
  children,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <MainScreen active="insights">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title={title} small={small} fallback={fallback} />
        <View className="mt-8 gap-3">
          <PeriodToggle value={period} onChange={onPeriodChange} />
          <Text className="font-tajawal-bold text-sm leading-5 text-text-primary">{rangeLabel}</Text>
          {children}
        </View>
      </ScrollView>
    </MainScreen>
  );
}