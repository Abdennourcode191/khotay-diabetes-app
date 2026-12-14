import { Pressable, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { CardShadow, Gradients } from "../../../constants/theme";

type Props = { title: string; value: string; fraction: number; onPress?: () => void };

export function ProgressCard({ title, value, fraction, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="h-[132px] overflow-hidden rounded-[24px] active:opacity-80">
      <LinearGradient
        colors={[Gradients.hero[0], Gradients.hero[1]]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[{ flex: 1, paddingHorizontal: 20, paddingTop: 18 }, CardShadow]}
      >
      <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">{title}</Text>
      <Text className="mt-[9px] font-tajawal text-base leading-[22px] text-text-primary">{value}</Text>
      <View className="mt-[25px] h-1.5 flex-row overflow-hidden rounded-[3px] bg-disabled">
        <View
          className="h-1.5 rounded-[3px] bg-action"
          style={{ width: `${Math.round(fraction * 100)}%` }}
        />
      </View>
      </LinearGradient>
    </Pressable>
  );
}
