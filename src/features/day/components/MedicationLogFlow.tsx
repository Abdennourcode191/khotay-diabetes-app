import { ReactNode, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheet } from "../../../components/ui/BottomSheet";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { timeLabel } from "../../../constants/times";
import { ChoiceRow } from "../../onboarding/components/ChoiceRow";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import {
  addMedicationLog,
  setMedicationLogNote,
} from "../../medications/services/medicationLogService";
import type { Medication } from "../../medications/types";
import { schedulePostponedReminder } from "../../reminders/notifications";

type Step = "choose" | "postpone" | "taken" | "postponed" | "skipped";

type Props = {
  visible: boolean;
  medication: Medication | null;
  startAt: "choose" | "postpone";
  onClose: () => void;
  onDone: () => void;
};

const DELAYS = [
  { value: 15, label: "بعد 15 دقيقة" },
  { value: 30, label: "بعد 30 دقيقة" },
  { value: 60, label: "بعد ساعة" },
];

const pad = (n: number) => String(n).padStart(2, "0");

function FeedbackHeader({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle: string }) {
  return (
    <View className="items-center">
      <View className="h-16 w-16 items-center justify-center rounded-full bg-surface-soft">{icon}</View>
      <Text className="mt-[22px] text-center font-tajawal-bold text-[23px] leading-8 text-text-primary">{title}</Text>
      <Text className="mt-4 text-center font-tajawal text-base leading-[22px] text-text-secondary">{subtitle}</Text>
    </View>
  );
}

