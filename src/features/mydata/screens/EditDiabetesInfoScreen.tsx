import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { PickerField } from "../../../components/ui/PickerField";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { TextField } from "../../../components/ui/TextField";
import { DIABETES_TYPE_LABEL, DIABETES_TYPES } from "../../../constants/diabetes";
import { OptionSheet } from "../../onboarding/components/OptionSheet";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { useProfile } from "../../profile/ProfileContext";
import { updateDiabetesInfo } from "../../profile/services/profileService";

export function EditDiabetesInfoScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const [type, setType] = useState<string | null>(profile?.diabetesProfile?.type ?? null);
  const [year, setYear] = useState(
    profile?.diabetesProfile?.diagnosisYear ? String(profile.diabetesProfile.diagnosisYear) : ""
  );
  const [sheetOpen, setSheetOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    if (saving) return;
    const yearNumber = year ? Number(year) : null;
    const thisYear = new Date().getFullYear();
    if (yearNumber !== null && (year.length !== 4 || yearNumber < 1950 || yearNumber > thisYear)) {
      setError(`أدخل سنة صحيحة، من 1950 إلى ${thisYear}.`);
      return;
    }
    setError("");
    setSaving(true);
    try {
      await updateDiabetesInfo({ type, diagnosisYear: yearNumber });
      router.replace("/profile-saved");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <MainScreen active="my-data">
        <ScrollView
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          contentContainerStyle={{
            paddingHorizontal: 28,
            paddingTop: insets.top + 9,
            paddingBottom: 24,
          }}
        >
          <ScreenHeader title="تعديل معلومات السكري" fallback="/my-profile" />

          <View className="mt-8 gap-3">
            <Text className="font-tajawal text-sm leading-5 text-text-secondary">
              هذا لا يحدد علاجًا أو جرعة.
            </Text>
            <PickerField
              label="نوع السكري"
              placeholder="اختر النوع"
              value={type ? DIABETES_TYPE_LABEL[type] : null}
              onPress={() => setSheetOpen(true)}
            />
            <TextField
              label="سنة التشخيص"
              placeholder="مثال: 2021"
              ltr
              keyboardType="number-pad"
              maxLength={4}
              value={year}
              onChangeText={(t) => setYear(t.replace(/\D/g, ""))}
            />
            {error ? <Text className="font-tajawal text-sm text-danger">{error}</Text> : null}
            <Button title="حفظ معلومات السكري" onPress={save} loading={saving} />
            <Button variant="secondary" title="إلغاء دون حفظ" onPress={() => router.back()} />
          </View>
        </ScrollView>
      </MainScreen>

      <OptionSheet
        visible={sheetOpen}
        title="نوع السكري"
        options={DIABETES_TYPES}
        onSelect={(value) => {
          setType(value);
          setSheetOpen(false);
        }}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}
