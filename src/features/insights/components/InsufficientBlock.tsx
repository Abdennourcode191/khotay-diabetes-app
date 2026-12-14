import { Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../../../components/ui/Button";

type Props = { body: string; third?: { label: string; onPress: () => void } };

export function InsufficientBlock({ body, third }: Props) {
  const router = useRouter();
  return (
    <View className="gap-3">
      <View className="h-[200px] items-center rounded-2xl bg-surface-soft px-5 pt-[22px]">
        <Ionicons name="heart-outline" size={24} color="#173a63" />
        <Text className="mt-[22px] text-center font-tajawal-medium text-[23px] leading-8 text-text-primary">
          نحتاج أيامًا أكثر
        </Text>
        <Text className="mt-[15px] text-center font-tajawal text-base leading-[22px] text-text-secondary">{body}</Text>
      </View>
      <Text className="font-tajawal text-sm leading-5 text-text-secondary">
        لا نستنتج اتجاهًا من يوم واحد، ولا نقدم تشخيصًا أو توصيات علاجية.
      </Text>
      <Button title="تسجيل قراءة السكر" onPress={() => router.push("/log-glucose")} />
      <Button variant="secondary" title="تسجيل النشاط والعادات" onPress={() => router.push("/log-activity")} />
      {third ? <Button variant="secondary" title={third.label} onPress={third.onPress} /> : null}
    </View>
  );
}