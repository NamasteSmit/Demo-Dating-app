import { Shield, X } from "lucide-react-native";
import { MotiView } from "moti";
import React from "react";
import {
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface GuidelinesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const guidelines = [
  {
    title: "Be Respectful",
    description:
      "Treat everyone with kindness and respect. No hate speech, slurs, or discriminatory language.",
  },
  {
    title: "Be Yourself",
    description:
      "Use real photos and accurate information. No impersonation or catfishing.",
  },
  {
    title: "Consent is Key",
    description:
      "Respect boundaries. Stop messaging if someone asks you to.",
  },
  {
    title: "No Harassment",
    description:
      "Don't send unsolicited explicit content or repeatedly message someone who hasn't responded.",
  },
  {
    title: "Adults Only",
    description:
      "You must be 18+ to use HelloQ. Report any suspected underage users immediately.",
  },
  {
    title: "Privacy Matters",
    description:
      "Don't share others' personal information without consent. Respect privacy.",
  },
  {
    title: "Stay Safe",
    description:
      "Meet in public places. Tell a friend. Trust your instincts.",
  },
  {
    title: "No Spam or Scams",
    description:
      "Don't use HelloQ for advertising, soliciting money, or promoting external services.",
  },
  {
    title: "Report Issues",
    description:
      "If you see something concerning, report it. We review all reports within 24 hours.",
  },
  {
    title: "Zero Tolerance",
    description:
      "Violations may result in immediate ban. We prioritize community safety above all.",
  },
];

export default function GuidelinesModal({
  isOpen,
  onClose,
}: GuidelinesModalProps) {
  return (
    <Modal
      visible={isOpen}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <MotiView
          from={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "timing", duration: 250 }}
          style={styles.modalContainer}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Shield size={24} color="#9333ea" />
              <Text style={styles.headerTitle}>Community Guidelines</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          {/* Scrollable Content */}
          <ScrollView style={styles.scrollContainer}>
            {guidelines.map((item, index) => (
              <View key={index} style={styles.guidelineItem}>
                <View style={styles.indexCircle}>
                  <Text style={styles.indexText}>{index + 1}</Text>
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.description}>{item.description}</Text>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity onPress={onClose} style={styles.button}>
              <Text style={styles.buttonText}>I Understand</Text>
            </TouchableOpacity>
          </View>
        </MotiView>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 20,
    width: "100%",
    maxHeight: "80%",
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    padding: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  scrollContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  guidelineItem: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  indexCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#f3e8ff",
    alignItems: "center",
    justifyContent: "center",
  },
  indexText: {
    color: "#9333ea",
    fontWeight: "600",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "600",
    color: "#111827",
    fontSize: 15,
  },
  description: {
    color: "#4b5563",
    fontSize: 13,
    marginTop: 2,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    padding: 16,
  },
  button: {
    backgroundColor: "#9333ea",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
