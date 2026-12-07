import { useEffect } from "react";
import { Href, usePathname, useRootNavigationState, useRouter } from "expo-router";
import { useAuth } from "../features/auth/AuthContext";
import { useProfile } from "../features/profile/ProfileContext";
import { ONBOARDING_PATHS, onboardingRouteFor } from "../features/onboarding/routes";
import { PLAN_PATHS } from "../features/plan/routes";

const AUTH_PATHS = ["/welcome", "/sign-in", "/sign-up", "/forgot-password"];

// Decides, from the user's state, which part of the app they are allowed to be in
export function useRouteGate() {
  const router = useRouter();
  const pathname = usePathname();
  const navReady = !!useRootNavigationState()?.key;
  const { user, emailVerified, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading } = useProfile();

  useEffect(() => {
    if (!navReady || authLoading || profileLoading) return;

    let home: Href;
    let allowed: boolean;

    if (!user) {
      home = "/welcome";
      allowed = AUTH_PATHS.includes(pathname);
    } else if (!emailVerified) {
      home = "/verify-email";
      allowed = pathname === "/verify-email";
    } else if (profile?.onboardingStep !== "done") {
      home = onboardingRouteFor(profile?.onboardingStep);
      allowed = ONBOARDING_PATHS.includes(pathname);
    } else if (!profile?.planStatus) {
      // Onboarding is done, the plan has not been started or postponed yet
      home = "/plan-welcome";
      allowed = PLAN_PATHS.includes(pathname);
    } else {
      home = "/my-day";
      // Plan screens stay open here, so the plan can be edited later
      allowed = ![
        ...AUTH_PATHS,
        ...ONBOARDING_PATHS,
        "/verify-email",
        "/plan-welcome",
        "/",
      ].includes(pathname);
    }

    if (!allowed) router.replace(home);
  }, [
    navReady,
    authLoading,
    profileLoading,
    user,
    emailVerified,
    profile?.onboardingStep,
    profile?.planStatus,
    pathname,
    router,
  ]);
}