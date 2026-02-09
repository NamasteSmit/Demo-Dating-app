// app/onboarding/intentScreen.tsx
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { router } from "expo-router";
import { Briefcase, Heart, Users } from "lucide-react-native";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const intentOptions = [
  {
    id: "dating",
    label: "Dating",
    icon: Heart,
    description: "Looking for romance",
  },
  {
    id: "friends",
    label: "Friends",
    icon: Users,
    description: "Building connections",
  },
  {
    id: "networking",
    label: "Networking",
    icon: Briefcase,
    description: "Professional community",
  },
];

export default function IntentScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const { token } = useAuth();

  const handleSelect = (id: string) => {
    setSelected(id); // ONLY ONE selection
  };

  const handleNext = async () => {
    if (!token || !selected) return;

    try {
      await api.put("/users/update", {
        intentions: [selected], // backend still receives array
      });

      router.push("/onboarding/interestsScreen");
    } catch (err: any) {
      console.log("Update user error:", err.response?.data || err);
    }
  };

  return (
    <View style={styles.container}>
      <MotiView
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ duration: 400 }}
        style={styles.content}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        >
          <Text style={styles.title}>What are you here for?</Text>
          <Text style={styles.subtitle}>Choose one option</Text>

          {intentOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = selected === option.id;

            return (
              <TouchableOpacity
                key={option.id}
                activeOpacity={0.9}
                onPress={() => handleSelect(option.id)}
                style={[
                  styles.optionCard,
                  isSelected && styles.optionCardSelected,
                ]}
              >
                <View style={styles.rowBetween}>
                  <View style={styles.row}>
                    <View
                      style={[
                        styles.iconWrapper,
                        isSelected && styles.iconWrapperSelected,
                      ]}
                    >
                      <Icon
                        size={24}
                        color={isSelected ? "#7C3AED" : "#4B5563"}
                      />
                    </View>
                    <View>
                      <Text style={styles.optionLabel}>{option.label}</Text>
                      <Text style={styles.optionDesc}>
                        {option.description}
                      </Text>
                    </View>
                  </View>

                  <Switch
                    value={isSelected}
                    onValueChange={() => handleSelect(option.id)}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </MotiView>

      {/* Bottom Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          disabled={!selected}
          style={[styles.button, !selected && styles.buttonDisabled]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 50,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    marginVertical: 8,
  },

  optionCard: {
    padding: 16,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    marginBottom: 12,
  },

  optionCardSelected: {
    borderColor: "#7C3AED",
    backgroundColor: "#F5F3FF",
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconWrapper: {
    padding: 10,
    borderRadius: 999,
    backgroundColor: "#F3F4F6",
  },

  iconWrapperSelected: {
    backgroundColor: "#EDE9FE",
  },

  optionLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },

  optionDesc: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },

  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
  },

  button: {
    height: 56,
    borderRadius: 14,
    backgroundColor: "#7C3AED",
    alignItems: "center",
    justifyContent: "center",
  },

  buttonDisabled: {
    backgroundColor: "#D1D5DB",
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
});
