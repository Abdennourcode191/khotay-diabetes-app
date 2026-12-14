import { Pressable, Text } from "react-native";
import { timeLabel } from "../../../constants/times";
import { formatDayMonth } from "../../../utils/date";
import { toHHmm } from "../../../utils/time";
import type { GlucoseRecord } from "../../glucose/hooks/useGlucoseRecords";

type Props = { record: GlucoseRecord; onPress: () => void };

export function ReadingRow({ record, onPress }: Props) {
  const line = [
    formatDayMonth(record.measuredAt),
    timeLabel(toHHmm(record.measuredAt)),
    record.context,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="rounded-2xl bg-white px-4 py-[3px] active:opacity-80"
    >
      <Text className="font-tajawal-bold text-[17px] leading-6 text-text-primary">
        {`${record.value} ${record.unit}`}
      </Text>
      <Text numberOfLines={1} className="mt-px font-tajawal text-xs leading-[17px] text-text-secondary">
        {line}
      </Text>
    </Pressable>
  );
}
