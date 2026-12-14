import { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { Button } from "../../../components/ui/Button";
import { OnboardingHeader } from "./OnboardingHeader";

type Props = {
  step: number;
  label?: string; // header text, e.g. "إعداد خطتك" for the plan
  titleSize?: "lg" | "md"; // lg = 32, md = 30
  linkTone?: "ink" | "primary"; // colour of the link under the button
  title: string; // use \n for a line break
  subtitle: string;
  children: ReactNode;
  primaryLabel: string;
  onPrimary: () => void;
  primaryLoading?: boolean;
  primaryDisabled?: boolean;
  secondaryLabel?: string;
  onSecondary?: () => void;
  secondaryDisabled?: boolean;
  error?: string;
  footnote?: string;
};

export function OnboardingStepLayout({
  step,
  label,
  titleSize = "lg",
  linkTone = "ink",
  title,
  subtitle,
  children,
  primaryLabel,
  onPrimary,
  primaryLoading,
  primaryDisabled,
  secondaryLabel,
  onSecondary,
  secondaryDisabled,
  error,
  footnote,
}: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Screen>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: insets.bottom + 6,
        }}
      >
        <OnboardingHeader step={step} label={label} />

        <Text
          className={`font-tajawal-medium text-text-primary ${
            titleSize === "md" ? "mt-7 text-[30px] leading-[42px]" : "mt-[38px] text-[32px] leading-[45px]"
          }`}
        >
          {title}
        </Text>
        <Text className="mt-1.5 font-tajawal text-base leading-[22px] text-text-secondary">{subtitle}</Text>

        <View className="mt-[26px]">{children}</View>

        <View className="flex-1" />
        {error ? <Text className="mt-[11px] font-tajawal text-sm text-danger">{error}</Text> : null}

        <View className="mt-8">
          <Button
            title={primaryLabel}
            onPress={onPrimary}
            loading={primaryLoading}
            disabled={primaryDisabled}
          />
        </View>
        {secondaryLabel ? (
          <Pressable
            onPress={onSecondary}
            disabled={primaryLoading || secondaryDisabled}
            className={`mt-2.5 items-center active:opacity-60 ${secondaryDisabled ? "opacity-40" : ""}`}
          >
            <Text
              className={`font-tajawal-bold ${
                linkTone === "primary" ? "text-[15px] leading-[21px] text-action" : "text-sm leading-5 text-text-primary"
              }`}
            >
              {secondaryLabel}
            </Text>
          </Pressable>
        ) : null}
        {footnote ? (
          <Text className="mt-[11px] text-center font-tajawal text-sm text-text-secondary">{footnote}</Text>
        ) : null}
      </ScrollView>
    </Screen>
  );
}