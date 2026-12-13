import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { ConfirmationCard } from "../../../components/ui/ConfirmationCard";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";

export function FollowUpPreferencesSavedScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <MainScreen active="my-data">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title="حُفظت تفضيلات المتابعة" fallback="/my-data" />

        <View className="mt-8 gap-3">
          <ConfirmationCard title="حُفظت تفضيلاتك" body="لا تُحذف أي سجلات عند إيقاف تفضيل." />
          <Button title="العودة إلى بياناتي" onPress={() => router.dismissTo("/my-data")} />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
