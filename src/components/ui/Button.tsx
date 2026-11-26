import { Pressable, PressableProps, Text } from "react-native";

type Props = PressableProps & {
  title: string;
  variant?: "primary" | "link"; // primary = blue button, link = text only
};

export function Button({ title, variant = "primary", ...props }: Props) {
  const isPrimary = variant === "primary";

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      className={
        isPrimary
          ? "h-14 items-center justify-center rounded-2xl bg-primary active:opacity-90"
          : "items-center justify-center active:opacity-60"
      }
    >
      <Text
        className={
          isPrimary
            ? "font-tajawal-bold text-base text-white"
            : "font-tajawal-bold text-[15px] text-ink"
        }
      >
        {title}
      </Text>
    </Pressable>
  );
}