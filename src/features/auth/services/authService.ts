import {
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { createUserProfile, deleteUserProfile } from "../../profile/services/profileService";const auth = getAuth();

export const MIN_PASSWORD_LENGTH = 12;

export async function signUp(fullName: string, email: string, password: string) {
  const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);

    try {
    await createUserProfile(user.uid, { fullName, email });
  } catch (e) {
    console.log("PROFILE ERROR:", e);
  }

  try {
    await updateProfile(user, { displayName: fullName.trim() });
    await sendEmailVerification(user);
  } catch {
    // The "check your email" screen has a resend button.
  }
}
export async function sendResetLink(email: string) {
  try {
    await sendPasswordResetEmail(auth, email.trim());
  } catch (e) {
    // Unknown emails get the same "link sent" screen, so nobody can probe which emails have accounts
    if ((e as { code?: string })?.code === "auth/user-not-found") return;
    throw e;
  }
}

export async function signIn(email: string, password: string) {
  const { user } = await signInWithEmailAndPassword(auth, email.trim(), password);
  return user.emailVerified;
}

export function signOutUser() {
  return signOut(auth);
}
// Re-reads the user from Firebase, because "verified" only updates after a reload
export async function refreshVerification(): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;
  await user.reload();
  return user.emailVerified;
}

export async function resendVerification() {
  if (auth.currentUser) await sendEmailVerification(auth.currentUser);
}

// "Use another email": remove the unverified account so the user can start fresh
export async function discardUnverifiedAccount() {
  const user = auth.currentUser;
  if (!user) return;
  try {
    await deleteUserProfile(user.uid); // remove the profile first, so no leftover document stays
    await deleteUser(user);
  } catch {
    await signOut(auth);
  }
}

// Turns a Firebase error into the Arabic message shown to the user
export function authErrorMessage(error: unknown): string {
  const code = (error as { code?: string })?.code;
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "البريد أو كلمة المرور غير صحيحة. حاول مجددًا.";
    case "auth/invalid-email":
      return "صيغة البريد الإلكتروني غير صحيحة.";
    case "auth/too-many-requests":
      return "محاولات كثيرة. انتظر قليلًا ثم حاول مجددًا.";
    case "auth/network-request-failed":
      return "تعذّر الاتصال. تحقّق من الإنترنت.";
    case "auth/email-already-in-use":
      return "هذا البريد مسجّل مسبقًا. جرّب تسجيل الدخول.";
    case "auth/weak-password":
      return "كلمة المرور ضعيفة. استخدم 12 حرفًا على الأقل.";
    default:
      return "حدث خطأ غير متوقع. حاول مجددًا.";
  }
}