import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheet } from "../../../components/ui/BottomSheet";
import { Button } from "../../../components/ui/Button";
import { PickerField } from "../../../components/ui/PickerField";
import { TextField } from "../../../components/ui/TextField";
import { formatTimeInput, parseTimeInput } from "../../../utils/time";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";

type Props = {
  visible: boolean;
  categoryTitle: string;
  onSave: (time: string) => Promise<void>;
  onClose: () => void;
};

export function ReminderSheet({ visible, categoryTitle, onSave, onClose }: Props) {
  const [text, setText] = useState("");
  const [period, setPeriod] = useState<"am" | "pm">("pm");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setText("");
      setPeriod("pm");
      setError("");
    }
  }, [visible]);

  async function handleSave() {
    const result = parseTimeInput(text, period);
    if (!result.time) {
      setError(result.error ?? "اكتب الوقت أولًا.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await onSave(result.time);
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <Text className="font-tajawal-medium text-2xl leading-[34px] text-text-primary">تذكير من اختيارك</Text>
      <Pressable
        onPress={onClose}
        className="absolute h-11 w-20 items-center justify-center active:opacity-60"
        style={{ left: 12, top: 12 }}
      >
        <Text className="font-tajawal-bold text-sm text-action">إلغاء</Text>
      </Pressable>

      <View className="mt-[22px]">
        <PickerField label="فئة المتابعة" value={categoryTitle} placeholder="" onPress={() => {}} />
      </View>

      <View className="mt-5">
        <TextField
          label="الوقت الذي يناسبك"
          placeholder="7:45"
          ltr
          keyboardType="number-pad"
          value={text}
          onChangeText={(t) => setText(formatTimeInput(t))}
          trailing={
            <Pressable
              onPress={() => setPeriod(period === "am" ? "pm" : "am")}
              className="h-11 items-center justify-center"
            >
              <View className="rounded-full bg-surface-soft px-3 py-1.5">
                <Text className="font-tajawal-bold text-sm text-text-primary">
                  {period === "am" ? "صباحًا" : "مساءً"}
                </Text>
              </View>
            </Pressable>
          }
        />
      </View>

      {error ? <Text className="mt-[11px] font-tajawal text-sm text-danger">{error}</Text> : null}

      <View className="mt-7">
        <Button title="حفظ التذكير" onPress={handleSave} loading={saving} />
      </View>
    </BottomSheet>
  );
}
