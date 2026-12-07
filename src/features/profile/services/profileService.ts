import { deleteDoc, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import type { FollowUpPreferences } from "../../../constants/followUp";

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

export async function deleteUserProfile(uid: string) {
  await deleteDoc(doc(db, "users", uid));
}

// One stored copy, used by onboarding and by the plan
export async function saveFollowUpPreferences(prefs: FollowUpPreferences) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");

  await setDoc(
    doc(db, "users", uid),
    { followUpPreferences: prefs, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
