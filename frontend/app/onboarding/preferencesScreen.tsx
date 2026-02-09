import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import Slider from '@react-native-community/slider';
import { router } from 'expo-router'; // 👈 added for navigation
import { Check } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import RangeSlider from 'rn-range-slider';
 
 
const identityOptions = [
  'Lesbian', 'Gay', 'Bisexual', 'Transgender', 'Queer', 'Non-binary',
  'Asexual', 'Pansexual', 'Gender fluid', 'Demisexual',
];
 
const interestOptions = [
  'Books', 'Travel', 'Music', 'Movies', 'Art', 'Gaming',
  'Cooking', 'Fitness', 'Hiking', 'Coffee',
];
 
export default function PreferencesScreen() {
  const [ageRange, setAgeRange] = useState([22, 35]);
  const [distance, setDistance] = useState(25);
  const [includeIdentities, setIncludeIdentities] = useState<string[]>([]);
  const [includeInterests, setIncludeInterests] = useState<string[]>([]);
  const [minAge, setMinAge] = useState(22);
  const [maxAge, setMaxAge] = useState(35);
 const { token } = useAuth();
  const toggleIdentity = (identity: string) => {
    setIncludeIdentities(prev =>
      prev.includes(identity)
        ? prev.filter(i => i !== identity)
        : [...prev, identity]
    );
  };
 
  const toggleInterest = (interest: string) => {
    setIncludeInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };
const handleNext = async () => {
  try {
    const response = await api.put("/preferences/preferences", {
      minAge,
      maxAge,
      distance,
      identities: includeIdentities,
      interests: includeInterests,
    }, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
 
    console.log("Preferences Saved:", response.data);
    router.push("/onboarding/privacyReviewScreen");
  } catch (error) {
    console.log("Preference error:", error.response?.data || error.message);
  }
};



  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Animated.View entering={FadeInUp.duration(500)}>
          <Text style={styles.title}>Set your preferences</Text>
          <Text style={styles.subtitle}>Who would you like to meet?</Text>
        </Animated.View>
      </View>
 
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Age Range */}
        <View style={styles.section}>
          <Text style={styles.label}>Age range: {minAge} - {maxAge}</Text>
          <RangeSlider
            min={18}
            max={60}
            step={1}
            low={minAge}
            high={maxAge}
            floatingLabel
            renderThumb={() => <View style={styles.thumb} />}
            renderRail={() => <View style={styles.rail} />}
            renderRailSelected={() => <View style={styles.railSelected} />}
            onValueChanged={(low, high) => {
              setMinAge(low);
              setMaxAge(high);
            }}
          />
        </View>
 
        {/* Distance */}
        <View style={styles.section}>
          <Text style={[styles.label, ]}>
            Maximum distance: {distance} km
          </Text>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            step={1}
            value={distance}
            minimumTrackTintColor="#0b0720"
            maximumTrackTintColor="#e5e5ea"
            thumbTintColor="#000"
            onValueChange={value => setDistance(value)}
          />
        </View>
 
        {/* Identities */}
        <View style={styles.section}>
          <Text style={styles.label}>Include identities (optional)</Text>
          <View style={styles.grid}>
            {identityOptions.map((identity) => (
              <TouchableOpacity
                key={identity}
                style={[
                  styles.option,
                  includeIdentities.includes(identity) && styles.optionSelected,
                ]}
                onPress={() => toggleIdentity(identity)}
              >
                <Text
                  style={[
                    styles.optionText,
                    includeIdentities.includes(identity) && styles.optionTextSelected,
                  ]}
                >
                  {identity}
                </Text>
                {includeIdentities.includes(identity) && (
                  <Check color="#9333ea" size={16} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
 
        {/* Interests */}
        <View style={styles.section}>
          <Text style={styles.label}>Shared interests (optional)</Text>
          <View style={styles.grid}>
            {interestOptions.map((interest) => (
              <TouchableOpacity
                key={interest}
                style={[
                  styles.option,
                  includeInterests.includes(interest) && styles.optionSelected,
                ]}
                onPress={() => toggleInterest(interest)}
              >
                <Text
                  style={[
                    styles.optionText,
                    includeInterests.includes(interest) && styles.optionTextSelected,
                  ]}
                >
                  {interest}
                </Text>
                {includeInterests.includes(interest) && (
                  <Check color="#9333ea" size={16} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
 
      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff',
    paddingHorizontal: 24,   // equal side spacing
    paddingTop: 40,          // equal top spacing
    paddingBottom: 40,  },
  header: { paddingHorizontal: 24, paddingTop: 40, paddingBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', color: '#111' },
  subtitle: { color: '#666', marginTop: 4, fontSize: 15 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 120 },
  section: { marginBottom: 28 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: '46%',
  },
  optionSelected: {
    borderColor: '#9333ea',
    backgroundColor: '#f3e8ff',
  },
  optionText: { color: '#111', fontSize: 13 },
  optionTextSelected: { color: '#9333ea' },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#9333ea',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  label: { fontSize: 15, color: '#000', marginBottom: 12 },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#0b0720',
  },
  rail: { flex: 1, height: 8, borderRadius: 4, backgroundColor: '#e5e5ea' },
  railSelected: { height: 8, backgroundColor: '#0b0720', borderRadius: 4 },
  slider: { width: '100%', height: 40 },
});