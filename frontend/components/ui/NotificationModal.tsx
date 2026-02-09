import React from "react";
import {
    Dimensions,
    Modal,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface NotificationModalProps {
  visible: boolean;
  onClose: () => void;
  settings: {
    matches: boolean;
    messages: boolean;
    likes: boolean;
    quietHours: boolean;
  };
  onToggle: (key: string, value: boolean) => void;
}

const { width } = Dimensions.get("window");

export default function NotificationModal({
  visible,
  onClose,
  settings,
  onToggle,
}: NotificationModalProps) {
  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          {/* Header */}
          <Text style={styles.title}>Notification Settings</Text>
          <Text style={styles.subtitle}>
            Choose what notifications you want to receive
          </Text>

          {/* Switches */}
          <View style={styles.switchList}>
            {[
              {
                key: "matches",
                label: "New Matches",
                desc: "Get notified about new matches",
              },
              {
                key: "messages",
                label: "Messages",
                desc: "Get notified about new messages",
              },
              {
                key: "likes",
                label: "Likes",
                desc: "Get notified when someone likes you",
              },
              {
                key: "quietHours",
                label: "Quiet Hours",
                desc: "Mute notifications 10PM - 8AM",
              },
            ].map(({ key, label, desc }) => (
              <View key={key} style={styles.switchRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>{label}</Text>
                  <Text style={styles.desc}>{desc}</Text>
                </View>
                <Switch
                  value={settings[key as keyof typeof settings]}
                  onValueChange={(checked) => onToggle(key, checked)}
                />
              </View>
            ))}
          </View>

          {/* Footer */}
          <TouchableOpacity style={styles.saveButton} onPress={onClose}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: width * 0.9,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 4,
    marginBottom: 20,
  },
  switchList: {
    gap: 18,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#111827",
  },
  desc: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 2,
  },
  saveButton: {
    backgroundColor: "#111827",
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 24,
  },
  saveButtonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});
