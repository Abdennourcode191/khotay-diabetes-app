import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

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
  titleClass = "font-tajawal-bold text-lg leading-[25px] text-ink",
  subtitleClass = "mt-1.5 font-tajawal text-sm leading-5 text-muted",
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={{ minHeight }}
      className={`flex-row items-start gap-4 rounded-2xl px-5 active:opacity-80 ${
        compact ? "py-2.5" : "py-[13px]"
      } ${tone === "soft" ? "bg-soft" : "border border-line bg-white"}`}
    >
      {icon ? <View style={{ marginTop: iconTop }}>{icon}</View> : null}
      <View className="flex-1">
        <Text className={titleClass}>{title}</Text>
        {subtitle ? <Text className={subtitleClass}>{subtitle}</Text> : null}
        {detail ? (
          <Text className="mt-3.5 font-tajawal-medium text-sm leading-5 text-primary">{detail}</Text>
        ) : null}
      </View>
    </Pressable>
  );
}
