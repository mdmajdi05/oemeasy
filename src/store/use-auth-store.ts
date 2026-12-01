import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: (name: string, email: string) => {
        set({
          user: {
            id: 'usr_' + Date.now(),
            name: name || 'Industrial Member',
            email: email || 'member@oemeasy.com',
          },
        });
      },
      signOut: () => set({ user: null }),
    }),
    {
      name: 'oemeasy-auth',
    }
  )
);
