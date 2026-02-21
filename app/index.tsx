import { Redirect } from "expo-router";
import { useAuth } from "@/src/hooks/useAuth";

export default function Index() {
  const { session, isLoading } = useAuth();

  if (isLoading) return null;

  return session ? (
    <Redirect href="/(app)/home" />
  ) : (
    <Redirect href="/(auth)/login" />
  );
}
