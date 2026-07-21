import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [detailsComplete, setDetailsComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If no API key is provided, we use a dummy auth object, so skip real Firebase logic
    if (!auth || !auth.app) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUser({ uid: currentUser.uid, email: currentUser.email, ...data });
            setDetailsComplete(!!data.details);
          } else {
            setUser({ uid: currentUser.uid, email: currentUser.email });
            setDetailsComplete(false);
          }
        } catch (err) {
          console.error("Firestore error:", err);
          setUser({ uid: currentUser.uid, email: currentUser.email });
          setDetailsComplete(false);
        }
      } else {
        setUser(null);
        setDetailsComplete(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async ({ email, password }) => {
    if (!auth || !auth.app) {
      throw new Error('Firebase Web API Key is missing. Please add it to your .env file.');
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      throw error;
    }
  };

  const signup = async ({ email, password, role, name }) => {
    if (!auth || !auth.app) {
      throw new Error('Firebase Web API Key is missing. Please add it to your .env file.');
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;
      // Save initial user data to Firestore
      await setDoc(doc(db, 'users', uid), {
        name,
        email,
        role,
        createdAt: new Date()
      });
      setUser({ uid, email, role, name });
    } catch (error) {
      throw error;
    }
  };

  const completeDetails = async (details) => {
    if (!user || !user.uid) return;
    try {
      await setDoc(doc(db, 'users', user.uid), { details }, { merge: true });
      setUser((prev) => ({ ...prev, details }));
      setDetailsComplete(true);
    } catch (error) {
      console.error("Error saving details:", error);
      throw error;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        detailsComplete,
        loading,
        login,
        signup,
        completeDetails,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
