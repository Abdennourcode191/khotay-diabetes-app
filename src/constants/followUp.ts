import { ComponentProps } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export type PrefKey = "glucose" | "medication" | "activity" | "habits" | "notes";
export type FollowUpPreferences = Record<PrefKey, boolean>;
type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

export const NO_FOLLOW_UP: FollowUpPreferences = {
  glucose: false,
  medication: false,
  activity: false,
  habits: false,
  notes: false,
};

export const FOLLOW_UP_OPTIONS: { key: PrefKey; icon: IconName; label: string }[] = [
  { key: "glucose", icon: "water-outline", label: "قراءات السكر" },
  { key: "medication", icon: "pill", label: "روتين الدواء" },
  { key: "activity", icon: "pulse", label: "النشاط اليومي" },
  { key: "habits", icon: "white-balance-sunny", label: "العادات اليومية" },
  { key: "notes", icon: "note-text-outline", label: "ملاحظات وتفاصيل" },
];
