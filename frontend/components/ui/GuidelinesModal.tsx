import { Shield, X } from "lucide-react-native";
import React from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut } from "react-native-reanimated";

interface GuidelinesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const guidelines = [
  { title: "Be Respectful", description: "Treat everyone with kindness and respect. No hate speech, slurs, or discriminatory language." },
  { title: "Be Yourself", description: "Use real photos and accurate information. No impersonation or catfishing." },
  { title: "Consent is Key", description: "Respect boundaries. Stop messaging if someone asks you to." },
  { title: "No Harassment", description: "Don't send unsolicited explicit content or repeatedly message someone who hasn't responded." },
  { title: "Adults Only", description: "You must be 18+ to use HelloQ. Report any suspected underage users immediately." },
  { title: "Privacy Matters", description: "Don't share others' personal information without consent. Respect privacy." },
  { title: "Stay Safe", description: "Meet in public places. Tell a friend. Trust your instincts." },
  { title: "No Spam or Scams", description: "Don't use HelloQ for advertising, soliciting money, or promoting external services." },
  { title: "Report Issues", description: "If you see something concerning, report it. We review all reports within 24 hours." },
  { title: "Zero Tolerance", description: "Violations may result in immediate ban. We prioritize community safety above all." },
];

export default function GuidelinesModal({ isOpen, onClose }: GuidelinesModalProps) {
  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose}>
      <Animated.View
        entering={FadeIn.duration(200)}
        exiting={FadeOut.duration(200)}
        style={styles.overlay}
      >
        <Animated.View
          entering={ZoomIn.duration(300)}
          exiting={ZoomOut.duration(200)}
          style={styles.container}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Shield color="#9333ea" size={24} />
              <Text style={styles.headerTitle}>Community Guidelines</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <X color="#666" size={24} />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {guidelines.map((item, index) => (
              <View key={index} style={styles.guideline}>
                <View style={styles.indexCircle}>
                  <Text style={styles.indexText}>{index + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.description}>{item.description}</Text>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Footer */}
          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>I Understand</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  container: {
    backgroundColor: "#fff",
    borderRadius: 20,
    width: "100%",
    maxHeight: "85%",
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    padding: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  guideline: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
    gap: 10,
  },
  indexCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#f3e8ff",
    justifyContent: "center",
    alignItems: "center",
  },
  indexText: {
    color: "#9333ea",
    fontWeight: "600",
    fontSize: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  button: {
    backgroundColor: "#9333ea",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
    buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
