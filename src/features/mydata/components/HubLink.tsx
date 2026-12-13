import { Pressable, Text } from "react-native";

type Props = { title: string; subtitle: string; onPress: () => void };

export function HubLink({ title, subtitle, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="rounded-2xl bg-white px-4 py-3.5 active:opacity-80"
    >
      <Text className="font-tajawal-bold text-[17px] leading-6 text-ink">{`${title}  ‹`}</Text>
      <Text className="mt-1.5 font-tajawal text-sm leading-5 text-muted">{subtitle}</Text>
    </Pressable>
  );
}
