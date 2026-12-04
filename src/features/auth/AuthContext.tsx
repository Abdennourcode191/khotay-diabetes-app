import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../../lib/firebase";

type AuthState = { user: User | null; emailVerified: boolean; loading: boolean };
type AuthValue = AuthState & { refreshUser: () => Promise<boolean> };

const AuthContext = createContext<AuthValue>({
  user: null,
  emailVerified: false,
  loading: true,
  refreshUser: async () => false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    emailVerified: false,
    loading: true,
  });

  useEffect(() => {
    // Fires once at startup with the saved session (or null),
    // then again on every sign-in or sign-out.
    return onAuthStateChanged(auth, (user) => {
      setState({ user, emailVerified: !!user?.emailVerified, loading: false });
    });
  }, []);

  // "Verified" only updates after Firebase re-reads the user
  const refreshUser = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) return false;
    await user.reload();
    const verified = user.emailVerified;
    setState((s) => ({ ...s, emailVerified: verified }));
    return verified;
  }, []);

  return <AuthContext.Provider value={{ ...state, refreshUser }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);