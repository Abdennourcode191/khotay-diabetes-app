import { Pressable, Text } from "react-native";
import { Href, useRouter } from "expo-router";
import { CardShadow } from "../../constants/theme";

// fallback = where to go when there is no previous screen (null = do nothing)
export function BackButton({ fallback = "/welcome" }: { fallback?: Href | null }) {
  const router = useRouter();

  function handlePress() {
    if (router.canGoBack()) router.back();
    else if (fallback) router.replace(fallback);
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="رجوع"
      onPress={handlePress}
      className="h-11 w-11 items-center justify-center rounded-2xl active:opacity-60"
      style={[{ backgroundColor: "#ffffff" }, CardShadow]}
    >
      <Text className="font-tajawal text-[32px] leading-[38px] text-text-primary">›</Text>
    </Pressable>
  );
}