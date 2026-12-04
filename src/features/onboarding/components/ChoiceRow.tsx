import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = { label: string; selected: boolean; onPress: () => void };

export function ChoiceRow({ label, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      className={`h-[60px] flex-row items-center justify-between rounded-2xl px-5 ${
        selected ? "border-[1.5px] border-primary bg-soft" : "border border-line bg-white"
      }`}
    >
      <Text className="font-tajawal-medium text-base text-ink">{label}</Text>
      <View
        className={`h-[22px] w-[22px] items-center justify-center rounded-full ${
          selected ? "bg-primary" : "border-[1.5px] border-accent-soft bg-white"
        }`}
      >
        {selected ? <Ionicons name="checkmark" size={15} color="#ffffff" /> : null}
      </View>
    </Pressable>
  );
}