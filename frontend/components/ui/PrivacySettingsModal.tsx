import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api"; // axios instance
import { Shield, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface PrivacySettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function PrivacySettingsModal({
  visible,
  onClose,
}: PrivacySettingsModalProps) {
  const { user, token } = useAuth();

  const [loading, setLoading] = useState(false);

  const [privacy, setPrivacy] = useState({
    showOnlineStatus: true,
    showReadReceipts: true,
    profileVisibility: true,
    allowMatching: true,
    locationSharing: true,
    pushNotifications: true,
    hideAge: true,
  });

  /* ----------------------------------
     LOAD PRIVACY FROM BACKEND
  -----------------------------------*/
 useEffect(() => {
  if (!visible) return;

  setPrivacy({
    showOnlineStatus:
      typeof user?.privacy?.showOnlineStatus === "boolean"
        ? user.privacy.showOnlineStatus
        : true,

    showReadReceipts:
      typeof user?.privacy?.showReadReceipts === "boolean"
        ? user.privacy.showReadReceipts
        : true,

    profileVisibility:
      typeof user?.privacy?.profileVisibility === "boolean"
        ? user.privacy.profileVisibility
        : true,

    allowMatching:
      typeof user?.privacy?.allowMatching === "boolean"
        ? user.privacy.allowMatching
        : true,

    locationSharing:
      typeof user?.privacy?.locationSharing === "boolean"
        ? user.privacy.locationSharing
        : false,

    pushNotifications:
      typeof user?.privacy?.pushNotifications === "boolean"
        ? user.privacy.pushNotifications
        : true,
         hideAge:
      typeof user?.privacy?.hideAge === "boolean"
        ? user.privacy.hideAge
        : true,
  });
}, [visible, user]);


  /* ----------------------------------
     SAVE PRIVACY TO BACKEND
  -----------------------------------*/
  const handleSave = async () => {
    try {
      setLoading(true);

      await api.put(
        "/users/privacy",
        { privacy },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      Alert.alert("Success", "Privacy settings updated");
      onClose();
    } catch (err) {
      console.log("Privacy save error:", err);
      Alert.alert("Error", "Failed to update privacy");
    } finally {
      setLoading(false);
    }
  };

  const toggle = (key: keyof typeof privacy) =>
    setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Shield color="#a855f7" size={24} />
              <Text style={styles.title}>Privacy Settings</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#333" />
            </TouchableOpacity>
          </View>

          {/* Settings */}
          <View style={styles.settingsList}>
            <Setting
              label="Show Online Status"
              value={privacy.showOnlineStatus}
              onChange={() => toggle("showOnlineStatus")}
            />

            <Setting
              label="Show Read Receipts"
              value={privacy.showReadReceipts}
              onChange={() => toggle("showReadReceipts")}
            />

            <Setting
              label="Profile Visibility"
              value={privacy.profileVisibility}
              onChange={() => toggle("profileVisibility")}
            />

            <Setting
              label="Allow Matching"
              value={privacy.allowMatching}
              onChange={() => toggle("allowMatching")}
            />

            <Setting
              label="Location Sharing"
              value={privacy.locationSharing}
              onChange={() => toggle("locationSharing")}
            />

            <Setting
              label="Push Notifications"
              value={privacy.pushNotifications}
              onChange={() => toggle("pushNotifications")}
            />
             <Setting
              label="hide age"
              value={privacy.hideAge}
              onChange={() => toggle("hideAge")}
            />
          </View>

          {/* Save */}
          <TouchableOpacity
            style={[styles.saveButton, loading && { opacity: 0.6 }]}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveText}>
              {loading ? "Saving..." : "Save Settings"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

/* ----------------------------------
   REUSABLE SETTING ROW
-----------------------------------*/
const Setting = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: () => void;
}) => (
  <View style={styles.settingRow}>
    <Text style={styles.settingText}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onChange}
      thumbColor={value ? "#a855f7" : "#f4f3f4"}
      trackColor={{ true: "#e9d5ff", false: "#d1d5db" }}
    />
  </View>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
  settingsList: {
    gap: 16,
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingText: {
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: "#a855f7",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
