import { useCallback, useRef } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Href, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { timeLabel } from "../../../constants/times";
import { formatDayMonth } from "../../../utils/date";
import { toHHmm } from "../../../utils/time";
import { useTodayMedicationLogs } from "../../medications/hooks/useTodayMedicationLogs";
import { STATUS_TEXT } from "../../medications/status";
import { useNotifications } from "../hooks/useNotifications";
import { markNotificationRead } from "../services/notificationService";

const COPY = {
  medication: {
    header: "تذكير الدواء",
    body: "وقت التذكير الذي اخترته. افتح متابعة الدواء لتسجيل حالته، أو أجّل التذكير من هناك.",
    primary: "فتح متابعة الدواء",
    route: "/medication-follow-up",
  },
  glucose: {
    header: "تذكير تسجيل السكر",
    cardTitle: "تسجيل قراءة السكر",
    body: "يمكنك تسجيل القراءة كما ظهرت على جهازك وإضافة سياقها. هذا التذكير لا يفسّر القراءة.",
    primary: "تسجيل قراءة السكر",
    route: "/log-glucose",
  },
  activity: {
    header: "تذكير النشاط والعادات",
    cardTitle: "النشاط والعادات",
    body: "سجّل النشاط أو العادة التي مارستها اليوم، بالقدر الذي يناسبك.",
    primary: "فتح النشاط والعادات",
    route: "/log-activity",
  },
} as const;

export function NotificationDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { notifications, loading } = useNotifications();
  const { latest } = useTodayMedicationLogs();
  const item = notifications.find((n) => n.id === id);

  const unreadRef = useRef(false);
  unreadRef.current = !!item && !item.read;
  useFocusEffect(
    useCallback(() => {
      return () => {
        if (id && unreadRef.current) markNotificationRead(id).catch(() => {});
      };
    }, [id])
  );

  const backToList = () =>
    router.canGoBack() ? router.back() : router.replace("/notifications");

  const timeText = item ? timeLabel(toHHmm(item.at)) : "";
  const detail = item && item.type !== "weekly-summary" ? COPY[item.type] : null;

  return (
    <MainScreen active="notifications">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader
          title={
            !item
              ? "الإشعار"
              : item.type === "weekly-summary"
                ? "ملخص الأسبوع جاهز"
                : detail
                  ? detail.header
                  : "الإشعار"
          }
          fallback="/notifications"
        />

        {!loading && !item ? (
          <View className="mt-8 gap-3">
            <Text className="font-tajawal text-base leading-[22px] text-muted">
              لم نجد هذا الإشعار.
            </Text>
            <Button title="العودة إلى الإشعارات" onPress={backToList} />
          </View>
        ) : item && item.type === "weekly-summary" ? (
          <View className="mt-8 gap-3">
            <View className="gap-1.5 rounded-2xl bg-soft px-4 py-3">
              <Text className="font-tajawal-bold text-2xl leading-[34px] text-ink">ملخص أسبوعك متاح</Text>
              <Text className="font-tajawal-bold text-[15px] leading-[21px] text-ink">
                {item.summary?.rangeText}
              </Text>
              <Text className="font-tajawal text-[17px] leading-6 text-ink">{item.summary?.text}</Text>
              <Text className="font-tajawal text-[13px] leading-[18px] text-muted">
                {`${item.read ? "مقروء" : "غير مقروء"} · ${formatDayMonth(item.at)}، ${timeText}`}
              </Text>
            </View>
            <Text className="font-tajawal text-sm leading-5 text-muted">
              ملخص وصفي لبياناتك، دون تشخيص أو اقتراح علاج.
            </Text>
            <Button title="فتح الرؤى الأسبوعية" onPress={() => router.push("/insights")} />
            <Button variant="secondary" title="العودة إلى الإشعارات" onPress={backToList} />
          </View>
        ) : item && item.type !== "weekly-summary" && detail ? (
          <View className="mt-8 gap-3">
            <View className="gap-1.5 rounded-2xl bg-soft px-4 py-3">
              <Text className="font-tajawal-bold text-[23px] leading-8 text-ink">
                {item.type === "medication"
                  ? (item.label ?? "الدواء")
                  : item.type === "glucose"
                    ? COPY.glucose.cardTitle
                    : COPY.activity.cardTitle}
              </Text>
              <Text className="font-tajawal text-sm leading-5 text-muted">
                {`${formatDayMonth(item.at)} · ${timeText}`}
              </Text>
              <Text className="font-tajawal-bold text-sm leading-5 text-primary">
                {item.read ? "مقروء" : "غير مقروء"}
              </Text>
              <Text className="font-tajawal text-[17px] leading-6 text-ink">{detail.body}</Text>
            </View>

            {item.type === "medication" ? (
              <>
                <Text className="font-tajawal-bold text-[15px] leading-[21px] text-ink">
                  حالة الدواء الحالية
                </Text>
                <Text className="font-tajawal text-[15px] leading-[21px] text-muted">
                  {`حالة اليوم: ${
                    item.refId && latest[item.refId] ? STATUS_TEXT[latest[item.refId].status] : "لم يُسجّل بعد"
                  }`}
                </Text>
              </>
            ) : null}

            <Text className="font-tajawal text-sm leading-5 text-muted">
              قراءة الإشعار لا تحفظ متابعة أو تزيد الإنجاز.
            </Text>
            <Button
              title={detail.primary}
              onPress={() => router.push(detail.route as Href)}
            />
            <Button variant="secondary" title="العودة إلى الإشعارات" onPress={backToList} />
            <Pressable
              onPress={() => router.push("/notification-settings")}
              className="active:opacity-60"
            >
              <Text className="font-tajawal-bold text-sm leading-5 text-primary">
                {"تعديل تفضيلات التذكير  ‹"}
              </Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    </MainScreen>
  );
}