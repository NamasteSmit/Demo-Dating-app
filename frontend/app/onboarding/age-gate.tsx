import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Calendar } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export default function AgeGateScreen() {
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [year, setYear] = useState('');
  const [error, setError] = useState('');
  const { width } = useWindowDimensions();
  const { token } = useAuth();

  // Animation setup
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 600 });
    translateY.value = withTiming(0, { duration: 600 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const calculateAge = () => {
    const m = parseInt(month);
    const d = parseInt(day);
    const y = parseInt(year);

    if (!m || !d || !y || m < 1 || m > 12 || d < 1 || d > 31 || y < 1900) {
      return -1;
    }

    const today = new Date();
    const birthDate = new Date(y, m - 1, d);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  const handleConfirm = async () => {
    const age = calculateAge();

    if (age < 0) {
      setError('Please enter a valid date');
      return;
    }

    if (age < 18) {
      setError('You must be 18+ to continue');
      return;
    }

    if (!token) {
      setError('Token not ready. Please wait...');
      return;
    }

    try {
      const birthDate = `${year.padStart(4, '0')}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;

      // Update user DOB on backend
      const res = await api.put('/users/update', { birthDate, age });

      console.log('DOB Updated:', res.data);

      // Navigate to next screen
      router.push('/onboarding/pronounsScreen');
    } catch (err: any) {
      console.log('DOB Update Error:', err.response?.data);
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleMonthChange = (text: string) => {
    const filtered = text.replace(/[^0-9]/g, '');
    if (filtered.length <= 2) {
      setMonth(filtered);
      setError('');
    }
  };

  const handleDayChange = (text: string) => {
    const filtered = text.replace(/[^0-9]/g, '');
    if (filtered.length <= 2) {
      setDay(filtered);
      setError('');
    }
  };

  const handleYearChange = (text: string) => {
    const filtered = text.replace(/[^0-9]/g, '');
    if (filtered.length <= 4) {
      setYear(filtered);
      setError('');
    }
  };

  return (
    <LinearGradient colors={['#a855f7', '#fff']} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
        <Animated.View style={[styles.card, { width: width < 480 ? '90%' : 360 }, animatedStyle]}>
          <Calendar size={64} color="#a855f7" style={{ marginBottom: 24 }} />
          <Text style={styles.header}>Confirm you're 18+</Text>
          <Text style={styles.subText}>Adults only</Text>

          {/* Date Input */}
          <Text style={styles.label}>Date of Birth</Text>
          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.dateInput}
              placeholder="MM"
              placeholderTextColor="#9ca3af"
              value={month}
              onChangeText={handleMonthChange}
              keyboardType="numeric"
              maxLength={2}
              
            />
            <TextInput
              style={styles.dateInput}
              placeholder="DD"
              placeholderTextColor="#9ca3af"
              value={day}
              onChangeText={handleDayChange}
              keyboardType="numeric"
              maxLength={2}
            />
            <TextInput
              style={[styles.dateInput, styles.yearInput]}
              placeholder="YYYY"
              placeholderTextColor="#9ca3af"
              value={year}
              onChangeText={handleYearChange}
              keyboardType="numeric"
              maxLength={4}
            />
          </View>

          {/* Warning Alert */}
          {error ? (
            <View style={styles.alert}>
              <Text style={styles.alertIcon}>⚠️</Text>
              <Text style={styles.alertText}>{error}</Text>
            </View>
          ) : null}

          {/* Confirm Button */}
          <TouchableOpacity
            style={[styles.button, calculateAge() < 18 && { opacity: 0.6 }]}
            onPress={handleConfirm}
            activeOpacity={0.9}
            disabled={calculateAge() < 18 || !month || !day || !year}
          >
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    paddingVertical: 40,
    paddingHorizontal: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  header: { fontSize: 24, fontWeight: '600', color: '#1f2937', marginBottom: 4, textAlign: 'center' },
  subText: { color: '#6b7280', fontSize: 15, marginBottom: 32, textAlign: 'center' },
  label: { fontSize: 14, fontWeight: '500', color: '#374151', alignSelf: 'flex-start', marginBottom: 8, width: '100%' },
  dateInputContainer: { flexDirection: 'row', width: '100%', marginBottom: 20, gap: 12 },
  dateInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1f2937',
    textAlign: 'center',
    fontWeight: '500',
    width:'100%',
  },
  yearInput: { flex: 1.3 },
  alert: { width: '100%', backgroundColor: '#fef3c7', borderRadius: 12, padding: 14, marginBottom: 24, flexDirection: 'row', alignItems: 'flex-start' },
  alertIcon: { fontSize: 16, marginRight: 8, marginTop: 1 },
  alertText: { flex: 1, color: '#92400e', fontSize: 13, lineHeight: 18 },
  button: { backgroundColor: '#a855f7', paddingVertical: 16, paddingHorizontal: 60, borderRadius: 12, width: '100%', shadowColor: '#a855f7', shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 5 },
  buttonText: { color: '#ffffff', fontWeight: '600', fontSize: 16, textAlign: 'center' },
});
