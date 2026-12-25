import { useEffect, useState } from "react";
import { AppState, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Screen } from "../../../components/ui/Screen";
import { Button } from "../../../components/ui/Button";
import { useAuth } from "../AuthContext";
import {
  authErrorMessage,
  discardUnverifiedAccount,
  
  resendVerification,
} from "../services/authService";

type Message = { kind: "error" | "info"; text: string } | null;

export function VerifyEmailScreen() {
  const insets = useSafeAreaInsets();
  const { user, refreshUser } = useAuth();
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState<Message>(null);
  const [cooldown, setCooldown] = useState(30); // the first email was just sent

  // Countdown for the resend button
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function checkVerified(manual: boolean) {
    if (checking) return;
    setChecking(true);
    try {
       const verified = await refreshUser();
        if (verified) return; // the route rule moves the user on
      if (manual) {
        setMessage({
          kind: "error",
          text: "لم نتأكد من بريدك بعد. افتح الرابط في الرسالة ثم حاول مجددًا.",
        });
      }
    } catch (e) {
      if (manual) setMessage({ kind: "error", text: authErrorMessage(e) });
    } finally {
      setChecking(false);
    }
  }

  // Check on open, and again whenever the user comes back from their email app
  useEffect(() => {
    checkVerified(false);
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") checkVerified(false);
    });
        const poll = setInterval(() => checkVerified(false), 4000);
    return () => {
      sub.remove();
      clearInterval(poll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleResend() {
    if (cooldown > 0) return;
    try {
      await resendVerification();
      setMessage({ kind: "info", text: "أرسلنا الرابط مجددًا. تفقّد بريدك." });
      setCooldown(60);
    } catch (e) {
      setMessage({ kind: "error", text: authErrorMessage(e) });
    }
  }

  async function handleOtherEmail() {
    await discardUnverifiedAccount();
    
  }

  return (
    <Screen>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: 28,
          paddingTop: insets.top + 9,
          paddingBottom: insets.bottom + 14,
        }}
      >
        <View className="h-11" />

        <Text className="mt-[26px] font-tajawal-bold text-xs text-text-secondary">
          تحقّق من بريدك
        </Text>
        <Text className="mt-[13px] font-tajawal-medium text-[32px] leading-[45px] text-text-primary">
          {"رابط صغير،\nلبداية مطمئنة."}
        </Text>
        <Text className="mt-1.5 font-tajawal text-base leading-[22px] text-text-secondary">
          {"أرسلنا رابط التأكيد إلى\n"}
          {user?.email}
        </Text>

        <View className="mt-[60px] flex-row items-start gap-3 rounded-[20px] bg-surface-soft p-5">
          <Ionicons name="mail-open-outline" size={28} color="#173a63" />
          <Text className="flex-1 font-tajawal text-base leading-[22px] text-text-primary">
            افتح الرابط في رسالة التأكيد، ثم عد إلى خُطاي واضغط «تأكيد ومتابعة».
          </Text>
        </View>

        <View className="mt-[14px] min-h-[20px]">
          {message ? (
            <Text
              className={`font-tajawal text-sm ${
                message.kind === "error" ? "text-danger" : "text-text-secondary"
              }`}
            >
              {message.text}
            </Text>
          ) : null}
        </View>

        <View className="mt-8">
          <Button
            title="تأكيد ومتابعة"
            onPress={() => checkVerified(true)}
            loading={checking}
          />
        </View>

        <View className="mt-[34px]">
          <Button
            variant="link"
            title={cooldown > 0 ? `إعادة إرسال الرابط (${cooldown})` : "إعادة إرسال الرابط"}
            disabled={cooldown > 0}
            onPress={handleResend}
          />
        </View>
        <View className="mt-[34px]">
          <Button
            variant="link"
            title="استخدام بريد إلكتروني آخر"
            onPress={handleOtherEmail}
          />
        </View>

        <View className="flex-1" />
        <Text className="mt-6 text-center font-tajawal text-sm text-text-secondary">
          لم تصلك الرسالة؟ تحقّق من البريد غير المرغوب.
        </Text>
      </ScrollView>
    </Screen>
  );
}