import { useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../../components/ui/Button";
import { MainScreen } from "../../../components/ui/MainScreen";
import { ScreenHeader } from "../../../components/ui/ScreenHeader";
import { DIABETES_TYPE_LABEL, TIMEFRAME_LABEL } from "../../../constants/diabetes";
import { signOutUser } from "../../auth/services/authService";
import { useProfile } from "../../profile/ProfileContext";

export function MyProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const diabetes = profile?.diabetesProfile;

  const typeText = diabetes?.type ? DIABETES_TYPE_LABEL[diabetes.type] : "لم يُحدَّد النوع";
  const yearText = diabetes?.diagnosisYear
    ? String(diabetes.diagnosisYear)
    : diabetes?.diagnosisTimeframe
      ? (TIMEFRAME_LABEL[diabetes.diagnosisTimeframe] ?? "غير محددة")
      : "غير محددة";

  async function logout() {
    if (signingOut) return;
    setSigningOut(true);
    setError("");
    try {
      await signOutUser();
    } catch {
      setError("تعذّر تسجيل الخروج. حاول مجددًا.");
    } finally {
      setSigningOut(false);
    }
  }

  function confirmLogout() {
    Alert.alert(
      "تسجيل الخروج",
      "هل تريد تسجيل الخروج من حسابك؟",
      [
        { text: "إلغاء", style: "cancel" },
        { text: "تسجيل الخروج", style: "destructive", onPress: logout },
      ]
    );
  }

  return (
    <MainScreen active="my-data">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: 24,
        }}
      >
        <ScreenHeader title="ملفي الشخصي" fallback="/my-data" />

        <View className="mt-8 gap-3">
          <View className="gap-1.5 rounded-2xl bg-surface-soft px-4 py-3.5">
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">المعلومات الشخصية</Text>
            <Text className="font-tajawal-bold text-2xl leading-[34px] text-text-primary">
              {profile?.fullName ?? "—"}
            </Text>
            <Text className="font-tajawal text-base leading-[22px] text-text-secondary">
              {profile?.age ? `${profile.age} سنة` : "لم تُضف عمرك بعد"}
            </Text>
          </View>
          <Button
            title="تعديل المعلومات الشخصية"
            onPress={() => router.push("/edit-personal-info")}
          />

          <View className="gap-1.5 rounded-2xl bg-white px-4 py-3.5">
            <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">معلومات السكري</Text>
            <Text className="font-tajawal-bold text-lg leading-[25px] text-text-primary">{typeText}</Text>
            <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">سنة التشخيص</Text>
            <Text className="font-tajawal text-lg leading-[25px] text-text-primary">{yearText}</Text>
          </View>
          <Button
            variant="secondary"
            title="تعديل معلومات السكري"
            onPress={() => router.push("/edit-diabetes-info")}
          />

          <Text className="font-tajawal text-[13px] leading-[18px] text-text-secondary">
            هذه معلومات أدخلتها بنفسك، وليست ملفًا طبيًا.
          </Text>

          {error ? (
            <Text className="font-tajawal text-sm text-danger">{error}</Text>
          ) : null}
          <Button
            variant="secondary"
            title="تسجيل الخروج"
            onPress={confirmLogout}
            loading={signingOut}
          />
        </View>
      </ScrollView>
    </MainScreen>
  );
}
