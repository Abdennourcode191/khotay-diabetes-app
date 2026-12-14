import { Image, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { AppLogo } from "../../../components/ui/AppLogo";
import { Button } from "../../../components/ui/Button";
import { useRouter } from "expo-router";
export function WelcomeScreen() {
  const insets = useSafeAreaInsets();
    const router = useRouter();
  return (
    <Screen
      className="px-7"
      style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }}
    >
      <AppLogo size="sm" />

      <Image
        source={require("../../../../assets/images/welcome-illustration.png")}
        className="mt-9 w-full"
        style={{ aspectRatio: 334 / 300 }}
        resizeMode="contain"
      />

      <View className="mt-9 flex-row items-start gap-3">
        <Text className="flex-1 font-tajawal-medium text-[32px] leading-[45px] text-text-primary">
          {"حياتك مستمرة\nونحن بجانبك"}
        </Text>
        <Image
          source={require("../../../../assets/images/sparkle.png")}
          style={{ width: 34, height: 34 }}
        />
      </View>

      <Text className="mt-9 font-tajawal text-[17px] leading-6 text-text-secondary">
        مساحة مريحة لمتابعة السكري يومًا بيوم، إلى جانب رعاية فريقك الطبي.
      </Text>

      <View className="flex-1" />

      <Button title="لنبدأ معًا" onPress={() => router.push("/sign-up")}/>
      <View className="mt-[22px]">
        <Button
          variant="link"
          title="لديّ حساب بالفعل"
          onPress={() => router.push("/sign-in")}
        />
      </View>
    </Screen>
  );
}