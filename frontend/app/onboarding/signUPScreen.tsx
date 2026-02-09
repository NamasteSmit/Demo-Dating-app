import { useAuth } from "@/context/AuthContext";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";


export default function OTPSignInScreen() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [hasAutoSubmitted, setHasAutoSubmitted] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const { login } = useAuth();

  const cleanPhone = () => phone.replace(/\D/g, "");

  // Auto submit OTP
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

  // const handleVerify = async () => {
  //   console.log("handleVerify called. attempts =", attempts, "otp =", otp);

  //   if (attempts >= 3) {
  //     console.log("BLOCKED: attempts >= 3");
  //     setError("Too many attempts. Please request a new code.");
  //     return;
  //   }

  //   if (otp.length !== 6) {
  //     setError("Please enter the complete 6-digit code");
  //     setAttempts((prev) => prev + 1);
  //     return;
  //   }

  //   setLoading(true);
  //   setError("");

  //   let apiError = null;

  //   try {
  //     const response = await axios.post(`${API_BASE_URL}/auth/otp/verify`, {
  //       phone: cleanPhone(),
  //       code: otp,
  //     });

  //     console.log("Verify API success:", response.data);
  //     router.push('/onboarding/pronounsScreen');

  //     if (response.data.success || response.data.token) {
  //       Alert.alert("Success", "Signed in successfully!");
  //       onVerify();
  //       return;
  //     }
  //   } catch (err: any) {
  //     apiError = err;
  //     console.log("Verify API error:", err.response?.data, "Status:", err.response?.status);

  //     const errMsg = err.response?.data?.error || "Invalid or expired code";

  //     if (err.response?.status === 400 || err.response?.status === 401) {
  //       setAttempts((prev) => {
  //         const newVal = prev + 1;
  //         console.log("attempts incremented (API error) to:", newVal);
  //         return newVal;
  //       });
  //     }

  //     setError(errMsg);
  //   } finally {
  //     setLoading(false);
  //     setHasAutoSubmitted(false); // Critical: allow next submit
  //     console.log("handleVerify finished. final attempts =", attempts);
  //   }
  // };

  const handleSendOTP = async () => {
    const digits = cleanPhone();
    if (!digits) {
      setError("Please enter your phone number");
      return;
    }
    if (digits.length < 9 || digits.length > 15) {
      setError("Enter a valid phone number (9-15 digits)");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `http://localhost:4000/api/auth/otp/send`,
        { phone: digits }
      );

      if (response.data.existingUser) {
        // Existing user
        await login(response.data.token);
        setIsVerified(true);
        router.push("/onboarding/homeScreen");
      } else {
        // New user
        setStep("otp");
        setOtp("");
        setAttempts(0);
        setHasAutoSubmitted(false);
        setIsVerified(false);
      }

    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };


  const handleVerify = async () => {
    if (attempts >= 3) {
      setError("Too many attempts. Please request a new code.");
      return;
    }

    if (otp.length !== 6) {
      setError("Please enter the complete 6-digit code");
      setAttempts((prev) => prev + 1);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `http://localhost:4000/api/auth/otp/verify`,
        {
          phone: cleanPhone(),
          code: otp,
        }
      );

      if (response.data.success || response.data.token) {
        await login(response.data.token);
        setIsVerified(true);
        router.push("/onboarding/userNameScreen");
      }

    } catch (err: any) {
      const errMsg = err.response?.data?.error || "Invalid or expired code";

      if (err.response?.status === 400 || err.response?.status === 401) {
        setAttempts((prev) => prev + 1);
      }
      setError(errMsg);

    } finally {
      setLoading(false);
      setHasAutoSubmitted(false);
    }
  };


  const handleRetry = () => {
    setOtp("");
    setError("");
    setStep("phone");
    setAttempts(0);
    setHasAutoSubmitted(false);
    setIsVerified(false);
  };


  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.springify().duration(400)} style={styles.content}>
        <View style={styles.header}>
          <MaterialIcons name="phone-android" size={60} color="#7C3AED" />
          <Text style={styles.title}>
            {step === "phone" ? "Sign in with OTP" : "Enter verification code"}
          </Text>
          <Text style={styles.subtitle}>
            {step === "phone"
              ? "We'll send you a one-time code"
              : `Code sent to ${phone || cleanPhone()}`}
          </Text>
        </View>

        {/* PHONE INPUT (FIXED FOR iPHONE) */}
        {step === "phone" ? (
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Phone number</Text>

            <TextInput
              style={styles.input}
              placeholder="+1 555 123 4567"
              keyboardType="phone-pad"
              autoCapitalize="none"
              value={phone}
              onChangeText={setPhone}
              editable={!loading}

              /** 👇👇 iPhone FIXES ADDED 👇👇 */
              returnKeyType="done"
              blurOnSubmit={true}
              multiline={false}
              onSubmitEditing={handleSendOTP}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>
        ) : (
          /* OTP INPUT */
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Enter 6-digit code</Text>

            <View style={styles.otpContainer}>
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
                        setTimeout(() => {}, 100);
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

      {step === "otp" && attempts > 0 && attempts < 3 && (
        <Text style={[styles.error, { color: "#F59E0B", textAlign: "center", marginBottom: 12 }]}>
          {3 - attempts} attempt{3 - attempts > 1 ? "s" : ""} remaining
        </Text>
      )}

      <TouchableOpacity
        onPress={step === "phone" ? handleSendOTP : handleVerify}
        disabled={loading || (step === "otp" && attempts >= 3) || isVerified}
        style={[
          styles.button,
          (loading || (step === "otp" && attempts >= 3) || isVerified) &&
          styles.buttonDisabled,
        ]}
      >
        <Text style={styles.buttonText}>
          {loading ? "Loading..." : step === "phone" ? "Send " : "Verify"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}


/* ====================== STYLES ====================== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: "space-between",
  },
  content: { flex: 1, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 40 },
  title: { fontSize: 22, fontWeight: "600", marginTop: 10, color: "#111" },
  subtitle: { fontSize: 14, color: "#666", marginTop: 4, textAlign: "center" },
  inputContainer: { marginBottom: 20 },
  label: { fontSize: 15, color: "#333", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
  },
  hiddenInput: { position: "absolute", width: 1, height: 1, opacity: 0 },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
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
  otpBoxFilled: { borderColor: "#7C3AED", backgroundColor: "#F3E8FF" },
  otpBoxActive: { borderColor: "#7C3AED", borderWidth: 2 },
  otpText: { fontSize: 20, fontWeight: "600", color: "#111" },
  error: { color: "#DC2626", marginTop: 8, textAlign: "center" },
  retryText: {
    color: "#7C3AED",
    textAlign: "center",
    marginTop: 12,
    fontSize: 14,
    textDecorationLine: "underline",
  },
  button: {
    backgroundColor: "#7C3AED",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonDisabled: { backgroundColor: "#A78BFA" },
  buttonText: { color: "#FFF", fontSize: 18, fontWeight: "600" },
});
