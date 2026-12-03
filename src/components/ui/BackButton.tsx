import { Pressable, Text } from "react-native";
import { useRouter } from "expo-router";

export function BackButton() {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="رجوع"
      onPress={() => (router.canGoBack() ? router.back() : router.replace("/welcome"))}
      className="h-11 w-11 items-center justify-center rounded-2xl active:opacity-60"
    >
      <Text className="font-tajawal text-[32px] leading-[38px] text-ink">›</Text>
    </Pressable>
  );
}