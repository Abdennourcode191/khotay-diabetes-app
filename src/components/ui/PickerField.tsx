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
      <Text className="mb-2 font-tajawal-medium text-small text-text-action">{label}</Text>
      <Pressable
        onPress={onPress}
        className={`h-14 justify-center rounded-[16px] border bg-white px-4 ${
          value ? "border-mint" : "border-border"
        }`}
      >
        <Text className={`font-tajawal text-body ${value ? "text-text-action" : "text-text-secondary"}`}>
          {value || placeholder}
        </Text>
      </Pressable>
    </View>
  );
}