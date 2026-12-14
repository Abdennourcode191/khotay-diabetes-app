import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, ViewProps } from "react-native";
import { Gradients } from "../../constants/theme";

export function PageWash({ children, style }: ViewProps) {
  return (
    <LinearGradient
      colors={[Gradients.pageWash[0], Gradients.pageWash[1]]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={[styles.wash, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wash: {
    height: 132,
  },
});
