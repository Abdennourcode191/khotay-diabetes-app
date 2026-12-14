import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheet } from "../../../components/ui/BottomSheet";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { formatDateInput, isoToDisplay, parseDateInput } from "../../../utils/date";

type Props = {
  visible: boolean;
  value: string | null; // the saved date, as YYYY-MM-DD
  onSave: (isoDate: string | null) => void;
  onClose: () => void;
};

export function AppointmentSheet({ visible, value, onSave, onClose }: Props) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  // Each time the sheet opens, it starts from the saved date
  useEffect(() => {
    if (visible) {
      setText(value ? isoToDisplay(value) : "");
      setError("");
    }
  }, [visible, value]);

  function handleSave() {
    const result = parseDateInput(text);
    if (result.error) {
      setError(result.error);
      return;
    }
    onSave(result.iso);
  }

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <Text className="font-tajawal-medium text-2xl leading-[34px] text-text-primary">
        موعدك القادم (اختياري)
      </Text>
      <Text className="mt-3.5 font-tajawal text-base leading-[22px] text-text-secondary">
        أدخل الموعد الذي حدده لك فريقك الطبي، إن كان لديك موعد.
      </Text>

      <View className="mt-9">
        <TextField
          label="تاريخ الموعد"
          placeholder="يوم / شهر / سنة"
          ltr
          keyboardType="number-pad"
          value={text}
          onChangeText={(t) => setText(formatDateInput(t))}
        />
      </View>

      {error ? <Text className="mt-[11px] font-tajawal text-sm text-danger">{error}</Text> : null}

      <View className="mt-[34px]">
        <Button title="حفظ الموعد" onPress={handleSave} />
      </View>
      <Pressable onPress={() => onSave(null)} className="mt-6 items-center active:opacity-60">
        <Text className="font-tajawal-bold text-[15px] leading-[21px] text-action">
          ليس لديّ موعد الآن
        </Text>
      </Pressable>
    </BottomSheet>
  );
}
