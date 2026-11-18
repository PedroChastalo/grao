import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type UserRole = 'customer' | 'admin';

type AuthState = {
  role: UserRole | null;
  biometricEnrolled: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  setBiometricEnrolled: (enrolled: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      role: null,
      biometricEnrolled: false,
      login: (role) => set({ role }),
      logout: () => set({ role: null }),
      setBiometricEnrolled: (enrolled) => set({ biometricEnrolled: enrolled }),
    }),
    {
      name: '@grao/auth',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
