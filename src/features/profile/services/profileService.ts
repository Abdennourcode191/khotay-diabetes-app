import { deleteDoc, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../../../lib/firebase";
import type { FollowUpPreferences } from "../../../constants/followUp";

export const TERMS_VERSION = 1;

function requireUid() {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error("not-signed-in");
  return uid;
}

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
  await setDoc(
    doc(db, "users", requireUid()),
    { followUpPreferences: prefs, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

export async function updatePersonalInfo(input: { fullName: string; age: number | null }) {
  await setDoc(
    doc(db, "users", requireUid()),
    { fullName: input.fullName.trim(), age: input.age, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

// merge keeps the rough "when were you diagnosed" answer from onboarding
export async function updateDiabetesInfo(input: {
  type: string | null;
  diagnosisYear: number | null;
}) {
  await setDoc(
    doc(db, "users", requireUid()),
    {
      diabetesProfile: { type: input.type, diagnosisYear: input.diagnosisYear },
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export type NotificationPreferences = {
  medication: boolean;
  glucose: boolean;
  activity: boolean;
};

// Reminder categories are stored here; reminder times remain with medications and reminders.
export async function saveNotificationPreferences(prefs: NotificationPreferences) {
  await setDoc(
    doc(db, "users", requireUid()),
    { notificationPreferences: prefs, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
