import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Switch } from 'react-native-switch';
import Icon from 'react-native-vector-icons/Feather';

interface PrivacyReviewScreenProps {
  onComplete: () => void;
}

const privacySettings = [
  {
    id: 'city-only',
    label: 'City-only location',
    description: 'Show only your city, not exact distance',
    icon: 'map-pin',
    defaultOn: true,
    recommended: true,
  },
  {
    id: 'hide-age',
    label: 'Hide age',
    description: "Don't show your age on your profile",
    icon: 'eye',
    defaultOn: false,
    recommended: false,
  },
  {
    id: 'hide-distance',
    label: 'Hide distance',
    description: "Don't show distance from other users",
    icon: 'map-pin',
    defaultOn: false,
    recommended: false,
  },
  {
    id: 'verified-only',
    label: 'Limit profile to verified users',
    description: 'Only show your profile to verified members',
    icon: 'shield',
    defaultOn: true,
    recommended: true,
  },
];

export default function PrivacyReviewScreen({ onComplete }: PrivacyReviewScreenProps) {
  const [settings, setSettings] = useState<Record<string, boolean>>(
    privacySettings.reduce((acc, s) => ({ ...acc, [s.id]: s.defaultOn }), {})
  );

  const toggleSetting = (id: string) => {
    setSettings(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.container}>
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

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {privacySettings.map(setting => {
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
                      color={isOn ? '#9333EA' : '#9CA3AF'}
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
                  renderInsideCircle={() => null}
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

      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={onComplete}>
          <Text style={styles.buttonText}>Save & Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  headerSubtitle: {
    color: '#6B7280',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    marginBottom: 12,
  },
  cardRecommended: {
    borderColor: '#E9D5FF',
    backgroundColor: '#F3E8FF',
  },
  cardNormal: {
    borderColor: '#E5E7EB',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
    gap: 12,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  labelText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
  recommendedTag: {
    backgroundColor: '#E9D5FF',
    color: '#7E22CE',
    fontSize: 11,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  descriptionText: {
    fontSize: 13,
    color: '#6B7280',
  },
  infoBox: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
  },
  infoText: {
    color: '#1E3A8A',
    fontSize: 13,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderColor: '#F3F4F6',
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#9333EA',
    borderRadius: 12,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
