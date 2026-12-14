import { LinearGradient } from "expo-linear-gradient";
import { View, ViewProps } from "react-native";
import { Gradients } from "../../constants/theme";

// Every screen is wrapped in this: right-to-left direction + light background.
export function Screen({ style, ...props }: ViewProps) {
  return (
    <View
      {...props}
      className={`flex-1 bg-background ${props.className ?? ""}`}
      style={[{ direction: "rtl" }, style]}
    >
      <LinearGradient
        colors={[Gradients.pageWash[0], Gradients.pageWash[1]]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        pointerEvents="none"
        style={{ position: "absolute", start: 0, end: 0, top: 0, height: 132 }}
      />
      {props.children}
    </View>
  );
}