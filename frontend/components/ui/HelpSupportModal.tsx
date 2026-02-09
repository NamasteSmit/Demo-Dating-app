import { AlertTriangle, HelpCircle, Mail, MessageSquare, X } from "lucide-react-native";
import React from "react";
import {
    Linking,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut } from "react-native-reanimated";

interface HelpSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const helpPoints = [
  {
    icon: <HelpCircle color="#9333ea" size={20} />,
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about account setup, matching, and safety features.",
  },
  {
    icon: <MessageSquare color="#9333ea" size={20} />,
    title: "Chat or Match Issues",
    description:
      "Having trouble sending messages or seeing matches? Try restarting the app or checking your internet connection.",
  },
  {
    icon: <AlertTriangle color="#9333ea" size={20} />,
    title: "Report a Problem",
    description:
      "If you experience a bug, crash, or suspicious behavior, report it directly through the app settings.",
  },
  {
    icon: <Mail color="#9333ea" size={20} />,
    title: "Contact Support",
    description:
      "Need direct help? Email us at support@helloq.app or tap below to open your email app.",
  },
];

export default function HelpSupportModal({ isOpen, onClose }: HelpSupportModalProps) {
  const handleEmailPress = () => {
    Linking.openURL("mailto:support@helloq.app");
  };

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
              <HelpCircle color="#9333ea" size={24} />
              <Text style={styles.headerTitle}>Help & Support</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <X color="#666" size={24} />
            </TouchableOpacity>
          </View>

          {/* Scroll Content */}
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {helpPoints.map((item, index) => (
              <View key={index} style={styles.pointContainer}>
                <View style={styles.iconContainer}>{item.icon}</View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.description}>{item.description}</Text>
                </View>
              </View>
            ))}

            {/* Contact Button */}
            <TouchableOpacity style={styles.emailButton} onPress={handleEmailPress}>
              <Mail color="#fff" size={18} />
              <Text style={styles.emailButtonText}>Email Support</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Footer */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Close</Text>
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
  },
  pointContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    gap: 10,
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#f3e8ff",
    justifyContent: "center",
    alignItems: "center",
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
  emailButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#9333ea",
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 10,
    gap: 8,
  },
  emailButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  closeButton: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 14,
  },
  closeButtonText: {
    color: "#9333ea",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
