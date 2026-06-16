import { createContext, useContext, useRef, useState, useCallback, type ReactNode } from "react";

export type User = {
  name: string;
  email: string;
  password: string;
  avatar?: string;
};

type AuthContextType = {
  user: User | null;
  isLoggedIn: boolean;
  showModal: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  requireAuth: (callback: () => void) => void;
  closeModal: () => void;
  updateAvatar: (avatar: string) => void;
  removeAvatar: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

const USERS_KEY = "angkor-coffee-users-v1";
const SESSION_KEY = "angkor-coffee-session-v1";

function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [showModal, setShowModal] = useState(false);
  const pendingAction = useRef<(() => void) | null>(null);

  const login = useCallback((email: string, password: string): boolean => {
    const users = loadUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem(SESSION_KEY, JSON.stringify(found));
      return true;
    }
    return false;
  }, []);

  const register = useCallback((name: string, email: string, password: string): boolean => {
    const users = loadUsers();
    if (users.some((u) => u.email === email)) return false;
    const newUser: User = { name, email, password };
    saveUsers([...users, newUser]);
    setUser(newUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  }, []);

  const requireAuth = useCallback(
    (callback: () => void) => {
      if (user) {
        callback();
      } else {
        pendingAction.current = callback;
        setShowModal(true);
      }
    },
    [user],
  );

  const updateAvatar = useCallback((avatar: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, avatar };
      const users = loadUsers();
      const idx = users.findIndex((u) => u.email === updated.email);
      if (idx !== -1) {
        users[idx] = updated;
        saveUsers(users);
      }
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeAvatar = useCallback(() => {
    updateAvatar("");
  }, [updateAvatar]);

  const closeModal = useCallback(() => {
    setShowModal(false);
    pendingAction.current = null;
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn: !!user, showModal, login, register, logout, requireAuth, closeModal, updateAvatar, removeAvatar }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
