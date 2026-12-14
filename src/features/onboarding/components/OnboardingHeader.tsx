import { Text, View } from "react-native";
import { BackButton } from "../../../components/ui/BackButton";

export const ONBOARDING_STEPS = 6;

type Props = { step: number; label?: string };

export function OnboardingHeader({ step, label = "إعداد تجربتك" }: Props) {
  const counter = `${String(step).padStart(2, "0")} / ${String(ONBOARDING_STEPS).padStart(2, "0")}`;

  return (
    <View>
      <View className="flex-row items-center gap-4">
        {/* On the first step there is nothing to go back to, so the arrow does nothing */}
        <BackButton fallback={null} />
        <Text className="flex-1 font-tajawal-bold text-xs text-text-secondary">{label}</Text>
        {/* The marks around the text keep "01 / 06" in left-to-right order */}
        <Text className="font-tajawal-medium text-xs text-text-secondary">{`\u202A${counter}\u202C`}</Text>
      </View>

      <View className="mt-4 flex-row gap-2">
        {Array.from({ length: ONBOARDING_STEPS }, (_, i) => (
          <View
            key={i}
            className={`h-1 flex-1 rounded-sm ${i < step ? "bg-action" : "bg-disabled"}`}
          />
        ))}
      </View>
    </View>
  );
}