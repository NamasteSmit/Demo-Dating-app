import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { AlertCircle, Camera, Image as ImageIcon, Plus, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

interface PhotosUploadScreenProps {
  onNext: (photos: string[]) => void;
}

export default function PhotosUploadScreen({ onNext }: PhotosUploadScreenProps) {
  const [photos, setPhotos] = useState<string[]>([]);

  const handleFileUpload = async (source: 'camera' | 'gallery') => {
    let result: ImagePicker.ImagePickerResult;

    if (source === 'camera') {
      result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
      });
    } else {
      result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
      });
    }

    if (!result.canceled) {
      const newPhotos = [...photos, result.assets[0].uri];
      if (newPhotos.length > 6) {
        Alert.alert('Limit reached', 'You can upload up to 6 photos only.');
        return;
      }
      setPhotos(newPhotos);
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);
  };

  const uploadedCount = photos.length;

  return (
    <LinearGradient colors={['#ffffff', '#f9f9ff']} style={styles.container}>
      <Animated.View entering={FadeInUp.duration(500)} style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Add photos</Text>
          <Text style={styles.subtitle}>Minimum 2 required, up to 6</Text>
        </View>

        {/* Photo Grid */}
        <FlatList
          data={[...photos, ...Array(6 - photos.length).fill(null)]}
          numColumns={3}
          keyExtractor={(_, i) => i.toString()}
          contentContainerStyle={styles.grid}
          renderItem={({ item, index }) => {
            const hasPhoto = !!item;
            return (
              <View style={styles.imageBox}>
                {hasPhoto ? (
                  <>
                    <Image source={{ uri: item as string }} style={styles.image} />
                    <TouchableOpacity
                      onPress={() => removePhoto(index)}
                      style={styles.removeBtn}
                    >
                      <X size={14} color="#fff" />
                    </TouchableOpacity>
                  </>
                ) : (
                  <TouchableOpacity
                    onPress={() => handleFileUpload('gallery')}
                    style={styles.addBox}
                  >
                    <Plus size={28} color="#999" />
                    {index === 0 && uploadedCount === 0 && (
                      <Text style={styles.addText}>Add photo</Text>
                    )}
                  </TouchableOpacity>
                )}
              </View>
            );
          }}
        />

        {/* Alert / Info Box */}
        <View style={styles.alertBox}>
          <AlertCircle size={16} color="#555" style={{ marginTop: 2 }} />
          <View style={{ marginLeft: 6 }}>
            <Text style={styles.alertText}>• Use real, recent photos of yourself</Text>
            <Text style={styles.alertText}>• No screenshots or celebrity pictures</Text>
            <Text style={styles.alertText}>• Face should be clearly visible</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity
            onPress={() => handleFileUpload('camera')}
            style={[styles.actionBtn, { borderColor: '#ccc' }]}
          >
            <Camera size={20} color="#333" style={{ marginRight: 6 }} />
            <Text style={styles.btnText}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleFileUpload('gallery')}
            style={[styles.actionBtn, { borderColor: '#ccc' }]}
          >
            <ImageIcon size={20} color="#333" style={{ marginRight: 6 }} />
            <Text style={styles.btnText}>Gallery</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.counterText}>{uploadedCount} of 6 photos added</Text>
        <TouchableOpacity
          disabled={uploadedCount < 2}
          onPress={() => onNext(photos)}
          style={[
            styles.nextBtn,
            uploadedCount < 2 && { backgroundColor: '#ccc' },
          ]}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
  },
  subtitle: {
    color: '#666',
    marginTop: 2,
  },
  grid: {
    paddingBottom: 20,
  },
  imageBox: {
    flex: 1 / 3,
    aspectRatio: 1,
    margin: 5,
    borderRadius: 14,
    backgroundColor: '#f3f3f3',
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  removeBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
  alertBox: {
    flexDirection: 'row',
    backgroundColor: '#f8f8ff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginTop: 10,
  },
  alertText: {
    fontSize: 13,
    color: '#444',
  },
  buttonsRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  btnText: {
    color: '#111',
    fontSize: 15,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  counterText: {
    textAlign: 'center',
    color: '#999',
    marginBottom: 8,
  },
  nextBtn: {
    backgroundColor: '#7c3aed',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
