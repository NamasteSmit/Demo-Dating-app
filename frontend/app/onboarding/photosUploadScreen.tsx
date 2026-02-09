import { useAuth } from '@/context/AuthContext';
import api from "@/lib/api";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  AlertCircle,
  Camera,
  Image as ImageIcon,
  Plus,
  X,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
export default function PhotosUploadScreen() {
  const [photos, setPhotos] = useState<string[]>([]);
 
  // Request permissions on mobile
  useEffect(() => {
    if (Platform.OS !== "web") {
      (async () => {
        const { status: cameraStatus } =
          await ImagePicker.requestCameraPermissionsAsync();
        const { status: libraryStatus } =
          await ImagePicker.requestMediaLibraryPermissionsAsync();
 
        if (cameraStatus !== "granted" || libraryStatus !== "granted") {
          Alert.alert(
            "Permission Required",
            "Please allow access to camera and photos"
          );
        }
      })();
    }
  }, []);
 
  // ————————————————————————————————
  // HANDLE FILE UPLOAD (WEB + MOBILE)
  // ————————————————————————————————
  const handleFileUpload = async (source: "camera" | "gallery") => {
    // ——— Web (file input) ———
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.multiple = true;
 
      input.onchange = (e: any) => {
        const files = Array.from(e.target.files || []) as File[];
 
        if (files.length === 0) return;
 
        const newUris = files.map((file) => URL.createObjectURL(file));
        const merged = [...photos, ...newUris];
 
        if (merged.length > 6) {
          Alert.alert("Limit reached", "You can upload up to 6 photos only.");
          return;
        }
 
        setPhotos(merged);
      };
 
      input.click();
      return;
    }
 
    // ——— Mobile (iOS + Android) ———
    let result: ImagePicker.ImagePickerResult;
 
    try {
      if (source === "camera") {
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          quality: 0.8,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsMultipleSelection: true,
          selectionLimit: 6 - photos.length,
          quality: 0.8,
        });
      }
 
      if (!result.canceled && result.assets) {
        const newUris = result.assets.map((asset) => asset.uri);
        const merged = [...photos, ...newUris];
 
        if (merged.length > 6) {
          Alert.alert("Limit reached", "You can upload up to 6 photos only.");
          return;
        }
 
        setPhotos(merged);
      }
    } catch (err) {
      console.log("Image picker error:", err);
      Alert.alert("Error", "Could not select photos");
    }
  };
 
  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };
 
  // ————————————————————————————————
  // UPLOAD IMAGES TO BACKEND (Web + Mobile)
  // ————————————————————————————————
  const { token } = useAuth();
  console.log(token,"Toke=======>");
 
  const uploadPhotosToBackend = async () => {
  try {
    if (photos.length < 2) {
      Alert.alert("Add at least 2 photos");
      return;
    }
 
    if (!token) {
      Alert.alert("Auth Error", "Login again");
      return;
    }
 
    // Sync token for interceptor
    (global as any)._currentToken = token;
 
    const formData = new FormData();
    for (const uri of photos) {
      if (Platform.OS === "web") {
        const blob = await fetch(uri).then((res) => res.blob());
        const filename = `web-photo-${Date.now()}.jpg`;
        formData.append("photos", blob, filename);
      } else {
        const filename = uri.split("/").pop();
        const ext = filename.split(".").pop();
        const type = `image/${ext}`;
        formData.append("photos", { uri, name: filename, type });
      }
    }
 
    const response = await api.post("/users/upload-photos", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });
 
    console.log("Uploaded Photos:", response.data);
    router.push("/onboarding/selfieLivenessScreen");
  } catch (error: any) {
    console.log("Upload error:", error?.response?.data || error);
    Alert.alert("Upload failed", error?.response?.data?.error || "Error");
  }
};
 
  return (
    <LinearGradient colors={["#ffffff", "#f9f9ff"]} style={styles.container}>
      <Animated.View entering={FadeInUp.duration(500)} style={styles.content}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Add Photos</Text>
          <Text style={styles.subtitle}>Minimum 2 required, up to 6</Text>
        </View>
 
        {/* PHOTO GRID */}
        <FlatList
          data={[...photos, ...Array(6 - photos.length).fill(null)]}
          keyExtractor={(_, i) => i.toString()}
          numColumns={3}
          contentContainerStyle={styles.grid}
          renderItem={({ item, index }) => {
            const hasPhoto = !!item;
 
            return (
              <View style={styles.imageBox}>
                {hasPhoto ? (
                  <>
                    <Image
                      source={{ uri: item }}
                      style={styles.image}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      onPress={() => removePhoto(index)}
                      style={styles.removeBtn}
                    >
                      <X size={14} color="#fff" />
                    </TouchableOpacity>
                  </>
                ) : (
                  <TouchableOpacity
                    onPress={() => handleFileUpload("gallery")}
                    style={styles.addBox}
                  >
                    <Plus size={28} color="#999" />
                    {index === 0 && photos.length === 0 && (
                      <Text style={styles.addText}>Add photo</Text>
                    )}
                  </TouchableOpacity>
                )}
              </View>
            );
          }}
        />
 
        {/* INFO */}
        <View style={styles.alertBox}>
          <AlertCircle size={16} color="#555" />
          <View style={{ marginLeft: 6 }}>
            <Text style={styles.alertText}>• Use real, recent photos</Text>
            <Text style={styles.alertText}>• No celebrity photos</Text>
            <Text style={styles.alertText}>• Face must be visible</Text>
          </View>
        </View>
 
        {/* CAMERA / GALLERY BUTTONS */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity
            onPress={() => handleFileUpload("camera")}
            style={styles.actionBtn}
          >
            <Camera size={20} color="#333" style={{ marginRight: 6 }} />
            <Text style={styles.btnText}>Camera</Text>
          </TouchableOpacity>
 
          <TouchableOpacity
            onPress={() => handleFileUpload("gallery")}
            style={styles.actionBtn}
          >
            <ImageIcon size={20} color="#333" style={{ marginRight: 6 }} />
            <Text style={styles.btnText}>Gallery</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
 
      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.counterText}>{photos.length} of 6 photos added</Text>
        <TouchableOpacity
          disabled={photos.length < 2}
          onPress={uploadPhotosToBackend}
          style={[
            styles.nextBtn,
            photos.length < 2 && { backgroundColor: "#ccc" },
          ]}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}
 
// ————————————————————————————————
// STYLES
// ————————————————————————————————
const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 24,
  paddingTop: 20,      // 🟢 top safe space
  paddingBottom: 20,   // 🟢 bottom safe space
  },
  header: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: "700", color: "#111" },
  subtitle: { color: "#666", marginTop: 2 },
  grid: { paddingBottom: 20 },
  imageBox: {
    flex: 1 / 3,
    aspectRatio: 1,
    margin: 5,
    borderRadius: 14,
    backgroundColor: "#f3f3f3",
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  removeBtn: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  addBox: { flex: 1, justifyContent: "center", alignItems: "center" },
  addText: { fontSize: 12, marginTop: 4, color: "#777" },
  alertBox: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#f8f8ff",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  alertText: { fontSize: 13, color: "#444" },
  buttonsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  actionBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },
  btnText: { color: "#111", fontSize: 15 },
  footer: {
    paddingBottom: 28,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  counterText: { textAlign: "center", color: "#999", marginBottom: 8 },
  nextBtn: {
    backgroundColor: "#7c3aed",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },
  nextText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
 
 