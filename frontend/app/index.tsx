import { useAuth } from "@/context/AuthContext";
import { Redirect } from "expo-router";

export default function Index() {
  const { user, token } = useAuth();
  
  

  // If NOT logged in → Show Welcome
  if (!token) {
    return <Redirect href="/onboarding/welcome" />;
  }

  // If logged in → Go to Home Screen
  return <Redirect href="/onboarding/homeScreen" />;
}
