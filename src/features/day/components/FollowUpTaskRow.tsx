import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = { title: string; detail: string; done: boolean; onPress: () => void };

export function FollowUpTaskRow({ title, detail, done, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="h-[78px] flex-row items-center gap-3 rounded-2xl border border-line bg-white px-[18px] active:opacity-80"
    >
      <View className="flex-1">
        <Text numberOfLines={1} className="font-tajawal-medium text-[17px] leading-6 text-ink">
          {title}
        </Text>
        <Text numberOfLines={1} className="mt-[5px] font-tajawal text-sm leading-5 text-muted">
          {detail}
        </Text>
      </View>
      <View className="h-6 w-6 items-center justify-center rounded-full border-[1.5px] border-accent-soft bg-white">
        {done ? <Ionicons name="checkmark" size={16} color="#2563eb" /> : null}
      </View>
    </Pressable>
  );
}
