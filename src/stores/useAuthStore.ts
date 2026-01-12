import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";

export const useAuthStore = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthStore must be used within an AuthProvider");
  }

  return context;
};
