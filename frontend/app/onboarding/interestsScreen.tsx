import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Check, Search } from "lucide-react-native";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
const interestOptions = [
  "Books", "Travel", "Music", "Movies", "Art", "Photography",
  "Gaming", "Cooking", "Fitness", "Yoga", "Hiking", "Running",
  "Dancing", "Theater", "Fashion", "Coffee", "Wine", "Foodie",
  "Cats", "Dogs", "Plants", "Activism", "Volunteering", "Politics",
  "Tech", "Science", "History", "Astrology", "Meditation", "Crafts",
];

export default function InterestsScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState("");
const { token } = useAuth();
  const toggleInterest = (interest: string) => {
    setSelected((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const filteredInterests = interestOptions.filter((interest) =>
    interest.toLowerCase().includes(search.toLowerCase())
  );

  const handleNext = async () => {
  if (selected.length === 0) return;

  try {
    if (!token) {
      console.log("Token not ready");
      return;
    }

    const res = await api.put("/users/update", {
      interests: selected,
    });

    console.log("Identities updated:", res.data);

    router.push({
      pathname: "/onboarding/photosUploadScreen",
      params: { identities: JSON.stringify(selected) },
    });

  } catch (err: any) {
    console.log("Update identities error:", err.response?.data);
  }
};


  return (
    <LinearGradient colors={["#ffffff", "#f9f9ff"]} style={styles.container}>
      {/* Header */}
      <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
        <Text style={styles.title}>Your interests</Text>
        <Text style={styles.subtitle}>Select at least 3</Text>

        <View style={styles.searchContainer}>
          <Search size={18} color="#999" style={styles.searchIcon} />
          <TextInput
            placeholder="Search interests..."
            value={search}
            onChangeText={setSearch}
            style={styles.input}
            placeholderTextColor="#aaa"
          />
        </View>
      </Animated.View>

      {/* Interests List */}
      <FlatList
        data={filteredInterests}
        keyExtractor={(item) => item}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item);
          return (
            <TouchableOpacity
              onPress={() => toggleInterest(item)}
              style={[
                styles.interestButton,
                isSelected && styles.interestSelected,
              ]}
            >
              <Text
                style={[
                  styles.interestText,
                  isSelected && styles.interestTextSelected,
                ]}
              >
                {item}
              </Text>
              {isSelected && <Check size={16} color="#7c3aed" />}
            </TouchableOpacity>
          );
        }}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.countText}>{selected.length} selected</Text>
        <TouchableOpacity
          style={[
            styles.nextButton,
            selected.length < 3 && styles.nextButtonDisabled,
          ]}
          disabled={selected.length < 3}
          onPress={handleNext}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },
  subtitle: {
    color: "#666",
    marginBottom: 16,
  },
  searchContainer: {
    position: "relative",
    justifyContent: "center",
  },
  searchIcon: {
    position: "absolute",
    left: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingVertical: 10,
    paddingLeft: 36,
    paddingRight: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  interestButton: {
    flex: 1,
    margin: 6,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
    backgroundColor: "#fff",
  },
  interestSelected: {
    borderColor: "#7c3aed",
    backgroundColor: "#f3e8ff",
  },
  interestText: {
    color: "#111",
    fontSize: 14,
  },
  interestTextSelected: {
    color: "#7c3aed",
    fontWeight: "600",
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  countText: {
    textAlign: "center",
    color: "#999",
    fontSize: 13,
    marginBottom: 10,
  },
  nextButton: {
    backgroundColor: "#7c3aed",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },
  nextButtonDisabled: {
    backgroundColor: "#ccc",
  },
  nextText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
