import { Pressable, Text, View } from "react-native";

export type Bar = { label: string; value: number | null; onPress?: () => void };

const AREA = 76;

export function BarChart({ bars, max, gap = 7 }: { bars: Bar[]; max: number; gap?: number }) {
  const labelEvery = bars.length > 16 ? 5 : 1;
  return (
    <View className="h-[112px] flex-row">
      <View style={{ width: 22 }}>
        <Text className="font-tajawal text-[10px] text-text-secondary">{max}</Text>
        <Text className="font-tajawal text-[10px] text-text-secondary" style={{ position: "absolute", top: 74 }}>0</Text>
      </View>
      <View className="flex-1 px-2">
        <View style={{ height: 82, flexDirection: "row", alignItems: "flex-end", gap }}>
          {bars.map((b, i) => (
            <Pressable key={i} disabled={!b.onPress || b.value === null} onPress={b.onPress} style={{ flex: 1, justifyContent: "flex-end" }}>
              {b.value !== null ? (
                <View className="rounded-[3px] bg-action" style={{ height: Math.max(2, (b.value / max) * AREA) }} />
              ) : null}
            </Pressable>
          ))}
        </View>
        <View style={{ flexDirection: "row", gap, marginTop: 9 }}>
          {bars.map((b, i) => (
            <Text key={i} className="flex-1 text-center font-tajawal text-[10px] text-text-secondary">
              {i % labelEvery === 0 || i === bars.length - 1 ? b.label : ""}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}