import { useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, type User, signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { AuthContext } from "./authC";

interface AppUser {
  username: string
  email: string
  role: 'user' | 'admin' | 'employee'
  photo: URL
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [appUser] = useState<AppUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    // Se ejecuta una sola vez, Firebase mantiene la sesión internamente
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthLoading(false)
    });

    return () => unsubscribe();
  }, []);

  const logout = () => signOut(auth);

  const user = firebaseUser && appUser
    ? { ...firebaseUser, ...appUser }
    : firebaseUser ? firebaseUser : null;

  return (
    <AuthContext.Provider value={{ user, authLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
