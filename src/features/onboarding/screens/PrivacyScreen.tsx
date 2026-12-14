import { ComponentProps, useState } from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OnboardingStepLayout } from "../components/OnboardingStepLayout";
import { acceptAiPrivacy, SAVE_ERROR_MESSAGE } from "../services/onboardingService";
import { useRouter } from "expo-router";
type IconName = ComponentProps<typeof Ionicons>["name"];

const POINTS: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "document-text-outline",
    title: "بناءً على ما تشاركه",
    text: "معلوماتك تدعم متابعتك، وأنت تختار ما تضيفه.",
  },
  {
    icon: "analytics-outline",
    title: "أنماط محتملة، لا تشخيصات",
    text: "يبحث الذكاء الاصطناعي عن أنماط محتملة، ولا يقدّم تشخيصًا طبيًا.",
  },
  {
    icon: "heart-outline",
    title: "دعم لا يحلّ محل طبيبك",
    text: "لا تغيّر علاجك بناءً على الاقتراحات. ناقش أي تغيير مع فريقك الطبي.",
  },
  {
    icon: "options-outline",
    title: "أنت المتحكّم دائمًا",
    text: "يمكنك مراجعة معلوماتك وتصديرها أو حذفها من إعدادات الخصوصية.",
  },
];

export function PrivacyScreen() {
    const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleContinue() {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await acceptAiPrivacy();
      router.push("/complete");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <OnboardingStepLayout
      step={5}
      title={"معلوماتك\nوالقرار لك"}
      subtitle="أمور بسيطة نود أن تعرفها قبل أن نبدأ."
      primaryLabel="فهمت، لنتابع"
      onPrimary={handleContinue}
      primaryLoading={saving}
      footnote="لدعم رعايتك، وليس لاستبدالها."
      error={error}
    >
      <View className="mt-[22px] gap-6">
        {POINTS.map((p) => (
          <View key={p.title} className="min-h-[70px] flex-row items-start gap-4">
            <View className="mt-0.5">
              <Ionicons name={p.icon} size={24} color="#173a63" />
            </View>
            <View className="flex-1">
              <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{p.title}</Text>
              <Text className="mt-1 font-tajawal text-[15px] leading-[21px] text-text-secondary">
                {p.text}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </OnboardingStepLayout>
  );
}