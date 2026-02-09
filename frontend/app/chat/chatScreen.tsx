import { router, useLocalSearchParams } from "expo-router";
import {
  AlertCircle,
  ArrowLeft,
  Bell,
  Eye,
  Flag,
  Image as ImageIcon,
  Mic,
  MoreVertical,
  Plus,
  Send,
  Trash2,
} from "lucide-react-native";
import { MotiView } from "moti";
import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { mockMessages, mockProfiles } from "../../lib/mockData";

export default function ChatScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();

  if (!userId) {
    console.warn("⚠️ Missing userId in route params");
    return null;
  }

  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState("");
  const [showToxicityWarning, setShowToxicityWarning] = useState(false);
  const [showViewProfile, setShowViewProfile] = useState(false);
  const [showDeleteChat, setShowDeleteChat] = useState(false);
  const [showMuteChat, setShowMuteChat] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);
  const profile = mockProfiles.find((p) => p.id === userId);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  if (!profile) return null;

  const handleSend = () => {
    if (!input.trim()) return;

    const toxicWords = ["hate", "stupid", "ugly"];
    const isToxic = toxicWords.some((word) =>
      input.toLowerCase().includes(word),
    );

    if (isToxic) {
      setShowToxicityWarning(true);
      return;
    }

    const newMessage = {
      id: `m${messages.length + 1}`,
      senderId: "me",
      text: input,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);
    setInput("");
  };

  const handleDeleteChat = () => {
    setShowDeleteChat(false);
    router.back();
  };

  const handleReport = () => {
    setMenuVisible(false);
    router.push({
      pathname: "/onboarding/reportScreen",
      params: { userId },
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.navigate("/chat/chatListScreen");
              }
            }}
          >
            <ArrowLeft size={22} color="#374151" />
          </TouchableOpacity>
          <Image source={{ uri: profile.photos[0] }} style={styles.avatar} />
          <View>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{profile.name}</Text>
              {profile.verified && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>✓</Text>
                </View>
              )}
            </View>
            <Text style={styles.subText}>Active recently</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={{ position: "relative" }}>
          <TouchableOpacity onPress={() => setMenuVisible(!menuVisible)}>
            <MoreVertical size={30} color="#111827" />
          </TouchableOpacity>
          {menuVisible && (
            <View style={styles.dropdown}>
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setShowViewProfile(true);
                  setMenuVisible(false);
                }}
              >
                <Eye size={16} color="#111827" />
                <Text style={styles.dropdownText}>View Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setShowMuteChat(true);
                  setMenuVisible(false);
                }}
              >
                <Bell size={16} color="#111827" />
                <Text style={styles.dropdownText}>Mute Chat</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setShowDeleteChat(true);
                  setMenuVisible(false);
                }}
              >
                <Trash2 size={16} color="#dc2626" />
                <Text style={[styles.dropdownText, { color: "#dc2626" }]}>
                  Delete Chat
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={handleReport}
              >
                <Flag size={16} color="#dc2626" />
                <Text style={[styles.dropdownText, { color: "#dc2626" }]}>
                  Report This Profile
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      {/* Banner */}
      <View style={styles.alertBanner}>
        <AlertCircle size={16} color="#7e22ce" />
        <Text style={styles.alertText}>
          Respect each other. Report inappropriate behavior.
        </Text>
      </View>

      {/* Messages */}
      <ScrollView
        style={styles.messageContainer}
        ref={scrollViewRef}
        onContentSizeChange={() =>
          scrollViewRef.current?.scrollToEnd({ animated: true })
        }
      >
        {messages.map((msg) => {
          const isMe = msg.senderId === "me";
          return (
            <MotiView
              key={msg.id}
              from={{ opacity: 0, translateY: 10 }}
              animate={{ opacity: 1, translateY: 0 }}
              style={[
                styles.messageWrapper,
                isMe
                  ? { justifyContent: "flex-end" }
                  : { justifyContent: "flex-start" },
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  isMe ? styles.myMessage : styles.otherMessage,
                ]}
              >
                <Text style={[styles.messageText, isMe && { color: "#fff" }]}>
                  {msg.text}
                </Text>
              </View>
              <Text
                style={[
                  styles.timestamp,
                  isMe ? { textAlign: "right" } : { textAlign: "left" },
                ]}
              >
                {msg.timestamp}
              </Text>
            </MotiView>
          );
        })}
      </ScrollView>

      {/* Input Bar */}
      <View style={styles.inputBar}>
        <TouchableOpacity>
          <Plus size={22} color="#6b7280" />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          placeholderTextColor="#9ca3af"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity>
          <ImageIcon size={22} color="#6b7280" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Mic size={22} color="#6b7280" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleSend}
          disabled={!input.trim()}
          style={[
            styles.sendButton,
            !input.trim() && { backgroundColor: "#c4b5fd" },
          ]}
        >
          <Send size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Toxicity Warning Modal */}
      <Modal visible={showToxicityWarning} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Hold on a moment</Text>
            <Text style={styles.modalDesc}>
              Your message may contain hurtful language. Would you like to
              rephrase?
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setShowToxicityWarning(false)}
              >
                <Text style={styles.cancelText}>Edit Message</Text>
              </Pressable>
              <Pressable
                style={[styles.modalBtn, styles.okBtn]}
                onPress={() => {
                  setShowToxicityWarning(false);
                  const newMessage = {
                    id: `m${messages.length + 1}`,
                    senderId: "me",
                    text: input,
                    timestamp: new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    }),
                  };
                  setMessages([...messages, newMessage]);
                  setInput("");
                }}
              >
                <Text style={styles.okText}>Send Anyway</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Delete Chat Modal */}
      <Modal visible={showDeleteChat} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Delete chat?</Text>
            <Text style={styles.modalDesc}>
              This will permanently delete your conversation with {profile.name}
              .
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setShowDeleteChat(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.modalBtn, styles.destructiveBtn]}
                onPress={handleDeleteChat}
              >
                <Text style={styles.okText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 100,
    elevation: 100,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  name: { fontSize: 16, fontWeight: "600", color: "#111827" },
  subText: { fontSize: 12, color: "#6b7280" },
  badge: {
    backgroundColor: "#3b82f6",
    borderRadius: 4,
    paddingHorizontal: 3,
  },
  badgeText: { color: "#fff", fontSize: 10 },
  dropdown: {
    position: "absolute",
    top: 35,
    right: 0,
    width: 200,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 6,
    zIndex: 9999,
    elevation: 10,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    gap: 8,
  },
  dropdownText: { fontSize: 14, color: "#111827" },
  alertBanner: {
    backgroundColor: "#f5f3ff",
    borderColor: "#e9d5ff",
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    margin: 8,
    borderRadius: 8,
  },
  alertText: { color: "#7e22ce", marginLeft: 6, fontSize: 13 },
  messageContainer: { flex: 1, padding: 12 },
  messageWrapper: { marginBottom: 10 },
  messageBubble: {
    padding: 10,
    borderRadius: 16,
    maxWidth: "75%",
  },
  myMessage: { backgroundColor: "#7e22ce", alignSelf: "flex-end" },
  otherMessage: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  messageText: { fontSize: 14 },
  timestamp: { fontSize: 11, color: "#9ca3af", marginTop: 2 },
  inputBar: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    padding: 10,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    fontSize: 14,
  },
  sendButton: {
    backgroundColor: "#7e22ce",
    borderRadius: 20,
    padding: 8,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "flex-start",
  },
  modalTitle: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
  modalDesc: { fontSize: 14, marginBottom: 10 },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  modalBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  cancelBtn: { backgroundColor: "#f3f4f6" },
  okBtn: { backgroundColor: "#7e22ce" },
  destructiveBtn: { backgroundColor: "#dc2626" },
  cancelText: { color: "#111827" },
  okText: { color: "#fff" },
});
