import AsyncStorage from "@react-native-async-storage/async-storage";

const getCollectionSyncKey = (userId: string) =>
  `last_collection_sync_${userId}`;

const getMcqSyncKey = (userId: string) => `last_mcq_sync_${userId}`;

export const syncStorage = {
  async getCollectionLastSync(userId: string): Promise<string | null> {
    return await AsyncStorage.getItem(getCollectionSyncKey(userId));
  },

  async setCollectionLastSync(
    userId: string,
    timestamp: string
  ): Promise<void> {
    await AsyncStorage.setItem(getCollectionSyncKey(userId), timestamp);
  },

  async getMcqLastSync(userId: string): Promise<string | null> {
    return await AsyncStorage.getItem(getMcqSyncKey(userId));
  },

  async setMcqLastSync(userId: string, timestamp: string): Promise<void> {
    await AsyncStorage.setItem(getMcqSyncKey(userId), timestamp);
  },

  async getQuizLastSync(userId: string): Promise<string | null> {
    const key = `last_quiz_sync_${userId}`;
    return await AsyncStorage.getItem(key);
  },

  async setQuizLastSync(userId: string, timestamp: string): Promise<void> {
    const key = `last_quiz_sync_${userId}`;
    await AsyncStorage.setItem(key, timestamp);
  },

  async getQuizAttemptLastSync(userId: string): Promise<string | null> {
    const key = `last_quiz_attempt_sync_${userId}`;
    return await AsyncStorage.getItem(key);
  },

  async setQuizAttemptLastSync(
    userId: string,
    timestamp: string
  ): Promise<void> {
    const key = `last_quiz_attempt_sync_${userId}`;
    await AsyncStorage.setItem(key, timestamp);
  },

  async clear(userId: string): Promise<void> {
    await AsyncStorage.removeItem(getCollectionSyncKey(userId));
    await AsyncStorage.removeItem(getMcqSyncKey(userId));
    await AsyncStorage.removeItem(`last_quiz_sync_${userId}`);
    await AsyncStorage.removeItem(`last_quiz_attempt_sync_${userId}`);
  },
};
