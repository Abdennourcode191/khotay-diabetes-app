import { useState } from "react";
import { Pressable, TextInputProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TextField } from "./TextField";

type Props = Omit<TextInputProps, "secureTextEntry"> & { label: string };

export function PasswordField({ label, ...props }: Props) {
  const [show, setShow] = useState(false);

  return (
    <TextField
      {...props}
      label={label}
      ltr
      secureTextEntry={!show}
      autoCapitalize="none"
      autoCorrect={false}
      trailing={
        <Pressable
          onPress={() => setShow(!show)}
          accessibilityLabel={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
          className="h-11 w-11 items-center justify-center"
        >
          <Ionicons name={show ? "eye-off-outline" : "eye-outline"} size={22} color="#173a63" />
        </Pressable>
      }
    />
  );
}