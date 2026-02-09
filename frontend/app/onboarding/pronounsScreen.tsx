import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from "expo-router";
import { Check } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function PronounsScreen() {
  const defaultPronouns = ['she/her', 'he/him', 'they/them', 'she/they', 'he/they'];

  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [error, setError] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const { token } = useAuth();

  const togglePronoun = (pronoun: string) => {
    setSelected(prev =>
      prev.includes(pronoun) ? prev.filter(p => p !== pronoun) : [...prev, pronoun]
    );
  };

  const addCustomPronoun = () => {
    const trimmed = customInput.trim();
    if (trimmed && !custom.includes(trimmed)) {
      setCustom(prev => [...prev, trimmed]);
      setCustomInput('');
      setShowCustom(false);
    }
  };

  const handleNext = async () => {
    const pronounsArray = [...selected, ...custom];

    if (pronounsArray.length === 0) {
      setError('Please select or enter at least one pronoun');
      return;
    }

    try {
      const res = await api.put('/users/update', { pronouns: pronounsArray });
      router.push('/onboarding/identitiesScreen');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <LinearGradient colors={['#FFFFFF', '#F3E8FF']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeArea}>

        <Animated.View entering={FadeInUp.duration(500)} style={styles.container}>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* HEADER */}
            <View style={styles.header}>
              <Text style={styles.title}>What are your pronouns?</Text>
              <Text style={styles.subtitle}>Share what feels right. You can change this anytime.</Text>
            </View>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            {/* PRONOUN LIST */}
            <View style={{ width: "100%", gap: 12 }}>
              {defaultPronouns.map(pronoun => (
                <TouchableOpacity
                  key={pronoun}
                  activeOpacity={0.8}
                  onPress={() => togglePronoun(pronoun)}
                  style={[
                    styles.option,
                    selected.includes(pronoun) ? styles.optionSelected : styles.optionDefault
                  ]}
                >
                  <Text style={styles.optionText}>{pronoun}</Text>
                  {selected.includes(pronoun) && (
                    <Check size={20} color="#9333EA" strokeWidth={2.5} />
                  )}
                </TouchableOpacity>
              ))}

              {/* CUSTOM PRONOUNS */}
              {custom.map(p => (
                <View key={p} style={[styles.option, styles.optionSelected]}>
                  <Text style={styles.optionText}>{p}</Text>
                  <TouchableOpacity onPress={() => setCustom(prev => prev.filter(c => c !== p))}>
                    <Text style={{ color: '#DC2626', fontWeight: '700' }}>X</Text>
                  </TouchableOpacity>
                </View>
              ))}

              {/* Custom input */}
              {!showCustom ? (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setShowCustom(true)}
                  style={styles.addCustomBtn}
                >
                  <Text style={styles.addCustomText}>+ Add your own</Text>
                </TouchableOpacity>
              ) : (
                <View style={{ gap: 8, width: "100%" }}>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your pronouns"
                    placeholderTextColor="#999"
                    value={customInput}
                    onChangeText={setCustomInput}
                    autoFocus
                  />
                  <View style={{ flexDirection: 'row', gap: 16 }}>
                    <TouchableOpacity onPress={addCustomPronoun}>
                      <Text style={{ color: '#9333EA', fontWeight: '600' }}>Add</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { setShowCustom(false); setCustomInput(''); }}>
                      <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          </ScrollView>

        </Animated.View>

        {/* FIXED BOTTOM BUTTON WITH SAFE AREA */}
        <View style={styles.bottomWrapper}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleNext}
            disabled={selected.length === 0 && custom.length === 0}
            style={[
              styles.nextBtn,
              (selected.length === 0 && custom.length === 0) && { opacity: 0.6 }
            ]}
          >
            <Text style={styles.nextBtnText}>Next</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 22,     // ⭐ Extra top space
    paddingBottom: 22,
  },

  scrollContent: {
    paddingBottom: 45,
    paddingTop: 24,     // ⭐ Ensures title never touches the notch
    alignItems: "center",
    width: "100%",
  },

  header: {
    width: "100%",
    marginBottom: 24,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
    
  },

  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    
  },

  error: { color: '#DC2626', marginBottom: 10, textAlign: "center" },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    width: "100%",
  },

  optionDefault: { borderColor: '#E5E7EB' },
  optionSelected: { borderColor: '#9333EA', backgroundColor: '#F5F3FF' },
  optionText: { fontSize: 16, color: '#111827' },

  addCustomBtn: {
    width: "100%",
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  addCustomText: { color: '#6B7280', fontSize: 16 },

  input: {
    width: "100%",
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#111',
  },

  cancelText: { color: '#6B7280', fontSize: 14 },

  bottomWrapper: {
    paddingHorizontal: 24,
    paddingBottom: 20,       // ⭐ Extra bottom padding
  },

  nextBtn: {
    width: '100%',
    height: 56,
    backgroundColor: '#9333EA',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  nextBtnText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
});
