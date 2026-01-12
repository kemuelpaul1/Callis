import * as Crypto from "expo-crypto";

export const generateId = () => {
  return Crypto.randomUUID();
};
