const {
  VITE_BACKEND_API,
  VITE_API_KEY,
  VITE_AUTH_DOMAIN,
  VITE_PROJECT_ID,
  VITE_STORAGE_BUCKET,
  VITE_MESSAGING_FIREBASE,
  VITE_FIREBASE_APP_ID
} = import.meta.env

export const backendApi = VITE_BACKEND_API ?? ''
export const apiKey = VITE_API_KEY ?? ''
export const authDomain = VITE_AUTH_DOMAIN ?? ''
export const projectId = VITE_PROJECT_ID ?? ''
export const storageBucket = VITE_STORAGE_BUCKET ?? ''
export const messagingSenderId = VITE_MESSAGING_FIREBASE ?? ''
export const appId = VITE_FIREBASE_APP_ID ?? ''