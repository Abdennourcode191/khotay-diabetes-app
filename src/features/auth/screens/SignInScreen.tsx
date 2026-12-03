import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { BackButton } from "../../../components/ui/BackButton";
import { TextField } from "../../../components/ui/TextField";
import { Button } from "../../../components/ui/Button";
import { authErrorMessage, signIn } from "../services/authService";

export function SignInScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignIn() {
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      const verified = await signIn(email, password);
      router.replace(verified ? "/my-day" : "/verify-email");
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

        <Text className="mt-[26px] font-tajawal-bold text-xs text-muted">
          أهلًا بعودتك
        </Text>
        <Text className="mt-[13px] font-tajawal-medium text-[32px] leading-[45px] text-ink">
          {"سعداء بعودتك\nإلينا"}
        </Text>
        <Text className="mt-1.5 font-tajawal text-base text-muted">
          سجّل دخولك وتابع من حيث توقفت.
        </Text>

        <View className="mt-[66px] gap-[18px]">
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
          <TextField
            label="كلمة المرور"
            ltr
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="password"
            textContentType="password"
            returnKeyType="done"
            onSubmitEditing={handleSignIn}
            trailing={
              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                accessibilityLabel={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                className="h-11 w-11 items-center justify-center"
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color="#173a63"
                />
              </Pressable>
            }
          />
        </View>

        <Pressable
          onPress={() => router.push("/forgot-password")}          style={{ alignSelf: "flex-end", marginEnd: 15, marginTop: 17 }}
        >
          <Text className="font-tajawal-bold text-sm text-ink">نسيت كلمة المرور؟</Text>
        </Pressable>

        {error ? (
          <Text className="mt-[11px] font-tajawal text-sm text-error">{error}</Text>
        ) : null}

        <View style={{ marginTop: error ? 32 : 41 }}>
          <Button
            title="تسجيل الدخول"
            onPress={handleSignIn}
            loading={loading}
            disabled={!email.trim() || !password}
          />
        </View>

        <View className="mt-9 flex-row justify-center gap-1.5">
          <Text className="font-tajawal text-[15px] text-muted">جديد في تالو؟</Text>
          <Pressable onPress={() => router.replace("/sign-up")}>
            <Text className="font-tajawal-bold text-[15px] text-ink">أنشئ حسابًا</Text>
          </Pressable>
        </View>

        <View className="flex-1" />
        <Text className="mt-6 text-center font-tajawal text-sm text-muted">
          مساحة خاصة لمتابعتك اليومية.
        </Text>
      </ScrollView>
    </Screen>
  );
}