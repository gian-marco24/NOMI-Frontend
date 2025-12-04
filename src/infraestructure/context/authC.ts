import { createContext } from "react";
import type { User } from "firebase/auth";

export interface AuthContextProps {
  user: (User) | null;
  authLoading: boolean;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextProps | null>(null);

