import Slider from "@react-native-community/slider";
import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { Camera, Check, X } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import RangeSlider from "rn-range-slider";

/* ================= CONFIG ================= */
const API_URL = "http://192.168.29.110:4000";

/* ================= TYPES ================= */
interface Photo {
  url: string;
}

interface Profile {
  name: string;
  age: number;
  bio: string;
  photos: Photo[];
  identities?: string[];
  interests?: string[];
  intentions?: string[];
}

interface Props {
  visible: boolean;
  profile?: Profile;
  token?: string;
  onClose: () => void;
  onSave: (user: Profile) => void;
}

/* ================= CONSTANTS ================= */
const INTENTS = ["Dating", "Friends", "Networking"];

const INTEREST_OPTIONS = [
  "Books",
  "Travel",
  "Music",
  "Movies",
  "Art",
  "Photography",
  "Gaming",
  "Cooking",
  "Fitness",
  "Yoga",
  "Hiking",
  "Running",
  "Dancing",
  "Fashion",
  "Coffee",
  "Foodie",
  "Cats",
  "Dogs",
  "Tech",
  "Science",
  "History",
  "Meditation",
];

/* ================= COMPONENT ================= */
export default function EditProfileModal({
  visible,
  profile,
  token,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState<Profile>({
    name: "",
    age: 18,
    bio: "",
    photos: [],
    identities: [],
    interests: [],
    intentions: [],
  });

  const [minAge, setMinAge] = useState(22);
  const [maxAge, setMaxAge] = useState(35);
  const [distance, setDistance] = useState(25);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= LOAD PROFILE ================= */
  useEffect(() => {
    if (!profile) return;

    setForm({
      ...profile,
      photos: profile.photos?.map((p) => ({
        url: p.url.startsWith("http") ? p.url : `${API_URL}${p.url}`,
      })),
    });
  }, [profile]);

  /* ================= PHOTO UPLOAD ================= */
  const handlePhotoChange = async () => {
    if (!token) return;

    const res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (res.canceled) return;

    const formData = new FormData();
    formData.append("photo", {
      uri: res.assets[0].uri,
      name: "profile.jpg",
      type: "image/jpeg",
    } as any);

    try {
      const uploadRes = await axios.post(
        `${API_URL}/api/users/upload-photo`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      const uploadedPhotos = uploadRes.data.photos;

      setForm((prev) => ({
        ...prev,
        photos: uploadedPhotos.map((p) => ({
          url: p.url.startsWith("http") ? p.url : `${API_URL}${p.url}`,
        })),
      }));
    } catch {
      Alert.alert("Error", "Photo upload failed");
    }
  };

  /* ================= SAVE ================= */
  const handleSave = async () => {
    if (!token) return;

    try {
      setLoading(true);

      await axios.put(
        `${API_URL}/api/users/update`,
        {
          name: form.name,
          age: form.age,
          bio: form.bio,
          interests: form.interests,
          intentions: form.intentions,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      await axios.put(
        `${API_URL}/api/preferences/preferences`,
        {
          minAge,
          maxAge,
          distance,
          // interests: form.interests,
          // identities: form.identities,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      onSave(form);
      onClose();
    } catch {
      Alert.alert("Error", "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  /*    -------------------  preferences  -------------------    */
  useEffect(() => {
    if (!visible || !token) return;

    const loadPreferences = async () => {
      try {
        const res = await axios.get(
          `${API_URL}/api/preferences/preferencesGet`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        const pref = res.data.preferences;
        if (!pref) return;

        setMinAge(pref.minAge);
        setMaxAge(pref.maxAge);
        setDistance(pref.distance);

        setForm((prev) => ({
          ...prev,
          interests: pref.interests || prev.interests,
          identities: pref.identities || prev.identities,
        }));
      } catch (err) {
        console.log("Preference load error", err);
      }
    };

    loadPreferences();
  }, [visible, token]);
  /* ================= FILTER INTERESTS ================= */
  const filteredInterests = INTEREST_OPTIONS.filter((i) =>
    i.toLowerCase().includes(search.toLowerCase()),
  );

  /* ================= UI ================= */
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Edit Profile</Text>
            <TouchableOpacity onPress={onClose}>
              <X size={22} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* PHOTO */}
            <View style={styles.photoSection}>
              <TouchableOpacity onPress={handlePhotoChange}>
                <Image
                  source={
                    form.photos?.[0]?.url
                      ? { uri: `${form.photos[0].url}?t=${Date.now()}` }
                      : require("../../assets/images/No_Image_Available.jpg")
                  }
                  style={styles.avatar}
                />
                <View style={styles.cameraBadge}>
                  <Camera size={16} color="#fff" />
                </View>
              </TouchableOpacity>
            </View>

            {/* BASIC INFO */}
            <Section title="Basic Info">
              <TextInput
                style={styles.input}
                placeholder="Name"
                value={form.name}
                onChangeText={(v) => setForm({ ...form, name: v })}
              />

              <TextInput
                style={styles.input}
                placeholder="Age"
                keyboardType="numeric"
                value={String(form.age)}
                onChangeText={(v) => setForm({ ...form, age: Number(v) || 18 })}
              />
            </Section>

            {/* INTERESTS */}
            <Section title="Interests">
              {/* <View style={styles.searchContainer}>
                <Search size={18} color="#9CA3AF" style={styles.searchIcon} />
                <TextInput
                  placeholder="Search interests"
                  value={search}
                  onChangeText={setSearch}
                  style={styles.input}
                />
              </View> */}

              <View style={styles.chipRow}>
                {filteredInterests.map((interest) => {
                  const selected = form.interests?.includes(interest);
                  return (
                    <TouchableOpacity
                      key={interest}
                      style={[styles.chip, selected && styles.chipSelected]}
                      onPress={() =>
                        setForm((prev) => ({
                          ...prev,
                          interests: selected
                            ? prev.interests?.filter((i) => i !== interest)
                            : [...(prev.interests || []), interest],
                        }))
                      }
                    >
                      <Text>{interest}</Text>
                      {selected && <Check size={14} />}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </Section>

            {/* PREFERENCES */}
            <Section title="Preferences">
              <Text style={styles.label}>
                Age Range: {minAge} - {maxAge}
              </Text>

              <RangeSlider
                min={18}
                max={60}
                low={minAge}
                high={maxAge}
                step={1}
                onValueChanged={(l, h) => {
                  setMinAge(l);
                  setMaxAge(h);
                }}
                renderThumb={() => <View style={styles.thumb} />}
                renderRail={() => <View style={styles.rail} />}
                renderRailSelected={() => <View style={styles.railActive} />}
              />

              <Text style={styles.label}>Distance: {distance} km</Text>

              <Slider
                minimumValue={1}
                maximumValue={100}
                value={distance}
                step={1}
                onValueChange={setDistance}
                minimumTrackTintColor="#7C3AED"
                maximumTrackTintColor="#e5e5ea"
                thumbTintColor="#7C3AED"
              />
            </Section>
          </ScrollView>

          {/* FOOTER */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.save}
              onPress={handleSave}
              disabled={loading}
            >
              <Text style={{ color: "#fff" }}>
                {loading ? "Saving..." : "Save"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

/* ================= SECTION ================= */
const Section = ({ title, children }: any) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "92%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  title: { fontSize: 18, fontWeight: "700" },
  photoSection: { alignItems: "center", marginVertical: 16 },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  cameraBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#7C3AED",
    padding: 8,
    borderRadius: 20,
  },
  section: { padding: 20, borderTopWidth: 1, borderColor: "#eee" },
  sectionTitle: { fontWeight: "600", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap" },
  chip: { borderWidth: 1, borderRadius: 14, padding: 10, margin: 4 },
  chipSelected: { backgroundColor: "#ede9fe", borderColor: "#7C3AED" },
  label: { fontWeight: "600", marginVertical: 6 },
  thumb: { width: 18, height: 18, borderRadius: 9, backgroundColor: "#7C3AED" },
  rail: { height: 6, backgroundColor: "#ddd", borderRadius: 3 },
  railActive: { height: 6, backgroundColor: "#7C3AED", borderRadius: 3 },
  footer: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  cancel: { flex: 1, padding: 14, alignItems: "center" },
  save: {
    flex: 1,
    backgroundColor: "#7C3AED",
    padding: 14,
    alignItems: "center",
    borderRadius: 12,
  },
  searchContainer: { position: "relative" },
  searchIcon: { position: "absolute", left: 10, top: 14 },
});
