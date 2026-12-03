import { Redirect } from "expo-router";
import { useAuth } from "../features/auth/AuthContext";

export default function Index() {
  const { user } = useAuth();

  if (!user) return <Redirect href="/welcome" />;
  return <Redirect href={user.emailVerified ? "/my-day" : "/verify-email"} />;
}