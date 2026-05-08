"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../lib/firebase/client';
import { doc, getDoc } from 'firebase/firestore';

export interface StaffSession {
  restaurantId: string;
  restaurantSlug: string;
  staffId: string;
  staffName: string;
  role: "cashier" | "owner" | "admin";
}

interface StaffSessionContextType {
  user: User | null;
  staffSession: StaffSession | null;
  loading: boolean;
}

const StaffSessionContext = createContext<StaffSessionContextType>({
  user: null,
  staffSession: null,
  loading: true
});

export const StaffSessionProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [staffSession, setStaffSession] = useState<StaffSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            setStaffSession(userDoc.data() as StaffSession);
          } else {
            console.warn("No staff session data found for user.");
            setStaffSession(null);
          }
        } catch {
          console.error("Error fetching staff session");
          setStaffSession(null);
        }
      } else {
        setStaffSession(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <StaffSessionContext.Provider value={{ user, staffSession, loading }}>
      {children}
    </StaffSessionContext.Provider>
  );
};

export const useStaffSession = () => useContext(StaffSessionContext);