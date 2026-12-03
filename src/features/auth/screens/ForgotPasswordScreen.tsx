import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { BackButton } from "../../../components/ui/BackButton";
import { TextField } from "../../../components/ui/TextField";
import { Button } from "../../../components/ui/Button";
import { authErrorMessage, sendResetLink } from "../services/authService";

export function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const goToSignIn = () =>
    router.canGoBack() ? router.back() : router.replace("/sign-in");

  async function handleSend() {
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      await sendResetLink(email);
      setSent(true);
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

        {sent ? (
          <>
            <View className="mt-[34px] h-[88px] w-[88px] items-center justify-center rounded-[28px] bg-soft">
              <Ionicons name="mail-outline" size={44} color="#173a63" />
            </View>
            <Text className="mt-9 font-tajawal-medium text-[32px] leading-[45px] text-ink">
              تفقّد بريدك الإلكتروني.
            </Text>
            <Text className="mt-[13px] font-tajawal text-[17px] leading-6 text-muted">
              إذا كان هذا البريد مرتبطًا بحساب، فسيصلك رابط لاستعادته.
            </Text>

            <View className="mt-[55px] min-h-[140px] rounded-[20px] bg-soft p-5">
              <Text className="font-tajawal-bold text-[17px] text-ink">
                بداية جديدة، بأمان.
              </Text>
              <Text className="mt-[11px] font-tajawal text-base leading-[22px] text-ink">
                افتح الرابط في بريدك لاختيار كلمة مرور جديدة. الرابط صالح لفترة محدودة، فاستخدمه قريبًا.
              </Text>
            </View>

            <View className="flex-1" />
            <View className="mt-8">
              <Button title="العودة لتسجيل الدخول" onPress={goToSignIn} />
            </View>
            <Pressable
              onPress={() => {
                setSent(false);
                setEmail("");
              }}
              className="mb-6 mt-7 items-center active:opacity-60"
            >
              <Text className="font-tajawal-bold text-[15px] text-ink">
                جرّب بريدًا إلكترونيًا آخر
              </Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text className="mt-[26px] font-tajawal-bold text-xs text-muted">
              لنُعِدك إلى حسابك
            </Text>
            <Text className="mt-[13px] font-tajawal-medium text-[32px] leading-[45px] text-ink">
              {"نسيت\nكلمة المرور؟"}
            </Text>
            <Text className="mt-1.5 font-tajawal text-base text-muted">
              لا بأس. أدخل بريدك الإلكتروني لنرسل لك رابطًا آمنًا لاستعادة حسابك.
            </Text>

            <View className="mt-[63px]">
              <TextField
                label="البريد الإلكتروني"
                placeholder="you@example.com"
                ltr
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="send"
                onSubmitEditing={handleSend}
              />
            </View>

            {error ? (
              <Text className="mt-[11px] font-tajawal text-sm text-error">{error}</Text>
            ) : null}

            <View style={{ marginTop: error ? 14 : 44 }}>
              <Button
                title="إرسال رابط الاستعادة"
                onPress={handleSend}
                loading={loading}
                disabled={!email.trim()}
              />
            </View>

            <Pressable onPress={goToSignIn} className="mt-[30px] items-center active:opacity-60">
              <Text className="font-tajawal-bold text-[15px] text-ink">
                العودة لتسجيل الدخول
              </Text>
            </Pressable>

            <View className="flex-1" />
            <View className="mb-16 flex-row items-center gap-3">
              <Ionicons name="shield-checkmark-outline" size={24} color="#536b87" />
              <Text className="font-tajawal text-sm text-muted">حسابك يبقى محميًا.</Text>
            </View>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}