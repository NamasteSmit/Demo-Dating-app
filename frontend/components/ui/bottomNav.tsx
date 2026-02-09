import { useRouter } from "expo-router";
import { Home, MessageCircle, Settings, Shield } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function BottomNav() {
  const router = useRouter();

  const navItems = [
   { id: "homeScreen", path: "onboarding/homeScreen", icon: Home, label: "Discover" },
    { id: "chat-list", path: "/chat/chatListScreen", icon: MessageCircle, label: "Chats" },
    { id: "safety-center", path: "onboarding/safetyCenterScreen", icon: Shield, label: "Safety" },
    { id: "settings", path: "onboarding/settingsScreen", icon: Settings, label: "Settings" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.navRow}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <TouchableOpacity
              key={item.id}
              style={styles.navItem}
              onPress={() => router.push(item.path)}
              accessibilityLabel={item.label}
              activeOpacity={0.7}
            >
              <Icon size={24} color={"#6b7280"} />
              <Text style={styles.label}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // position: "absolute",
    // bottom: 0,
    // left: 0,
    // right: 0,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingBottom: 12,
    paddingTop: 8,
  },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 12,
    marginTop: 2,
  },
});
