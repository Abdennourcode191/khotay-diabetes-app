import { ComponentProps } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

type Props = {
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  selected: boolean;
  onPress: () => void;
  tone?: "ink" | "primary"; // colour of the border when selected
};

export function PreferenceRow({ icon, label, selected, onPress, tone = "ink" }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected }}
      className={`h-[58px] flex-row items-center gap-3.5 rounded-2xl border px-[18px] ${
        selected
          ? `${tone === "primary" ? "border-action" : "border-text-primary"} bg-surface-soft`
          : "border-border bg-white"
      }`}
    >
      <MaterialCommunityIcons name={icon} size={24} color="#173a63" />
      <Text className="flex-1 font-tajawal-medium text-base text-text-primary">{label}</Text>
      <View
        className={`h-[22px] w-[22px] items-center justify-center rounded-md ${
          selected ? "bg-action" : "border border-mint bg-white"
        }`}
      >
        {selected ? <Ionicons name="checkmark" size={15} color="#ffffff" /> : null}
      </View>
    </Pressable>
  );
}
