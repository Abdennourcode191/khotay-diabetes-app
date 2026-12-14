import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = { checked: boolean; onToggle: () => void };

export function ConsentCheckbox({ checked, onToggle }: Props) {
  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      className="flex-row items-start gap-3"
    >
      <View
        className={`mt-1 h-[22px] w-[22px] items-center justify-center rounded-md border ${
          checked ? "border-text-primary bg-text-primary" : "border-outline bg-white"
        }`}
      >
        {checked ? <Ionicons name="checkmark" size={16} color="#ffffff" /> : null}
      </View>
      <Text className="flex-1 font-tajawal text-sm leading-[19.6px] text-text-secondary">
        {"أوافق على شروط الاستخدام،\nوأقرّ باطلاعي على إشعار الخصوصية."}
      </Text>
    </Pressable>
  );
}