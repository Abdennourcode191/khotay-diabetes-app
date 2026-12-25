import { Pressable, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { CardShadow, Gradients } from "../../../constants/theme";
import { ProgressRing } from "../../../components/ui/ProgressRing";

type Props = { title: string; value: string; fraction: number; onPress?: () => void };

export function ProgressCard({ title, value, fraction, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="h-[168px] overflow-hidden rounded-[24px] active:opacity-80">
      <LinearGradient
        colors={[Gradients.hero[0], Gradients.hero[1]]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[{ flex: 1, paddingHorizontal: 20, paddingVertical: 18 }, CardShadow]}
      >
      <View
        className="flex-1 flex-row items-center gap-3"
        style={{ direction: "ltr" }}
      >
        <ProgressRing
          progress={fraction}
          size={56}
          strokeWidth={6}
        />
        <View className="flex-1" style={{ direction: "rtl" }}>
          <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">
            {title}
          </Text>
          <Text className="mt-[9px] font-tajawal text-base leading-[22px] text-text-primary">
            {value}
          </Text>
          <View className="mt-3 h-1.5 flex-row overflow-hidden rounded-[3px] bg-disabled">
            <View
              className="h-1.5 rounded-[3px] bg-action"
              style={{ width: `${Math.round(fraction * 100)}%` }}
            />
          </View>
        </View>
      </View>
      </LinearGradient>
    </Pressable>
  );
}
