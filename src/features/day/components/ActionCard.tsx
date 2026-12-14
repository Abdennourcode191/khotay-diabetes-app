import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { CardShadow } from "../../../constants/theme";

type Props = {
  icon?: ReactNode;
  iconTop?: number; // distance of the icon from the top edge of the card
  title: string;
  subtitle?: string;
  detail?: string;
  tone?: "white" | "soft";
  compact?: boolean;
  minHeight?: number;
  titleClass?: string;
  subtitleClass?: string;
  onPress?: () => void;
};

export function ActionCard({
  icon,
  iconTop = 6,
  title,
  subtitle,
  detail,
  tone = "white",
  compact,
  minHeight,
  titleClass = "font-tajawal-bold text-lg leading-[25px] text-text-primary",
  subtitleClass = "mt-1.5 font-tajawal text-sm leading-5 text-text-secondary",
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[{ minHeight }, tone === "white" ? CardShadow : null]}
      className={`flex-row items-start gap-4 rounded-2xl px-5 active:opacity-80 ${
        compact ? "py-2.5" : "py-[13px]"
      } ${tone === "soft" ? "bg-surface-soft" : "border border-border bg-white"}`}
    >
      {icon ? <View style={{ marginTop: iconTop }}>{icon}</View> : null}
      <View className="flex-1">
        <Text className={titleClass}>{title}</Text>
        {subtitle ? <Text className={subtitleClass}>{subtitle}</Text> : null}
        {detail ? (
          <Text className="mt-3.5 font-tajawal-medium text-sm leading-5 text-action">{detail}</Text>
        ) : null}
      </View>
    </Pressable>
  );
}
