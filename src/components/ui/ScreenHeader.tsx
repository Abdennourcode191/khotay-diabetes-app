import { Text, View } from "react-native";
import { Href } from "expo-router";
import { BackButton } from "./BackButton";

type Props = { title: string; fallback?: Href; small?: boolean };

export function ScreenHeader({ title, fallback = "/my-day", small }: Props) {
  return (
    <View className="flex-row items-start gap-3">
      <BackButton fallback={fallback} />
      <Text
        className={`mt-1.5 flex-1 font-tajawal-bold leading-[34px] text-ink ${
          small ? "text-[21px]" : "text-[26px]"
        }`}
      >
        {title}
      </Text>
    </View>
  );
}
