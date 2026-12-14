import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ComponentProps, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { Screen } from "../../../components/ui/Screen";
import { OnboardingHeader } from "../components/OnboardingHeader";
import { SAVE_ERROR_MESSAGE, saveStep } from "../services/onboardingService";
type IconName = ComponentProps<typeof Ionicons>["name"];

const points: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "document-text-outline",
    title: "متابعتك في مكان واحد",
    text: "تفاصيل أقل تشغل بالك.",
  },
  {
    icon: "water-outline",
    title: "سجّل ما يهمك",
    text: "قراءات السكر وروتينك وتفاصيل يومك.",
  },
  {
    icon: "analytics-outline",
    title: "شاهد الصورة الأوضح",
    text: "لاحظ أنماطًا محتملة مع الوقت.",
  },
  {
    icon: "heart-outline",
    title: "خطوتك التالية، ببساطة",
    text: "اقتراحات تدعم متابعتك ورعايتك.",
  },
];

export function IntroScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleContinue() {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await saveStep("diabetes-profile");
      router.push("/diabetes-profile");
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
        <OnboardingHeader step={1} />

        <Text className="mt-[38px] font-tajawal-medium text-[32px] leading-[45px] text-text-primary">
          {"لنصنع مساحة\nتُشبه يومك."}
        </Text>
        <Text className="mt-1.5 font-tajawal text-base leading-[22px] text-text-secondary">
          خطوات بسيطة لتجربة تناسبك. يمكنك تعديل اختياراتك لاحقًا.
        </Text>

        <View className="mt-[46px] gap-8">
          {points.map((p) => (
            <View key={p.title} className="flex-row items-start gap-4">
              <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-surface-soft">
                <Ionicons name={p.icon} size={24} color="#173a63" />
              </View>
              <View className="flex-1">
                <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">
                  {p.title}
                </Text>
                <Text className="mt-1 font-tajawal text-sm text-text-secondary">
                  {p.text}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View className="flex-1" />
        {error ? (
          <Text className="mt-[11px] font-tajawal text-sm text-danger">
            {error}
          </Text>
        ) : null}
        <View className="mt-8">
          <Button title="متابعة" onPress={handleContinue} loading={saving} />
        </View>
        <Text className="mt-[11px] text-center font-tajawal text-sm text-text-secondary">
          دقيقتان تقريبًا. وعلى راحتك دائمًا.
        </Text>
      </ScrollView>
    </Screen>
  );
}
