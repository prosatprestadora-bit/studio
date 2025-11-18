'use client';

import {
  Auth,
  User,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  FC,
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { useFirebase } from '@/firebase/provider';

export type UserState = {
  user: User | null;
  isLoading: boolean;
};

const AuthContext = createContext<UserState | undefined>(undefined);

export const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
  const { auth } = useFirebase();
  const [userState, setUserState] = useState<UserState>({
    user: auth.currentUser,
    isLoading: true,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserState({ user, isLoading: false });
    });

    return () => unsubscribe();
  }, [auth]);

  return (
    <AuthContext.Provider value={userState}>{children}</AuthContext.Provider>
  );
};

export function useUser() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useUser must be used within an AuthProvider');
  }
  return context;
}

export const useAuth = (): Auth => {
  const { auth } = useFirebase();
  if (!auth) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return auth;
};
