import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { Button } from "../../../components/ui/Button";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { setPlanStatus } from "../services/planService";
import { useRouter } from "expo-router"

export function PlanWelcomeScreen() {
    const router = useRouter();
  const insets = useSafeAreaInsets();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleLater() {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await setPlanStatus("skipped"); // the route rule then moves the user to My Day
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
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 25,
        }}
      >
        <Text className="ps-12 font-tajawal-bold text-xs text-text-secondary">إعداد خطتك</Text>

        <Image
          source={require("../../../../assets/images/plan-illustration.png")}
          style={{ width: 310, height: 290, alignSelf: "center", marginTop: 34 }}
          resizeMode="contain"
        />

        <Text className="mt-[37px] font-tajawal-medium text-[32px] leading-[45px] text-text-primary">
          {"لنرتّب خطة\nمتابعتك معًا"}
        </Text>
        <Text className="mt-[13px] font-tajawal text-[17px] leading-6 text-text-secondary">
          أضف الإرشادات التي شاركها معك فريقك الطبي، لتصبح متابعتك اليومية أسهل تنظيمًا.
        </Text>

        <View className="flex-1" />
        {error ? <Text className="mt-[11px] font-tajawal text-sm text-danger">{error}</Text> : null}
        <View className="mt-8">
          <Button title="إعداد خطتي" onPress={() => router.push("/doctor-instructions")} />
        </View>
        <Pressable
          onPress={handleLater}
          disabled={saving}
          className="mt-[22px] items-center active:opacity-60"
        >
          <Text className="font-tajawal-bold text-[15px] leading-[21px] text-action">
            سأفعل ذلك لاحقًا
          </Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}