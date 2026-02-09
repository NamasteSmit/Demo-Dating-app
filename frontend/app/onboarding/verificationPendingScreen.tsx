// app/onboarding/verificationPendingScreen.tsx
import api from "@/lib/api";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { CheckCircle, Clock } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function VerificationPendingScreen() {
  const [progress, setProgress] = useState(0);
  const rotation = useSharedValue(0);

  useEffect(() => {
    // Infinite rotation animation
    rotation.value = withRepeat(withTiming(360, { duration: 2000 }), -1, false);

    // Simulate verification progress
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const handleContinue = () => {
    router.push("/onboarding/preferencesScreen");
  };
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await api.get("/users/me");
        const status = res.data.user.selfieVerification?.status;

        if (status === "approved") {
          router.replace("/onboarding/preferencesScreen");
        }

        if (status === "rejected") {
          // router.replace("/onboarding/selfieRejectedScreen");
          router.replace("/onboarding/verificationPendingScreen");
        }
      } catch (err) {
        console.log("Status check error", err);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Animated.View style={[styles.iconContainer, animatedStyle]}>
        <Clock color="#9333ea" size={80} />
      </Animated.View>

      <Text style={styles.title}>Reviewing your selfie</Text>
      <Text style={styles.subtitle}>
        Thanks! We're reviewing your selfie to ensure HelloQ stays safe for
        everyone. Most checks finish in under an hour.
      </Text>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <LinearGradient
          colors={["#9333ea", "#a855f7"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressBar, { width: `${progress}%` }]}
        />
        <Text style={styles.progressText}>Processing verification...</Text>
      </View>

      {/* Info Section */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>While you wait...</Text>
        <View style={styles.listItem}>
          <CheckCircle color="#9333ea" size={20} />
          <Text style={styles.listText}>Browse limited profiles</Text>
        </View>
        <View style={styles.listItem}>
          <CheckCircle color="#9333ea" size={20} />
          <Text style={styles.listText}>Set your preferences</Text>
        </View>
        <View style={styles.listItem}>
          <CheckCircle color="#9333ea" size={20} />
          <Text style={styles.listText}>Review safety guidelines</Text>
        </View>
      </View>

      {/* Continue Button */}
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue Setup</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        We'll notify you when verification is complete
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: "100%",
    backgroundColor: "#fff",
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  progressContainer: {
    width: "100%",
    marginBottom: 32,
  },
  progressBar: {
    height: 8,
    borderRadius: 6,
  },
  progressText: {
    fontSize: 13,
    color: "#666",
    marginTop: 8,
    textAlign: "center",
  },
  infoBox: {
    backgroundColor: "#f5ebff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    width: "100%",
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
    marginBottom: 12,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  listText: {
    color: "#555",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#9333ea",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 32,
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  footerText: {
    color: "#999",
    fontSize: 12,
    marginTop: 16,
    textAlign: "center",
  },
});
