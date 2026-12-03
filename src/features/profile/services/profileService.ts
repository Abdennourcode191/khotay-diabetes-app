import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase";

export const TERMS_VERSION = 1;

// Creates the patient's document at sign-up. merge: true means running it again never erases existing data.
export async function createUserProfile(
  uid: string,
  data: { fullName: string; email: string }
) {
  await setDoc(
    doc(db, "users", uid),
    {
      fullName: data.fullName.trim(),
      email: data.email.trim(),
      consents: {
        terms: { acceptedAt: serverTimestamp(), version: TERMS_VERSION },
      },
      onboardingStep: "intro",
      createdAt: serverTimestamp(),
    },
    { merge: true }
  );
}