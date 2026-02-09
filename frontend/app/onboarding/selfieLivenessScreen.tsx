import api from "@/lib/api";
import { CameraView, useCameraPermissions } from "expo-camera";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

const poses = ["Smile naturally", "Turn your head left", "Turn your head right", "Look at the camera"];

export default function SelfieLivenessScreen() {
  const [currentPose, setCurrentPose] = useState(0);
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);

  const cameraRef = useRef<CameraView | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [loading, setLoading] = useState(false);

  const progress = ((currentPose + 1) / poses.length) * 100;
  const isPhotoCaptturedForCurrentPose = capturedPhotos[currentPose] !== undefined;

  // ---------------- SELFIE VERIFICATION ----------------
  const handleCapture = async () => {
    if (!permission?.granted) {
      await requestPermission();
      return;
    }

    if (!cameraRef.current) {
      Alert.alert("Camera Error", "Camera not ready");
      return;
    }

    try {
      setIsCapturing(true);
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.6 });

      if (photo?.uri) {
        const updated = [...capturedPhotos];
        updated[currentPose] = photo.uri;
        setCapturedPhotos(updated);
        console.log(`✅ Captured pose ${currentPose + 1}: ${photo.uri}`);
      } else {
        Alert.alert("Error", "Failed to capture photo");
      }
    } catch (err) {
      console.error("Capture error:", err);
      Alert.alert("Error", "Camera error");
    } finally {
      setIsCapturing(false);
    }
  };

  // Move to next pose or upload if all captured
  const handleNext = async () => {
    if (!isPhotoCaptturedForCurrentPose) {
      Alert.alert("Missing Photo", `Please capture a photo for step ${currentPose + 1}`);
      return;
    }

    // If on last pose, upload all photos
    if (currentPose === poses.length - 1) {
      await handleUpload();
      return;
    }

    // Move to next pose
    setCurrentPose((prev) => prev + 1);
  };

  // Upload all captured photos
  const handleUpload = async () => {
    if (capturedPhotos.length !== poses.length) {
      Alert.alert("Incomplete", "Please capture all poses");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      capturedPhotos.forEach((uri, idx) => {
        formData.append("selfies", {
          uri,
          name: `selfie_${idx}.jpg`,
          type: "image/jpeg",
        } as any);
      });

      const response = await api.post("/users/verify-live-selfie", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 90000,
      });

      console.log("✅ Selfie Verification Response:", response.data);

      if (response.data.success) {
        router.replace("/onboarding/verificationPendingScreen");
      } else {
        Alert.alert("Failed", response.data.message || "Verification failed");
      }
    } catch (err) {
      console.log("❌ Selfie Upload Error:", err);
      Alert.alert("Error", "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Go back to previous pose
  const handlePrevious = () => {
    if (currentPose > 0) {
      setCurrentPose((prev) => prev - 1);
    }
  };

  return (
    <LinearGradient colors={["#ffffff", "#f9f9ff"]} style={styles.container}>
      <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
        <Text style={styles.title}>Verify it's really you</Text>
        <Text style={styles.subtitle}>Follow the prompts to take a selfie</Text>

        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>Step {currentPose + 1} of {poses.length}</Text>
      </Animated.View>

      <View style={styles.cameraContainer}>
        <View style={styles.cameraBox}>
          {isPhotoCaptturedForCurrentPose && capturedPhotos[currentPose] ? (
            // Show captured photo
            <Image
              source={{ uri: capturedPhotos[currentPose] }}
              style={{ flex: 1, width: "100%" }}
            />
          ) : permission?.granted ? (
            // Show camera preview
            <CameraView
              style={{ flex: 1, width: "100%" }}
              facing="front"
              ref={cameraRef}
            />
          ) : (
            <Text style={{ color: "#fff" }}>Waiting for camera permission...</Text>
          )}

          {!isPhotoCaptturedForCurrentPose && <View style={styles.faceOutline} />}

          <Animated.View key={currentPose} entering={FadeInUp.duration(300)} style={styles.poseBubble}>
            <Text style={styles.poseText}>{poses[currentPose]}</Text>
          </Animated.View>

          {isCapturing && <View style={styles.flashOverlay} />}
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.buttonsRow}>
          {currentPose > 0 && (
            <TouchableOpacity
              onPress={handlePrevious}
              disabled={loading}
              style={[styles.btn, styles.outlineBtn]}
            >
              <Text style={styles.btnText}>Back</Text>
            </TouchableOpacity>
          )}

          {!isPhotoCaptturedForCurrentPose ? (
            <TouchableOpacity
              onPress={handleCapture}
              disabled={loading || isCapturing}
              style={[styles.btn, styles.primaryBtn]}
            >
              <Text style={styles.primaryText}>
                {isCapturing ? "Capturing..." : "Capture"}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={handleNext}
              disabled={loading}
              style={[styles.btn, styles.primaryBtn]}
            >
              <Text style={styles.primaryText}>
                {loading ? "Uploading..." : currentPose === poses.length - 1 ? "✓ Upload" : "Next"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </LinearGradient>
  );
}

// ----------- styles unchanged -----------
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 60 },
  title: { fontSize: 22, fontWeight: "700", color: "#111" },
  subtitle: { color: "#666", marginTop: 4 },
  progressContainer: {
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 8,
    marginTop: 16,
    overflow: "hidden",
  },
  progressBar: { height: 8, backgroundColor: "#7c3aed" },
  progressText: { color: "#777", fontSize: 13, marginTop: 6 },
  cameraContainer: { flex: 1, alignItems: "center", justifyContent: "center" },
  cameraBox: {
    width: 366,
    aspectRatio: 3 / 4,
    backgroundColor: "#111",
    borderRadius: 24,
    overflow: "hidden",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    height: 512,
  },
  faceOutline: {
    position: "absolute",
    width: 180,
    height: 220,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: "#a855f7",
    opacity: 0.5,
  },
  poseBubble: {
    position: "absolute",
    top: 20,
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
  },
  poseText: { color: "#fff", fontSize: 14 },
  flashOverlay: { position: "absolute", inset: 0, backgroundColor: "#fff", opacity: 0.6 },
  alertBox: {
    backgroundColor: "#f8f8ff",
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 12,
    padding: 12,
    width: "85%",
    marginTop: 16,
  },
  alertText: { fontSize: 13, color: "#444" },
  footer: { paddingHorizontal: 24, paddingBottom: 30, backgroundColor: "#fff", borderTopWidth: 1, borderColor: "#eee" },
  buttonsRow: { flexDirection: "row", gap: 10 },
  btn: { flex: 1, paddingVertical: 14, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  outlineBtn: { borderWidth: 1, borderColor: "#ccc" },
  primaryBtn: { backgroundColor: "#7c3aed" },
  btnText: { color: "#111", fontWeight: "500" },
  primaryText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
