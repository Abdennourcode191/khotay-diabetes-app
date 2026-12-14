import { Pressable, Text, View } from "react-native";
import { BottomSheet } from "../../../components/ui/BottomSheet";
import { Button } from "../../../components/ui/Button";

type Props = {
  visible: boolean;
  loading: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export function DeleteMedicationSheet({ visible, loading, onConfirm, onClose }: Props) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <Text className="font-tajawal-medium text-2xl leading-[34px] text-text-primary">حذف هذه المعلومات؟</Text>
      <Text className="mt-[22px] font-tajawal text-base leading-[22px] text-text-secondary">
        سيُحذف الدواء من قائمتك فقط. لا يعني ذلك إيقاف العلاج أو تغييره.
      </Text>

      <View className="mt-12">
        <Button title="حذف من القائمة" onPress={onConfirm} loading={loading} />
      </View>
      <Pressable onPress={onClose} disabled={loading} className="mt-4 items-center active:opacity-60">
        <Text className="font-tajawal-bold text-[15px] leading-[21px] text-action">
          الاحتفاظ بالدواء
        </Text>
      </Pressable>
    </BottomSheet>
  );
}
