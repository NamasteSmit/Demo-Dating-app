import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

interface OTPSignInScreenProps {
  onVerify: () => void;
}

export default function OTPSignInScreen({ onVerify }: OTPSignInScreenProps) {
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);

  const handleSendOTP = () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setError("");
    setStep("otp");
  };
  
  const handleVerify = () => {
    if (attempts >= 3) {
      setError("Too many attempts. Please try again later.");
      return;
    }

    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit code");
      setAttempts((prev) => prev + 1);
      return;
    }

    setError("");
    console.log("Navigating to pronouns screen...");
    router.push("/onboarding/pronounsScreen");
  };


  const handleRetry = () => {
    setOtp("");
    setError("");
    setStep("email");
  };

  return (
    //  <LinearGradient
    //   colors={['#a855f7', '#fff']}
    //   start={{ x: 0, y: 0 }}
    //   end={{ x: 1, y: 1 }}
    //   style={styles.container}
    // >
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.springify().duration(400)} style={styles.content}>
        <View style={styles.header}>
          <MaterialIcons name="mail-outline" size={60} color="#7C3AED" />
          <Text style={styles.title}>
            {step === "email" ? "Sign in with OTP" : "Enter verification code"}
          </Text>
          <Text style={styles.subtitle}>
            {step === "email"
              ? "We'll send you a one-time code"
              : `Code sent to ${email}`}
          </Text>
        </View>

        {step === "email" ? (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email or Phone</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>
        ) : (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter OTP</Text>
            <View style={styles.otpContainer}>
              {Array(6)
                .fill(0)
                .map((_, index) => (
                  <TextInput
                    key={index}
                    style={styles.otpInput}
                    maxLength={1}
                    keyboardType="numeric"
                    value={otp[index] || ""}
                    onChangeText={(value) => {
                      const otpArray = otp.split("");
                      otpArray[index] = value;
                      setOtp(otpArray.join(""));
                    }}
                  />
                ))}
            </View>
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <TouchableOpacity onPress={handleRetry}>
              <Text style={styles.retryText}>Didn’t receive code? Retry</Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>

      <TouchableOpacity
        onPress={step === "email" ? handleSendOTP : handleVerify}
        disabled={attempts >= 3}
        style={[styles.button, attempts >= 3 && { backgroundColor: "#A78BFA" }]}
      >
        <Text style={styles.buttonText}>
          {step === "email" ? "Send OTP" : "Verify"}
        </Text>
      </TouchableOpacity>
    </View>
    // </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 100,
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 10,
    color: "#111",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    color: "#333",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 12,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    width: 45,
    height: 50,
    textAlign: "center",
    fontSize: 20,
  },
  error: {
    color: "#DC2626",
    marginTop: 1,
  },
  retryText: {
    color: "#7C3AED",
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
  },
  button: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 5,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
