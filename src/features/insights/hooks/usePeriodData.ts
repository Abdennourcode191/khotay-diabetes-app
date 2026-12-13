import { useCallback, useMemo, useState } from "react";
import { useFocusEffect } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";
import { useAuth } from "../../auth/AuthContext";
import { RawData, summarize } from "../compute";
import type { Range } from "../ranges";

const EMPTY: RawData = { glucose: [], medLogs: [], activity: [], habits: [] };

export function usePeriodData(range: Range) {
  const { user } = useAuth();
  const uid = user?.uid;
  const startKey = todayKey(range.start);
  const endKey = todayKey(range.end);
  const [raw, setRaw] = useState<RawData | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!uid) {
        setRaw(EMPTY);
        return;
      }
      let cancelled = false;
      const between = (name: string) =>
        query(
          collection(db, "users", uid, name),
          where("date", ">=", startKey),
          where("date", "<=", endKey)
        );

      Promise.all([
        getDocs(between("glucoseRecords")),
        getDocs(between("medicationLogs")),
        getDocs(between("activityLogs")),
        getDocs(between("habitLogs")),
      ])
        .then(([g, m, a, h]) => {
          if (cancelled) return;
          setRaw({
            glucose: g.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                value: x.value,
                measuredAt: x.measuredAt?.toDate?.() ?? new Date(),
                context: x.context ?? null,
                date: x.date,
              };
            }),
            medLogs: m.docs.map((d) => {
              const x = d.data();
              return {
                date: x.date,
                medicationId: x.medicationId,
                status: x.status,
                createdAtMs: x.createdAt?.toMillis?.() ?? 0,
              };
            }),
            activity: a.docs.map((d) => ({ date: d.data().date, minutes: d.data().minutes ?? null })),
            habits: h.docs.map((d) => d.data().date as string),
          });
        })
        .catch(() => {
          if (!cancelled) setRaw(EMPTY);
        });

      return () => {
        cancelled = true;
      };
    }, [uid, startKey, endKey])
  );

  const summary = useMemo(
    () => (raw ? summarize(range, raw) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [raw, startKey, endKey]
  );
  return { summary, loading: raw === null };
}