import { Pressable, Text, View } from "react-native";
import { timeLabel } from "../../../constants/times";
import { toHHmm } from "../../../utils/time";
import { AppNotification, notificationTitle } from "../types";

type Props = { item: AppNotification; onPress: () => void };

export function NotificationItem({ item, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className={`gap-[3px] rounded-2xl px-4 py-2.5 active:opacity-80 ${
        item.read ? "bg-white" : "bg-surface-soft"
      }`}
    >
      <Text className="font-tajawal-bold text-base leading-[22px] text-text-primary">
        {notificationTitle(item)}
      </Text>
      <View className="flex-row justify-between">
        <Text className="font-tajawal-bold text-xs leading-[17px] text-action">
          {item.read ? "مقروء" : "غير مقروء"}
        </Text>
        <Text className="font-tajawal text-xs leading-[17px] text-text-secondary">
          {timeLabel(toHHmm(item.at))}
        </Text>
      </View>
    </Pressable>
  );
}