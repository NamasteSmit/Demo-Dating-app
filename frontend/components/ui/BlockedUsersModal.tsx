import { X } from "lucide-react-native";
import React, { useState } from "react";
import {
    FlatList,
    Image,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface User {
  id: string;
  name: string;
  photo: string;
}

interface BlockedUsersModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function BlockedUsersModal({ visible, onClose }: BlockedUsersModalProps) {
  // ✅ Added more dummy blocked users
  const [blockedUsers, setBlockedUsers] = useState<User[]>([
    { id: "1", name: "Emma Johnson", photo: "https://randomuser.me/api/portraits/women/21.jpg" },
    { id: "2", name: "Liam Smith", photo: "https://randomuser.me/api/portraits/men/31.jpg" },
    { id: "3", name: "Olivia Brown", photo: "https://randomuser.me/api/portraits/women/45.jpg" },
    { id: "4", name: "Noah Williams", photo: "https://randomuser.me/api/portraits/men/55.jpg" },
    { id: "5", name: "Ava Davis", photo: "https://randomuser.me/api/portraits/women/65.jpg" },
    { id: "6", name: "Ethan Miller", photo: "https://randomuser.me/api/portraits/men/72.jpg" },
    { id: "7", name: "Sophia Garcia", photo: "https://randomuser.me/api/portraits/women/33.jpg" },
    { id: "8", name: "James Anderson", photo: "https://randomuser.me/api/portraits/men/90.jpg" },
  ]);

  const handleUnblock = (id: string) => {
    setBlockedUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Blocked Users</Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#333" />
            </TouchableOpacity>
          </View>

          {/* Scrollable List */}
          {blockedUsers.length > 0 ? (
            <FlatList
              data={blockedUsers}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              style={{ maxHeight: 350 }} // 👈 scrolls if exceeds this height
              renderItem={({ item }) => (
                <View style={styles.userRow}>
                  <Image source={{ uri: item.photo }} style={styles.avatar} />
                  <Text style={styles.name}>{item.name}</Text>
                  <TouchableOpacity
                    style={styles.unblockBtn}
                    onPress={() => handleUnblock(item.id)}
                  >
                    <Text style={styles.unblockText}>Unblock</Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          ) : (
            <Text style={styles.empty}>No blocked users</Text>
          )}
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
  container: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    maxHeight: "80%", // 👈 ensures modal itself scrolls if too tall
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111",
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  name: {
    flex: 1,
    fontSize: 16,
    color: "#111",
  },
  unblockBtn: {
    backgroundColor: "#a855f7",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  unblockText: {
    color: "#fff",
    fontWeight: "500",
  },
  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
  },
});
