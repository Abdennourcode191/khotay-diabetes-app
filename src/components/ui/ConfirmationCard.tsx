import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function ConfirmationCard({ title, body }: { title: string; body: string }) {
  return (
    <View className="h-[88px] flex-row items-center gap-5 rounded-2xl bg-surface-soft px-5">
      <Ionicons name="checkmark" size={24} color="#173a63" />
      <View className="flex-1">
        <Text className="font-tajawal-bold text-lg leading-[25px] text-text-primary">{title}</Text>
        <Text className="mt-1 font-tajawal text-sm leading-5 text-text-secondary">{body}</Text>
      </View>
    </View>
  );
}
