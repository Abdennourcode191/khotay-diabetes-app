import { useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { Button } from "../../../components/ui/Button";
import { useProfile } from "../../profile/ProfileContext";
import { OnboardingHeader } from "../components/OnboardingHeader";
import { completeOnboarding, SAVE_ERROR_MESSAGE } from "../services/onboardingService";

export function CompleteScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const firstName = profile?.fullName?.trim().split(/\s+/)[0];
  const title = firstName ? `كل شيء جاهز،\nيا ${firstName}` : "كل شيء جاهز";

  async function handleFinish() {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await completeOnboarding();
      
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: insets.bottom + 6,
        }}
      >
        <OnboardingHeader step={6} />

        <Image
          source={require("../../../../assets/images/setup-complete.png")}
          style={{ width: 264, height: 244, marginTop: 55, alignSelf: "center" }}
          resizeMode="contain"
        />

        <Text className="mt-[38px] font-tajawal-medium text-4xl leading-[50px] text-text-primary">
          {title}
        </Text>
        <Text className="mt-[11px] font-tajawal text-[17px] leading-6 text-text-secondary">
          مساحتك جاهزة. ابدأ بخطوة صغيرة، وتابع بما يناسب حياتك.
        </Text>

        <View className="mt-[45px] flex-row items-center gap-2">
          <View className="h-[30px] w-[146px] items-center justify-center rounded-full bg-surface-soft">
            <Text className="font-tajawal-medium text-xs text-text-primary">✓  اكتمل الإعداد</Text>
          </View>
          <Image
            source={require("../../../../assets/images/sparkle.png")}
            style={{ width: 34, height: 34 }}
          />
        </View>

        <View className="flex-1" />
        {error ? <Text className="mt-[11px] font-tajawal text-sm text-danger">{error}</Text> : null}
        <View className="mt-8">
          <Button title="إنهاء الإعداد" onPress={handleFinish} loading={saving} />
        </View>
        <Text className="mt-[11px] text-center font-tajawal-medium text-xs text-text-secondary">
          التالي: إعداد خطة متابعتك
        </Text>
      </ScrollView>
    </Screen>
  );
}