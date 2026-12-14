import { useEffect, useState } from "react";
import {
  useFonts,
  Tajawal_400Regular,
  Tajawal_500Medium,
  Tajawal_700Bold,
  Tajawal_800ExtraBold,
} from "@expo-google-fonts/tajawal";
import { useAuth } from "../features/auth/AuthContext";
import { useProfile } from "../features/profile/ProfileContext";

export const SPLASH_MIN_MS = 2300;

export function useAppBootstrap() {
  const [fontsLoaded, fontError] = useFonts({
    Tajawal_400Regular,
    Tajawal_500Medium,
    Tajawal_700Bold,
    Tajawal_800ExtraBold,
  });
  const { loading: sessionLoading } = useAuth();
  const { loading: profileLoading } = useProfile();
  const [minTimePassed, setMinTimePassed] = useState(false);
  const [splashDone, setSplashDone] = useState(false);

  // If the font fails, we continue with the system font instead of freezing the app
  const ready = fontsLoaded || !!fontError;

  // The splash stays at least SPLASH_MIN_MS, counted from when it first appears
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setMinTimePassed(true), SPLASH_MIN_MS);
    return () => clearTimeout(timer);
  }, [ready]);

  // Cold start only: once the splash has finished, it never comes back
  const canFinish = ready && !sessionLoading && !profileLoading && minTimePassed;
  useEffect(() => {
    if (canFinish) setSplashDone(true);
  }, [canFinish]);

  return { ready, splashDone };
}