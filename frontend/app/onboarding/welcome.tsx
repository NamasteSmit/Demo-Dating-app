import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function welcome() {
  const rotation = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withSequence(
        withTiming(10, { duration: 500 }),
        withTiming(-10, { duration: 500 }),
        withTiming(0, { duration: 500 })
      ),
      -1,
      false
    );

    scale.value = withTiming(1, { duration: 800, easing: Easing.out(Easing.exp) });
    opacity.value = withTiming(1, { duration: 800 });
  }, []);

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const introStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View style={[styles.content, introStyle]}>
        <Animated.View style={[heartStyle]}>
          <Icon name="favorite" size={100} color="#fff" />
        </Animated.View>

        <Text style={styles.title}>HelloQ</Text>
        <Text style={styles.tagline}>A safer way to meet</Text>

        <TouchableOpacity
          style={styles.buttonPrimary}
          // onPress={() => router.push('/onboarding/age-gate')}
          onPress={() => router.push('/onboarding/signUPScreen')}
        >
          <Text style={styles.buttonSecondaryText}>Get Started with Phone number</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonPrimary}
          // onPress={() => router.push('/onboarding/age-gate')}
          onPress={() => router.push('/onboarding/emailSignUp')}
        >
          <Text style={styles.buttonSecondaryText}>Get Started with Email</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => router.push('/onboarding/signUPScreen')}
        >
          <Text style={styles.buttonSecondaryText}>Log In</Text>
        </TouchableOpacity>



 
      </Animated.View>

      <Text accessibilityLabel="Welcome to HelloQ, a safer LGBTQ+ app." style={styles.srOnly}/>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center', width: '80%' },
  title: {
    fontSize: 25,
    color: '#fff',
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 24,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 20,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 50,
    marginTop: 8,
  },
  buttonPrimary: {
    backgroundColor: '#6B21A8',
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    marginBottom: 20,
    alignItems: 'center',
  },
  buttonPrimaryText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  buttonSecondary: {
    borderWidth: 1.5,
    borderColor: '#fff',
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonSecondaryText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
  },
  srOnly: { position: 'absolute', opacity: 0 },
});
