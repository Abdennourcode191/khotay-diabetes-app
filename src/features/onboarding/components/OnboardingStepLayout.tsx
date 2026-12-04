import { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { Button } from "../../../components/ui/Button";
import { OnboardingHeader } from "./OnboardingHeader";

type Props = {
  step: number;
  title: string; // use \n for a line break
  subtitle: string;
  children: ReactNode;
  primaryLabel: string;
  onPrimary: () => void;
  primaryLoading?: boolean;
  primaryDisabled?: boolean;
  secondaryLabel?: string;
  onSecondary?: () => void;
  error?: string;
  footnote?: string;
};

export function OnboardingStepLayout({
  step,
  title,
  subtitle,
  children,
  primaryLabel,
  onPrimary,
  primaryLoading,
  primaryDisabled,
  secondaryLabel,
  onSecondary,
  error,
  footnote,
}: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Screen>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: insets.bottom + 6,
        }}
      >
        <OnboardingHeader step={step} />

        <Text className="mt-[38px] font-tajawal-medium text-[32px] leading-[45px] text-ink">
          {title}
        </Text>
        <Text className="mt-1.5 font-tajawal text-base leading-[22px] text-muted">{subtitle}</Text>

        <View className="mt-[26px]">{children}</View>

        <View className="flex-1" />
        {error ? <Text className="mt-[11px] font-tajawal text-sm text-error">{error}</Text> : null}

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
            disabled={primaryLoading}
            className="mt-2.5 items-center active:opacity-60"
          >
            <Text className="font-tajawal-bold text-sm leading-5 text-ink">{secondaryLabel}</Text>
          </Pressable>
        ) : null}
                {footnote ? (
          <Text className="mt-[11px] text-center font-tajawal text-sm text-muted">{footnote}</Text>
        ) : null}
      </ScrollView>
    </Screen>
  );
}