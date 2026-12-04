import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "../../components/ui/Screen";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../features/auth/AuthContext";
import { signOutUser } from "../../features/auth/services/authService";

// TEMPORARY placeholder, replaced by the real My Day screen later
export default function MyDayPlaceholder() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <Screen className="items-center justify-center gap-6 px-7">
      <Text className="font-tajawal-bold text-3xl text-ink">يومي</Text>
      <Text className="font-tajawal text-base text-muted">{user?.email}</Text>
      <View className="self-stretch">
        <Button
          title="تسجيل الخروج"
          onPress={async () => {
            await signOutUser();
            router.replace("/welcome");
          }}
        />
        <Button variant="link" title="اختبار: فتح التهيئة" onPress={() => router.push("/intro")} />
      </View>
    </Screen>
  );
}