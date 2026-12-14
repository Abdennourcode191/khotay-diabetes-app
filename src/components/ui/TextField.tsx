import { ReactNode } from "react";
import { Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & {
  label: string;
  trailing?: ReactNode; // e.g. the show/hide password button (sits at the end = left side in RTL)
  ltr?: boolean; // email and password are typed left-to-right
};

export function TextField({ label, trailing, ltr, style, ...inputProps }: Props) {
  const multiline = !!inputProps.multiline;

  return (
    <View>
      <Text className="mb-2 font-tajawal-medium text-small text-text-action">{label}</Text>

      <View
        className={`rounded-[16px] border bg-white ${
          multiline ? "h-[116px]" : "h-14 justify-center"
        } ${inputProps.value ? "border-mint" : "border-border"}`}
      >
        <TextInput
          {...inputProps}
          placeholderTextColor="#4d657c"
          className="h-full font-tajawal text-body text-text-action"
          style={[
            {
              paddingVertical: multiline ? 16 : 0,
              paddingStart: 16,
              paddingEnd: trailing ? 56 : 16,
              textAlign: "right",
              textAlignVertical: multiline ? "top" : "center",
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