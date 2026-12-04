import "../../global.css";
import { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useAppBootstrap } from "../hooks/useAppBootstrap";
import { useRouteGate } from "../hooks/useRouteGate";
import { setupRTL } from "../lib/rtl";
import { SplashView } from "../features/splash/SplashView";
import { AuthProvider } from "../features/auth/AuthContext";
import { ProfileProvider } from "../features/profile/ProfileContext";

setupRTL();
SplashScreen.preventAutoHideAsync();

function GatedStack() {
  useRouteGate();
  return <Stack screenOptions={{ headerShown: false }} />;
}

function RootNavigator() {
  const { ready, splashDone } = useAppBootstrap();

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;
  if (!splashDone) return <SplashView />;

  return <GatedStack />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <RootNavigator />
      </ProfileProvider>
    </AuthProvider>
  );
}