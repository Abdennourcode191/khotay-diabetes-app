import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";

export type OnboardingStep =
  | "intro"
  | "diabetes-profile"
  | "preferences"
  | "reminders"
  | "privacy"
  | "complete"
  | "done";

export type DiabetesType = "type1" | "type2" | "other" | "unsure";
export type DiagnosisTimeframe = "last-year" | "1-5-years" | "over-5-years" | "prefer-not";

export const SAVE_ERROR_MESSAGE = "تعذّر الحفظ. تحقّق من الإنترنت وحاول مجددًا.";

// Saves this step's answers and moves the "resume here" marker forward
export async function saveStep(next: OnboardingStep, data: Record<string, unknown> = {}) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");

  await setDoc(
    doc(db, "users", uid),
    { ...data, onboardingStep: next, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
export const AI_PRIVACY_VERSION = 1;

// The user acknowledged how the AI assistance works. We record when and which wording they saw.
export async function acceptAiPrivacy() {
  await saveStep("complete", {
    consents: { aiPrivacy: { acceptedAt: serverTimestamp(), version: AI_PRIVACY_VERSION } },
  });
}
// The last onboarding screen: the profile setup is complete
export async function completeOnboarding() {
  await saveStep("done", { onboardingCompletedAt: serverTimestamp() });
}