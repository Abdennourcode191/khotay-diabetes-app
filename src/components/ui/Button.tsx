import { ActivityIndicator, Pressable, PressableProps, Text } from "react-native";

type Props = PressableProps & {
  title: string;
  variant?: "primary" | "link"; // primary = blue button, link = text only
  loading?: boolean;
};

export function Button({ title, variant = "primary", loading, disabled, ...props }: Props) {
  const isPrimary = variant === "primary";
  const looksDisabled = !!disabled && !loading; // grey button, as in the design

  const container = isPrimary
    ? `h-14 items-center justify-center rounded-2xl ${
        looksDisabled ? "bg-line" : "bg-primary active:opacity-90"
      }`
    : `items-center justify-center active:opacity-60 ${looksDisabled ? "opacity-50" : ""}`;

  const text = isPrimary
    ? `font-tajawal-bold text-base ${looksDisabled ? "text-muted" : "text-white"}`
    : "font-tajawal-bold text-[15px] text-ink";

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      disabled={!!disabled || !!loading}
      className={container}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? "#ffffff" : "#173a63"} />
      ) : (
        <Text className={text}>{title}</Text>
      )}
    </Pressable>
  );
}