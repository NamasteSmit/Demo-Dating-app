import BlockedUsersModal from "@/components/ui/BlockedUsersModal";
import DeleteAccountModal from "@/components/ui/DeleteAccountModal";
import EditProfileModal from "@/components/ui/EditProfileModal";
import GuidelinesModal from "@/components/ui/GuidelinesModal";
import HelpSupportModal from "@/components/ui/HelpSupportModal";
import LogoutModal from "@/components/ui/LogoutModal";
import NotificationModal from "@/components/ui/NotificationModal";
import PrivacySettingsModal from "@/components/ui/PrivacySettingsModal";
import NavBottom from "@/components/ui/bottomNav";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "expo-router";
import {
  Bell,
  ChevronRight,
  CreditCard,
  Download,
  FileText,
  HelpCircle,
  Lock,
  LogOut,
  Shield,
  Trash2,
  User,
} from "lucide-react-native";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { Screen } from "../../App";
import api from "@/lib/api";
const API_URL = "http://192.168.29.110:4000";
interface SettingsScreenProps {
  onNavigate: (screen: Screen) => void;
  onShowGuidelines: () => void;
}

const settingsSections = [
  {
    title: "Account",
    icon: User,
    items: [
      { id: "edit-profile", label: "Edit Profile", icon: User },
      { id: "subscription", label: "Subscription", icon: CreditCard },
    ],
  },
  {
    title: "Privacy & Safety",
    icon: Shield,
    items: [
      { id: "privacy", label: "Privacy Settings", icon: Lock },
      { id: "safety", label: "Safety Center", icon: Shield },
      { id: "blocked", label: "Blocked Users", icon: User },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    items: [
      { id: "notifications", label: "Notification Preferences", icon: Bell },
    ],
  },
  {
    title: "Support",
    icon: HelpCircle,
    items: [
      { id: "guidelines", label: "Community Guidelines", icon: FileText },
      { id: "help", label: "Help & Support", icon: HelpCircle },
    ],
  },
  {
    title: "Data",
    icon: Download,
    items: [
      { id: "export", label: "Export My Data", icon: Download },
      { id: "delete", label: "Delete Account", icon: Trash2, danger: true },
    ],
  },
];

export default function SettingsScreen({
  onNavigate,
  onShowGuidelines,
}: SettingsScreenProps) {
  const router = useRouter();
  const { user, token, setUser, logout } = useAuth();

  const [notificationSettings, setNotificationSettings] = useState({
    matches: true,
    messages: true,
    likes: true,
    quietHours: false,
  });

  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showBlocked, setShowBlocked] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleItemClick = (itemId: string) => {
    switch (itemId) {
      case "edit-profile":
        if (!user) {
          Alert.alert("Error", "User data not loaded yet");
          return;
        }
        setShowEditProfile(true);
        break;

      case "subscription":
        router.push("/onboarding/subscriptionScreen");
        break;

      case "privacy":
        setShowPrivacy(true);
        break;

      case "safety":
        router.push("/onboarding/safetyCenterScreen");
        break;

      case "blocked":
        setShowBlocked(true);
        break;

      case "notifications":
        setShowNotificationModal(true);
        break;

      case "guidelines":
        setShowGuidelines(true);
        break;

      case "help":
        setShowHelp(true);
        break;

      case "export":
        Alert.alert(
          "Success",
          "Data export requested. You’ll receive an email shortly.",
        );
        break;

      case "delete":
        setShowDeleteDialog(true);
        break;
    }
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
          >
            <Text style={styles.headerTitle}>Settings</Text>
          </MotiView>
        </View>

        <View style={styles.content}>
          {settingsSections.map((section) => {
            const SectionIcon = section.icon;
            return (
              <View key={section.title} style={{ marginBottom: 24 }}>
                <View style={styles.sectionHeader}>
                  <SectionIcon size={16} color="#6b7280" />
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                </View>

                <View style={styles.card}>
                  {section.items.map((item, index) => {
                    const ItemIcon = item.icon;
                    return (
                      <TouchableOpacity
                        key={item.id}
                        style={[
                          styles.itemRow,
                          index !== section.items.length - 1 &&
                            styles.itemBorder,
                        ]}
                        onPress={() => handleItemClick(item.id)}
                      >
                        <View style={styles.itemLeft}>
                          <ItemIcon
                            size={20}
                            color={item.danger ? "#ef4444" : "#4b5563"}
                          />
                          <Text
                            style={[
                              styles.itemLabel,
                              item.danger && { color: "#b91c1c" },
                            ]}
                          >
                            {item.label}
                          </Text>
                        </View>
                        <ChevronRight size={20} color="#9ca3af" />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            );
          })}

          {/* Logout */}
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.itemRow}
              onPress={() => setShowLogoutModal(true)}
            >
              <View style={styles.itemLeft}>
                <LogOut size={20} color="#4b5563" />
                <Text style={styles.itemLabel}>Log Out</Text>
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.versionText}>HelloQ v1.0.0</Text>
        </View>
      </ScrollView>

      {/* Modals */}
      <NotificationModal
        visible={showNotificationModal}
        onClose={() => setShowNotificationModal(false)}
        settings={notificationSettings}
        onToggle={(key, value) =>
          setNotificationSettings((prev) => ({ ...prev, [key]: value }))
        }
      />

      <GuidelinesModal
        isOpen={showGuidelines}
        onClose={() => setShowGuidelines(false)}
      />

      <HelpSupportModal isOpen={showHelp} onClose={() => setShowHelp(false)} />

      <BlockedUsersModal
        visible={showBlocked}
        onClose={() => setShowBlocked(false)}
      />

      <PrivacySettingsModal
        visible={showPrivacy}
        onClose={() => setShowPrivacy(false)}
      />

      <EditProfileModal
        visible={showEditProfile}
        profile={user}
        token={token}
        onSave={(updatedUser) => setUser(updatedUser)}
        onClose={() => setShowEditProfile(false)}
      />

      <LogoutModal
        visible={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={async () => {
          setShowLogoutModal(false);
          await logout();
          router.replace("/onboarding/welcome");
        }}
      />

      <DeleteAccountModal
        visible={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={async () => {
          try {
            await api.delete("/users/delete");

            Alert.alert(
              "Account Deleted",
              "Your account has been permanently deleted.",
            );

            setShowDeleteDialog(false);
            await logout();
            router.replace("/onboarding/welcome");
          } catch (error) {
            Alert.alert("Error", "Failed to delete account. Please try again.");
          }
        }}
      />
      <View style={styles.navContainer}>
        <NavBottom />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  headerTitle: { fontSize: 22, fontWeight: "700", color: "#111827" },
  content: { padding: 16 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  sectionTitle: { fontSize: 15, fontWeight: "600", color: "#4b5563" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 1,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderColor: "#f3f4f6",
  },
  itemLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  itemLabel: { fontSize: 16, color: "#111827" },
  versionText: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 13,
    marginTop: 12,
  },
  wrapper: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingBottom: 100 },
  navContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    elevation: 10,
  },
});
