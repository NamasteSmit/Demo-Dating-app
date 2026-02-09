import { useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { Switch } from "react-native-switch";
import Icon from "react-native-vector-icons/Feather";

const privacySettings = [
  {
    id: "city-only",
    label: "City-only location",
    description: "Show only your city, not exact distance",
    icon: "map-pin",
    defaultOn: true,
    recommended: true,
  },
  {
    id: "hide-age",
    label: "Hide age",
    description: "Don't show your age on your profile",
    icon: "eye",
    defaultOn: false,
    recommended: false,
  },
  {
    id: "hide-distance",
    label: "Hide distance",
    description: "Don't show distance from other users",
    icon: "map-pin",
    defaultOn: false,
    recommended: false,
  },
  {
    id: "verified-only",
    label: "Limit profile to verified users",
    description: "Only show your profile to verified members",
    icon: "shield",
    defaultOn: true,
    recommended: true,
  },
];

export default function PrivacyReviewScreen() {
  const [settings, setSettings] = useState<Record<string, boolean>>(
    privacySettings.reduce((acc, s) => ({ ...acc, [s.id]: s.defaultOn }), {}),
  );

  const toggleSetting = (id: string) => {
    setSettings((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const { token } = useAuth();

  const handleSave = async () => {
    try {
      const payload = {
        privacy: {
          cityOnly: settings["city-only"],
          hideAge: settings["hide-age"],
          hideDistance: settings["hide-distance"],
          verifiedOnly: settings["verified-only"],
        },
      };

      const res = await fetch("http://192.168.29.110:4000/api/users/privacy", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Privacy API Response:", data);

      router.push("/onboarding/homeScreen");
    } catch (error) {
      console.log("Privacy API Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Animated.View
        entering={FadeInDown.duration(500)}
        style={styles.headerContainer}
      >
        <View style={styles.headerRow}>
          <Icon name="lock" size={24} color="#9333EA" />
          <Text style={styles.headerTitle}>Your privacy settings</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          Control who sees your information
        </Text>
      </Animated.View>

      {/* Scrollable content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {privacySettings.map((setting) => {
          const isOn = settings[setting.id];
          return (
            <View
              key={setting.id}
              style={[
                styles.card,
                setting.recommended
                  ? styles.cardRecommended
                  : styles.cardNormal,
              ]}
            >
              <View style={styles.cardRow}>
                <View style={{ flex: 1 }}>
                  <View style={styles.labelRow}>
                    <Icon
                      name={setting.icon}
                      size={20}
                      color={isOn ? "#9333EA" : "#9CA3AF"}
                    />
                    <Text style={styles.labelText}>{setting.label}</Text>

                    {setting.recommended && (
                      <Text style={styles.recommendedTag}>Recommended</Text>
                    )}
                  </View>

                  <Text style={styles.descriptionText}>
                    {setting.description}
                  </Text>
                </View>

                <Switch
                  value={isOn}
                  onValueChange={() => toggleSetting(setting.id)}
                  circleSize={25}
                  barHeight={28}
                  backgroundActive="#9333EA"
                  backgroundInactive="#000"
                  circleActiveColor="#fff"
                  circleInActiveColor="#fff"
                />
              </View>
            </View>
          );
        })}

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            💡 You can change these settings anytime in your profile
          </Text>
        </View>
      </ScrollView>

      {/* Footer button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Save & Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------------------------- STYLES ---------------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24, // equal side spacing
    paddingTop: 40, // equal top spacing
    paddingBottom: 40, // equal bottom spacing
  },

  headerContainer: {
    alignItems: "center",
    marginBottom: 24,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
    // justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    // textAlign: 'center',
  },

  headerSubtitle: {
    color: "#6B7280",
    // textAlign: 'center',
  },

  scrollContent: {
    alignItems: "center", // center all cards
    paddingBottom: 120,
  },

  card: {
    width: "90%", // center card (not full width)
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    marginBottom: 16,
  },

  cardRecommended: {
    borderColor: "#E9D5FF",
    backgroundColor: "#F3E8FF",
  },

  cardNormal: {
    borderColor: "#E5E7EB",
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },

  labelText: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "500",
  },

  recommendedTag: {
    backgroundColor: "#E9D5FF",
    color: "#7E22CE",
    fontSize: 11,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },

  descriptionText: {
    fontSize: 13,
    color: "#6B7280",
  },

  infoBox: {
    width: "90%",
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
  },

  infoText: {
    color: "#1E3A8A",
    fontSize: 13,
    textAlign: "center",
  },

  footer: {
    marginTop: 20,
    alignItems: "center",
  },

  button: {
    width: "90%",
    backgroundColor: "#9333EA",
    borderRadius: 14,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
