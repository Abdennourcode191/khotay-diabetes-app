import { useEffect, useState } from "react";
import {
  useFonts,
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold,
} from "@expo-google-fonts/tajawal";
import { useAuth } from "../features/auth/AuthContext";

export const SPLASH_MIN_MS = 2300;

export function useAppBootstrap() {
  const [fontsLoaded, fontError] = useFonts({
    Tajawal_400Regular,
    Tajawal_500Medium,
    Tajawal_700Bold,
  });
  const { loading: sessionLoading } = useAuth();
  const [minTimePassed, setMinTimePassed] = useState(false);

  // If the font fails, we continue with the system font instead of freezing the app
  const ready = fontsLoaded || !!fontError;

  // The splash stays at least SPLASH_MIN_MS, counted from when it first appears
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setMinTimePassed(true), SPLASH_MIN_MS);
    return () => clearTimeout(timer);
  }, [ready]);

  return { ready, splashDone: ready && !sessionLoading && minTimePassed };
}