import "../../global.css";
import { useEffect } from "react";
import { Platform } from "react-native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useAppBootstrap } from "../hooks/useAppBootstrap";
import { useRouteGate } from "../hooks/useRouteGate";
import { setupRTL } from "../lib/rtl";
import { SplashView } from "../features/splash/SplashView";
import { AuthProvider } from "../features/auth/AuthContext";
import { ProfileProvider } from "../features/profile/ProfileContext";
import { PlanFlowProvider } from "../features/plan/PlanFlowContext";
import {
  NativeNotificationResponse,
  useReminderScheduler,
} from "../features/reminders/hooks/useReminderScheduler";
import { useNotificationFeed } from "../features/notifications/hooks/useNotificationFeed";

setupRTL();
SplashScreen.preventAutoHideAsync();

function GatedStack() {
  useRouteGate();
  useReminderScheduler();
  useNotificationFeed();
  return (
    <>
      {Platform.OS !== "web" ? <NativeNotificationResponse /> : null}
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

function RootNavigator() {
  const { ready, splashDone } = useAppBootstrap();

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;
  if (!splashDone) return <SplashView />;

  return (
    <PlanFlowProvider>
      <GatedStack />
    </PlanFlowProvider>
  );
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