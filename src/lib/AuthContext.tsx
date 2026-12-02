import { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';

export type AuthType = 'student_key' | 'classroom_key' | 'teacher_google' | 'email';

interface AuthContextType {
  user: User | null;
  isGuest: boolean;
  authType: AuthType | null;
  accountName: string | null;
  guestName: string | null;
  studentClass: string;
  setStudentClass: (cls: string) => void;
  loading: boolean;
  setGuest?: (val: boolean) => void;
  setGuestName?: (name: string | null) => void;
  setAuthSession: (type: AuthType, name: string | null, studentClass?: string) => void;
  signOutSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  isGuest: false, 
  authType: null,
  accountName: null,
  guestName: null,
  studentClass: 'Class 6',
  setStudentClass: () => {},
  loading: true, 
  setGuest: () => {},
  setGuestName: () => {},
  setAuthSession: () => {},
  signOutSession: async () => {}
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  
  const [authType, setAuthTypeState] = useState<AuthType | null>(() => {
    const savedType = localStorage.getItem('nova_auth_type');
    if (savedType === 'guest') {
      localStorage.removeItem('nova_auth_type');
      localStorage.removeItem('nova_guest_name');
      localStorage.removeItem('nexus_guest_name');
      return null;
    }
    if (savedType && ['student_key', 'classroom_key', 'teacher_google', 'email'].includes(savedType)) {
      return savedType as AuthType;
    }
    if (localStorage.getItem('nova_classroom_key')) return 'classroom_key';
    if (localStorage.getItem('nova_student_key')) return 'student_key';
    return null;
  });

  const [accountName, setAccountNameState] = useState<string | null>(() => {
    localStorage.removeItem('nova_guest_name');
    localStorage.removeItem('nexus_guest_name');
    return localStorage.getItem('nova_account_name') || 
           localStorage.getItem('nova_classroom_key') ||
           localStorage.getItem('nova_student_key') || 
           null;
  });

  const [studentClass, setStudentClassState] = useState<string>(() => {
    return localStorage.getItem('nova_student_class') || 'Class 6';
  });

  const setStudentClass = (cls: string) => {
    setStudentClassState(cls);
    localStorage.setItem('nova_student_class', cls);
  };

  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.removeItem('nova_guest_name');
    localStorage.removeItem('nexus_guest_name');
    if (localStorage.getItem('nova_auth_type') === 'guest') {
      localStorage.removeItem('nova_auth_type');
    }

    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        if (!u.isAnonymous) {
          setIsGuest(false);
          const savedType = localStorage.getItem('nova_auth_type') as AuthType;
          const isGoogleUser = u.providerData?.some(p => p.providerId === 'google.com') || savedType === 'teacher_google';

          if (isGoogleUser) {
            const googleName = u.displayName || u.email || 'Google Account';
            setAuthTypeState('teacher_google');
            setAccountNameState(googleName);
            localStorage.setItem('nova_auth_type', 'teacher_google');
            localStorage.setItem('nova_account_name', googleName);
          } else if (savedType === 'student_key') {
            setAuthTypeState('student_key');
          } else if (savedType === 'classroom_key') {
            setAuthTypeState('classroom_key');
          } else {
            const userEmail = u.email || u.displayName || 'User Account';
            setAuthTypeState('email');
            setAccountNameState(userEmail);
            localStorage.setItem('nova_auth_type', 'email');
            localStorage.setItem('nova_account_name', userEmail);
          }
        } else {
          signOut(auth).catch(() => {});
          setUser(null);
          setIsGuest(false);
          setAuthTypeState(null);
          setAccountNameState(null);
        }
      } else {
        const savedType = localStorage.getItem('nova_auth_type') as AuthType;
        if (savedType === 'student_key' || localStorage.getItem('nova_student_key')) {
          setIsGuest(false);
          setAuthTypeState('student_key');
        } else if (savedType === 'classroom_key' || localStorage.getItem('nova_classroom_key')) {
          setIsGuest(false);
          setAuthTypeState('classroom_key');
        } else if (savedType === 'teacher_google') {
          setIsGuest(false);
          setAuthTypeState('teacher_google');
        } else if (savedType === 'email') {
          setIsGuest(false);
          setAuthTypeState('email');
        } else {
          setIsGuest(false);
          setAuthTypeState(null);
          setAccountNameState(null);
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const setAuthSession = (type: AuthType, name: string | null, cls?: string) => {
    setAuthTypeState(type);
    setAccountNameState(name);
    localStorage.setItem('nova_auth_type', type);
    if (name) {
      localStorage.setItem('nova_account_name', name);
    } else {
      localStorage.removeItem('nova_account_name');
    }

    if (cls) {
      setStudentClass(cls);
    }

    setIsGuest(false);
    if (type === 'student_key') {
      if (name) localStorage.setItem('nova_student_key', name);
      localStorage.removeItem('nova_classroom_key');
    } else if (type === 'classroom_key') {
      if (name) localStorage.setItem('nova_classroom_key', name);
      localStorage.removeItem('nova_student_key');
    } else if (type === 'teacher_google') {
      localStorage.removeItem('nova_student_key');
      localStorage.removeItem('nova_classroom_key');
    } else if (type === 'email') {
      localStorage.removeItem('nova_student_key');
      localStorage.removeItem('nova_classroom_key');
    }
  };

  const setGuest = async (val: boolean) => {
    // Deprecated guest mode handler
    setIsGuest(false);
  };

  const setGuestName = (name: string | null) => {
    setAccountNameState(name);
  };

  const signOutSession = async () => {
    localStorage.removeItem('nova_auth_type');
    localStorage.removeItem('nova_account_name');
    localStorage.removeItem('nova_student_key');
    localStorage.removeItem('nova_classroom_key');
    localStorage.removeItem('nova_guest_name');
    localStorage.removeItem('nexus_guest_name');
    localStorage.removeItem('nova_student_class');
    setAuthTypeState(null);
    setAccountNameState(null);
    setStudentClassState('Class 10');
    setIsGuest(false);
    setUser(null);
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Sign out error:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isGuest, 
      authType, 
      accountName, 
      guestName: accountName, 
      studentClass,
      setStudentClass,
      loading, 
      setGuest, 
      setGuestName, 
      setAuthSession, 
      signOutSession 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

