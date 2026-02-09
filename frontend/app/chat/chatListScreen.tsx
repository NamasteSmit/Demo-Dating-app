// import NavBottom from "@/components/ui/bottomNav";
// import { useAuth } from "@/context/AuthContext";
// import api from "@/lib/api";
// import { useNavigation } from "@react-navigation/native";
// import type { StackNavigationProp } from "@react-navigation/stack";
// import { router } from "expo-router";
// import { Search } from "lucide-react-native";
// import { MotiView } from "moti";
// import React, { useEffect, useState } from "react";

// import {
//   Image,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// type RootStackParamList = {
//   ChatList: undefined;
//   Chat: { matchId: string };
// };

// type ChatListNavigationProp = StackNavigationProp<
//   RootStackParamList,
//   "ChatList"
// >;

// export default function ChatListScreen() {
//   const navigation = useNavigation<ChatListNavigationProp>();
//   const [search, setSearch] = useState("");
//   const [chats, setChats] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { token } = useAuth();

//   useEffect(() => {
//   if (token) {
//     loadChats();
//   }
// }, [token]);

//   const loadChats = async () => {
//     try {
//       setLoading(true);

//       // 1️⃣ Fetch chat list
//       const res = await api.get("/chat/chats");

//       // 2️⃣ Fetch other user profile for each chat
//       const enrichedChats = await Promise.all(
//         res.data.map(async (chat: any) => {
//           const userRes = await api.get(`/users/${chat.otherUserId}`);

//           return {
//             ...chat,
//             profile: userRes.data,
//             unread: chat.unreadCount > 0,
//           };
//         })
//       );

//       setChats(enrichedChats);
//     } catch (error) {
//       console.log("Chat list error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔍 Search filter
//   const filteredChats = chats.filter((chat) =>
//     chat.profile?.name
//       ?.toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Messages</Text>

//         <View style={styles.searchContainer}>
//           <Search size={20} color="#9ca3af" style={styles.searchIcon} />
//           <TextInput
//             placeholder="Search conversations..."
//             placeholderTextColor="#9ca3af"
//             value={search}
//             onChangeText={setSearch}
//             style={styles.searchInput}
//           />
//         </View>
//       </View>

//       {/* Chat List */}
//       <ScrollView contentContainerStyle={styles.chatList}>
//         {filteredChats.length === 0 ? (
//           <View style={styles.emptyContainer}>
//             <Text style={styles.emptyText}>
//               {search ? "No conversations found" : "No messages yet"}
//             </Text>
//           </View>
//         ) : (
//           filteredChats.map((chat) => {
//             const profile = chat.profile;

//             return (
//               <MotiView key={chat._id}>
//                 <TouchableOpacity
//                   style={styles.chatItem}
//                   activeOpacity={0.8}
//                   onPress={() =>
//                     router.push({
//                       pathname: "/chat/chatScreen",
//                       params: { matchId: chat._id },
//                     })
//                   }
//                 >
//                   {/* Avatar */}
//                   <View style={styles.avatarContainer}>
//                     <Image
//                       source={{ uri: profile?.photos?.[0] }}
//                       style={styles.avatar}
//                     />

//                     {profile?.verified && (
//                       <View style={styles.badge}>
//                         <Text style={styles.badgeText}>✓</Text>
//                       </View>
//                     )}

//                     {chat.unread && <View style={styles.unreadDot} />}
//                   </View>

//                   {/* Chat Info */}
//                   <View style={styles.chatInfo}>
//                     <View style={styles.chatHeader}>
//                       <Text numberOfLines={1} style={styles.name}>
//                         {profile?.name}
//                       </Text>
//                       <Text style={styles.timestamp}>
//                         {new Date(chat.lastAt).toLocaleTimeString()}
//                       </Text>
//                     </View>

//                     <Text
//                       numberOfLines={1}
//                       style={[
//                         styles.lastMessage,
//                         chat.unread
//                           ? styles.unreadText
//                           : styles.readText,
//                       ]}
//                     >
//                       {chat.lastMessage}
//                     </Text>
//                   </View>
//                 </TouchableOpacity>
//               </MotiView>
//             );
//           })
//         )}
//       </ScrollView>

