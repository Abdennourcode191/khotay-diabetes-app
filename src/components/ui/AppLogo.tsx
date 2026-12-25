import { Image, Text, View } from "react-native";

const logos = {
  white: require("../../../assets/images/logo-white.png"),
  navy: require("../../../assets/images/logo-navy.png"),
};

type Props = {
  variant?: "white" | "navy"; // white on the blue splash, navy on light screens
  size?: "lg" | "sm"; // lg = splash (stacked), sm = welcome header (row)
};

export function AppLogo({ variant = "navy", size = "sm" }: Props) {
  const isLarge = size === "lg";
  const markSize = isLarge ? 46 : 28;

  return (
    <View
      className={isLarge ? "items-center gap-2" : "flex-row items-center gap-5"}
    >
      <Image
        source={logos[variant]}
        style={{ width: markSize, height: markSize }}
        resizeMode="contain"
      />
      <Text
                        className={`${
          isLarge
            ? "font-tajawal-medium text-[40px]"
            : "font-tajawal-bold text-2xl"
        } ${variant === "white" ? "text-white" : "text-text-primary"}`}
      >
        خُطاي
      </Text>
    </View>
  );
}