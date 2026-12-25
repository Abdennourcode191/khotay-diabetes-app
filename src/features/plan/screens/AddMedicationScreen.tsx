import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Href, useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { OnboardingStepLayout } from "../../onboarding/components/OnboardingStepLayout";
import { OptionSheet } from "../../onboarding/components/OptionSheet";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { TextField } from "../../../components/ui/TextField";
import { REMINDER_TIMES, timeLabel } from "../../../constants/times";
import { useMedications } from "../../medications/hooks/useMedications";
import { addMedication, updateMedication } from "../../medications/services/medicationService";
import { requestNotificationPermission } from "../../reminders/notifications";
import { NoteSheet } from "../components/NoteSheet";

export function AddMedicationScreen() {
  const router = useRouter();
  const { id, returnTo } = useLocalSearchParams<{ id?: string; returnTo?: string }>();
  const { medications } = useMedications();
  const editing = id ? medications.find((m) => m.id === id) : undefined;
  const isEdit = !!id;

  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [times, setTimes] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [filled, setFilled] = useState(false);
  const [timeSheetOpen, setTimeSheetOpen] = useState(false);
  const [noteSheetOpen, setNoteSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formKey, setFormKey] = useState(0);

  // Editing: fill the form once, as soon as the saved medication arrives
  useEffect(() => {
    if (editing && !filled) {
      setName(editing.name);
      setInstructions(editing.instructions ?? "");
      setTimes(editing.reminderTimes);
      setNote(editing.note ?? "");
      setFilled(true);
    }
  }, [editing, filled]);

  const canSave = name.trim().length > 0;
  const availableTimes = REMINDER_TIMES.filter((t) => !times.includes(t.value));

  async function save(addAnother: boolean) {
    if (saving || !canSave) return;
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const input = { name, instructions, reminderTimes: times, note };
      if (times.length > 0) await requestNotificationPermission();
      if (isEdit && id) {
        await updateMedication(id, input);
        router.dismissTo((returnTo ?? "/medications") as Href);
        return;
      }
      await addMedication(input);
      if (addAnother) {
        setName("");
        setInstructions("");
        setTimes([]);
        setNote("");
        setNotice("✓ تمت إضافة الدواء");
        setFormKey((k) => k + 1); // brings the empty form back to the top
      } else {
        if (returnTo) router.dismissTo(returnTo as Href);
        else router.dismissTo({ pathname: "/medications", params: { added: String(Date.now()) } });
      }
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <OnboardingStepLayout
        key={formKey}
        step={2}
        label="إعداد خطتك"
        titleSize="md"
        linkTone="primary"
        title={isEdit ? "عدّل دواءك" : "أضف دواءك يدويًا"}
        subtitle="انقل الاسم والتعليمات من وصفتك. خُطاي لا يقترح جرعات ولا يغيّر علاجك."
        primaryLabel={isEdit ? "حفظ التعديلات" : "حفظ الدواء"}
        onPrimary={() => save(false)}
        primaryLoading={saving}
        primaryDisabled={!canSave}
        secondaryLabel={isEdit ? undefined : "حفظ وإضافة دواء آخر"}
        onSecondary={() => save(true)}
        secondaryDisabled={!canSave}
        error={error}
      >
        {notice ? (
          <Text className="mb-4 font-tajawal-medium text-sm text-text-primary">{notice}</Text>
        ) : null}

        <TextField
          label="اسم الدواء في وصفتك"
          placeholder="اكتب الاسم كما ورد في وصفتك"
          value={name}
          onChangeText={setName}
        />
        <View className="mt-5">
          <TextField
            label="التعليمات الموصوفة"
            placeholder="اكتب التعليمات كما وردت في وصفتك"
            multiline
            value={instructions}
            onChangeText={setInstructions}
          />
        </View>

        <Text className="mt-6 font-tajawal-medium text-sm text-text-primary">التذكير (اختياري)</Text>
        <View className="mt-2.5 min-h-14 flex-row items-center gap-3 rounded-2xl border border-border bg-white py-2 pe-[15px] ps-[21px]">
          <View className="flex-1 flex-row flex-wrap items-center gap-2">
            {times.length === 0 ? (
              <Text className="font-tajawal text-[17px] text-text-secondary">اختر وقت التذكير</Text>
            ) : (
              times.map((t) => (
                <Pressable
                  key={t}
                  onPress={() => setTimes((list) => list.filter((x) => x !== t))}
                  accessibilityLabel={`حذف وقت ${timeLabel(t)}`}
                  className="flex-row items-center gap-1.5 rounded-full bg-surface-soft px-3 py-1.5"
                >
                  <Text className="font-tajawal-medium text-[15px] text-text-primary">{timeLabel(t)}</Text>
                  <Ionicons name="close" size={14} color="#173a63" />
                </Pressable>
              ))
            )}
          </View>
          <Pressable
            onPress={() => setTimeSheetOpen(true)}
            disabled={availableTimes.length === 0}
            hitSlop={8}
            accessibilityLabel="إضافة وقت تذكير"
          >
            <Ionicons name="add" size={24} color="#2563eb" />
          </Pressable>
        </View>
        <Text className="mt-2.5 font-tajawal text-sm text-text-secondary">
          وقت تذكير اخترته أنت، وليس موعدًا مقترحًا للعلاج.
        </Text>

        <Pressable onPress={() => setNoteSheetOpen(true)} className="mt-3.5 items-center active:opacity-60">
          <Text className="font-tajawal-bold text-[15px] leading-[21px] text-action">
            {note ? "تعديل الملاحظة" : "إضافة ملاحظة (اختياري)"}
          </Text>
        </Pressable>
      </OnboardingStepLayout>

      <OptionSheet
        visible={timeSheetOpen}
        title="وقت يناسب يومك"
        options={availableTimes}
        onSelect={(value) => {
          setTimes((list) => [...list, value].sort());
          setTimeSheetOpen(false);
        }}
        onClose={() => setTimeSheetOpen(false)}
      />
      <NoteSheet
        visible={noteSheetOpen}
        value={note}
        onSave={(n) => {
          setNote(n);
          setNoteSheetOpen(false);
        }}
        onClose={() => setNoteSheetOpen(false)}
      />
    </>
  );
}
