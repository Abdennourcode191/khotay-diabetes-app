import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
  multiple?: boolean;
};

export function ChoiceRow({ label, selected, onPress, multiple }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={multiple ? "checkbox" : "radio"}
      accessibilityState={multiple ? { checked: selected } : { selected }}
      className={`h-[60px] flex-row items-center justify-between rounded-2xl px-5 ${
        selected ? "border-[1.5px] border-action bg-surface-soft" : "border border-border bg-white"
      }`}
    >
      <Text className="font-tajawal-medium text-base text-text-primary">{label}</Text>
      <View
        className={`h-[22px] w-[22px] items-center justify-center rounded-full ${
          selected ? "bg-action" : "border-[1.5px] border-mint bg-white"
        }`}
      >
        {selected ? <Ionicons name="checkmark" size={15} color="#ffffff" /> : null}
      </View>
    </Pressable>
  );
}