import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { BackButton } from "../../../components/ui/BackButton";
import { TextField } from "../../../components/ui/TextField";
import { PasswordField } from "../../../components/ui/PasswordField";
import { Button } from "../../../components/ui/Button";
import { ConsentCheckbox } from "../components/ConsentCheckbox";
import { authErrorMessage, MIN_PASSWORD_LENGTH, signUp } from "../services/authService";

export function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canSubmit =
    fullName.trim().length > 1 &&
    email.trim().length > 0 &&
    password.length >= MIN_PASSWORD_LENGTH &&
    accepted;

  async function handleSignUp() {
    if (loading || !canSubmit) return;
    setError("");
    setLoading(true);
    try {
      await signUp(fullName, email, password);
      
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: insets.bottom + 14,
        }}
      >
        <BackButton />

        <Text className="mt-5 font-tajawal-bold text-xs text-text-secondary">
          خطوتك الأولى تبدأ هنا
        </Text>
        <Text className="mt-3.5 font-tajawal-medium text-[30px] leading-[42px] text-text-primary">
          أنشئ حسابك
        </Text>
        <Text className="mt-[11px] font-tajawal text-base text-text-secondary">
          خطوات بسيطة، وتجربة تناسبك.
        </Text>

        <View className="mt-[38px] gap-[17px]">
          <TextField
            label="الاسم الكامل"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
          />
          <TextField
            label="البريد الإلكتروني"
            ltr
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
          />
          <PasswordField
            label="كلمة المرور"
            value={password}
            onChangeText={setPassword}
            autoComplete="new-password"
            textContentType="newPassword"
          />
        </View>

        <Text className="mt-[7px] font-tajawal text-sm text-text-secondary">
          استخدم 12 حرفًا على الأقل.
        </Text>

        <View className="mt-[21px]">
          <ConsentCheckbox checked={accepted} onToggle={() => setAccepted(!accepted)} />
        </View>

        {error ? (
          <Text className="mt-[11px] font-tajawal text-sm text-danger">{error}</Text>
        ) : null}

        <View style={{ marginTop: error ? 14 : 33 }}>
          <Button
            title="إنشاء الحساب"
            onPress={handleSignUp}
            loading={loading}
            disabled={!canSubmit}
          />
        </View>

        <View className="flex-1" />
        <Pressable
          onPress={() => router.replace("/sign-in")}
          className="mb-2 mt-7 items-center active:opacity-60"
        >
          <Text className="font-tajawal-bold text-[15px] text-text-primary">
            لديك حساب؟ سجّل الدخول
          </Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}