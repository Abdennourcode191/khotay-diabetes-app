import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { TextField } from "../../../components/ui/TextField";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { useProfile } from "../../profile/ProfileContext";
import { updatePersonalInfo } from "../../profile/services/profileService";

export function EditPersonalInfoScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const [name, setName] = useState(profile?.fullName ?? "");
  const [age, setAge] = useState(profile?.age ? String(profile.age) : "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    if (saving) return;
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("اكتب اسمك كاملًا.");
      return;
    }
    const ageNumber = age ? Number(age) : null;
    if (ageNumber !== null && (ageNumber < 1 || ageNumber > 120)) {
      setError("أدخل عمرًا صحيحًا، من 1 إلى 120.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await updatePersonalInfo({ fullName: trimmed, age: ageNumber });
      router.replace("/profile-saved");
    } catch {
      setError(SAVE_ERROR_MESSAGE);
    } finally {
      setSaving(false);
    }
  }

  return (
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
        <ScreenHeader title="تعديل بياناتي" fallback="/my-profile" />

        <View className="mt-8 gap-3">
          <TextField label="الاسم" value={name} onChangeText={setName} autoComplete="name" />
          <TextField
            label="العمر"
            placeholder="مثال: 36"
            ltr
            keyboardType="number-pad"
            maxLength={3}
            value={age}
            onChangeText={(t) => setAge(t.replace(/\D/g, ""))}
          />
          <Text className="font-tajawal text-sm leading-5 text-text-secondary">
            لا تتغير معلوماتك حتى تضغط حفظ.
          </Text>
          {error ? <Text className="font-tajawal text-sm text-danger">{error}</Text> : null}
          <Button title="حفظ التعديلات" onPress={save} loading={saving} />
          <Button variant="secondary" title="إلغاء دون حفظ" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
