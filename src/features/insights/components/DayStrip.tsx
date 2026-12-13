import { View } from "react-native";

export function DayStrip({ colors, height }: { colors: string[]; height: number }) {
  return (
    <View style={{ flexDirection: "row", gap: colors.length > 14 ? 2 : 4 }}>
      {colors.map((color, i) => (
        <View key={i} style={{ flex: 1, height, borderRadius: height > 20 ? 4 : 3, backgroundColor: color }} />
      ))}
    </View>
  );
}