import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { formatDayMonthYear, todayKey } from "../../../utils/date";
import { markAllNotificationsRead } from "../services/notificationService";
import { useNotifications } from "../hooks/useNotifications";
import { NotificationItem } from "../components/NotificationItem";
import type { AppNotification } from "../types";

type Filter = "all" | "unread";

export function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { notifications, loading } = useNotifications();
  const [filter, setFilter] = useState<Filter>("all");

  const unread = notifications.filter((n) => !n.read);
  const shown = filter === "unread" ? unread : notifications;
  const caughtUp = !loading && filter === "unread" && unread.length === 0;
  const empty = !loading && filter === "all" && notifications.length === 0;

  const groups: { key: string; date: Date; items: AppNotification[] }[] = [];
  shown.forEach((n) => {
    const key = todayKey(n.at);
    const group = groups.find((g) => g.key === key);
    if (group) group.items.push(n);
    else groups.push({ key, date: n.at, items: [n] });
  });

  const title = caughtUp ? "اطّلعت على كل جديد" : filter === "unread" ? "غير المقروءة" : "كل الإشعارات";

  return (
    <MainScreen active="notifications">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title={title} fallback="/my-day" />

        {caughtUp || empty ? (
          <View className="mt-8 gap-3">
            <View className="h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
              <Ionicons name="heart-outline" size={24} color="#173a63" />
              <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
                {caughtUp ? "اطّلعت على كل جديد" : "لا توجد إشعارات بعد"}
              </Text>
              <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">
                {caughtUp ? "لا توجد إشعارات غير مقروءة الآن." : "ستظهر هنا التذكيرات التي تصلك."}
              </Text>
            </View>
            {caughtUp ? (
              <Button title="عرض كل الإشعارات" onPress={() => setFilter("all")} />
            ) : null}
            <Button
              variant={caughtUp ? "secondary" : "primary"}
              title="تفضيلات الإشعارات"
              onPress={() => router.push("/notification-settings")}
            />
            {caughtUp ? (
              <Text className="font-tajawal text-sm leading-5 text-text-secondary">
                الإشعارات المقروءة تبقى في قائمة الكل.
              </Text>
            ) : null}
          </View>
        ) : (
          <View className="mt-8 gap-3">
            <View className="flex-row gap-2">
              {([
                { key: "all", label: "الكل" },
                { key: "unread", label: "غير المقروءة" },
              ] as const).map((f) => {
                const selected = filter === f.key;
                return (
                  <Pressable
                    key={f.key}
                    onPress={() => setFilter(f.key)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    className={`flex-1 rounded-2xl px-4 py-2.5 ${selected ? "bg-surface-soft" : "bg-white"}`}
                  >
                    <Text
                      className={`font-tajawal-bold text-base leading-[22px] ${
                        selected ? "text-action" : "text-text-secondary"
                      }`}
                    >
                      {f.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable onPress={() => router.push("/notification-settings")} className="active:opacity-60">
              <Text className="font-tajawal-bold text-[15px] leading-[21px] text-action">
                {"تفضيلات الإشعارات والأوقات  ‹"}
              </Text>
            </Pressable>

            {groups.map((g) => (
              <View key={g.key} className="gap-2">
                <Text className="font-tajawal-bold text-sm leading-5 text-text-primary">
                  {formatDayMonthYear(g.date)}
                </Text>
                {g.items.map((n) => (
                  <NotificationItem
                    key={n.id}
                    item={n}
                    onPress={() =>
                      router.push({ pathname: "/notification-details", params: { id: n.id } })
                    }
                  />
                ))}
              </View>
            ))}

            {unread.length > 0 ? (
              <Pressable
                onPress={() => markAllNotificationsRead(unread.map((n) => n.id)).catch(() => {})}
                className="active:opacity-60"
              >
                <Text className="font-tajawal-bold text-[15px] leading-[21px] text-action">
                  تمييز الكل كمقروء
                </Text>
              </Pressable>
            ) : null}

            <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
              تظهر هنا التذكيرات التي وصلتك على جهازك.
            </Text>
          </View>
        )}
      </ScrollView>
    </MainScreen>
  );
}