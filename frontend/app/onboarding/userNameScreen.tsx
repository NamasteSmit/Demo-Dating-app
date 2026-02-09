import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

const API_URL = "http://localhost:4000";

export default function UserNameScreen() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { token } = useAuth();

  const handleNext = async () => {
    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    if (!token) {
      //  Happens when navigation is fast after login
      setError("Token not ready, please wait...");
      return;
    }

    try {
    const res = await api.put("/users/update", {
  name: name.trim(),
});

      console.log("User updated:", res.data);

      router.push({
        pathname: "/onboarding/age-gate",
        params: { name: name.trim() },
      });

    } catch (err: any) {
      console.log("Update user error:", err.response?.data);
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
   <LinearGradient colors={["#FFFFFF", "#F3E8FF"]} style={styles.container}>
  <Animated.View entering={FadeInUp.duration(500)} style={styles.centerWrapper}>
    
    <Text style={styles.title}>Enter Your Name</Text>

    <TextInput
      style={styles.input}
      placeholder="Kylan Gentry"
      value={name}
      onChangeText={setName}
    />

    {error ? <Text style={styles.error}>{error}</Text> : null}

    <TouchableOpacity
      activeOpacity={0.9}
      onPress={handleNext}
      disabled={!name.trim()}
      style={[styles.nextBtn, !name.trim() && { opacity: 0.6 }]}
    >
      <Text style={styles.nextBtnText}>Next</Text>
    </TouchableOpacity>

  </Animated.View>
</LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",   // ⬅ centers vertically
    alignItems: "center",       // ⬅ centers horizontally
  },

  centerWrapper: {
    width: "85%",
    alignItems: "center",       // Center all elements inside
    gap: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: "#111",
  },

  error: {
    color: "#DC2626",
    marginTop: -10,
  },

  nextBtn: {
    width: "100%",
    height: 56,
    backgroundColor: "#9333EA",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },

  nextBtnText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
  },
});