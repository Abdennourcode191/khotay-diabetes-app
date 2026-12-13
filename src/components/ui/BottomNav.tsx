import { ComponentProps } from "react";
import { Pressable, Text, View } from "react-native";
import { Href, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
    <View className="border-t border-line bg-white" style={{ paddingBottom: insets.bottom }}>
      <View className="h-[76px] flex-row">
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
              className={`flex-1 items-center pt-3 ${isActive ? "bg-soft" : ""}`}
            >
              <Ionicons name={tab.icon} size={24} color={isActive ? "#2563eb" : "#536b87"} />
              <Text
                className={`mt-[7px] text-sm ${
                  isActive ? "font-tajawal-bold text-primary" : "font-tajawal text-muted"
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
