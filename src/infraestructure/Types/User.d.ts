import { type User as FirebaseUser } from "firebase/auth";

export interface AppUser {
  username: string
  email: string
  role: 'user' | 'admin' | 'employee'
  photoURL?: string
  phone?: string
  phoneVerified?: boolean
  address?: string
}

export interface User extends FirebaseUser, AppUser {

}