export function MedicationLogFlow({ visible, medication, startAt, onClose, onDone }: Props) {
  const [step, setStep] = useState<Step>(startAt);
  const [delay, setDelay] = useState(15);
  const [note, setNote] = useState("");
  const [logId, setLogId] = useState<string | null>(null);
  const [newTime, setNewTime] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!medication) return null;

  const reminder = medication.reminderTimes[0]
    ? ` · تذكيره ${timeLabel(medication.reminderTimes[0])}`
    : "";

  async function run(action: () => Promise<void>) {
    if (saving) return;
    setError("");
    setSaving(true);
    try {
      await action();
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  const markTaken = () =>
    run(async () => {
      setLogId(await addMedicationLog({ medication, status: "taken" }));
      setStep("taken");
    });

  const confirmPostpone = () =>
    run(async () => {
      const until = new Date(Date.now() + delay * 60000);
      const time = `${pad(until.getHours())}:${pad(until.getMinutes())}`;
      await addMedicationLog({ medication, status: "postponed", postponedUntil: time });
      await schedulePostponedReminder(medication.name, delay).catch((error: unknown) => {
        console.error("Unable to schedule postponed medication reminder", error);
      });
      setNewTime(time);
      setStep("postponed");
    });

  const saveSkipped = () =>
    run(async () => {
      await addMedicationLog({ medication, status: "skipped", note });
      onDone();
    });

  const finishTaken = () =>
    run(async () => {
      if (logId && note.trim()) await setMedicationLogNote(logId, note);
      onDone();
    });

  const close = () => (step === "taken" || step === "postponed" ? onDone() : onClose());
  const errorText = error ? (
    <Text className="mt-3 font-tajawal text-sm text-danger">{error}</Text>
  ) : null;

  return (
    <BottomSheet visible={visible} onClose={close} tone="white" handle>
      {step === "choose" ? (
        <>
          <Text className="mt-3.5 font-tajawal-bold text-[25px] leading-[35px] text-text-primary">
            تسجيل متابعة الدواء
          </Text>
          <Text className="mt-[9px] font-tajawal text-base leading-[22px] text-text-secondary">
            دوّن ما حدث، دون تغيير خطتك.
          </Text>

          <View className="mt-7 min-h-[92px] justify-center rounded-2xl bg-surface-soft px-5 py-3.5">
            <Text className="font-tajawal-bold text-lg leading-[25px] text-text-primary">{medication.name}</Text>
            <Text className="mt-2 font-tajawal text-[15px] text-text-secondary">الجدول كما أدخلته من وصفتي</Text>
          </View>

          <View className="mt-6 gap-3">
            <Button title="تمّ أخذ الدواء" onPress={markTaken} loading={saving} />
            <Button variant="secondary" title="ذكّرني لاحقًا" onPress={() => setStep("postpone")} />
            <Button variant="secondary" title="لم آخذه هذه المرة" onPress={() => setStep("skipped")} />
          </View>
          {errorText}
          <Text className="mt-[17px] text-center font-tajawal text-sm text-text-secondary">
            يمكنك إضافة ملاحظة في الخطوة التالية.
          </Text>
          <View className="mt-[19px]">
            <Button variant="secondary" title="إلغاء" onPress={onClose} />
          </View>
        </>
      ) : null}

      {step === "postpone" ? (
        <>
          <Text className="mt-1.5 font-tajawal-bold text-2xl leading-[34px] text-text-primary">ذكّرني لاحقًا</Text>
          <Text className="mt-3.5 font-tajawal text-base leading-[22px] text-text-secondary">
            اختر وقت التذكير التالي. لا يغيّر ذلك جدول وصفتك.
          </Text>
          <View className="mt-7 gap-3">
            {DELAYS.map((d) => (
              <ChoiceRow
                key={d.value}
                label={d.label}
                selected={delay === d.value}
                onPress={() => setDelay(d.value)}
              />
            ))}
          </View>
          {errorText}
          <View className="mt-8">
            <Button title="تأكيد التأجيل" onPress={confirmPostpone} loading={saving} />
          </View>
          <Pressable onPress={onClose} disabled={saving} className="h-11 items-center justify-center active:opacity-60">
            <Text className="font-tajawal-bold text-sm text-action">إلغاء</Text>
          </Pressable>
        </>
      ) : null}

      {step === "taken" ? (
        <>
          <FeedbackHeader
            icon={<Ionicons name="checkmark" size={24} color="#173a63" />}
            title="تمّ تسجيل المتابعة"
            subtitle={`${medication.name}${reminder}`}
          />
          <View className="mt-11">
            <TextField
              label="ملاحظة · اختياري"
              placeholder="أضف تفصيلًا تودّ الاحتفاظ به"
              multiline
              value={note}
              onChangeText={setNote}
            />
          </View>
          {errorText}
          <View className="mt-3">
            <Button title="العودة إلى يومي" onPress={finishTaken} loading={saving} />
          </View>
        </>
      ) : null}

      {step === "postponed" ? (
        <>
          <FeedbackHeader
            icon={<Ionicons name="notifications-outline" size={24} color="#173a63" />}
            title="تأجّل التذكير"
            subtitle={`${medication.name} · ${DELAYS.find((d) => d.value === delay)?.label}`}
          />
          <Text className="mt-10 text-center font-tajawal-medium text-[17px] leading-6 text-text-primary">
            {`الموعد الجديد: ${timeLabel(newTime)}`}
          </Text>
          <View className="mt-[42px]">
            <Button title="العودة إلى يومي" onPress={onDone} />
          </View>
        </>
      ) : null}

      {step === "skipped" ? (
        <>
          <FeedbackHeader
            icon={<Ionicons name="heart-outline" size={24} color="#173a63" />}
            title="سُجّل ما حدث"
            subtitle={`${medication.name} · لم آخذه هذه المرة`}
          />
          <View className="mt-11">
            <TextField
              label="سبب أو ملاحظة · اختياري"
              placeholder="يمكنك ترك هذا الحقل فارغًا"
              multiline
              value={note}
              onChangeText={setNote}
            />
          </View>
          <Text className="mt-3.5 text-center font-tajawal text-sm text-text-secondary">
            لا يغيّر هذا التسجيل تعليمات خطتك.
          </Text>
          {errorText}
          <View className="mt-[22px]">
            <Button title="حفظ والعودة" onPress={saveSkipped} loading={saving} />
          </View>
        </>
      ) : null}
    </BottomSheet>
  );
}
