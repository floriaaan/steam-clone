import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const auth = useMockAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };

// ─── localStorage helpers ────────────────────────────────────────────────────

const USER_KEY = "vapor_user";
const LIBRARY_KEY = "vapor_library";

const readJSON = (key, fallback) => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
};

const removeKey = (key) => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
};

// ─── Mock auth implementation ────────────────────────────────────────────────

function useMockAuth() {
  const [user, setUser] = useState(null);
  const [library, setLibrary] = useState(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // Rehydrate user from localStorage on mount
  useEffect(() => {
    const stored = readJSON(USER_KEY, null);
    setUser(stored);
    setLoading(false);
  }, []);

  // Sync library from localStorage whenever user changes
  useEffect(() => {
    if (user?.uid) {
      setLibrary(readJSON(LIBRARY_KEY + "_" + user.uid, []));
    } else {
      setLibrary(null);
    }
  }, [user]);

  const buildUser = (email, fullname, provider = "password") => ({
    uid: "mock-" + email.replace(/[^a-z0-9]/gi, "-"),
    email,
    fullname,
    provider,
    photoUrl: null,
  });

  const persistUser = (u) => {
    writeJSON(USER_KEY, u);
    setUser(u);
    setLoading(false);
  };

  const signin = async (email, password, redirect) => {
    setLoading(true);
    // Accept any credentials — mock auth always succeeds
    const u = buildUser(email, email.split("@")[0]);
    persistUser(u);
    router.push(redirect ?? "/");
  };

  const register = async (email, password, pseudo, redirect) => {
    setLoading(true);
    const u = buildUser(email, pseudo);
    persistUser(u);
    router.push(redirect ?? "/");
  };

  const signinWithGoogle = async (redirect) => {
    setLoading(true);
    const u = buildUser("google@example.com", "Google User", "google.com");
    persistUser(u);
    router.push(redirect ?? "/");
  };

  const signout = async () => {
    removeKey(USER_KEY);
    setUser(false);
    setLibrary(null);
    setLoading(false);
  };

  // Exposed helper so buy page can add a game to the library
  const addGameToLibrary = (game) => {
    if (!user?.uid) return;
    const key = LIBRARY_KEY + "_" + user.uid;
    const current = readJSON(key, []);
    const alreadyOwned = current.some((g) => g.slug === game.slug);
    if (alreadyOwned) return;
    const updated = [...current, { ...game, timePlayed: 0 }];
    writeJSON(key, updated);
    setLibrary(updated);
  };

  return {
    user,
    library,
    loading,
    signin,
    signinWithGoogle,
    signout,
    register,
    addGameToLibrary,
  };
}

