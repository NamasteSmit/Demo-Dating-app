import { X } from "lucide-react-native";
import React from "react";
import {
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const BASE_URL = "http://192.168.29.110:4000";

interface MatchModalProps {
  visible: boolean;
  currentUser: any;
  matchedUser: any;
  onClose: () => void;
  onStartChat: () => void;
}

/* ===== Helper: Safe Image Source ===== */
const getImageSource = (user: any) => {
  if (user?.photos?.length > 0 && user.photos[0]?.url) {
    return { uri: `${BASE_URL}${user.photos[0].url}` };
  }
  return require("../../assets/images/No_Image_Available.jpg");
};

export default function MatchModal({
  visible,
  currentUser,
  matchedUser,
  onClose,
  onStartChat,
}: MatchModalProps) {
  if (!visible || !currentUser || !matchedUser) return null;

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          {/* ❌ Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X color="white" size={28} />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.title}>It’s a Match! 🎉</Text>

          {/* Avatars */}
          <View style={styles.imageRow}>
            <Image source={getImageSource(currentUser)} style={styles.avatar} />
            <Image source={getImageSource(matchedUser)} style={styles.avatar} />
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            You and {matchedUser.name} like each other
          </Text>

          {/* Start Chat */}
          <TouchableOpacity style={styles.chatButton} onPress={onStartChat}>
            <Text style={styles.chatButtonText}>Start Chat</Text>
          </TouchableOpacity>

          {/* Keep Swiping */}
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.keepText}>Keep Swiping</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: width * 0.85,
    backgroundColor: "#d946ef",
    borderRadius: 28,
    padding: 24,
    alignItems: "center",
  },

  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
  },

  title: {
    fontSize: 24,
    color: "white",
    fontWeight: "700",
    marginBottom: 16,
  },

  imageRow: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 16,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    borderColor: "white",
  },

  subtitle: {
    color: "white",
    fontSize: 15,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "500",
  },

  chatButton: {
    backgroundColor: "white",
    borderRadius: 22,
    paddingVertical: 12,
    width: "90%",
    alignItems: "center",
    marginBottom: 12,
  },

  chatButtonText: {
    color: "#7e22ce",
    fontWeight: "700",
    fontSize: 16,
  },

  keepText: {
    color: "white",
    fontSize: 14,
    opacity: 0.9,
  },
});
