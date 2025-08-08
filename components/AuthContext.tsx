import { auth } from '@/firebaseConfig';
import {
  createUserWithEmailAndPassword, onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User
} from 'firebase/auth';
import React, { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  signOut: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<User | null | unknown>;
  createUser: (
    email: string,
    password: string
  ) => Promise<User | null | unknown>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      setUser(result.user);

      return result.user;
    } catch (error: any) {
      console.error("Error signing in:", error);

      if (error.code === "auth/user-not-found") {
        throw new Error("Invalid email or password.");
      } else if (error.code === "auth/wrong-password") {
        throw new Error("Invalid email or password.");
      } else if (error.code === "auth/invalid-email") {
        throw new Error("Please enter a valid email address.");
      } else {
        throw new Error("Failed to sign in. Please try again.");
      }
    }
  };

  const handleCreateUser = async (email: string, password: string) => {
    try {

      await createUserWithEmailAndPassword(auth, email, password);

    } catch (error: any) {
      if (error.code === "auth/email-already-in-use") {
        throw new Error("Email already in use.");
      } else if (error.code === "auth/invalid-email") {
        throw new Error("Please enter a valid email address.");
      } else if (error.code === "auth/weak-password") {
        throw new Error("Password should be at least 6 characters long.");
      } else {
        throw new Error(
          error.message || "Failed to create account. Please try again."
        );
      }
    }
  };
  const isAuthenticated = !!user;
  const value = {
    user,
    loading,
    isAuthenticated,
    signOut: handleSignOut,
    signIn: handleSignIn,
    createUser: handleCreateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
