import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../auth/AuthContext";
import type { OnboardingStep } from "../onboarding/services/onboardingService";
import type { FollowUpPreferences } from "../../constants/followUp";

export type Profile = {
  fullName?: string;
  age?: number;
  onboardingStep?: OnboardingStep;
  planStatus?: "skipped" | "done";
  followUpPreferences?: FollowUpPreferences;
  reminderPreference?: { enabled?: boolean; time?: string | null };
  notificationPreferences?: { medication?: boolean; glucose?: boolean; activity?: boolean };
  diabetesProfile?: {
    type?: string | null;
    diagnosisTimeframe?: string | null;
    diagnosisYear?: number | null;
  };
};
type Snapshot = { uid: string | null; profile: Profile | null };
type ProfileState = { profile: Profile | null; loading: boolean };

const ProfileContext = createContext<ProfileState>({ profile: null, loading: true });

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [snapshot, setSnapshot] = useState<Snapshot>({ uid: null, profile: null });
  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!uid) {
      setSnapshot({ uid: null, profile: null });
      return;
    }

    // Safety net: never keep the app waiting forever if the network is down
    const timer = setTimeout(
      () => setSnapshot((s) => (s.uid === uid ? s : { uid, profile: null })),
      6000
    );

    const unsubscribe = onSnapshot(
      doc(db, "users", uid),
      (snap) => {
        clearTimeout(timer);
        setSnapshot({ uid, profile: (snap.data() as Profile | undefined) ?? null });
      },
      () => {
        clearTimeout(timer);
        setSnapshot({ uid, profile: null });
      }
    );

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [uid]);

  const loading = authLoading || (uid !== null && snapshot.uid !== uid);

  return (
    <ProfileContext.Provider
      value={{ profile: snapshot.uid === uid ? snapshot.profile : null, loading }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => useContext(ProfileContext);