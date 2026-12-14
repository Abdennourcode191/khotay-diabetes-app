import { Modal, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  visible: boolean;
  title: string;
  options: Option<T>[];
  onSelect: (value: T) => void;
  onClose: () => void;
};

export function OptionSheet<T extends string>({
  visible,
  title,
  options,
  onSelect,
  onClose,
}: Props<T>) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        className="flex-1 justify-end"
        style={{ backgroundColor: "rgba(23,58,99,0.35)" }}
        onPress={onClose}
      >
        {/* This inner Pressable stops taps on the sheet from closing it */}
        <Pressable
          onPress={() => {}}
          className="rounded-t-3xl bg-background px-6 pt-6"
          style={{ direction: "rtl", paddingBottom: insets.bottom + 24 }}
        >
          <Text className="font-tajawal-medium text-2xl leading-[34px] text-text-primary">{title}</Text>
          <View className="mt-[54px] gap-2">
            {options.map((o) => (
              <Pressable
                key={o.value}
                onPress={() => onSelect(o.value)}
                className="h-12 justify-center rounded-xl border border-border bg-white px-4 active:opacity-70"
              >
                <Text className="font-tajawal-medium text-base text-text-primary">{o.label}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}