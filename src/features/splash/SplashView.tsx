import { useEffect, useRef } from "react";
import { Animated, Easing, Image, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AppLogo } from "../../components/ui/AppLogo";
import { SPLASH_MIN_MS } from "../../hooks/useAppBootstrap";

export function SplashView() {
  const insets = useSafeAreaInsets();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: SPLASH_MIN_MS,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false, // animating width needs the JS driver
    }).start();
  }, [progress]);

  const barWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 64],
  });

  return (
    <View
      className="flex-1 overflow-hidden bg-action-link"
      style={{ direction: "rtl" }}
    >
      {/* Soft horizon: a wide flattened circle peeking from the bottom */}
      <View
        style={{
          position: "absolute",
          alignSelf: "center",
          bottom: -373,
          width: 780,
          height: 780,
          borderRadius: 390,
          backgroundColor: "#1d54cb",
          transform: [{ scaleY: 0.3 }],
        }}
      />

      <View className="items-center" style={{ paddingTop: insets.top + 19 }}>
        <AppLogo variant="white" size="lg" />

        <Image
          source={require("../../../assets/images/splash-illustration.png")}
          style={{ width: 310, height: 290, marginTop: 32 }}
          resizeMode="contain"
        />

        <Text className="mt-[30px] text-center font-tajawal-bold text-[32px] leading-[45px] text-white">
          {"رحلة علاجك،\nخطوة بخطوة"}
        </Text>

        <Text className="mt-5 px-8 text-center font-tajawal-medium text-[17px] leading-6 text-[#e7f0ff]">
          {"نساندك في تنظيم روتينك ومتابعة علاجك،\nوفق توجيهات فريقك الطبي."}
        </Text>
      </View>

      {/* Loading bar */}
      <View
        style={{
          position: "absolute",
          alignSelf: "center",
          bottom: insets.bottom + 41,
          width: 64,
          height: 3,
          borderRadius: 2,
          backgroundColor: "#e3eeff",
          overflow: "hidden",
        }}
      >
        <Animated.View
          style={{ width: barWidth, height: 3, backgroundColor: "#ffffff" }}
        />
      </View>
    </View>
  );
}