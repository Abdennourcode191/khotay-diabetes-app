import type { Href } from "expo-router";
import type { OnboardingStep } from "./services/onboardingService";

// Which screen belongs to which saved step
const ROUTES: Record<Exclude<OnboardingStep, "done">, Href> = {
  intro: "/intro",
  "diabetes-profile": "/diabetes-profile",
  preferences: "/preferences",
  reminders: "/reminders",
  privacy: "/privacy",
  complete: "/complete",
};

export const ONBOARDING_PATHS: string[] = Object.values(ROUTES) as string[];

export function onboardingRouteFor(step?: OnboardingStep): Href {
  if (!step || step === "done") return "/intro";
  return ROUTES[step];
}