import { Crown, Heart, Star, X, Zap } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function PremiumPricingModal({ visible, onClose, onNavigate }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.9);
    }
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <Animated.View
          style={[
            styles.modalContainer,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Decorative gradient overlay */}
          <View style={styles.gradientOverlay} />

          {/* Close button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X color="#374151" size={20} />
          </TouchableOpacity>

          {/* Content */}
          <View style={styles.content}>
            {/* Icon */}
            <View style={styles.iconContainer}>
              <Crown color="#fff" size={32} />
            </View>

            {/* Title */}
            <Text style={styles.title}>Daily Limit Reached</Text>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
              You've used all your free swipes today. Upgrade to continue your
              journey!
            </Text>

            {/* Features list */}
            <View style={styles.featuresContainer}>
              <View style={styles.featureRow}>
                <View style={[styles.featureIcon, styles.purpleIcon]}>
                  <Zap color="#7c3aed" size={16} />
                </View>
                <Text style={styles.featureText}>Unlimited swipes daily</Text>
              </View>

              <View style={styles.featureRow}>
                <View style={[styles.featureIcon, styles.pinkIcon]}>
                  <Heart color="#db2777" size={16} />
                </View>
                <Text style={styles.featureText}>Priority matching</Text>
              </View>

              <View style={styles.featureRow}>
                <View style={[styles.featureIcon, styles.purpleIcon]}>
                  <Star color="#7c3aed" size={16} />
                </View>
                <Text style={styles.featureText}>
                  Exclusive features & badges
                </Text>
              </View>
            </View>

            {/* Upgrade button */}
            <TouchableOpacity
              style={styles.upgradeButton}
              onPress={() => {
                onClose();
                onNavigate('subscription');
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.upgradeButtonText}>Upgrade to Premium</Text>
              <Text style={styles.upgradeButtonEmoji}>✨</Text>
            </TouchableOpacity>

            {/* Secondary action */}
            <TouchableOpacity style={styles.laterButton} onPress={onClose}>
              <Text style={styles.laterButtonText}>Maybe later</Text>
            </TouchableOpacity>

            {/* Small print */}
            <Text style={styles.smallPrint}>
              Cancel anytime • No hidden fees
            </Text>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContainer: {
    backgroundColor: '#faf5ff',
    borderRadius: 24,
    width: width - 32,
    maxWidth: 400,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: '#a855f7',
    opacity: 0.1,
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: 32,
    paddingTop: 24,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#a855f7',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 16,
    shadowColor: '#a855f7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  featuresContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  purpleIcon: {
    backgroundColor: '#ede9fe',
  },
  pinkIcon: {
    backgroundColor: '#fce7f3',
  },
  featureText: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  upgradeButton: {
    backgroundColor: '#a855f7',
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#a855f7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  upgradeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  upgradeButtonEmoji: {
    color: '#fff',
    fontSize: 20,
  },
  laterButton: {
    paddingVertical: 12,
    marginTop: 12,
  },
  laterButtonText: {
    color: '#6b7280',
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
  },
  smallPrint: {
    fontSize: 11,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 16,
  },
});