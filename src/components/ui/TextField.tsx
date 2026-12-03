import { ReactNode } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & {
  label: string;
  trailing?: ReactNode; // e.g. the show/hide password button (sits at the end = left side in RTL)
  ltr?: boolean; // email and password are typed left-to-right
};

export function TextField({ label, trailing, ltr, style, ...inputProps }: Props) {
  return (
    <View>
      <Text className="mb-2 font-tajawal-medium text-sm text-ink">{label}</Text>

      <View
  className={`h-14 justify-center rounded-[14px] border bg-white ${
    inputProps.value ? "border-accent-soft" : "border-line"
  }`}
>
        <TextInput
          {...inputProps}
          placeholderTextColor="#536b87"
          className="h-full font-tajawal text-base text-ink"
          style={[
            {
              paddingVertical: 0,
              paddingStart: 16,
              paddingEnd: trailing ? 56 : 16,
              textAlign: "right",
              writingDirection: ltr ? "ltr" : "rtl",
            },
            style,
          ]}
        />
        {trailing ? (
          <View style={{ position: "absolute", end: 6, top: 5 }}>{trailing}</View>
        ) : null}
      </View>
    </View>
  );
}