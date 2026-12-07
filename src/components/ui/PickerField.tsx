import { Pressable, Text, View } from "react-native";

type Props = {
  label: string;
  value?: string | null;
  placeholder: string;
  onPress: () => void;
};

export function PickerField({ label, value, placeholder, onPress }: Props) {
  return (
    <View>
      <Text className="mb-2 font-tajawal-medium text-sm text-ink">{label}</Text>
      <Pressable
        onPress={onPress}
        className={`h-14 justify-center rounded-[14px] border bg-white px-4 ${
          value ? "border-accent-soft" : "border-line"
        }`}
      >
        <Text className={`font-tajawal text-base ${value ? "text-ink" : "text-muted"}`}>
          {value || placeholder}
        </Text>
      </Pressable>
    </View>
  );
}