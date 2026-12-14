import { useCallback } from "react";
import { ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Href, useFocusEffect, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { useMedications } from "../../medications/hooks/useMedications";
import { usePlanFlow } from "../../plan/PlanFlowContext";
import { preferencesSummary, remindersSummary } from "../../plan/summary";
import { useProfile } from "../../profile/ProfileContext";
import { useReminders } from "../../reminders/hooks/useReminders";
import { HubLink } from "../components/HubLink";

export function MyPlanScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const { medications } = useMedications();
  const { reminders } = useReminders();
  const { startEditing, stopEditing } = usePlanFlow();

  // Coming back to this screen ends any "edit and return" trip
  useFocusEffect(
    useCallback(() => {
      stopEditing();
    }, [stopEditing])
  );

  function edit(href: Href) {
    startEditing("/plan-edit-saved");
    router.push(href);
  }

  const planReady = profile?.planStatus === "done";

  return (
    <MainScreen active="my-data">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title={planReady ? "خطتي الطبية" : "الخطة غير مُعدّة"} fallback="/my-data" />

        {planReady ? (
          <View className="mt-8 gap-3">
            <View className="gap-1.5 rounded-2xl bg-surface-soft px-4 py-3.5">
              <Text className="font-tajawal-bold text-[19px] leading-[27px] text-text-primary">
                خطة المتابعة الحالية
              </Text>
              <Text className="font-tajawal-bold text-lg leading-[25px] text-text-primary">
                {medications.length > 0
                  ? medications.map((m) => m.name).join("، ")
                  : "لا توجد أدوية في خطتك"}
              </Text>
              {medications.length > 0 ? (
                <Text className="font-tajawal text-sm leading-5 text-text-secondary">
                  الجدول كما أدخلته من وصفتي
                </Text>
              ) : null}
              <Text className="font-tajawal-bold text-[13px] leading-[18px] text-text-primary">تذكيرات الخطة</Text>
              <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
                {remindersSummary(profile?.reminderPreference?.enabled ?? true, reminders, medications)}
              </Text>
            </View>

            <HubLink
              title="تعديل معلومات الدواء"
              subtitle="انقل المعلومات من وصفتك، دون اقتراح جرعات"
              onPress={() => edit("/medications")}
            />
            <HubLink
              title="مراجعة إعداد الخطة كاملًا"
              subtitle="التعليمات، الموعد، الأدوية والملاحظات"
              onPress={() => router.push("/plan-review")}
            />
            <HubLink
              title="تفضيلات المتابعة"
              subtitle={preferencesSummary(profile?.followUpPreferences)}
              onPress={() => router.push("/follow-up-preferences")}
            />
            <HubLink
              title="إدارة أوقات التذكير"
              subtitle="الأوقات التي اخترتها"
              onPress={() => edit("/plan-reminders")}
            />

            <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
              التطبيق يسجل وصفتك، ولا يغير العلاج.
            </Text>
          </View>
        ) : (
          <View className="mt-8 gap-3">
            <View className="h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
              <Ionicons name="heart-outline" size={24} color="#173a63" />
              <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
                خطتك حين تكون مستعدًا
              </Text>
              <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">
                يمكنك متابعة السكر والنشاط دون خطة.
              </Text>
            </View>
            <Button title="إعداد خطتي الآن" onPress={() => router.push("/doctor-instructions")} />
            <Button
              variant="secondary"
              title="متابعة يومي دون خطة"
              onPress={() => router.replace("/my-day")}
            />
          </View>
        )}
      </ScrollView>
    </MainScreen>
  );
}
