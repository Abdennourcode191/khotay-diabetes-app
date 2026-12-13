import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { MainScreen } from "../../../components/ui/MainScreen";
import { DIABETES_TYPE_LABEL } from "../../../constants/diabetes";
import { useProfile } from "../../profile/ProfileContext";
import { HubLink } from "../components/HubLink";

export function MyDataScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();

  const typeLabel = profile?.diabetesProfile?.type
    ? DIABETES_TYPE_LABEL[profile.diabetesProfile.type]
    : null;
  const ageText = profile?.age ? `${profile.age} سنة` : null;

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
          <BackButton fallback="/my-day" />
          <Text className="mt-1.5 flex-1 font-tajawal-bold text-[26px] leading-[34px] text-ink">
            بياناتي
          </Text>
        </View>

        <View className="mt-8 gap-3">
          <View className="gap-1.5 rounded-2xl bg-soft px-4 py-3.5">
            <Text className="font-tajawal-bold text-[26px] leading-9 text-ink">
              {profile?.fullName ?? "مرحبًا"}
            </Text>
            {ageText ? (
              <Text className="font-tajawal text-[15px] leading-[21px] text-muted">{ageText}</Text>
            ) : null}
            {typeLabel ? (
              <Text className="font-tajawal text-[15px] leading-[21px] text-muted">{typeLabel}</Text>
            ) : null}
          </View>

          <HubLink
            title="ملفي الشخصي"
            subtitle="بياناتي الأساسية ومعلومات السكري"
            onPress={() => router.push("/my-profile")}
          />
          <HubLink
            title="سجل القياسات"
            subtitle="التاريخ والوقت وسياق كل قراءة"
            onPress={() => router.push("/measurements")}
          />
          <HubLink
            title="خطتي الطبية"
            subtitle="الوصفة والأدوية والتفضيلات والتذكير"
            onPress={() => router.push("/my-plan")}
          />
          <HubLink
            title="تفضيلات المتابعة"
            subtitle="تفضيلات محفوظة دون تغيير سجلاتك"
            onPress={() => router.push("/follow-up-preferences")}
          />
          <HubLink
            title="الإشعارات والتذكير"
            subtitle="الفئات والأوقات التي اخترتها"
            onPress={() => router.push("/notification-settings")}
          />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