//       {/* Bottom Nav */}
//       <View style={styles.navContainer}>
//         <NavBottom />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     paddingBottom: 24,
//   },
//   header: {
//     backgroundColor: "#fff",
//     borderBottomWidth: 1,
//     borderColor: "#e5e7eb",
//     padding: 16,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#111827",
//     marginBottom: 12,
//   },
//   searchContainer: {
//     position: "relative",
//     justifyContent: "center",
//   },
//   searchIcon: {
//     position: "absolute",
//     left: 10,
//     zIndex: 1,
//   },
//   searchInput: {
//     backgroundColor: "#f9fafb",
//     borderWidth: 1,
//     borderColor: "#e5e7eb",
//     borderRadius: 8,
//     paddingVertical: 8,
//     paddingLeft: 36,
//     paddingRight: 12,
//     fontSize: 14,
//     color: "#111827",
//   },
//   chatList: {
//     flexGrow: 1,
//   },
//   emptyContainer: {
//     padding: 32,
//     alignItems: "center",
//   },
//   emptyText: {
//     color: "#6b7280",
//     fontSize: 14,
//   },
//   chatItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 16,
//     borderBottomWidth: 1,
//     borderColor: "#f3f4f6",
//   },
//   avatarContainer: {
//     position: "relative",
//   },
//   avatar: {
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//   },
//   badge: {
//     position: "absolute",
//     bottom: -2,
//     right: -2,
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     backgroundColor: "#3b82f6",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   badgeText: {
//     color: "#fff",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
//   unreadDot: {
//     position: "absolute",
//     top: 0,
//     right: 0,
//     width: 10,
//     height: 10,
//     backgroundColor: "#7e22ce",
//     borderRadius: 5,
//     borderWidth: 2,
//     borderColor: "#fff",
//   },
//   chatInfo: {
//     flex: 1,
//     marginLeft: 12,
//     minWidth: 0,
//   },
//   chatHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 4,
//   },
//   name: {
//     color: "#111827",
//     fontWeight: "600",
//     fontSize: 15,
//     flexShrink: 1,
//   },
//   timestamp: {
//     fontSize: 12,
//     color: "#9ca3af",
//   },
//   lastMessage: {
//     fontSize: 13,
//   },
//   unreadText: {
//     color: "#111827",
//   },
//   readText: {
//     color: "#6b7280",
//   },
//   navContainer: {
//     position: "absolute",
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: "#fff",
//     elevation: 10,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//   },
// });

import NavBottom from "@/components/ui/bottomNav";
import { useNavigation } from "@react-navigation/native";
import type { StackNavigationProp } from "@react-navigation/stack";
import { router } from "expo-router";
import { Search } from "lucide-react-native";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { mockChats, mockProfiles } from "../../lib/mockData";
type RootStackParamList = {
  ChatList: undefined;
  Chat: { userId: string };
};

type ChatListNavigationProp = StackNavigationProp<
  RootStackParamList,
  "ChatList"
>;

interface ChatListScreenProps {
  onOpenChat: (userId: string) => void;
}

export default function ChatListScreen() {
  const navigation = useNavigation<ChatListNavigationProp>(); // ✅ using the type keeps imports
  const [search, setSearch] = useState("");

  const chatsWithProfiles = mockChats
    .map((chat) => {
      const profile = mockProfiles.find((p) => p.id === chat.userId);
      return { ...chat, profile };
    })
    .filter((chat) => chat.profile);

  const filteredChats = chatsWithProfiles.filter((chat) =>
    chat.profile!.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={styles.searchContainer}>
          <Search size={20} color="#9ca3af" style={styles.searchIcon} />
          <TextInput
            placeholder="Search conversations..."
            placeholderTextColor="#9ca3af"
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* Chat List */}
      <ScrollView contentContainerStyle={styles.chatList}>
        {filteredChats.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {search ? "No conversations found" : "No messages yet"}
            </Text>
          </View>
        ) : (
          filteredChats.map((chat) => {
            const profile = chat.profile!;
            return (
              <MotiView
                key={chat.userId}
                // from={{ scale: 1 }}
                // animate={{ scale: 0.99 }}
                // transition={{ type: "timing", duration: 150 }}
              >
                {/* <TouchableOpacity
                  onPress={() => onOpenChat(chat.userId)}
                  style={styles.chatItem}
                  activeOpacity={0.8}
                > */}
                <TouchableOpacity
                  // onPress={() => navigation.navigate("Chat", { userId: chat.userId })} // ✅ navigation works
                  onPress={() =>
                    router.push({
                      pathname: "/chat/chatScreen",
                      params: { userId: chat.userId },
                    })
                  }
                  style={styles.chatItem}
                >
                  {/* Profile Image */}
                  <View style={styles.avatarContainer}>
                    <Image
                      source={{ uri: profile.photos[0] }}
                      style={styles.avatar}
                    />
                    {profile.verified && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>✓</Text>
                      </View>
                    )}
                    {chat.unread && <View style={styles.unreadDot} />}
                  </View>

                  {/* Chat Info */}
                  <View style={styles.chatInfo}>
                    <View style={styles.chatHeader}>
                      <Text numberOfLines={1} style={styles.name}>
                        {profile.name}
                      </Text>
                      <Text style={styles.timestamp}>{chat.timestamp}</Text>
                    </View>
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.lastMessage,
                        chat.unread ? styles.unreadText : styles.readText,
                      ]}
                    >
                      {chat.lastMessage}
                    </Text>
                  </View>
                </TouchableOpacity>
              </MotiView>
            );
          })
        )}
      </ScrollView>
      <View style={styles.navContainer}>
        <NavBottom />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingBottom: 24,
  },
  header: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    padding: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  searchContainer: {
    position: "relative",
    justifyContent: "center",
  },
  searchIcon: {
    position: "absolute",
    left: 10,
    zIndex: 1,
  },
  searchInput: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    paddingVertical: 8,
    paddingLeft: 36,
    paddingRight: 12,
    fontSize: 14,
    color: "#111827",
  },
  chatList: {
    flexGrow: 1,
  },
  emptyContainer: {
    padding: 32,
    alignItems: "center",
  },
  emptyText: {
    color: "#6b7280",
    fontSize: 14,
  },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#f3f4f6",
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  badge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  unreadDot: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 10,
    height: 10,
    backgroundColor: "#7e22ce",
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#fff",
  },
  chatInfo: {
    flex: 1,
    marginLeft: 12,
    minWidth: 0,
  },
  chatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  name: {
    color: "#111827",
    fontWeight: "600",
    fontSize: 15,
    flexShrink: 1,
  },
  timestamp: {
    fontSize: 12,
    color: "#9ca3af",
  },
  lastMessage: {
    fontSize: 13,
  },
  unreadText: {
    color: "#111827",
  },
  readText: {
    color: "#6b7280",
  },
  navContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff", // match your app background
    elevation: 10, // Android shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
