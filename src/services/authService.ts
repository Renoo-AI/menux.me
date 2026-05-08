import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../lib/firebase/client';

export const authService = {
  login: async (email: string, password: string) => {
    return signInWithEmailAndPassword(auth, email, password);
  },
  logout: async () => {
    return signOut(auth);
  },
  onUserChanged: (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
  }
};