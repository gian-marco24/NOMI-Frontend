import { useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, type User as FirebaseUser, signOut } from "firebase/auth";
import type { AppUser, User } from "../Types/User";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { AuthContext } from "./authC";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      
      if (!user) {
        setAppUser(null);
        setAuthLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Listener separado para los datos de Firestore
  useEffect(() => {
    if (!firebaseUser) return;

    const userDocRef = doc(db, "users", firebaseUser.uid);
    
    const unsubscribeFirestore = onSnapshot(
      userDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const userData = docSnap.data();
          setAppUser({
            username: userData.username,
            email: userData.email,
            role: userData.role,
            photoURL: userData?.photoURL,
            phone: userData?.phone,
            phoneVerified: userData?.phoneVerified,
            address: userData?.address
          });
        } else {
          console.error("Documento del usuario no existe en Firestore");
          setAppUser(null);
        }
        setAuthLoading(false);
      },
      (error) => {
        console.error("Error al escuchar cambios del usuario:", error);
        setAppUser(null);
        setAuthLoading(false);
      }
    );

    return () => unsubscribeFirestore();
  }, [firebaseUser]);

  const logout = async () => {
    try {
      await signOut(auth);
      setAppUser(null);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  // Combinar datos de Firebase Auth y Firestore de forma correcta
  const user: User | null = firebaseUser && appUser
    ? { ...firebaseUser, ...appUser } as User
    : null;

  return (
    <AuthContext.Provider value={{ user, authLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};