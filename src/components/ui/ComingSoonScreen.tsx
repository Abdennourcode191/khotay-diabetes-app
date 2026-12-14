import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TabKey } from "./BottomNav";
import { MainScreen } from "./MainScreen";

// A temporary page for the tabs whose screens are not built yet
export function ComingSoonScreen({ tab, title }: { tab: TabKey; title: string }) {
  const insets = useSafeAreaInsets();

  return (
    <MainScreen active={tab}>
      <View className="flex-1 px-7" style={{ paddingTop: insets.top + 17 }}>
        <Text className="font-tajawal-bold text-[32px] leading-[45px] text-text-primary">{title}</Text>
        <View className="mt-10 h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
          <Ionicons name="heart-outline" size={24} color="#173a63" />
          <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
            قريبًا
          </Text>
          <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">
            هذه الشاشة قيد البناء.
          </Text>
        </View>
      </View>
    </MainScreen>
  );
}
