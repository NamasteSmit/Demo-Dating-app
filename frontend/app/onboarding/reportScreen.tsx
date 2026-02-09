import * as ImagePicker from "expo-image-picker";
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle,
    Upload,
} from "lucide-react-native";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

// Mock data (replace with your actual mockProfiles import)
const mockProfiles = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
];

const reportReasons = [
  { id: "harassment", label: "Harassment or hate speech" },
  { id: "impersonation", label: "Impersonation or fake profile" },
  { id: "spam", label: "Spam or scam" },
  { id: "underage", label: "Suspected underage user" },
  { id: "inappropriate", label: "Inappropriate content" },
  { id: "other", label: "Other" },
];

interface ReportScreenProps {
  userId: string;
  onSubmit: () => void;
  onBack: () => void;
}

export default function ReportScreen({
  userId,
  onSubmit,
  onBack,
}: ReportScreenProps) {
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const profile = mockProfiles.find((p) => p.id === userId);
  if (!profile) return null;

  const toggleReason = (reasonId: string) => {
    setSelectedReasons((prev) =>
      prev.includes(reasonId)
        ? prev.filter((r) => r !== reasonId)
        : [...prev, reasonId]
    );
  };

  const handleImagePick = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (selectedReasons.length === 0) {
      Alert.alert("Please select at least one reason");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      Alert.alert("Report submitted successfully");
      onSubmit();
    }, 2000);
  };

  if (submitted) {
    return (
      <View style={styles.successContainer}>
        <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.successBox}>
          <CheckCircle color="#16a34a" size={80} />
          <Text style={styles.successTitle}>Thank you for speaking up</Text>
          <Text style={styles.successText}>
            We’re reviewing your report. Most cases are resolved within 24 hours.
          </Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <ArrowLeft color="#374151" size={22} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.headerTitleRow}>
          <AlertTriangle color="#dc2626" size={24} />
          <Text style={styles.headerTitle}>Report {profile.name}</Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Reasons */}
        <Text style={styles.label}>What's the issue? (Select all that apply)</Text>
        {reportReasons.map((reason) => (
          <TouchableOpacity
            key={reason.id}
            onPress={() => toggleReason(reason.id)}
            style={[
              styles.reasonItem,
              selectedReasons.includes(reason.id) && styles.reasonItemSelected,
            ]}
          >
            <View
              style={[
                styles.checkbox,
                selectedReasons.includes(reason.id) && styles.checkboxSelected,
              ]}
            />
            <Text style={styles.reasonText}>{reason.label}</Text>
          </TouchableOpacity>
        ))}

        {/* Details */}
        <Text style={[styles.label, { marginTop: 20 }]}>
          Additional details (optional)
        </Text>
        <TextInput
          style={styles.textarea}
          multiline
          value={details}
          onChangeText={setDetails}
          placeholder="Please provide any additional information..."
        />

        {/* Evidence Upload */}
        <Text style={[styles.label, { marginTop: 20 }]}>Evidence (optional)</Text>
        <TouchableOpacity style={styles.uploadButton} onPress={handleImagePick}>
          <Upload color="#4b5563" size={18} />
          <Text style={styles.uploadText}>Attach Screenshot</Text>
        </TouchableOpacity>
        {image && (
          <Text style={styles.imageName}>📎 Attached: {image.split("/").pop()}</Text>
        )}

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Your report is anonymous. We'll review it within 24 hours and take
            appropriate action.
          </Text>
        </View>
      </ScrollView>

      {/* Submit */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.submitButton,
            selectedReasons.length === 0 && styles.submitDisabled,
          ]}
          disabled={selectedReasons.length === 0}
          onPress={handleSubmit}
        >
          <Text style={styles.submitText}>Submit Report</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    padding: 16,
  },
  backButton: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  backText: { color: "#374151", marginLeft: 6, fontSize: 15 },
  headerTitleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  headerTitle: { fontSize: 18, fontWeight: "600", color: "#111827" },
  scrollContainer: { flex: 1, padding: 16 },
  label: {
    fontWeight: "500",
    color: "#111827",
    marginBottom: 8,
  },
  reasonItem: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  reasonItemSelected: {
    borderColor: "#9333ea",
    backgroundColor: "#f5f3ff",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#9ca3af",
    marginRight: 12,
  },
  checkboxSelected: {
    backgroundColor: "#9333ea",
    borderColor: "#9333ea",
  },
  reasonText: { fontSize: 15, color: "#111827" },
  textarea: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 10,
    textAlignVertical: "top",
    fontSize: 15,
    height: 100,
  },
  uploadButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 12,
    justifyContent: "center",
  },
  uploadText: { marginLeft: 8, color: "#374151", fontWeight: "500" },
  imageName: { fontSize: 13, color: "#374151", marginTop: 8 },
  infoBox: {
    backgroundColor: "#eff6ff",
    borderColor: "#bfdbfe",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginTop: 20,
  },
  infoText: { color: "#1e3a8a", fontSize: 13 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    padding: 16,
    backgroundColor: "#fff",
  },
  submitButton: {
    backgroundColor: "#dc2626",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  submitDisabled: {
    backgroundColor: "#fecaca",
  },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  successBox: { alignItems: "center", maxWidth: 300 },
  successTitle: { fontSize: 20, fontWeight: "600", marginVertical: 10 },
  successText: { textAlign: "center", color: "#374151", fontSize: 15 },
});
