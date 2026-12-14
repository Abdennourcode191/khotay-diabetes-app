import { View, ViewProps } from "react-native";

// Every screen is wrapped in this: right-to-left direction + light background.
export function Screen({ style, ...props }: ViewProps) {
  return (
    <View
      {...props}
      className={`flex-1 bg-background ${props.className ?? ""}`}
      style={[{ direction: "rtl" }, style]}
    />
  );
}