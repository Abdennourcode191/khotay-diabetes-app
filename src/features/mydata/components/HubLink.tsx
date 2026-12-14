import { Pressable, Text } from "react-native";
import { CardShadow } from "../../../constants/theme";

type Props = { title: string; subtitle: string; onPress: () => void };

export function HubLink({ title, subtitle, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="rounded-2xl bg-white px-4 py-3.5 active:opacity-80"
      style={CardShadow}
    >
      <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{`${title}  ‹`}</Text>
      <Text className="mt-1.5 font-tajawal text-sm leading-5 text-text-secondary">{subtitle}</Text>
    </Pressable>
  );
}
