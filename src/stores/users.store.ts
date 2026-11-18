import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type RegisteredUser = {
  name: string;
  email: string;
  password: string;
};

type UsersState = {
  users: RegisteredUser[];
  register: (user: RegisteredUser) => void;
  findByEmail: (email: string) => RegisteredUser | undefined;
};

export const useUsersStore = create<UsersState>()(
  persist(
    (set, get) => ({
      users: [],
      register: (user) => set((state) => ({ users: [...state.users, user] })),
      findByEmail: (email) =>
        get().users.find((u) => u.email.trim().toLowerCase() === email.trim().toLowerCase()),
    }),
    {
      name: '@grao/users',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
