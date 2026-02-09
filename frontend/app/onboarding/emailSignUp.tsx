import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

interface OTPSignInScreenProps {
  onVerify: () => void;
}

export default function OTPSignInScreen({ onVerify }: OTPSignInScreenProps) {
  const { login } = useAuth();
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasAutoSubmitted, setHasAutoSubmitted] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [isExisting, setIsExisting] = useState(false);

  // Auto-submit when OTP is 6 digits
  useEffect(() => {
    if (
      step === "otp" &&
      otp.length === 6 &&
      !loading &&
      !hasAutoSubmitted &&
      !isVerified
    ) {
      setHasAutoSubmitted(true);
      handleVerify();
    }
  }, [otp, step, loading, hasAutoSubmitted, isVerified]);

  const handleSendOTP = async () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setLoading(true);

    try {
      console.log("Sending OTP to email:", email);
      const response = await api.post("/auth/otp/send-email", { email });
      console.log("OTP send response:", response.status, response.data);

      // For both existing and new users, go to OTP entry.
      setIsExisting(!!response.data.existingUser);
      setStep("otp");
        setOtp("");
        setAttempts(0);
        setHasAutoSubmitted(false);
        setIsVerified(false);
      
    } catch (err: any) {
      console.error("Failed to send OTP:", err.response?.data || err.message);
      // handle common network/server errors
      if (err.message === "Network Error" || err.code === "ECONNABORTED") {
        // proceed to OTP entry since server may have sent the code
        setStep("otp");
        setOtp("");
        setAttempts(0);
        setHasAutoSubmitted(false);
        setIsVerified(false);
        setError("");
        return;
      }

      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        "Failed to send OTP. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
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
    setLoading(true);

    try {
      console.log("Verifying OTP for email:", email);
      const response = await api.post("/auth/otp/verify-email", {
        email,
        code: otp,
      });
      console.log("Verify response:", response.status, response.data);

      if (response.data.token) {
        // successful verification
        await login(response.data.token);
        setIsVerified(true);
        // call optional callback
        if (onVerify) onVerify();

        if (response.data.existingUser) {
          router.push("/onboarding/homeScreen");
        } else {
          router.push("/onboarding/userNameScreen");
        }
      } else {
        setError(
          response.data.error || "Verification failed. Please try again."
        );
        setAttempts((prev) => prev + 1);
        setHasAutoSubmitted(false);
      }
    } catch (err: any) {
      console.error("Failed to verify OTP:", err.response?.data || err.message);

      if (err.message === "Network Error" || err.code === "ECONNABORTED") {
        setError("Network error. Please check your connection and try again.");
      } else {
        const msg =
          err.response?.data?.error ||
          err.response?.data?.message ||
          "Invalid OTP. Please try again.";
        setError(msg);
      }

      setAttempts((prev) => prev + 1);
      setHasAutoSubmitted(false);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    setOtp("");
    setError("");
    setStep("email");
    setAttempts(0);
    setHasAutoSubmitted(false);
    setIsVerified(false);
  };

  return (
    //  <LinearGradient
    //   colors={['#a855f7', '#fff']}
    //   start={{ x: 0, y: 0 }}
    //   end={{ x: 1, y: 1 }}
    //   style={styles.container}
    // >
    <View style={styles.container}>
      <Animated.View
        entering={FadeInUp.springify().duration(400)}
        style={styles.content}
      >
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
            <Text style={styles.label}>Email Address</Text>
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
            <Text style={styles.label}>Enter 6-digit code</Text>

            {isExisting ? (
              <Text style={[styles.subtitle, { marginBottom: 8 }]}>This email is registered — enter the code to sign in.</Text>
            ) : null}

            <View style={styles.otpContainer}>
              {/* Hidden real input */}
              <TextInput
                style={styles.hiddenInput}
                keyboardType="numeric"
                maxLength={6}
                value={otp}
                onChangeText={(text) => {
                  const digits = text.replace(/\D/g, "").slice(0, 6);
                  setOtp(digits);
                }}
                autoFocus
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === "Backspace" && otp.length === 0) {
                    handleRetry();
                  }
                }}
              />

              {/* Visual OTP Boxes */}
              {Array(6)
                .fill(0)
                .map((_, index) => {
                  const isFilled = otp[index] !== undefined;
                  const isActive = index === otp.length;
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.otpBox,
                        isFilled && styles.otpBoxFilled,
                        isActive && styles.otpBoxActive,
                      ]}
                      onPress={() => {
                        Keyboard.dismiss();
                        setTimeout(() => {
                          // Re-open keyboard if needed
                        }, 100);
                      }}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.otpText}>{otp[index] || ""}</Text>
                    </TouchableOpacity>
                  );
                })}
            </View>
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <TouchableOpacity onPress={handleRetry} disabled={loading}>
              <Text style={styles.retryText}>Didn’t receive code? Retry</Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>

      <TouchableOpacity
        onPress={step === "email" ? handleSendOTP : handleVerify}
        disabled={attempts >= 3 || loading || (step === "otp" && isVerified)}
        style={[
          styles.button,
          (attempts >= 3 || loading || (step === "otp" && isVerified)) && {
            backgroundColor: "#A78BFA",
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#FFF" />
        ) : (
          <Text style={styles.buttonText}>
            {step === "email" ? "Send OTP" : "Verify"}
          </Text>
        )}
      </TouchableOpacity>
    </View>
    // </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 40,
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
  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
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
  otpBox: {
    width: 50,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
  },
  otpBoxFilled: {
    borderColor: "#7C3AED",
    backgroundColor: "#F3E8FF",
  },
  otpBoxActive: {
    borderColor: "#7C3AED",
    borderWidth: 2,
  },
  otpText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111",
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
