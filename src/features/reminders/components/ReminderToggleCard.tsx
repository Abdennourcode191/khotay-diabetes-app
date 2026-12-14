import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Toggle } from "../../../components/ui/Toggle";

type Props = { enabled: boolean; onToggle: () => void };

export function ReminderToggleCard({ enabled, onToggle }: Props) {
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="switch"
      accessibilityState={{ checked: enabled }}
      className={`h-20 flex-row items-center gap-3.5 rounded-[20px] px-[18px] ${
        enabled ? "bg-surface-soft" : "bg-disabled"
      }`}
    >
      <Ionicons name="notifications-outline" size={28} color="#173a63" />
      <View className="flex-1">
        <Text className="font-tajawal-medium text-[17px] leading-6 text-text-primary">متابعة يومية</Text>
        <Text className="mt-px font-tajawal text-sm text-text-secondary">
          {enabled ? "تذكير واحد بلطف" : "دون تذكيرات حاليًا"}
        </Text>
      </View>
      <Toggle value={enabled} />
    </Pressable>
  );
}
