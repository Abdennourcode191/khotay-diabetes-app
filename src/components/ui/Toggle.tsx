import { Pressable, View } from "react-native";

type Props = { value: boolean; onChange?: (value: boolean) => void };

// Without onChange it is only a picture of the switch, so a parent card can handle the tap
export function Toggle({ value, onChange }: Props) {
  const track = (
    <View className={`h-[30px] w-[50px] rounded-full ${value ? "bg-primary" : "bg-[#7b90aa]"}`}>
      <View
        className="absolute top-1 h-[22px] w-[22px] rounded-full bg-white"
        style={{ left: value ? 6 : 24 }}
      />
    </View>
  );

  if (!onChange) return track;

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
    >
      {track}
    </Pressable>
  );
}