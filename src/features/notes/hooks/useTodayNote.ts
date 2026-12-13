import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../../lib/firebase";
import { todayKey } from "../../../utils/date";
import { useAuth } from "../../auth/AuthContext";
import type { NoteTag } from "../services/noteService";

export type TodayNote = { text: string; tag: NoteTag | null };

export function useTodayNote() {
  const { user } = useAuth();
  const uid = user?.uid;
  const [snapshot, setSnapshot] = useState<{
    uid: string;
    note: TodayNote | null;
    loaded: boolean;
  } | null>(null);

  useEffect(() => {
    if (!uid) return;
    return onSnapshot(
      doc(db, "users", uid, "dailyNotes", todayKey()),
      (snap) => {
        const d = snap.data();
        setSnapshot({
          uid,
          note: d ? { text: d.text ?? "", tag: d.tag ?? null } : null,
          loaded: true,
        });
      },
      () => setSnapshot({ uid, note: null, loaded: true })
    );
  }, [uid]);

  const matched = snapshot && snapshot.uid === uid ? snapshot : null;
  return {
    note: matched?.note ?? null,
    loaded: !uid || !!matched?.loaded,
  };
}
