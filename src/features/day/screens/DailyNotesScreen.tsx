import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { TextField } from "../../../components/ui/TextField";
import { formatLongDate } from "../../../utils/date";
import { useTodayNote } from "../../notes/hooks/useTodayNote";
import { saveDailyNote, type NoteTag } from "../../notes/services/noteService";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";

const TAGS: { value: NoteTag; label: string }[] = [
  { value: "sleep", label: "نوم" },
  { value: "meals", label: "وجبات" },
  { value: "activity", label: "نشاط" },
  { value: "other", label: "أخرى" },
];

export function DailyNotesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { note, loaded } = useTodayNote();
  const [text, setText] = useState("");
  const [tag, setTag] = useState<NoteTag | null>(null);
  const [filled, setFilled] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loaded || filled) return;
    const timer = setTimeout(() => {
      if (note) {
        setText(note.text);
        setTag(note.tag);
      }
      setFilled(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [loaded, filled, note]);

  async function save() {
    if (saving || text.trim().length === 0) return;
    setError("");
    setSaving(true);
    try {
      await saveDailyNote({ text, tag });
      router.dismissTo({ pathname: "/my-day", params: { saved: `note:${Date.now()}` } });
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <MainScreen>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <BackButton fallback="/my-day" />
        <Text className="mt-2.5 font-tajawal-bold text-[28px] leading-[39px] text-text-primary">
          ملاحظات يومي
        </Text>
        <Text className="mt-[7px] font-tajawal text-base leading-[22px] text-text-secondary">
          {formatLongDate(new Date())}
        </Text>

        <View className="mt-[42px]">
          <TextField
            label="تفاصيل أودّ تذكّرها · اختياري"
            placeholder="كان يومي مزدحمًا، وأردت أن أحتفظ ببعض التفاصيل."
            multiline
            value={text}
            onChangeText={setText}
          />
        </View>

        <Text className="mt-[30px] font-tajawal-medium text-base leading-[22px] text-text-primary">
          سياق الملاحظة · اختياري
        </Text>
        <View className="mt-4 flex-row gap-2">
          {TAGS.map((t) => {
            const selected = tag === t.value;
            return (
              <Pressable
                key={t.value}
                onPress={() => setTag(selected ? null : t.value)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                className={`h-[42px] flex-1 items-center justify-center rounded-xl border border-border ${
                  selected ? "bg-surface-soft" : "bg-white"
                }`}
              >
                <Text
                  className={`font-tajawal-medium text-[15px] ${
                    selected ? "text-action" : "text-text-secondary"
                  }`}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text className="mt-[26px] font-tajawal text-sm text-text-secondary">
          تُحفظ الملاحظة عند اختيار «حفظ الملاحظة»
        </Text>
        <Text className="mt-7 font-tajawal text-base leading-[22px] text-text-secondary">
          مساحة لك، يمكنك تركها فارغة أو العودة إليها لاحقًا.
        </Text>

        {error ? <Text className="mt-3 font-tajawal text-sm text-danger">{error}</Text> : null}

        <View className="mt-10">
          <Button
            title="حفظ الملاحظة"
            onPress={save}
            loading={saving}
            disabled={text.trim().length === 0}
          />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
