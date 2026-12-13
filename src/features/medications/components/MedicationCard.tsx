import { Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { timeLabel } from "../../../constants/times";
import type { Medication } from "../types";

type Props = {
  medication: Medication;
  onEdit: () => void;
  onDelete: () => void;
  selected?: boolean;
};

export function MedicationCard({ medication, onEdit, onDelete, selected }: Props) {
  return (
    <View
      className={`rounded-2xl border bg-white px-5 pt-[17px] ${
        selected ? "border-primary" : "border-line"
      }`}
    >
      <View className="flex-row items-center gap-4">
        <MaterialCommunityIcons name="pill" size={24} color="#173a63" />
        <Text className="flex-1 font-tajawal-bold text-lg leading-[25px] text-ink">
          {medication.name}
        </Text>
      </View>

      {medication.instructions ? (
        <Text className="mt-[7px] font-tajawal text-[15px] leading-[21px] text-muted">
          {medication.instructions}
        </Text>
      ) : null}
      {medication.reminderTimes.length > 0 ? (
        <Text className="mt-[7px] font-tajawal text-sm leading-5 text-muted">
          {`تذكير اخترته: ${medication.reminderTimes.map(timeLabel).join("، ")}`}
        </Text>
      ) : null}

      <View className="mt-2.5 flex-row items-center justify-between pb-[3px]">
        <Pressable onPress={onEdit} className="h-11 min-w-20 justify-center active:opacity-60">
          <Text className="font-tajawal-bold text-sm text-primary">تعديل</Text>
        </Pressable>
        <Pressable onPress={onDelete} className="h-11 min-w-20 justify-center active:opacity-60">
          <Text className="font-tajawal-medium text-sm text-error">حذف</Text>
        </Pressable>
      </View>
    </View>
  );
}
