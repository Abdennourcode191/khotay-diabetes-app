import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { formatRange, todayKey } from "../../utils/date";
import { readingsText } from "../../utils/plural";
import type { Medication } from "../medications/types";
import type { Reminder } from "../reminders/hooks/useReminders";
import type { NotificationType } from "./types";

type Input = {
  uid: string;
  enabled: boolean;
  prefs: { medication: boolean; glucose: boolean; activity: boolean };
  medications: Medication[];
  reminders: Reminder[];
};

type Summary = { rangeText: string; text: string };

const pad = (n: number) => String(n).padStart(2, "0");
const stamp = (d: Date) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}`;
const MAX_LOOKBACK = 48 * 60 * 60 * 1000;

async function weeklySummary(uid: string, end: Date): Promise<Summary | null> {
  const start = new Date(end);
  start.setDate(start.getDate() - 6);
  const from = todayKey(start);
  const to = todayKey(end);

  const glucose = await getDocs(
    query(
      collection(db, "users", uid, "glucoseRecords"),
      where("date", ">=", from),
      where("date", "<=", to)
    )
  );
  const activity = await getDocs(
    query(
      collection(db, "users", uid, "activityLogs"),
      where("date", ">=", from),
      where("date", "<=", to)
    )
  );

  const values = glucose.docs.map((d) => d.data().value as number).filter(Number.isFinite);
  const minutes = activity.docs.reduce((sum, d) => sum + (d.data().minutes ?? 0), 0);

  const parts: string[] = [];
  if (values.length > 0) {
    const average = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    parts.push(`${readingsText(values.length)} للسكر بمتوسط ${average} mg/dL`);
  }
  if (minutes > 0) parts.push(`${minutes} دقيقة نشاط مسجّلة`);
  if (parts.length === 0) return null;

  return { rangeText: formatRange(start, end), text: `${parts.join("، و")}.` };
}

export async function runFeed(input: Input) {
  const { uid } = input;
  const now = new Date();
  const storageKey = `notif.lastCheck.${uid}`;
  const stored = await AsyncStorage.getItem(storageKey);

  if (!stored) {
    await AsyncStorage.setItem(storageKey, now.toISOString());
    return;
  }
  const from = new Date(Math.max(new Date(stored).getTime(), now.getTime() - MAX_LOOKBACK));

  const slots: { time: string; type: NotificationType; refId: string; label: string | null }[] = [];
  if (input.enabled) {
    if (input.prefs.medication) {
      for (const m of input.medications) {
        for (const t of m.reminderTimes) {
          slots.push({ time: t, type: "medication", refId: m.id, label: m.name });
        }
      }
    }
    for (const r of input.reminders) {
      if (r.category === "glucose" && input.prefs.glucose) {
        slots.push({ time: r.time, type: "glucose", refId: r.id, label: null });
      }
      if ((r.category === "activity" || r.category === "habits") && input.prefs.activity) {
        slots.push({ time: r.time, type: "activity", refId: r.id, label: null });
      }
    }
  }

  const found: {
    id: string;
    type: NotificationType;
    refId: string | null;
    label: string | null;
    at: Date;
    summary: Summary | null;
  }[] = [];

  if (input.enabled) {
    let day = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    while (day <= now) {
      for (const s of slots) {
        const [hh, mm] = s.time.split(":").map(Number);
        const at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hh, mm);
        if (at > from && at <= now) {
          found.push({
            id: `${s.type}_${s.refId}_${stamp(at)}`,
            type: s.type,
            refId: s.refId,
            label: s.label,
            at,
            summary: null,
          });
        }
      }

      if (day.getDay() === 0) {
        const at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 21, 0);
        if (at > from && at <= now) {
          const summary = await weeklySummary(uid, at);
          if (summary) {
            found.push({
              id: `weekly-summary_${stamp(at)}`,
              type: "weekly-summary",
              refId: null,
              label: null,
              at,
              summary,
            });
          }
        }
      }
      day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    }
  }

  for (const o of found) {
    await setDoc(
      doc(db, "users", uid, "notifications", o.id),
      {
        type: o.type,
        refId: o.refId,
        label: o.label,
        at: Timestamp.fromDate(o.at),
        summary: o.summary,
        createdAt: serverTimestamp(),
      },
      { merge: true }
    );
  }

  await AsyncStorage.setItem(storageKey, now.toISOString());
}