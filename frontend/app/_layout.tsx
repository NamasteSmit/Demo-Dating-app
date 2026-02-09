// app/_layout.tsx
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { initApiAuth } from "@/lib/api";
import { Stack } from "expo-router";
import { useEffect } from "react";

// This component runs inside AuthContext so it can read the current token
function RootLayoutNav() {
  const { token } = useAuth();

  // Keep the global token in sync so api.ts interceptor can read it instantly
  useEffect(() => {
    (global as any)._currentToken = token;
  }, [token]);

  return (
    <Stack screenOptions={{ headerShown: false }} >
      <Stack.Screen name="index" />           {/* home / splash */}
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack>
  );
}

// Main layout — wraps everything with AuthProvider
export default function RootLayout() {
  // Initialize the bridge between AuthContext and axios interceptor (once)
  useEffect(() => {
    initApiAuth();
  }, []);

  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}