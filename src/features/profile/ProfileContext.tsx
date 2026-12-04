import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../auth/AuthContext";
import type { OnboardingStep } from "../onboarding/services/onboardingService";

export type Profile = { fullName?: string; onboardingStep?: OnboardingStep };

type ProfileState = { profile: Profile | null; loading: boolean };

const ProfileContext = createContext<ProfileState>({ profile: null, loading: true });

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [state, setState] = useState<ProfileState>({ profile: null, loading: true });

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setState({ profile: null, loading: false });
      return;
    }

    setState((s) => ({ ...s, loading: true }));
    // Safety net: never keep the splash waiting forever if the network is down
    const timer = setTimeout(() => setState((s) => ({ ...s, loading: false })), 6000);

    const unsubscribe = onSnapshot(
      doc(db, "users", user.uid),
      (snap) => {
        clearTimeout(timer);
        setState({ profile: (snap.data() as Profile | undefined) ?? null, loading: false });
      },
      () => {
        clearTimeout(timer);
        setState({ profile: null, loading: false });
      }
    );

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [user?.uid, authLoading]);

  return <ProfileContext.Provider value={state}>{children}</ProfileContext.Provider>;
}

export const useProfile = () => useContext(ProfileContext);