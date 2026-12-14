import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { Href, useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { PickerField } from "../../../components/ui/PickerField";
import { TextField } from "../../../components/ui/TextField";
import { timeLabel } from "../../../constants/times";
import { formatDayMonthYear } from "../../../utils/date";
import { addGlucoseRecord } from "../../glucose/services/glucoseService";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { DateTimeSheet } from "../components/DateTimeSheet";

const pad = (n: number) => String(n).padStart(2, "0");

export function GlucoseLogScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  const [value, setValue] = useState("");
  const [when, setWhen] = useState(() => new Date());
  const [context, setContext] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const whenText = `${formatDayMonthYear(when)} · ${timeLabel(
    `${pad(when.getHours())}:${pad(when.getMinutes())}`
  )}`;

  async function save() {
    if (saving) return;
    const number = Number(value);
    if (!Number.isInteger(number) || number < 10 || number > 999) {
      setError("أدخل رقمًا صحيحًا، من 10 إلى 999.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await addGlucoseRecord({ value: number, measuredAt: when, context });
      if (returnTo) router.dismissTo(returnTo as Href);
      else router.dismissTo({ pathname: "/my-day", params: { saved: `glucose:${Date.now()}` } });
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
          تسجيل قراءة السكر
        </Text>
        <Text className="mt-[7px] font-tajawal text-base leading-[22px] text-text-secondary">
          أضف القراءة كما ظهرت على جهازك.
        </Text>

        <View className="mt-11 gap-[18px]">
          <TextField
            label="قراءة السكر · mg/dL"
            placeholder="مثال: 128"
            ltr
            keyboardType="number-pad"
            maxLength={3}
            value={value}
            onChangeText={(t) => setValue(t.replace(/\D/g, ""))}
          />
          <PickerField
            label="التاريخ والوقت"
            value={whenText}
            placeholder=""
            onPress={() => setSheetOpen(true)}
          />
          <TextField
            label="سياق القراءة · اختياري"
            placeholder="مثل: بعد وجبة أو قبل النوم"
            value={context}
            onChangeText={setContext}
          />
        </View>

        <Text className="mt-3.5 font-tajawal-medium text-sm text-text-secondary">الوحدة المحددة: mg/dL</Text>
        <Text className="mt-5 font-tajawal text-[15px] leading-[21px] text-text-secondary">
          هذا سجل شخصي، ولا يفسّر التطبيق القراءة.
        </Text>

        {error ? <Text className="mt-3 font-tajawal text-sm text-danger">{error}</Text> : null}

        <View className="mt-6">
          <Button title="حفظ القراءة" onPress={save} loading={saving} disabled={value.length === 0} />
        </View>
        <View className="mt-2 pt-2">
          <Button variant="secondary" title="إلغاء" onPress={() => router.back()} />
        </View>
      </ScrollView>

      <DateTimeSheet
        key={`${sheetOpen}-${when.getTime()}`}
        visible={sheetOpen}
        value={when}
        onSave={(date) => {
          setWhen(date);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </MainScreen>
  );
}
