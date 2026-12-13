import { Pressable, Text, View } from "react-native";

type Props = { title: string; value: string; fraction: number; onPress?: () => void };

export function ProgressCard({ title, value, fraction, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="h-[132px] rounded-2xl bg-soft px-5 pt-[18px] active:opacity-80">
      <Text className="font-tajawal-bold text-[17px] leading-6 text-ink">{title}</Text>
      <Text className="mt-[9px] font-tajawal text-base leading-[22px] text-ink">{value}</Text>
      <View className="mt-[25px] h-1.5 flex-row overflow-hidden rounded-[3px] bg-line">
        <View
          className="h-1.5 rounded-[3px] bg-primary"
          style={{ width: `${Math.round(fraction * 100)}%` }}
        />
      </View>
    </Pressable>
  );
}
