import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheet } from "../../../components/ui/BottomSheet";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";

type Props = {
  visible: boolean;
  value: string;
  onSave: (note: string) => void;
  onClose: () => void;
};

export function NoteSheet({ visible, value, onSave, onClose }: Props) {
  const [text, setText] = useState("");

  // Each time the sheet opens, it starts from the saved note
  useEffect(() => {
    if (visible) setText(value);
  }, [visible, value]);

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <Text className="font-tajawal-medium text-2xl leading-[34px] text-text-primary">ملاحظة اختيارية</Text>

      <View className="mt-[18px]">
        <TextField
          label="ملاحظتك"
          placeholder="أي تفاصيل شخصية مرتبطة بروتينك، دون تغيير تعليمات وصفتك."
          multiline
          value={text}
          onChangeText={setText}
        />
      </View>

      <View className="mt-11">
        <Button title="حفظ الملاحظة" onPress={() => onSave(text.trim())} />
      </View>
      <Pressable onPress={onClose} className="mt-6 items-center active:opacity-60">
        <Text className="font-tajawal-bold text-[15px] leading-[21px] text-action">إلغاء</Text>
      </Pressable>
    </BottomSheet>
  );
}