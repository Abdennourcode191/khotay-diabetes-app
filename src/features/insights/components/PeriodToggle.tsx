import { Pressable, Text, View } from "react-native";
import type { Period } from "../ranges";

const OPTIONS: { key: Period; label: string }[] = [
  { key: "week", label: "أسبوعي" },
  { key: "month", label: "شهري" },
];

export function PeriodToggle({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <View className="flex-row gap-2">
      {OPTIONS.map((o) => {
        const selected = o.key === value;
        return (
          <Pressable
            key={o.key}
            onPress={() => onChange(o.key)}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            className={`flex-1 rounded-2xl px-4 py-2.5 ${selected ? "bg-surface-soft" : "bg-white"}`}
          >
            <Text className={`font-tajawal-bold text-base leading-[22px] ${selected ? "text-action" : "text-text-secondary"}`}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}