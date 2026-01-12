import { useAuth } from "@/src/providers/AuthProvider";
import { SyncService } from "@/src/services/sync";
import NetInfo from "@react-native-community/netinfo";
import React, { createContext, useContext, useEffect, useState } from "react";

type SyncContextType = {
  isSyncing: boolean;
  triggerSync: () => Promise<void>;
};

const SyncContext = createContext<SyncContextType | undefined>(undefined);

export const SyncProvider = ({ children }: { children: React.ReactNode }) => {
  const { session } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);
  const userId = session?.user?.id;

  const triggerSync = async () => {
    if (!userId || isSyncing) return;
    try {
      setIsSyncing(true);
      await SyncService.syncAll();
    } catch (error) {
      console.error("Manual sync failed:", error);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (!userId) return;

    // 1. Initial Sync on mount/login
    triggerSync();

    // 2. Listen to connectivity changes
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected && state.isInternetReachable) {
        triggerSync();
      }
    });

    return () => {
      unsubscribe();
    };
  }, [userId]);

  return (
    <SyncContext.Provider value={{ isSyncing, triggerSync }}>
      {children}
    </SyncContext.Provider>
  );
};

export const useSync = () => {
  const context = useContext(SyncContext);
  if (context === undefined) {
    throw new Error("useSync must be used within a SyncProvider");
  }
  return context;
};
