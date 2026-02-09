import { LinearGradient } from 'expo-linear-gradient';
import { Check } from 'lucide-react-native';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function PronounsScreen({ onNext }: { onNext: (pronouns: string) => void }) {
  const [selected, setSelected] = useState('');
  const [custom, setCustom] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const defaultPronouns = ['she/her', 'he/him', 'they/them', 'she/they', 'he/they'];

  const handleNext = () => {
    const pronouns = showCustom ? custom.trim() : selected;
    if (pronouns) {
      onNext(pronouns);
      // Example navigation if using expo-router:
      // router.push('/next-screen');
    }
  };

  return (
    <LinearGradient colors={['#FFFFFF', '#F3E8FF']} style={styles.container}>
      <Animated.View entering={FadeInUp.duration(500)} style={styles.innerContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>What are your pronouns?</Text>
          <Text style={styles.subtitle}>
            Share what feels right. You can change this anytime.
          </Text>
        </View>

        <ScrollView contentContainerStyle={{ gap: 12 }} showsVerticalScrollIndicator={false}>
          {defaultPronouns.map((pronoun) => (
            <TouchableOpacity
              key={pronoun}
              activeOpacity={0.8}
              onPress={() => {
                setSelected(pronoun);
                setShowCustom(false);
                setCustom('');
              }}
              style={[
                styles.option,
                selected === pronoun && !showCustom
                  ? styles.optionSelected
                  : styles.optionDefault,
              ]}
            >
              <Text style={styles.optionText}>{pronoun}</Text>
              {selected === pronoun && !showCustom && (
                <Check size={20} color="#9333EA" strokeWidth={2.5} />
              )}
            </TouchableOpacity>
          ))}

          {!showCustom ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowCustom(true)}
              style={styles.addCustomBtn}
            >
              <Text style={styles.addCustomText}>+ Add your own</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ gap: 8 }}>
              <TextInput
                style={styles.input}
                placeholder="Enter your pronouns"
                placeholderTextColor="#999"
                value={custom}
                onChangeText={setCustom}
                autoFocus
              />
              <TouchableOpacity onPress={() => {
                setShowCustom(false);
                setCustom('');
              }}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </Animated.View>

      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handleNext}
        disabled={!selected && !custom.trim()}
        style={[
          styles.nextBtn,
          (!selected && !custom.trim()) && { opacity: 0.6 },
        ]}
      >
        <Text style={styles.nextBtnText}>Next</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  innerContainer: {
    flex: 1,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  optionDefault: {
    borderColor: '#E5E7EB',
  },
  optionSelected: {
    borderColor: '#9333EA',
    backgroundColor: '#F5F3FF',
  },
  optionText: {
    fontSize: 16,
    color: '#111827',
  },
  addCustomBtn: {
    borderWidth: 2,
    borderColor: '#D1D5DB',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  addCustomText: {
    color: '#6B7280',
    fontSize: 16,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: '#111',
  },
  cancelText: {
    color: '#6B7280',
    fontSize: 14,
  },
  nextBtn: {
    height: 56,
    backgroundColor: '#9333EA',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  nextBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
