import { useEffect, useState } from "react";
import {
  collection,
  doc,
  DocumentData,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
  where,
} from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { useAuth } from "../../auth/AuthContext";

export type GlucoseRecord = {
  id: string;
  value: number;
  unit: string;
  measuredAt: Date;
  context: string | null;
};

type GlucoseRecordsState = {
  uid: string | undefined;
  days: number;
  records: GlucoseRecord[];
  loading: boolean;
  error: Error | null;
};

type GlucoseRecordState = {
  uid: string | undefined;
  id: string | undefined;
  record: GlucoseRecord | null;
  loading: boolean;
  error: Error | null;
};

function fromDoc(id: string, d: DocumentData): GlucoseRecord {
  return {
    id,
    value: d.value,
    unit: d.unit ?? "mg/dL",
    measuredAt: d.measuredAt?.toDate?.() ?? new Date(),
    context: d.context ?? null,
  };
}

// The readings of the last `days` days (including today), newest first
export function useGlucoseRecords(days: number) {
  const { user } = useAuth();
  const uid = user?.uid;
  const [state, setState] = useState<GlucoseRecordsState>({
    uid: undefined,
    days,
    records: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!uid) return;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (days - 1));

    const q = query(
      collection(db, "users", uid, "glucoseRecords"),
      where("measuredAt", ">=", Timestamp.fromDate(start)),
      orderBy("measuredAt", "desc")
    );
    return onSnapshot(
      q,
      (snap) =>
        setState({
          uid,
          days,
          records: snap.docs.map((d) => fromDoc(d.id, d.data())),
          loading: false,
          error: null,
        }),
      (error) => setState({ uid, days, records: [], loading: false, error })
    );
  }, [uid, days]);

  if (!uid) return { records: [], loading: false, error: null };
  if (state.uid !== uid || state.days !== days) {
    return { records: [], loading: true, error: null };
  }
  return { records: state.records, loading: state.loading, error: state.error };
}

// One reading, by its id
export function useGlucoseRecord(id?: string) {
  const { user } = useAuth();
  const uid = user?.uid;
  const [state, setState] = useState<GlucoseRecordState>({
    uid: undefined,
    id: undefined,
    record: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!uid || !id) return;
    return onSnapshot(
      doc(db, "users", uid, "glucoseRecords", id),
      (snap) => {
        const d = snap.data();
        setState({ uid, id, record: d ? fromDoc(snap.id, d) : null, loading: false, error: null });
      },
      (error) => setState({ uid, id, record: null, loading: false, error })
    );
  }, [uid, id]);

  if (!uid || !id) return { record: null, loading: false, error: null };
  if (state.uid !== uid || state.id !== id) {
    return { record: null, loading: true, error: null };
  }
  return { record: state.record, loading: state.loading, error: state.error };
}
