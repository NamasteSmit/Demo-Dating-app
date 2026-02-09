// lib/storage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

/**
 * Cross-platform secure storage
 * → Mobile (iOS/Android): expo-secure-store (encrypted)
 * → Web: AsyncStorage (localStorage under the hood)
 */
const isWeb = Platform.OS === "web";

export const storage = {
  /** Get token/string from storage */
  async getItem(key: string): Promise<string | null> {
    try {
      if (isWeb) {
        return await AsyncStorage.getItem(key);
      }
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.warn("[storage.getItem] Error reading key:", key, error);
      return null;
    }
  },

  /** Save token/string */
  async setItem(key: string, value: string): Promise<void> {
    try {
      if (isWeb) {
        await AsyncStorage.setItem(key, value);
      } else {
        await SecureStore.setItemAsync(key, value);
      }
    } catch (error) {
      console.warn("[storage.setItem] Error saving key:", key, error);
    }
  },

  /** Delete token/string */
  async removeItem(key: string): Promise<void> {
    try {
      if (isWeb) {
        await AsyncStorage.removeItem(key);
      } else {
        await SecureStore.deleteItemAsync(key);
      }
    } catch (error) {
      console.warn("[storage.removeItem] Error deleting key:", key, error);
    }
  },
};