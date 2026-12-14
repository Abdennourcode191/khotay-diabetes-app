import { ComponentProps } from "react";
import { Pressable, Text, View } from "react-native";
import { Href, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CardShadow } from "../../constants/theme";

type IconName = ComponentProps<typeof Ionicons>["name"];
export type TabKey = "my-day" | "my-data" | "insights" | "notifications";

// Order matches the design: the first tab sits on the right
const TABS: { key: TabKey; label: string; icon: IconName; href: Href }[] = [
  { key: "my-day", label: "يومي", icon: "sunny-outline", href: "/my-day" },
  { key: "my-data", label: "بياناتي", icon: "stats-chart-outline", href: "/my-data" },
  { key: "insights", label: "الرؤى", icon: "bulb-outline", href: "/insights" },
  { key: "notifications", label: "الإشعارات", icon: "notifications-outline", href: "/notifications" },
];

export function BottomNav({ active }: { active: TabKey }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      className="absolute start-4 end-4 bg-transparent"
      style={{ bottom: insets.bottom + 12 }}
      pointerEvents="box-none"
    >
      <View
        className="h-[76px] flex-row rounded-[24px] border border-border bg-white px-1 py-1"
        style={CardShadow}
      >
        {TABS.map((tab) => {
          const isActive = tab.key === active;
          return (
            <Pressable
              key={tab.key}
              onPress={() => {
                if (!isActive) router.replace(tab.href);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              className={`mx-1 flex-1 items-center justify-center rounded-[18px] ${isActive ? "bg-surface-soft" : ""}`}
            >
              <Ionicons name={tab.icon} size={24} color={isActive ? "#2563eb" : "#4d657c"} />
              <Text
                className={`mt-[7px] text-sm ${
                  isActive ? "font-tajawal-bold text-action" : "font-tajawal text-text-secondary"
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
