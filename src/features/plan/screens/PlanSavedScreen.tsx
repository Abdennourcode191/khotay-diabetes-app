import { Image, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";

export function PlanSavedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: insets.bottom + 12,
        }}
      >
        <View className="flex-row items-center gap-4">
          <BackButton fallback={null} />
          <Text className="flex-1 font-tajawal-bold text-xs text-text-secondary">إعداد خطتك</Text>
        </View>

        <Image
          source={require("../../../../assets/images/setup-complete.png")}
          style={{ width: 264, height: 244, marginTop: 75, alignSelf: "center" }}
          resizeMode="contain"
        />

        <Text className="mt-10 font-tajawal-medium text-4xl leading-[50px] text-text-primary">خطتك جاهزة</Text>
        <Text className="mt-[26px] font-tajawal text-[17px] leading-6 text-text-secondary">
          يمكنك الآن تنظيم يومك بالاعتماد على المعلومات التي أدخلتها من خطتك الطبية.
        </Text>

        <View className="mt-[47px] h-[88px] flex-row items-center gap-5 rounded-2xl bg-surface-soft px-5">
          <Ionicons name="checkmark" size={24} color="#173a63" />
          <View className="flex-1">
            <Text className="font-tajawal-bold text-lg leading-[25px] text-text-primary">حُفظت خطتك</Text>
            <Text className="mt-1 font-tajawal text-sm text-text-secondary">كل تفاصيلك قابلة للتعديل لاحقًا.</Text>
          </View>
        </View>

        <View className="flex-1" />
        <View className="mt-8">
          <Button title="الذهاب إلى يومي" onPress={() => router.replace("/my-day")} />
        </View>
      </ScrollView>
    </Screen>
  );
}
