import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BackButton } from "../../../components/ui/BackButton";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { TextField } from "../../../components/ui/TextField";
import { useTodayLifestyle } from "../../activity/hooks/useTodayLifestyle";
import { saveLifestyle } from "../../activity/services/lifestyleService";
import { ChoiceRow } from "../../onboarding/components/ChoiceRow";
import { SAVE_ERROR_MESSAGE } from "../../onboarding/services/onboardingService";
import { useProfile } from "../../profile/ProfileContext";

export function ActivityHabitsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const { activity, habits, loaded } = useTodayLifestyle();

  const [wantActivity, setWantActivity] = useState(!!profile?.followUpPreferences?.activity);
  const [wantHabits, setWantHabits] = useState(!!profile?.followUpPreferences?.habits);
  const [minutes, setMinutes] = useState("");
  const [details, setDetails] = useState("");
  const [filled, setFilled] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loaded || filled) return;
    const timer = setTimeout(() => {
      if (activity) {
        setWantActivity(true);
        setMinutes(activity.minutes ? String(activity.minutes) : "");
        setDetails(activity.details ?? "");
      }
      if (habits) {
        setWantHabits(true);
        if (!activity) setDetails(habits.details ?? "");
      }
      setFilled(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [loaded, filled, activity, habits]);

  const canSave = wantActivity || wantHabits;

  async function save() {
    if (saving || !canSave) return;
    const number = minutes ? Number(minutes) : null;
    if (wantActivity && number !== null && (number < 1 || number > 600)) {
      setError("أدخل مدة صحيحة بالدقائق، من 1 إلى 600.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await saveLifestyle({
        activity: wantActivity ? { minutes: number, details } : null,
        habits: wantHabits ? { details } : null,
      });
      router.dismissTo({ pathname: "/my-day", params: { saved: `lifestyle:${Date.now()}` } });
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
          النشاط والعادات
        </Text>
        <Text className="mt-[7px] font-tajawal text-base leading-[22px] text-text-secondary">
          سجّل ما يناسب يومك، دون أهداف مفروضة.
        </Text>

        <Text className="mt-9 font-tajawal-bold text-lg leading-[25px] text-text-primary">
          ما الذي تودّ تسجيله؟
        </Text>
        <View className="mt-[15px] gap-3">
          <ChoiceRow
            multiple
            label="النشاط اليومي"
            selected={wantActivity}
            onPress={() => setWantActivity(!wantActivity)}
          />
          <ChoiceRow
            multiple
            label="العادات اليومية"
            selected={wantHabits}
            onPress={() => setWantHabits(!wantHabits)}
          />
        </View>

        {wantActivity ? (
          <View className="mt-8">
            <TextField
              label="مدة النشاط بالدقائق · اختياري"
              placeholder="مثال: 20"
              ltr
              keyboardType="number-pad"
              maxLength={3}
              value={minutes}
              onChangeText={(t) => setMinutes(t.replace(/\D/g, ""))}
            />
          </View>
        ) : null}
        {canSave ? (
          <View className="mt-5">
            <TextField
              label="تفاصيل إضافية · اختياري"
              placeholder="مثل: مشي في الحي"
              value={details}
              onChangeText={setDetails}
            />
          </View>
        ) : null}

        {error ? <Text className="mt-3 font-tajawal text-sm text-danger">{error}</Text> : null}

        <View className="mt-9">
          <Button title="حفظ المتابعة" onPress={save} loading={saving} disabled={!canSave} />
        </View>
        <Text className="mt-3 text-center font-tajawal text-sm text-text-secondary">
          يمكنك تحديث هذا السجل في أي وقت.
        </Text>
      </ScrollView>
    </MainScreen>
  );
}
