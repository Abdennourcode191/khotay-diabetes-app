import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { BottomSheet } from "../../../components/ui/BottomSheet";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { formatDateInput, parseDateInput } from "../../../utils/date";
import { formatTimeInput, parseTimeInput } from "../../../utils/time";

type Props = {
  visible: boolean;
  value: Date;
  onSave: (date: Date) => void;
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

export function DateTimeSheet({ visible, value, onSave, onClose }: Props) {
  const hour24 = value.getHours();
  const [dateText, setDateText] = useState(
    `${pad(value.getDate())} / ${pad(value.getMonth() + 1)} / ${value.getFullYear()}`
  );
  const [timeText, setTimeText] = useState(
    `${hour24 % 12 === 0 ? 12 : hour24 % 12}:${pad(value.getMinutes())}`
  );
  const [period, setPeriod] = useState<"am" | "pm">(hour24 >= 12 ? "pm" : "am");
  const [error, setError] = useState("");

  function handleSave() {
    const day = parseDateInput(dateText, "past");
    if (!day.iso) {
      setError(day.error ?? "اكتب التاريخ كاملًا: يوم / شهر / سنة.");
      return;
    }
    const time = parseTimeInput(timeText, period);
    if (!time.time) {
      setError(time.error ?? "اكتب الوقت أولًا.");
      return;
    }

    const [y, m, d] = day.iso.split("-").map(Number);
    const [hh, mm] = time.time.split(":").map(Number);
    const result = new Date(y, m - 1, d, hh, mm);
    if (result.getTime() > Date.now() + 60000) {
      setError("لا يمكن تسجيل وقت قادم.");
      return;
    }
    onSave(result);
  }

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <Text className="font-tajawal-medium text-2xl leading-[34px] text-text-primary">التاريخ والوقت</Text>

      <View className="mt-[22px]">
        <TextField
          label="التاريخ"
          placeholder="يوم / شهر / سنة"
          ltr
          keyboardType="number-pad"
          value={dateText}
          onChangeText={(t) => setDateText(formatDateInput(t))}
        />
      </View>
      <View className="mt-5">
        <TextField
          label="الوقت"
          placeholder="7:45"
          ltr
          keyboardType="number-pad"
          value={timeText}
          onChangeText={(t) => setTimeText(formatTimeInput(t))}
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
        <Button title="حفظ" onPress={handleSave} />
      </View>
      <Pressable onPress={onClose} className="mt-4 h-11 items-center justify-center active:opacity-60">
        <Text className="font-tajawal-bold text-[15px] text-action">إلغاء</Text>
      </Pressable>
    </BottomSheet>
  );
}
