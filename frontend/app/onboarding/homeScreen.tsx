import NavBottom from "@/components/ui/bottomNav";
import MatchModal from "@/components/ui/MatchModal";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { useRouter } from "expo-router";
import { Heart, Star, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import placeHolderImage from "../../assets/images/No_Image_Available.jpg";

// const { user } = useAuth();

const { width } = Dimensions.get("window");
const BASE_URL = "http://192.168.29.110:4000";
const NAV_HEIGHT = 80;

export default function HomeScreen(onMatch) {
  const { token, user } = useAuth();
  const router = useRouter();

  const [profiles, setProfiles] = useState<any[]>([]);
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  const [showMatchModal, setShowMatchModal] = useState(false);
  const [matchedUser, setMatchedUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [limitReached, setLimitReached] = useState(false);

  const visibleProfiles = profiles.filter((p) => !removedIds.includes(p._id));
  const currentProfile = visibleProfiles[0];

  useEffect(() => {
    // if (token) fetchProfiles();
    if (token) fetchNearbyUsers();
  }, [token]);

  // const fetchProfiles = async () => {
  //   try {
  //     const res = await api.get("/home/profiles", {
  //       headers: { Authorization: `Bearer ${token}` },
  //     });
  //     setProfiles(res.data.users || []);
  //     setRemovedIds([]);
  //   } catch (e) {
  //     console.log("Fetch profiles error", e);
  //   }
  // };

  const fetchNearbyUsers = async () => {
    try {
      setLoading(true);

      // 1️⃣ Fetch user preferences
      const prefRes = await api.get("/preferences/preferencesGet", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const distance = prefRes.data.preferences?.distance || 30;

      // 2️⃣ Fetch nearby users using distance
      const res = await api.get(`/home/profiles?distance=${distance}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProfiles(res.data.users || []);
      setRemovedIds([]);
      setLimitReached(false);
    } catch (err: any) {
      console.log("Fetch nearby users error", err);

      if (err.response?.data?.limitReached) {
        setLimitReached(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePass = () => {
    if (!currentProfile) return;
    setRemovedIds((prev) => [...prev, currentProfile._id]);
  };

  const handleLike = async () => {
    if (!currentProfile || limitReached) return;

    try {
      const res = await api.post(
        "/matches/like",
        { receiverId: currentProfile._id },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setRemovedIds((prev) => [...prev, currentProfile._id]);

      if (res.data?.matched) {
        setMatchedUser(currentProfile);
        setShowMatchModal(true);
      }
    } catch (e: any) {
      if (e.response?.data?.limitReached) {
        setLimitReached(true);
      }
      console.log("Like error", e);
    }
  };

  const handleSuperLike = () => {
    if (!currentProfile) return;

    // 1️⃣ Optimistic match modal (same as old design)
    setMatchedUser(currentProfile);
    setShowMatchModal(true);

    // 2️⃣ Remove profile from stack
    // setRemovedIds((prev) => [...prev, currentProfile._id]);

    // 3️⃣ Fire API in background (non-blocking)
    api
      .post(
        "/matches/like",
        { receiverId: currentProfile._id, superLike: true },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      .catch((e) => console.log("Super like failed:", e));
  };

  if (!currentProfile) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>No more profiles nearby</Text>
        <NavBottom />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER - no toggle anymore */}
      <View style={styles.header}>
        <Text style={styles.brand}>HelloQ</Text>
        {/* List icon removed */}
      </View>

      {/* CONTENT - only swipe */}
      <SwipeCard
        profile={currentProfile}
        onPass={handlePass}
        onLike={handleLike}
        onSuperLike={handleSuperLike}
      />

      {/* MATCH MODAL */}
      {showMatchModal && matchedUser && (
        <MatchModal
          visible={showMatchModal}
          currentUser={user}
          matchedUser={matchedUser}
          onClose={() => {
            setShowMatchModal(false);
            setRemovedIds((prev) => [...prev, matchedUser._id]);
          }}
          onStartChat={() => {
            setShowMatchModal(false);
            setRemovedIds((prev) => [...prev, matchedUser._id]);
            router.push(`/chat/${matchedUser._id}`);
          }}
        />
      )}

      {/* BOTTOM NAV */}
      <View style={styles.navContainer}>
        <NavBottom />
      </View>
    </View>
  );
}

/* ---------------- SWIPE CARD ---------------- */

interface SwipeCardProps {
  profile: any;
  onPass: () => void;
  onLike: () => void;
  onSuperLike: () => void;
}

function SwipeCard({ profile, onPass, onLike, onSuperLike }: SwipeCardProps) {
  const interests = Array.isArray(profile?.interests) ? profile.interests : [];

  return (
    <ScrollView
      contentContainerStyle={{
        alignItems: "center",
        paddingBottom: NAV_HEIGHT + 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Image
          source={
            profile.photos?.[0]?.url
              ? { uri: `${BASE_URL}${profile.photos[0].url}` }
              : placeHolderImage
          }
          style={styles.image}
        />

        <View style={styles.info}>
          <Text style={styles.name}>
            {profile.name} • {profile.age}
          </Text>

          <Text style={styles.city}>{profile.city}</Text>

          <View style={styles.badgeRow}>
            {interests.map((i: string) => (
              <View key={i} style={styles.badge}>
                <Text style={styles.badgeText}>{i}</Text>
              </View>
            ))}
          </View>

          {profile.bio && <Text style={styles.bio}>{profile.bio}</Text>}
        </View>
      </View>

      {/* ACTIONS */}
      <View style={styles.actions}>
        <TouchableOpacity onPress={onPass} style={styles.circle}>
          <X color="#ef4444" size={26} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onSuperLike}
          style={[styles.circle, styles.matchCircle]}
        >
          <Star color="#a855f7" size={28} />
        </TouchableOpacity>

        <TouchableOpacity onPress={onLike} style={styles.circle}>
          <Heart color="#22c55e" size={26} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  brand: { fontSize: 20, fontWeight: "700", color: "#9333ea" },

  card: {
    width: width * 0.9,
    borderRadius: 16,
    overflow: "hidden",
    marginTop: 20,
    backgroundColor: "#fff",
    elevation: 4,
  },

  image: { width: "100%", height: 400 },

  info: { padding: 16 },

  name: { fontSize: 18, fontWeight: "700" },

  city: { color: "#6b7280", marginBottom: 8 },

  badgeRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },

  badge: {
    backgroundColor: "#9333ea",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeText: { color: "#fff", fontSize: 12 },

  bio: { marginTop: 10 },

  actions: {
    flexDirection: "row",
    gap: 40,
    marginVertical: 20,
  },

  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },

  matchCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: "#c084fc",
    backgroundColor: "#faf5ff",
  },

  center: { flex: 1, alignItems: "center", justifyContent: "center" },

  title: { fontSize: 18, fontWeight: "600" },

  navContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    elevation: 10,
  },
});
