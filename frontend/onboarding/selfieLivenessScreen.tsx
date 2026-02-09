import { LinearGradient } from 'expo-linear-gradient';
import { AlertCircle, Camera, RefreshCw } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

interface SelfieLivenessScreenProps {
  onSuccess: () => void;
}

const poses = [
  'Smile naturally',
  'Turn your head left',
  'Turn your head right',
  'Look at the camera',
];

export default function SelfieLivenessScreen({ onSuccess }: SelfieLivenessScreenProps) {
  const [currentPose, setCurrentPose] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isCapturing, setIsCapturing] = useState(false);
  const [showRetry, setShowRetry] = useState(false);

  const progress = ((currentPose + 1) / poses.length) * 100;

  const handleCapture = () => {
    setIsCapturing(true);
    setTimeout(() => {
      if (currentPose < poses.length - 1) {
        setCurrentPose((prev) => prev + 1);
        setIsCapturing(false);
      } else {
        onSuccess(); // all poses complete
      }
    }, 1500);
  };

  const handleRetry = () => {
    setAttempts((prev) => prev + 1);
    setCurrentPose(0);
    setShowRetry(false);
    if (attempts >= 2) {
      // after 3 attempts, proceed to manual review
      onSuccess();
    }
  };

  return (
    <LinearGradient colors={['#ffffff', '#f9f9ff']} style={styles.container}>
      {/* Header */}
      <Animated.View entering={FadeInUp.duration(500)} style={styles.header}>
        <Text style={styles.title}>Verify it's really you</Text>
        <Text style={styles.subtitle}>Follow the prompts to take a selfie</Text>

        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          Step {currentPose + 1} of {poses.length}
        </Text>
      </Animated.View>

      {/* Camera Simulation */}
      <View style={styles.cameraContainer}>
        <View style={styles.cameraBox}>
          <View style={styles.cameraIconWrap}>
            <Camera size={60} color="rgba(255,255,255,0.3)" />
          </View>

          {/* Face outline */}
          <View style={styles.faceOutline} />

          {/* Pose Text */}
          <Animated.View key={currentPose} entering={FadeInUp.duration(300)} style={styles.poseBubble}>
            <Text style={styles.poseText}>{poses[currentPose]}</Text>
          </Animated.View>

          {/* Capture flash simulation */}
          {isCapturing && <View style={styles.flashOverlay} />}
        </View>

        {/* Retry alert */}
        {attempts > 0 && (
          <View style={styles.alertBox}>
            <AlertCircle size={16} color="#555" />
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.alertText}>
                Try again. Make sure your face is clearly visible and well-lit.
              </Text>
              {attempts >= 2 && (
                <Text style={styles.alertText}>
                  After this attempt, we'll review manually.
                </Text>
              )}
            </View>
          </View>
        )}
      </View>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <View style={styles.buttonsRow}>
          {showRetry && (
            <TouchableOpacity onPress={handleRetry} style={[styles.btn, styles.outlineBtn]}>
              <RefreshCw size={18} color="#333" style={{ marginRight: 6 }} />
              <Text style={styles.btnText}>Try Again</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleCapture}
            disabled={isCapturing}
            style={[styles.btn, styles.primaryBtn, isCapturing && { opacity: 0.7 }]}
          >
            <Text style={styles.primaryText}>
              {isCapturing ? 'Capturing...' : 'Capture'}
            </Text>
          </TouchableOpacity>
        </View>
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
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },
  subtitle: {
    color: '#666',
    marginTop: 4,
  },
  progressContainer: {
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 8,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#7c3aed',
  },
  progressText: {
    color: '#777',
    fontSize: 13,
    marginTop: 6,
  },
  cameraContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraBox: {
    width: 366,
    aspectRatio: 3 / 4,
    backgroundColor: '#111',
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    height:512
  },
  cameraIconWrap: {
    position: 'absolute',
    top: '45%',
  },
  faceOutline: {
    position: 'absolute',
    width: 180,
    height: 220,
    borderRadius: 100,
    borderWidth: 4,
    borderColor: '#a855f7',
    opacity: 0.5,
  },
  poseBubble: {
    position: 'absolute',
    top: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
  },
  poseText: {
    color: '#fff',
    fontSize: 14,
  },
  flashOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: '#fff',
    opacity: 0.6,
  },
  alertBox: {
    flexDirection: 'row',
    backgroundColor: '#f8f8ff',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
    width: '85%',
  },
  alertText: {
    fontSize: 13,
    color: '#444',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: '#ccc',
  },
  primaryBtn: {
    backgroundColor: '#7c3aed',
  },
  btnText: {
    color: '#111',
    fontWeight: '500',
  },
  primaryText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
