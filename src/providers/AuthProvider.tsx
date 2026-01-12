import { Session } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";
import supabase from "../lib/supabase";
import { userStorage } from "../services/storage/userStorage";
type AuthContextType = {
  session: Session | null;
  setSession: (session: Session | null) => void;
  isRecoverySession: boolean;
  setIsRecoverySession: (isRecoverySession: boolean) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

interface AuthProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: AuthProps) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isRecoverySession, setIsRecoverySession] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // 1. Try to load user from local storage first for immediate offline access
        const storedUser = await userStorage.get();

        if (storedUser) {
          // Construct a partial session object sufficient for the app to function offline
          // We cast this to Session because for the purpose of the UI, having the user object is often enough
          // Detailed session validation happens with Supabase in the background
          const offlineSession = {
            user: {
              id: storedUser.id,
              email: storedUser.email,
              user_metadata: { name: storedUser.name },
            },
          } as unknown as Session;

          setSession(offlineSession);
        }
      } catch (error) {
        console.error("Auth initialization error:", error);
      } finally {
        setIsInitialized(true);
      }

      // 2. Subscribe to Supabase auth changes for source of truth
      const { data: listener } = supabase.auth.onAuthStateChange(
        async (event, session) => {
          if (session?.user) {
            setSession(session);

            // Sync local storage
            await userStorage.set({
              id: session.user.id,
              email: session.user.email ?? "",
              name: session.user.user_metadata.name ?? "",
            });
          } else if (event === "SIGNED_OUT") {
            setSession(null);
            await userStorage.clear();
            // Optional: Reset DB or clear sensitive data from memory if needed
          }
        }
      );

      return () => {
        listener?.subscription.unsubscribe();
      };
    };

    initializeAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        setSession,
        isRecoverySession,
        setIsRecoverySession,
      }}
    >
      {
        /* Only render children once we've attempted to initialize auth to prevent redirects */
        isInitialized ? children : null
      }
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
