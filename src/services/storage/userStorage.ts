import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "current_user";

export type StoredUser = {
  id: string;
  email: string;
  name: string;
};

export const userStorage = {
  async get(): Promise<StoredUser | null> {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  },

  async set(user: StoredUser): Promise<void> {
    await AsyncStorage.setItem(KEY, JSON.stringify(user));
  },

  async clear(): Promise<void> {
    await AsyncStorage.removeItem(KEY);
  },
};
