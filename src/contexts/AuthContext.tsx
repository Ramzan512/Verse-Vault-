import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../lib/firebase';
import { User, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

interface UserProfile {
  name: string;
  email: string;
  createdAt: string;
}

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  userProfile: null,
  loading: true,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Set fallback profile immediately so UI can load
        setUserProfile({
          name: user.displayName || user.phoneNumber || 'User',
          email: user.email || '',
          createdAt: new Date().toISOString(),
        });
        setLoading(false); // unblock the UI

        // Fetch actual profile from firestore in the background
        try {
          const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error("Firestore operation timed out")), 5000)
          );
          
          const getDocPromise = getDoc(doc(db, 'users', user.uid));
          const userDoc = await Promise.race([getDocPromise, timeoutPromise]) as any;
          
          if (userDoc && userDoc.exists && userDoc.exists()) {
            setUserProfile(userDoc.data() as UserProfile);
          }
        } catch (error: any) {
          console.warn("Background profile fetch failed or timed out:", error);
        }
      } else {
        setUserProfile(null);
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, userProfile, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
