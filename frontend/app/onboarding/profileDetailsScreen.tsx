import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import {
  useLocalSearchParams,
  useRouter
} from "expo-router";
import { ArrowLeft, MapPin } from "lucide-react-native";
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
import MatchModal from "../../components/ui/MatchModal";

const { width } = Dimensions.get("window");
const API_URL = "http://192.168.29.110:4000";

export default function ProfileDetailsScreen() {
  const router = useRouter();
  const { token } = useAuth();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isMatchOpen, setIsMatchOpen] = useState(false);

  /* ================= FETCH USER PROFILE ================= */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `${API_URL}/api/users/${userId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setProfile(res.data.user);
      } catch (err) {
        console.log("Profile fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (token && userId) fetchProfile();
  }, [token, userId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading profile...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.center}>
        <Text>Profile not found</Text>
      </View>
    );
  }

  const photos = profile.photos?.length
    ? profile.photos.map((p: any) =>
        p.url.startsWith("http")
          ? p.url
          : `${API_URL}${p.url}`
      )
    : [];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            } else {
              router.replace("/onboarding/homeScreen");
            }
          }}
          style={styles.backButton}
        >
          <ArrowLeft color="#444" size={22} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Images */}
        <View style={styles.imageContainer}>
          {photos.length > 0 && (
            <Image
              source={{ uri: photos[currentPhotoIndex] }}
              style={styles.profileImage}
              resizeMode="cover"
            />
          )}

          {/* Image indicators */}
          <View style={styles.indicatorContainer}>
            {photos.map((_: any, index: number) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  { opacity: index === currentPhotoIndex ? 1 : 0.3 },
                ]}
              />
            ))}
          </View>

          {/* Tap zones */}
          <View style={styles.touchZoneContainer}>
            <TouchableOpacity
              style={{ flex: 1 }}
              disabled={currentPhotoIndex === 0}
              onPress={() =>
                setCurrentPhotoIndex((p) => Math.max(0, p - 1))
              }
            />
            <TouchableOpacity
              style={{ flex: 1 }}
              disabled={currentPhotoIndex === photos.length - 1}
              onPress={() =>
                setCurrentPhotoIndex((p) =>
                  Math.min(photos.length - 1, p + 1)
                )
              }
            />
          </View>
        </View>

        {/* Info */}
        <View style={styles.content}>
          <Text style={styles.name}>
            {profile.name}, {profile.age}
          </Text>

          <View style={styles.locationRow}>
            <MapPin size={16} color="#666" />
            <Text style={styles.locationText}>{profile.city}</Text>
          </View>

          {profile.bio && (
            <>
              <Text style={styles.sectionTitle}>About</Text>
              <Text style={styles.bioText}>{profile.bio}</Text>
            </>
          )}

          {profile.interests?.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Interests</Text>
              <View style={styles.badgeContainer}>
                {profile.interests.map((i: string) => (
                  <View key={i} style={styles.badge}>
                    <Text>{i}</Text>
                  </View>
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>

      <MatchModal
        isOpen={isMatchOpen}
        profile={profile}
        onClose={() => setIsMatchOpen(false)}
        onStartChat={() => setIsMatchOpen(false)}
      />
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  backButton: { flexDirection: "row", alignItems: "center" },
  backText: { marginLeft: 6, fontSize: 16 },

  imageContainer: { width: "100%", aspectRatio: 3 / 4 },
  profileImage: { width: "100%", height: "100%" },

  indicatorContainer: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    gap: 4,
  },
  indicator: { flex: 1, height: 3, backgroundColor: "white" },

  touchZoneContainer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
  },

  content: { padding: 20 },
  name: { fontSize: 22, fontWeight: "700" },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: { color: "#666" },

  sectionTitle: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: "600",
  },

  badgeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#f3f4f6",
    borderRadius: 16,
  },

  bioText: { color: "#444" },
});
