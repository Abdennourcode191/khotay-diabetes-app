import { ActivityIndicator, Pressable, PressableProps, Text } from "react-native";

type Props = PressableProps & {
  title: string;
  variant?: "primary" | "secondary" | "link"; // secondary = white button with a border
  loading?: boolean;
};

export function Button({ title, variant = "primary", loading, disabled, ...props }: Props) {
  const looksDisabled = !!disabled && !loading; // grey button, as in the design

  let container: string;
  let text: string;
  let spinner = "#173a63";

  if (variant === "primary") {
    container = `h-14 items-center justify-center rounded-2xl ${
      looksDisabled ? "bg-disabled" : "bg-action active:opacity-90"
    }`;
    text = `font-tajawal-bold text-label ${looksDisabled ? "text-text-secondary" : "text-white"}`;
    spinner = "#ffffff";
  } else if (variant === "secondary") {
    container = `h-14 items-center justify-center rounded-2xl border border-border bg-background ${
      looksDisabled ? "opacity-50" : "active:opacity-80"
    }`;
    text = "font-tajawal-bold text-base text-text-primary";
  } else {
    container = `items-center justify-center active:opacity-60 ${looksDisabled ? "opacity-50" : ""}`;
    text = "font-tajawal-bold text-[15px] text-text-primary";
  }

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      disabled={!!disabled || !!loading}
      className={container}
    >
      {loading ? <ActivityIndicator color={spinner} /> : <Text className={text}>{title}</Text>}
    </Pressable>
  );
}