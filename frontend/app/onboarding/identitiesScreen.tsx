import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { LinearGradient } from 'expo-linear-gradient';
import { router } from "expo-router";
import { Check, HelpCircle } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
const identityOptions = [
  'Lesbian',
  'Gay',
  'Bisexual',
  'Transgender',
  'Queer',
  'Non-binary',
  'Asexual',
  'Pansexual',
  'Gender fluid',
  'Demisexual',
  'Aromantic',
  'Intersex',
  'Two-Spirit',
  'Agender',
  'Genderqueer',
  'Questioning',
];

export default function IdentitiesScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const [showTooltip, setShowTooltip] = useState(false);
  const { token } = useAuth();
  const toggleIdentity = (identity: string) => {
    setSelected((prev) =>
      prev.includes(identity)
        ? prev.filter((i) => i !== identity)
        : [...prev, identity]
    );
  };

const handleNext = async () => {
  if (selected.length === 0) return;

  try {
    if (!token) {
      console.log("Token not ready");
      return;
    }

    const res = await api.put("/users/update", {
      identities: selected,
    });

    console.log("Identities updated:", res.data);

    router.push({
      pathname: "/onboarding/intentScreen",
      params: { identities: JSON.stringify(selected) },
    });

  } catch (err: any) {
    console.log("Update identities error:", err.response?.data);
  }
};

 

  return (
    <LinearGradient colors={['#FFFFFF', '#F3E8FF']} style={styles.container}>
      <View style={styles.topContainer}>
        <Animated.View entering={FadeInUp.duration(400)}>
          <View style={styles.header}>
            <Text style={styles.title}>How do you identify?</Text>
            <TouchableOpacity onPress={() => setShowTooltip(true)} activeOpacity={0.7}>
              <HelpCircle color="#9CA3AF" size={22} />
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>Select all that apply</Text>
        </Animated.View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {identityOptions.map((identity) => (
            <TouchableOpacity
              key={identity}
              activeOpacity={0.8}
              onPress={() => toggleIdentity(identity)}
              style={[
                styles.option,
                selected.includes(identity)
                  ? styles.optionSelected
                  : styles.optionDefault,
              ]}
            >
              <Text style={styles.optionText}>{identity}</Text>
              {selected.includes(identity) && (
                <Check size={18} color="#9333EA" strokeWidth={2.5} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleNext}
          disabled={selected.length === 0}
          style={[
            styles.nextButton,
            selected.length === 0 && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Tooltip Modal */}
      <Modal
        transparent
        visible={showTooltip}
        animationType="fade"
        onRequestClose={() => setShowTooltip(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowTooltip(false)}
        >
          <View style={styles.tooltipContainer}>
            <Text style={styles.tooltipText}>
              We ask this to help you find people with shared experiences and
              build a more inclusive community.
            </Text>
          </View>
        </Pressable>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topContainer: { paddingHorizontal: 24,
    paddingTop: 50,      // increased for proper spacing
    paddingBottom: 30,   // matching bottom space
    alignItems: "center" // center the title + subtitle properly
   },
  header: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827', },
  subtitle: { fontSize: 15, color: '#6B7280', marginTop: 6,  },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 120 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    width: '100%',
  },
  optionDefault: { borderColor: '#E5E7EB' },
  optionSelected: { borderColor: '#9333EA', backgroundColor: '#F5F3FF' },
  optionText: { fontSize: 16, color: '#111827' },
  footer: { borderTopWidth: 1, borderColor: '#F3F4F6', padding: 24 },
  nextButton: {
    height: 56,
    backgroundColor: '#9333EA',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  tooltipContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    maxWidth: 300,
    elevation: 5,
  },
  tooltipText: { fontSize: 14, color: '#374151', textAlign: 'center' },
});
