import { Pressable, Text, View } from "react-native";

type Props = { title: string; summary: string; onEdit: () => void };

export function ReviewRow({ title, summary, onEdit }: Props) {
  return (
    <View className="min-h-[58px] flex-row items-center gap-2 rounded-2xl bg-white py-2 pe-2 ps-[18px]">
      <View className="flex-1">
        <Text className="font-tajawal-bold text-base leading-[22px] text-text-primary">{title}</Text>
        <Text numberOfLines={1} className="mt-[3px] font-tajawal text-sm text-text-secondary">
          {summary}
        </Text>
      </View>
      <Pressable
        onPress={onEdit}
        accessibilityLabel={`تعديل ${title}`}
        className="h-11 w-[60px] items-center justify-center rounded-lg active:opacity-60"
      >
        <Text className="font-tajawal-bold text-sm text-action">تعديل</Text>
      </Pressable>
    </View>
  );
}
