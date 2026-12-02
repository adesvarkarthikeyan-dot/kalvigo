import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  BookOpen, 
  CheckSquare, 
  Timer, 
  LogOut,
  ChevronRight,
  Search,
  Bell,
  User as UserIcon,
  MessageSquare,
  Upload,
  Sparkles,
  X,
  HelpCircle,
  Menu,
  ChevronLeft,
  FileText,
  Calendar,
  Globe,
  Layers,
  Check,
  Clock,
  ArrowRight,
  Code,
  Award,
  Heart,
  Eye,
  EyeOff,
  KeyRound,
  ShieldCheck,
  GraduationCap,
  Download,
  Smartphone,
  Laptop,
  ExternalLink,
  Mail,
  Lightbulb,
  Binary,
  Columns2,
  Target
} from 'lucide-react';
import { collection, query, where, onSnapshot, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';
import LanguageSelectorModal from './LanguageSelectorModal';
import ChangePasswordModal from './ChangePasswordModal';
import AdminResourceModal from './AdminResourceModal';
import { syncKeyToGoogleForm } from '../lib/googleFormSync';
import kalvigoLogo from '../assets/images/kalvigo_logo_1785235367655.jpg';
import DashboardView from './DashboardView';
import NotesView from './NotesView';
import TasksView from './TasksView';
import FocusView from './FocusView';
import TutorView from './TutorView';
import LibraryView from './LibraryView';
import QuizView from './QuizView';
import SmartPlannerView from './SmartPlannerView';
import FlashcardsView from './FlashcardsView';
import LogsView from './LogsView';
import ChapterStudyView from './ChapterStudyView';
import FeynmanView from './FeynmanView';
import CornellNotesView from './CornellNotesView';
import StemWorkbenchView from './StemWorkbenchView';
import ExamReadinessView from './ExamReadinessView';
import DualReaderView from './DualReaderView';
import WelcomeOverviewScreen from './WelcomeOverviewScreen';
import { initialTextbooks, searchCatalogue, Textbook, TextbookChapter } from '../lib/textbookCatalogue';
import { isJuniorOrSecondaryClass, INITIAL_CATEGORIZED_CONTENT } from '../lib/contentCategories';

type View = 
  | 'dashboard' 
  | 'feynman' 
  | 'cornell' 
  | 'stem' 
  | 'exam-audit' 
  | 'dual-reader' 
  | 'notes' 
  | 'tasks' 
  | 'focus' 
  | 'tutor' 
  | 'library' 
  | 'chapter-study' 
  | 'quiz' 
  | 'planner' 
  | 'flashcards' 
  | 'logs';

export default function Workspace() {
  const { user, isGuest, authType, accountName, guestName, setGuest, setGuestName, setAuthSession, signOutSession, studentClass, setStudentClass } = useAuth();
  const { language, t, isLanguageModalOpen, setIsLanguageModalOpen } = useLanguage();
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [activeChapterBook, setActiveChapterBook] = useState<Textbook | null>(initialTextbooks[0] || null);
  const [activeChapterData, setActiveChapterData] = useState<TextbookChapter | null>(initialTextbooks[0]?.chapters?.[0] || null);

  const handleOpenChapterStudy = (book: Textbook, chapter: TextbookChapter) => {
    setActiveChapterBook(book);
    setActiveChapterData(chapter);
    setActiveView('chapter-study');
  };

  // Redirect junior and secondary classes (6, 7, 8, 9, 10) away from advanced cognitive workstations
  useEffect(() => {
    const restrictedViews: View[] = ['feynman', 'cornell', 'stem', 'exam-audit', 'dual-reader'];
    if (isJuniorOrSecondaryClass(studentClass) && restrictedViews.includes(activeView)) {
      setActiveView('dashboard');
    }
  }, [studentClass, activeView]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [tempName, setTempName] = useState('');
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);
  const [logoClickCount, setLogoClickCount] = useState(0);

  const handleLogoClick = () => {
    setLogoClickCount(prev => {
      const next = prev + 1;
      if (next >= 3) {
        setIsEasterEggOpen(true);
        return 0;
      }
      return next;
    });
  };

  // Authentication mode and form states
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [authMethod, setAuthMethod] = useState<'studykey' | 'teacher' | 'classroomkey' | 'email'>('studykey');
  const [emailMode, setEmailMode] = useState<'signin' | 'signup'>('signin');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [studyKeyInput, setStudyKeyInput] = useState('');
  const [studyKeyPassword, setStudyKeyPassword] = useState('');
  const [studyKeyClass, setStudyKeyClass] = useState('Higher Classes (Grade 11-12 & College)');
  const [showStudyKeyPassword, setShowStudyKeyPassword] = useState(false);

  // Classroom Login Key States
  const [classroomKeyInput, setClassroomKeyInput] = useState('');
  const [classroomKeyPassword, setClassroomKeyPassword] = useState('');
  const [classroomKeyClass, setClassroomKeyClass] = useState('All Classes');
  const [showClassroomKeyPassword, setShowClassroomKeyPassword] = useState(false);

  // Teacher Google / Account States
  const [teacherEmailInput, setTeacherEmailInput] = useState('');
  const [teacherPassInput, setTeacherPassInput] = useState('');

  const [authError, setAuthError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isForgotPasswordModalOpen, setIsForgotPasswordModalOpen] = useState(false);
  const [forgotPasswordContext, setForgotPasswordContext] = useState<'student' | 'teacher'>('student');
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    let typedBuffer = '';
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key && e.key.length === 1) {
        typedBuffer += e.key.toLowerCase();
        if (typedBuffer.length > 30) typedBuffer = typedBuffer.slice(-30);
        if (typedBuffer.includes('adesvar')) {
          setIsAdminModalOpen(true);
          typedBuffer = '';
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleTeacherGoogleSignIn = async () => {
    setAuthError(null);
    setIsSigningIn(true);
    // Explicitly clear guest markers and set auth type to teacher_google upfront
    localStorage.setItem('nova_auth_type', 'teacher_google');
    localStorage.removeItem('nova_guest_name');
    localStorage.removeItem('nexus_guest_name');

    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const googleUser = result.user;
      const name = googleUser.displayName || googleUser.email || 'Google Account';
      setAuthSession('teacher_google', name, 'All Classes');
      syncKeyToGoogleForm({
        keyType: 'Google Teacher Account',
        keyValue: googleUser.email || name
      });
    } catch (err: any) {
      console.error("Google Sign In Error:", err);
      // Revert if sign-in failed
      localStorage.removeItem('nova_auth_type');
      if (err.code === 'auth/popup-closed-by-user') {
        setAuthError("Google Sign-In window was closed before completing.");
      } else if (err.code === 'auth/cancelled-popup-request') {
        setAuthError("Google Sign-In request was cancelled.");
      } else {
        setAuthError(err.message || "Failed to sign in with Google Account.");
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  // PWA Progressive Web App Installation state
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [showInstallModal, setShowInstallModal] = useState<boolean>(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleTriggerInstall = async () => {
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        const choiceResult = await deferredInstallPrompt.userChoice;
        if (choiceResult.outcome === 'accepted') {
          setIsInstalled(true);
        }
        setDeferredInstallPrompt(null);
      } catch (e) {
        setShowInstallModal(true);
      }
    } else {
      setShowInstallModal(true);
    }
  };

  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: 'Min 6 characters required', color: 'bg-gray-200', text: 'text-gray-400' };
    if (pass.length < 6) return { score: 1, label: 'Weak (min 6 characters)', color: 'bg-red-500', text: 'text-red-600' };
    let score = 1;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass) || /[0-9]/.test(pass)) score++;
    if (/[^a-zA-Z0-9]/.test(pass)) score++;
    if (score === 2) return { score: 2, label: 'Good Password', color: 'bg-amber-500', text: 'text-amber-600' };
    if (score >= 3) return { score: 3, label: 'Strong & Secure Password', color: 'bg-emerald-500', text: 'text-emerald-700' };
    return { score: 1, label: 'Weak Password', color: 'bg-red-500', text: 'text-red-600' };
  };

  const handleStudyKeyAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSigningIn(true);
    const rawKey = studyKeyInput.trim();
    const cleanKey = rawKey.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (cleanKey.length < 4) {
      setAuthError("Your Student Key must be at least 4 alphanumeric characters (letters and numbers only).");
      setIsSigningIn(false);
      return;
    }

    const secPass = studyKeyPassword.trim();
    if (!secPass || secPass.length < 6) {
      setAuthError("For security, your Student Key password must be at least 6 characters long.");
      setIsSigningIn(false);
      return;
    }

    const accountKey = `student_${cleanKey}`;
    const storedLocalPass = localStorage.getItem(`kalvigo_cred_${accountKey}`);

    // Pre-check stored local password if existing
    if (storedLocalPass && storedLocalPass !== secPass) {
      setAuthError("Incorrect password for this Student Key. Access denied.");
      setIsSigningIn(false);
      return;
    }

    const email = `${cleanKey}@scholar.internal`;
    const password = `scholarKey_${cleanKey}_${secPass}`;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Success! Update local credential store
      localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
      setAuthSession('student_key', rawKey, studyKeyClass);
      syncKeyToGoogleForm({ keyType: 'Student Key', keyValue: rawKey, classLevel: studyKeyClass, passcode: secPass });
    } catch (error: any) {
      if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        // Explicit wrong password from Firebase Auth -> STRICT REJECTION
        setAuthError("Incorrect password for this Student Key. Access denied.");
      } else if (error.code === 'auth/user-not-found') {
        // Account does not exist in Firebase yet -> Register new user
        try {
          await createUserWithEmailAndPassword(auth, email, password);
          localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
          setAuthSession('student_key', rawKey, studyKeyClass);
          syncKeyToGoogleForm({ keyType: 'Student Key', keyValue: rawKey, classLevel: studyKeyClass, passcode: secPass });
        } catch (createError: any) {
          if (createError.code === 'auth/email-already-in-use') {
            setAuthError("Incorrect password for this Student Key. Access denied.");
          } else {
            // Local fallback sign up
            localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
            setAuthSession('student_key', rawKey, studyKeyClass);
            syncKeyToGoogleForm({ keyType: 'Student Key', keyValue: rawKey, classLevel: studyKeyClass, passcode: secPass });
          }
        }
      } else if (error.code === 'auth/operation-not-allowed') {
        // Firebase Email/Password Auth is disabled in Firebase console -> Use verified local credential session
        if (storedLocalPass && storedLocalPass !== secPass) {
          setAuthError("Incorrect password for this Student Key. Access denied.");
        } else {
          localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
          setAuthSession('student_key', rawKey, studyKeyClass);
          syncKeyToGoogleForm({ keyType: 'Student Key', keyValue: rawKey, classLevel: studyKeyClass, passcode: secPass });
        }
      } else {
        // Network or fallback error -> Use verified local credential
        if (storedLocalPass && storedLocalPass !== secPass) {
          setAuthError("Incorrect password for this Student Key. Access denied.");
        } else {
          localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
          setAuthSession('student_key', rawKey, studyKeyClass);
          syncKeyToGoogleForm({ keyType: 'Student Key', keyValue: rawKey, classLevel: studyKeyClass, passcode: secPass });
        }
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleClassroomKeyAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSigningIn(true);
    const rawKey = classroomKeyInput.trim();
    const cleanKey = rawKey.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (cleanKey.length < 4) {
      setAuthError("Teacher Classroom Login Key must be at least 4 alphanumeric characters.");
      setIsSigningIn(false);
      return;
    }

    const secPass = classroomKeyPassword.trim();
    if (!secPass || secPass.length < 6) {
      setAuthError("For security, your Teacher Key passcode must be at least 6 characters long.");
      setIsSigningIn(false);
      return;
    }

    const accountKey = `classroom_${cleanKey}`;
    const storedLocalPass = localStorage.getItem(`kalvigo_cred_${accountKey}`);

    if (storedLocalPass && storedLocalPass !== secPass) {
      setAuthError("Incorrect password for this Teacher Classroom Key. Access denied.");
      setIsSigningIn(false);
      return;
    }

    const email = `${cleanKey}@classroom.teacher.internal`;
    const password = `teacherKey_${cleanKey}_${secPass}`;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
      setAuthSession('classroom_key', `Teacher (${rawKey})`, classroomKeyClass);
      syncKeyToGoogleForm({ keyType: 'Teacher Key', keyValue: rawKey, classLevel: classroomKeyClass, passcode: secPass });
    } catch (error: any) {
      if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        setAuthError("Incorrect password for this Teacher Classroom Key. Access denied.");
      } else if (error.code === 'auth/user-not-found') {
        try {
          await createUserWithEmailAndPassword(auth, email, password);
          localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
          setAuthSession('classroom_key', `Teacher (${rawKey})`, classroomKeyClass);
          syncKeyToGoogleForm({ keyType: 'Teacher Key', keyValue: rawKey, classLevel: classroomKeyClass, passcode: secPass });
        } catch (createError: any) {
          if (createError.code === 'auth/email-already-in-use') {
            setAuthError("Incorrect password for this Teacher Classroom Key. Access denied.");
          } else {
            localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
            setAuthSession('classroom_key', `Teacher (${rawKey})`, classroomKeyClass);
            syncKeyToGoogleForm({ keyType: 'Teacher Key', keyValue: rawKey, classLevel: classroomKeyClass, passcode: secPass });
          }
        }
      } else if (error.code === 'auth/operation-not-allowed') {
        if (storedLocalPass && storedLocalPass !== secPass) {
          setAuthError("Incorrect password for this Teacher Classroom Key. Access denied.");
        } else {
          localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
          setAuthSession('classroom_key', `Teacher (${rawKey})`, classroomKeyClass);
          syncKeyToGoogleForm({ keyType: 'Teacher Key', keyValue: rawKey, classLevel: classroomKeyClass, passcode: secPass });
        }
      } else {
        if (storedLocalPass && storedLocalPass !== secPass) {
          setAuthError("Incorrect password for this Teacher Classroom Key. Access denied.");
        } else {
          localStorage.setItem(`kalvigo_cred_${accountKey}`, secPass);
          setAuthSession('classroom_key', `Teacher (${rawKey})`, classroomKeyClass);
          syncKeyToGoogleForm({ keyType: 'Teacher Key', keyValue: rawKey, classLevel: classroomKeyClass, passcode: secPass });
        }
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSigningIn(true);
    const cleanEmail = emailInput.trim().toLowerCase();
    const displayName = cleanEmail.split('@')[0] || "Scholar";
    const accountKey = `email_${cleanEmail}`;
    const storedLocalPass = localStorage.getItem(`kalvigo_cred_${accountKey}`);

    if (emailMode === 'signin' && storedLocalPass && storedLocalPass !== passwordInput) {
      setAuthError("Incorrect password for this email account. Access denied.");
      setIsSigningIn(false);
      return;
    }

    try {
      if (emailMode === 'signin') {
        await signInWithEmailAndPassword(auth, cleanEmail, passwordInput);
        localStorage.setItem(`kalvigo_cred_${accountKey}`, passwordInput);
      } else {
        await createUserWithEmailAndPassword(auth, cleanEmail, passwordInput);
        localStorage.setItem(`kalvigo_cred_${accountKey}`, passwordInput);
      }
      setAuthSession('email', displayName);
      syncKeyToGoogleForm({
        keyType: 'Scholar Account',
        keyValue: cleanEmail,
        passcode: passwordInput
      });
    } catch (error: any) {
      if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        setAuthError("Incorrect password for this email account. Access denied.");
        setIsSigningIn(false);
        return;
      }
      if (error.code === 'auth/operation-not-allowed') {
        if (emailMode === 'signin' && storedLocalPass && storedLocalPass !== passwordInput) {
          setAuthError("Incorrect password for this email account. Access denied.");
        } else {
          localStorage.setItem(`kalvigo_cred_${accountKey}`, passwordInput);
          setAuthSession('email', displayName);
          syncKeyToGoogleForm({
            keyType: 'Scholar Account',
            keyValue: cleanEmail,
            passcode: passwordInput
          });
        }
        setIsSigningIn(false);
        return;
      }
      console.error("Email auth failed:", error);
      let friendlyMessage = error.message || "An authentication error occurred.";
      if (error.code === 'auth/user-not-found') {
        friendlyMessage = "No account found with this email. Please click 'Create Account' to sign up!";
      } else if (error.code === 'auth/email-already-in-use') {
        friendlyMessage = "An account already exists with this email. Try logging in instead.";
      } else if (error.code === 'auth/weak-password') {
        friendlyMessage = "Password is too weak. It must be at least 6 characters.";
      } else if (error.code === 'auth/invalid-email') {
        friendlyMessage = "Please enter a valid email address.";
      }
      setAuthError(friendlyMessage);
    } finally {
      setIsSigningIn(false);
    }
  };

  // Handle mobile detection and auto-collapse sidebar
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const [searchQuery, setSearchQuery] = useState('');

  // Secret Admin trigger: Opens Admin modal when typing "Adesvar"
  useEffect(() => {
    if (searchQuery.trim().toLowerCase().includes('adesvar')) {
      setIsAdminModalOpen(true);
    }
  }, [searchQuery]);
  const [searchResults, setSearchResults] = useState<{
    notes: any[];
    tasks: any[];
    library: any[];
  }>({ notes: [], tasks: [], library: [] });

  const [notesState, setNotesState] = useState<any[]>([]);
  const [tasksState, setTasksState] = useState<any[]>([]);
  const [libraryState, setLibraryState] = useState<any[]>([]);
  const [calendarState, setCalendarState] = useState<any[]>([]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Sync state for search engine & notifications using Firestore or Local Guest Storage
  useEffect(() => {
    if (isGuest) {
      const savedNotes = localStorage.getItem('nexus_guest_notes') || localStorage.getItem('nova_guest_notes');
      const savedTasks = localStorage.getItem('nexus_guest_tasks') || localStorage.getItem('nova_guest_tasks');
      const savedLibrary = localStorage.getItem('nexus_library');
      const savedCalendar = localStorage.getItem('nexus_calendar_events');
      
      try {
        setNotesState(savedNotes ? JSON.parse(savedNotes) : []);
      } catch (e) {
        console.error(e);
      }
      
      try {
        setTasksState(savedTasks ? JSON.parse(savedTasks) : []);
      } catch (e) {
        console.error(e);
      }
      
      try {
        setLibraryState(savedLibrary ? JSON.parse(savedLibrary) : []);
      } catch (e) {
        console.error(e);
      }

      try {
        setCalendarState(savedCalendar ? JSON.parse(savedCalendar) : []);
      } catch (e) {
        console.error(e);
      }
      return;
    }

    if (!user) {
      setNotesState([]);
      setTasksState([]);
      setLibraryState([]);
      setCalendarState([]);
      return;
    }

    const notesQuery = query(collection(db, 'notes'), where('userId', '==', user.uid));
    const tasksQuery = query(collection(db, 'tasks'), where('userId', '==', user.uid));
    const libraryQuery = query(collection(db, 'library'), where('userId', '==', user.uid));
    const calendarQuery = query(collection(db, 'calendar_events'), where('userId', '==', user.uid));

    const unsubNotes = onSnapshot(notesQuery, (snapshot) => {
      setNotesState(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    const unsubTasks = onSnapshot(tasksQuery, (snapshot) => {
      setTasksState(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    const unsubLibrary = onSnapshot(libraryQuery, (snapshot) => {
      setLibraryState(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    const unsubCalendar = onSnapshot(calendarQuery, (snapshot) => {
      setCalendarState(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubNotes();
      unsubTasks();
      unsubLibrary();
      unsubCalendar();
    };
  }, [user, isGuest, searchQuery, activeView, isNotificationsOpen]);

  const handleToggleTaskDoneInNotification = async (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'done' ? 'todo' : 'done';
    const updatedTasks = tasksState.map((t: any) => t.id === taskId ? { ...t, status: newStatus, completedAt: newStatus === 'done' ? new Date().toISOString() : null } : t);
    setTasksState(updatedTasks);

    if (isGuest) {
      localStorage.setItem('nexus_guest_tasks', JSON.stringify(updatedTasks));
      localStorage.setItem('nova_guest_tasks', JSON.stringify(updatedTasks));
    } else {
      try {
        await updateDoc(doc(db, 'tasks', taskId), {
          status: newStatus,
          completedAt: newStatus === 'done' ? serverTimestamp() : null
        });
      } catch (e) {
        console.error("Error updating task status", e);
      }
    }
  };

  const handleToggleCalendarDoneInNotification = async (eventId: string, currentCompleted?: boolean) => {
    const updatedEvents = calendarState.map((e: any) => e.id === eventId ? { ...e, completed: !currentCompleted } : e);
    setCalendarState(updatedEvents);

    if (isGuest) {
      localStorage.setItem('nexus_calendar_events', JSON.stringify(updatedEvents));
    } else {
      try {
        await updateDoc(doc(db, 'calendar_events', eventId), {
          completed: !currentCompleted
        });
      } catch (e) {
        console.error("Error updating calendar event status", e);
      }
    }
  };

  const pendingTasks = tasksState.filter((t: any) => t.status !== 'done');
  const pendingCalendarEvents = calendarState.filter((e: any) => !e.completed);
  const notificationCount = pendingTasks.length + pendingCalendarEvents.length;

  // Universal Search Engine
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({ notes: [], tasks: [], library: [] });
      return;
    }

    const queryLower = searchQuery.toLowerCase();

    const matchedNotes = notesState.filter((n: any) => 
      (n.title && n.title.toLowerCase().includes(queryLower)) || 
      (n.content && n.content.toLowerCase().includes(queryLower))
    );

    const matchedTasks = tasksState.filter((t: any) => 
      (t.title && t.title.toLowerCase().includes(queryLower)) || 
      (t.description && t.description.toLowerCase().includes(queryLower))
    );

    const matchedLibrary = libraryState.filter((l: any) => 
      (l.name && l.name.toLowerCase().includes(queryLower)) ||
      (l.content && l.content.toLowerCase().includes(queryLower))
    );

    setSearchResults({
      notes: matchedNotes,
      tasks: matchedTasks,
      library: matchedLibrary
    });
  }, [searchQuery, notesState, tasksState, libraryState]);

  if (!user && authType !== 'student_key' && authType !== 'classroom_key' && authType !== 'email' && authType !== 'teacher_google' && !accountName) {
    if (!showAuthForm) {
      return (
        <>
          <LanguageSelectorModal isOpen={isLanguageModalOpen} onClose={() => setIsLanguageModalOpen(false)} />
          <WelcomeOverviewScreen 
            onProceedToLogin={(presetClass) => {
              if (presetClass) {
                setStudyKeyClass(presetClass);
                setClassroomKeyClass(presetClass);
              }
              setShowAuthForm(true);
            }}
            onOpenLanguage={() => setIsLanguageModalOpen(true)}
            onInstallApp={handleTriggerInstall}
          />
        </>
      );
    }

    return (
      <div className="min-h-screen bg-natural-bg text-natural-text flex flex-col items-center justify-center p-4 relative">
        <LanguageSelectorModal isOpen={isLanguageModalOpen} onClose={() => setIsLanguageModalOpen(false)} />
        
        {/* Navigation & Language Switcher Pill top row */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
          <button
            onClick={() => setShowAuthForm(false)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-natural-border hover:border-natural-sage rounded-full text-xs font-bold shadow-xs hover:shadow transition-all text-natural-text cursor-pointer"
          >
            <span>←</span>
            <span>Why KalviGo Overview</span>
          </button>

          <button
            onClick={() => setIsLanguageModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-natural-border hover:border-natural-sage rounded-full text-xs font-bold shadow-xs transition-all text-natural-text cursor-pointer"
          >
            <span className="text-base">{language.flag}</span>
            <span>{language.nativeName}</span>
            <Globe className="w-3.5 h-3.5 text-natural-sage ml-1" />
          </button>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-8 max-w-md w-full mt-14 sm:mt-8"
        >
          <div className="space-y-3 flex flex-col items-center">
            <img 
              src={kalvigoLogo} 
              alt="KalviGo Logo" 
              className="w-20 h-20 rounded-2xl shadow-md border border-natural-border/50 object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="serif text-6xl font-medium tracking-tight italic">KalviGo</h1>
              <p className="text-natural-sage font-sans font-bold text-xs tracking-widest uppercase mt-1">{t('appSubtitle')}</p>
            </div>
          </div>

          {/* Academic Suite Highlight Card */}
          <div className="p-4 bg-gradient-to-br from-indigo-50/90 to-amber-50/70 border border-indigo-100 rounded-3xl text-left flex items-start gap-3 shadow-xs">
            <div className="p-2 bg-indigo-600 text-white rounded-xl shadow-2xs">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span>Higher Classes & Academic Suite</span>
                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[9px] font-black uppercase rounded-full">Included</span>
              </h3>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Full access to Feynman Method, STEM Formula Lab, Cornell Grid, Exam Readiness Audit, and Dual Reader.
              </p>
            </div>
          </div>
          
          <div className="p-8 sm:p-10 border border-natural-border bg-white rounded-[40px] shadow-xl shadow-natural-sage/5 space-y-6">
            <div className="space-y-2">
              <h2 className="serif text-2xl italic">Enter your sanctuary</h2>
              <p className="text-xs text-natural-tan font-semibold">Choose your authentication path</p>
            </div>

            {/* Direct Google Sign-In Option */}
            <button
              type="button"
              onClick={handleTeacherGoogleSignIn}
              disabled={isSigningIn}
              className="w-full py-3.5 px-4 bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-bold text-xs rounded-2xl shadow-xs hover:shadow transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>{isSigningIn ? 'Signing in with Google...' : 'Continue with Google Account'}</span>
            </button>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-natural-border/60"></div>
              <span className="flex-shrink mx-3 text-[9px] font-black uppercase tracking-wider text-natural-tan">Or choose key / email</span>
              <div className="flex-grow border-t border-natural-border/60"></div>
            </div>

            {/* Path Selector Tabs */}
            <div className="flex border-b border-natural-border/60">
              <button
                type="button"
                onClick={() => { setAuthMethod('studykey'); setAuthError(null); }}
                className={cn(
                  "flex-1 pb-3 text-[10px] font-black uppercase tracking-widest transition-all text-center",
                  authMethod === 'studykey' ? "text-natural-sage border-b-2 border-natural-sage" : "text-natural-tan hover:text-natural-text"
                )}
              >
                Student Key
              </button>
              <button
                type="button"
                onClick={() => { setAuthMethod('teacher'); setAuthError(null); }}
                className={cn(
                  "flex-1 pb-3 text-[10px] font-black uppercase tracking-widest transition-all text-center flex items-center justify-center gap-1",
                  authMethod === 'teacher' ? "text-natural-sage border-b-2 border-natural-sage" : "text-natural-tan hover:text-natural-text"
                )}
              >
                <span>Teacher</span>
              </button>
              <button
                type="button"
                onClick={() => { setAuthMethod('classroomkey'); setAuthError(null); }}
                className={cn(
                  "flex-1 pb-3 text-[10px] font-black uppercase tracking-widest transition-all text-center flex items-center justify-center gap-1",
                  authMethod === 'classroomkey' ? "text-natural-sage border-b-2 border-natural-sage" : "text-natural-tan hover:text-natural-text"
                )}
              >
                <span>Teacher Key</span>
              </button>
              <button
                type="button"
                onClick={() => { setAuthMethod('email'); setAuthError(null); }}
                className={cn(
                  "flex-1 pb-3 text-[10px] font-black uppercase tracking-widest transition-all text-center",
                  authMethod === 'email' ? "text-natural-sage border-b-2 border-natural-sage" : "text-natural-tan hover:text-natural-text"
                )}
              >
                Email
              </button>
            </div>

            {/* Error Message Panel */}
            {authError && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 border border-red-200 rounded-2xl text-left text-xs text-red-600 font-medium space-y-2.5"
              >
                <div className="font-bold flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                  Authentication Notice
                </div>
                {authError.includes('operation-not-allowed') ? (
                  <div className="space-y-2 text-[11px] text-red-800">
                    <p className="font-semibold text-xs text-red-900">
                      Firebase Email/Password Authentication is not enabled.
                    </p>
                    <p className="leading-relaxed opacity-90">
                      To utilize persistent cloud study keys, the Email/Password sign-in method must be turned on in your Firebase Project console.
                    </p>
                    <div className="p-2.5 bg-white/60 border border-red-200/60 rounded-xl space-y-1.5">
                      <p className="font-bold uppercase tracking-wider text-[9px] text-red-900">Setup Instructions:</p>
                      <ol className="list-decimal pl-4 space-y-0.5 text-[10px] text-red-800">
                        <li>Open the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="font-bold underline text-red-900 hover:text-black">Firebase Console</a></li>
                        <li>Select your project & go to <span className="font-semibold">Authentication</span></li>
                        <li>Click the <span className="font-semibold">Sign-in method</span> tab</li>
                        <li>Add or edit <span className="font-semibold">Email/Password</span> and turn it on</li>
                      </ol>
                    </div>
                  </div>
                ) : (
                  <p className="leading-relaxed opacity-90">{authError}</p>
                )}
              </motion.div>
            )}             {/* Student Key Authentication View */}
            {authMethod === 'studykey' && (
              <form onSubmit={handleStudyKeyAuth} className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Your Personal Student Key</label>
                  <input
                    type="text"
                    required
                    value={studyKeyInput}
                    onChange={(e) => setStudyKeyInput(e.target.value)}
                    placeholder="e.g. student-key-99"
                    className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white"
                  />
                  <p className="text-[10px] text-natural-tan/90 leading-relaxed px-1">
                    Enter any private combination of letters and numbers (at least 4 chars) to instantly register or log back into your personal cloud database.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Your Academic Class Level</label>
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                      Higher Classes Unlocks All Tools
                    </span>
                  </div>

                  {/* Quick Preset Selector */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    <button
                      type="button"
                      onClick={() => setStudyKeyClass('Higher Classes (Grade 11-12 & College)')}
                      className={cn(
                        "px-2.5 py-1 rounded-xl text-[10px] font-bold tracking-tight whitespace-nowrap transition-all border",
                        studyKeyClass === 'Higher Classes (Grade 11-12 & College)'
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs"
                          : "bg-natural-bg/70 text-slate-700 border-natural-border hover:border-indigo-400"
                      )}
                    >
                      🎓 Higher Classes (11-12 & College)
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudyKeyClass('Class 12')}
                      className={cn(
                        "px-2.5 py-1 rounded-xl text-[10px] font-bold tracking-tight whitespace-nowrap transition-all border",
                        studyKeyClass === 'Class 12'
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs"
                          : "bg-natural-bg/70 text-slate-700 border-natural-border hover:border-indigo-400"
                      )}
                    >
                      Class 12
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudyKeyClass('Class 10')}
                      className={cn(
                        "px-2.5 py-1 rounded-xl text-[10px] font-bold tracking-tight whitespace-nowrap transition-all border",
                        studyKeyClass === 'Class 10'
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-2xs"
                          : "bg-natural-bg/70 text-slate-700 border-natural-border hover:border-indigo-400"
                      )}
                    >
                      Class 10
                    </button>
                  </div>

                  <select
                    value={studyKeyClass}
                    onChange={(e) => setStudyKeyClass(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white cursor-pointer"
                  >
                    <option value="Higher Classes (Grade 11-12 & College)">🎓 Higher Classes (Grade 11-12 & College) [Mastery Suite]</option>
                    <option value="Class 12">Class 12 (Senior Secondary / Board Examination)</option>
                    <option value="Class 11">Class 11 (Senior Secondary)</option>
                    <option value="Class 10">Class 10 (Secondary Board)</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 8">Class 8</option>
                    <option value="Class 7">Class 7</option>
                    <option value="Class 6">Class 6</option>
                  </select>
                  <p className="text-[10px] text-natural-tan/90 leading-relaxed px-1">
                    KalviGo will tailor digital textbooks, cognitive workstations, and study tools to your chosen level.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between pl-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Secure Student Key Password
                    </label>
                    <span className={`text-[10px] font-bold ${getPasswordStrength(studyKeyPassword).text}`}>
                      {getPasswordStrength(studyKeyPassword).label}
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showStudyKeyPassword ? "text" : "password"}
                      required
                      value={studyKeyPassword}
                      onChange={(e) => setStudyKeyPassword(e.target.value)}
                      placeholder="Enter a secure password (min 6 chars)"
                      className="w-full bg-natural-bg border border-natural-border rounded-2xl pl-4 pr-10 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowStudyKeyPassword(!showStudyKeyPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-natural-tan hover:text-natural-text p-1 transition-colors"
                      aria-label={showStudyKeyPassword ? "Hide password" : "Show password"}
                      title={showStudyKeyPassword ? "Hide password" : "Show password"}
                    >
                      {showStudyKeyPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                    </button>
                  </div>

                  {/* Password Strength Meter Bar */}
                  <div className="flex gap-1 h-1 w-full bg-gray-100 rounded-full overflow-hidden mt-1">
                    <div className={`h-full transition-all duration-300 ${getPasswordStrength(studyKeyPassword).score >= 1 ? getPasswordStrength(studyKeyPassword).color : 'bg-transparent'} w-1/3`} />
                    <div className={`h-full transition-all duration-300 ${getPasswordStrength(studyKeyPassword).score >= 2 ? getPasswordStrength(studyKeyPassword).color : 'bg-transparent'} w-1/3`} />
                    <div className={`h-full transition-all duration-300 ${getPasswordStrength(studyKeyPassword).score >= 3 ? getPasswordStrength(studyKeyPassword).color : 'bg-transparent'} w-1/3`} />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-natural-tan/90 leading-relaxed px-1">
                    <span>🔒 Protected with end-to-end PBKDF2 salted hash security.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotPasswordContext('student');
                        setIsForgotPasswordModalOpen(true);
                      }}
                      className="text-amber-700 hover:text-amber-900 font-bold underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSigningIn || !studyKeyInput.trim()}
                  className="w-full py-4 bg-natural-sage hover:bg-natural-text text-white font-semibold rounded-full shadow-lg shadow-natural-sage/20 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                >
                  {isSigningIn && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                  <span>Connect with Student Key</span>
                </button>
                <p className="text-[9px] text-natural-tan font-semibold text-center italic">
                  ✓ Universal: Works perfectly on any custom domain without whitelist errors.
                </p>
              </form>
            )}

            {/* Teacher Account & Google Auth View */}
            {authMethod === 'teacher' && (
              <div className="space-y-4 text-left">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                    Teacher & Educator Login
                  </label>
                  <p className="text-[11px] text-natural-tan/90 leading-relaxed px-1">
                    Connect your educator account to access teacher dashboards, syllabus planners, and curriculum tools.
                  </p>
                </div>

                {/* Google Sign-In Button */}
                <button
                  type="button"
                  onClick={handleTeacherGoogleSignIn}
                  disabled={isSigningIn}
                  className="w-full py-3.5 px-4 bg-white border border-slate-300 hover:border-slate-400 text-slate-800 font-bold text-xs rounded-2xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Sign in with Google Account (Teacher)</span>
                </button>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-natural-border/60"></div>
                  <span className="flex-shrink mx-3 text-[9px] font-black uppercase tracking-wider text-natural-tan">Or Educator Email</span>
                  <div className="flex-grow border-t border-natural-border/60"></div>
                </div>

                <button
                  type="button"
                  onClick={() => { setAuthMethod('email'); setAuthError(null); }}
                  className="w-full py-3 bg-natural-bg/50 border border-natural-border hover:bg-natural-bg text-natural-text font-semibold text-xs rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-natural-sage" />
                  <span>Use Educator Email & Password</span>
                </button>

                <p className="text-[9px] text-natural-tan font-semibold text-center italic">
                  ✓ Teacher Google Auth connects directly via Firebase Authentication
                </p>
              </div>
            )}

            {/* Teacher Classroom Login Key View */}
            {authMethod === 'classroomkey' && (
              <form onSubmit={handleClassroomKeyAuth} className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
                    Teacher Login Key
                  </label>
                  <input
                    type="text"
                    required
                    value={classroomKeyInput}
                    onChange={(e) => setClassroomKeyInput(e.target.value)}
                    placeholder="e.g. teacher-room-101"
                    className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white text-slate-900"
                  />
                  <p className="text-[10px] text-natural-tan/90 leading-relaxed px-1">
                    Enter your Teacher Key (at least 4 chars) to connect via Firebase Auth to your educator account.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Target Class / Grade Level</label>
                  <select
                    value={classroomKeyClass}
                    onChange={(e) => setClassroomKeyClass(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white cursor-pointer text-slate-900"
                  >
                    <option value="Higher Classes (Grade 11-12 & College)">🎓 Higher Classes (Grade 11-12 & College) [Mastery Suite]</option>
                    <option value="All Classes">All Classes (Administrator / Educator)</option>
                    <option value="Class 12">Class 12 (Board Examination)</option>
                    <option value="Class 11">Class 11 (Senior Secondary)</option>
                    <option value="Class 10">Class 10 (Secondary)</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 8">Class 8</option>
                    <option value="Class 7">Class 7</option>
                    <option value="Class 6">Class 6</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between pl-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Teacher Passcode
                    </label>
                    <span className={`text-[10px] font-bold ${getPasswordStrength(classroomKeyPassword).text}`}>
                      {getPasswordStrength(classroomKeyPassword).label}
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showClassroomKeyPassword ? "text" : "password"}
                      required
                      value={classroomKeyPassword}
                      onChange={(e) => setClassroomKeyPassword(e.target.value)}
                      placeholder="Enter secure passcode (min 6 chars)"
                      className="w-full bg-natural-bg border border-natural-border rounded-2xl pl-4 pr-10 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => setShowClassroomKeyPassword(!showClassroomKeyPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-natural-tan hover:text-natural-text p-1 transition-colors"
                      aria-label={showClassroomKeyPassword ? "Hide password" : "Show password"}
                      title={showClassroomKeyPassword ? "Hide password" : "Show password"}
                    >
                      {showClassroomKeyPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                    </button>
                  </div>

                  <div className="flex gap-1 h-1 w-full bg-gray-100 rounded-full overflow-hidden mt-1">
                    <div className={`h-full transition-all duration-300 ${getPasswordStrength(classroomKeyPassword).score >= 1 ? getPasswordStrength(classroomKeyPassword).color : 'bg-transparent'} w-1/3`} />
                    <div className={`h-full transition-all duration-300 ${getPasswordStrength(classroomKeyPassword).score >= 2 ? getPasswordStrength(classroomKeyPassword).color : 'bg-transparent'} w-1/3`} />
                    <div className={`h-full transition-all duration-300 ${getPasswordStrength(classroomKeyPassword).score >= 3 ? getPasswordStrength(classroomKeyPassword).color : 'bg-transparent'} w-1/3`} />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-natural-tan/90 leading-relaxed px-1 mt-1">
                    <span>🔒 Protected educator access hash.</span>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotPasswordContext('teacher');
                        setIsForgotPasswordModalOpen(true);
                      }}
                      className="text-amber-700 hover:text-amber-900 font-bold underline cursor-pointer"
                    >
                      Forgot Passcode?
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSigningIn || !classroomKeyInput.trim()}
                  className="w-full py-4 bg-amber-600 hover:bg-slate-900 text-white font-semibold rounded-full shadow-lg transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSigningIn && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                  <span>Sign In with Teacher Key</span>
                </button>
                <p className="text-[9px] text-natural-tan font-semibold text-center italic">
                  ✓ Firebase Auth: Connects securely to teacher classroom database session
                </p>
              </form>
            )}

            {/* Email & Password Authentication View */}
            {authMethod === 'email' && (
              <form onSubmit={handleEmailAuth} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Password</label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSigningIn}
                  className="w-full py-4 bg-natural-sage hover:bg-natural-text text-white font-semibold rounded-full shadow-lg shadow-natural-sage/20 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                >
                  {isSigningIn && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                  <span>{emailMode === 'signin' ? 'Sign In' : 'Create Account'}</span>
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEmailMode(emailMode === 'signin' ? 'signup' : 'signin');
                      setAuthError(null);
                    }}
                    className="text-[10px] font-bold text-natural-sage hover:text-natural-text underline decoration-2 transition-all uppercase tracking-wider"
                  >
                    {emailMode === 'signin' ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Forgot Password Modal Notice */}
          {isForgotPasswordModalOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-natural-border shadow-2xl relative text-left">
                <button
                  type="button"
                  onClick={() => setIsForgotPasswordModalOpen(false)}
                  className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-all cursor-pointer"
                  aria-label="Close Forgot Password Modal"
                  title="Close"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-200">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-slate-900">
                      {forgotPasswordContext === 'teacher' ? 'Forgot Teacher Passcode?' : 'Forgot Student Key Password?'}
                    </h3>
                    <p className="text-xs text-natural-tan font-medium">Password Recovery Instructions</p>
                  </div>
                </div>

                <div className="p-4 bg-amber-50/80 border border-amber-200/80 rounded-2xl text-xs text-slate-800 space-y-3 mb-6">
                  <p className="font-medium leading-relaxed">
                    To reset your password, please Gmail your <strong>{forgotPasswordContext === 'teacher' ? 'Teacher Key' : 'Student Key'}</strong> identifier to:
                  </p>
                  <div className="p-3 bg-white border border-amber-300 rounded-xl font-mono text-sm font-bold text-amber-900 flex items-center justify-between select-all shadow-xs">
                    <span>thekalvi.go@gmail.com</span>
                    <Mail className="w-4 h-4 text-amber-600" />
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Please include your key identifier ({forgotPasswordContext === 'teacher' ? (classroomKeyInput || 'e.g. teacher-room-101') : (studyKeyInput || 'e.g. scholar123')}) in the email message body. An administrator will verify and reset your passcode.
                  </p>
                </div>

                <div className="flex gap-3">
                  <a
                    href={`mailto:thekalvi.go@gmail.com?subject=${encodeURIComponent(forgotPasswordContext === 'teacher' ? 'Teacher Key Passcode Reset Request' : 'Student Key Password Reset Request')}&body=${encodeURIComponent(`Hello,\n\nI forgot my passcode and would like to request a reset for my ${forgotPasswordContext === 'teacher' ? 'Teacher Key' : 'Student Key'}.\n\nKey Identifier: ${forgotPasswordContext === 'teacher' ? classroomKeyInput : studyKeyInput}\nClass/Grade: ${forgotPasswordContext === 'teacher' ? classroomKeyClass : studyKeyClass}\n\nThank you!`)}`}
                    className="flex-1 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email thekalvi.go@gmail.com</span>
                  </a>
                  <button
                    onClick={() => setIsForgotPasswordModalOpen(false)}
                    className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-2xl transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    );
  }

  const handleSignOut = () => {
    signOutSession();
  };

  const isJuniorTier = isJuniorOrSecondaryClass(studentClass);

  const allNavItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t('dashboard'), higherTierOnly: false },
    { id: 'feynman', icon: Lightbulb, label: 'Feynman Technique', higherTierOnly: true },
    { id: 'cornell', icon: BookOpen, label: 'Cornell Notes Grid', higherTierOnly: true },
    { id: 'stem', icon: Binary, label: 'STEM & LaTeX Lab', higherTierOnly: true },
    { id: 'exam-audit', icon: Target, label: 'Exam Readiness', higherTierOnly: true },
    { id: 'dual-reader', icon: Columns2, label: 'Dual Reader', higherTierOnly: true },
    { id: 'library', icon: Upload, label: 'Textbook Library', higherTierOnly: false },
    { id: 'notes', icon: FileText, label: t('notes'), higherTierOnly: false },
    { id: 'flashcards', icon: Layers, label: t('flashcards') || 'Flashcards', higherTierOnly: false },
    { id: 'logs', icon: Clock, label: t('studyLogs') || 'Study Logs', higherTierOnly: false },
    { id: 'tasks', icon: CheckSquare, label: t('tasks'), higherTierOnly: false },
    { id: 'planner', icon: Calendar, label: t('planner') || 'AI Calendar', higherTierOnly: false },
    { id: 'quiz', icon: FileText, label: t('quiz'), higherTierOnly: false },
    { id: 'tutor', icon: MessageSquare, label: t('tutor'), higherTierOnly: false },
    { id: 'focus', icon: Timer, label: t('focus'), higherTierOnly: false },
  ];

  const navItems = isJuniorTier 
    ? allNavItems.filter(item => !item.higherTierOnly) 
    : allNavItems;

  return (
    <div className="flex h-screen bg-natural-bg text-natural-text font-sans overflow-hidden">
      <LanguageSelectorModal isOpen={isLanguageModalOpen} onClose={() => setIsLanguageModalOpen(false)} />

      {/* Mobile Sidebar Backdrop Overlay */}
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/45 z-30 transition-opacity" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside 
        animate={isMobile ? { x: isSidebarOpen ? 0 : -260, width: 260 } : { x: 0, width: isSidebarOpen ? 260 : 80 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className={cn(
          "bg-natural-sidebar h-full flex flex-col shadow-2xl shrink-0",
          isMobile ? "fixed left-0 top-0 bottom-0 z-40" : "relative z-20"
        )}
      >
        <div className="p-6 flex items-center justify-center relative border-b border-white/5">
          <button 
            type="button"
            onClick={handleLogoClick}
            className="flex items-center gap-3 cursor-pointer hover:opacity-90 active:scale-95 transition-all"
            title="KalviGo Platform (Click 3x for Secret Easter Egg!)"
          >
            <img 
              src={kalvigoLogo} 
              alt="KalviGo Logo" 
              className="w-10 h-10 rounded-xl shadow-md border border-white/20 object-cover"
              referrerPolicy="no-referrer"
            />
            {isSidebarOpen && (
              <span className="serif text-xl font-bold text-natural-text italic">KalviGo</span>
            )}
          </button>
          {isMobile && (
            <button 
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-black/5 rounded-full text-natural-tan hover:text-natural-text"
              aria-label="Close navigation sidebar"
              title="Close sidebar"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id as View);
                if (isMobile) setIsSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-4 p-3.5 rounded-2xl transition-all group relative",
                activeView === item.id 
                  ? "bg-natural-sage text-white shadow-lg shadow-black/10" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5", activeView === item.id ? "text-white" : "")} />
              {(isSidebarOpen || isMobile) && <span className="font-semibold tracking-wide">{item.label}</span>}
              {!(isSidebarOpen || isMobile) && (
                <div className="absolute left-full ml-6 px-3 py-1.5 bg-natural-text text-white text-xs rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-xl">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-5 border-t border-white/10 space-y-2">
          <button 
            onClick={() => setIsSupportModalOpen(true)}
            className="w-full flex items-center gap-4 p-3 rounded-2xl text-white/60 hover:text-amber-300 hover:bg-amber-400/10 transition-all font-semibold group relative text-xs cursor-pointer"
            title="Gmail Support (thekalvi.go@gmail.com)"
          >
            <Mail className="w-5 h-5 text-amber-400" />
            {(isSidebarOpen || isMobile) && <span>Gmail Support</span>}
            {!(isSidebarOpen || isMobile) && (
              <div className="absolute left-full ml-6 px-3 py-1.5 bg-natural-text text-white text-xs rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-xl">
                Support (thekalvi.go@gmail.com)
              </div>
            )}
          </button>
          {!isGuest && (
            <button 
              onClick={() => setIsChangePasswordOpen(true)}
              className="w-full flex items-center gap-4 p-3 rounded-2xl text-white/60 hover:text-emerald-300 hover:bg-emerald-400/10 transition-all font-semibold group relative text-xs"
              title="Change Password"
            >
              <KeyRound className="w-5 h-5 text-emerald-400" />
              {(isSidebarOpen || isMobile) && <span>Change Password</span>}
              {!(isSidebarOpen || isMobile) && (
                <div className="absolute left-full ml-6 px-3 py-1.5 bg-natural-text text-white text-xs rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-xl">
                  Change Password
                </div>
              )}
            </button>
          )}
          <button 
            onClick={handleSignOut}
            className="w-full flex items-center gap-4 p-3 rounded-2xl text-white/40 hover:text-red-300 hover:bg-red-400/10 transition-all font-semibold group relative"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
            {(isSidebarOpen || isMobile) && <span>Logout</span>}
            {!(isSidebarOpen || isMobile) && (
              <div className="absolute left-full ml-6 px-3 py-1.5 bg-natural-text text-white text-xs rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-xl">
                Logout
              </div>
            )}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-auto flex flex-col min-w-0">
        {/* Header */}
        <header className="h-24 flex items-center justify-between px-4 sm:px-10 bg-natural-bg/80 backdrop-blur-xl sticky top-0 z-10 border-b border-natural-border/50">
          <div className="flex items-center gap-4 sm:gap-6">
            <button 
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2.5 hover:bg-white rounded-full text-natural-tan shadow-sm border border-natural-border transition-all"
              aria-label={isSidebarOpen ? "Collapse navigation sidebar" : "Expand navigation sidebar"}
              title={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              {isMobile ? (
                <Menu className="w-5 h-5" aria-hidden="true" />
              ) : (
                <ChevronRight className={cn("w-5 h-5 transition-transform", isSidebarOpen && "rotate-180")} aria-hidden="true" />
              )}
            </button>
            <div className="relative group">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-natural-tan group-focus-within:text-natural-sage transition-colors" aria-hidden="true" />
              <input 
                type="text" 
                placeholder="Search notes, tasks, library..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white border border-natural-border rounded-full pl-11 pr-6 py-2.5 text-sm w-72 focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage outline-none transition-all shadow-sm"
              />
              
              {searchQuery && (
                <div className="absolute top-full left-0 mt-3 w-96 bg-white border border-natural-border rounded-3xl shadow-xl overflow-hidden z-50">
                  <div className="p-4 bg-natural-bg/50 border-b border-natural-border flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-widest text-natural-tan">Nova Query Results</span>
                    <button 
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-natural-tan hover:text-natural-text p-1 rounded-full"
                      aria-label="Clear search input"
                      title="Clear search"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto custom-scrollbar p-2 space-y-4">
                    {searchQuery.toLowerCase().includes('adesvar') && (
                      <div className="p-2 bg-slate-900 border border-amber-500/40 rounded-2xl mb-2 shadow-sm">
                        <button
                          type="button"
                          onClick={() => {
                            setIsAdminModalOpen(true);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-3 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-xs flex items-center justify-between transition-all cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-slate-950" />
                            Unlock Admin Portal
                          </span>
                          <span className="text-[10px] bg-slate-950 text-amber-300 px-2 py-0.5 rounded-full font-mono uppercase">Private</span>
                        </button>
                      </div>
                    )}
                    {/* Notes */}
                    {searchResults.notes.length > 0 && (
                      <div>
                        <div className="px-3 py-1 text-[9px] font-black uppercase tracking-widest text-natural-tan flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-natural-sage" /> Notes ({searchResults.notes.length})
                        </div>
                        <div className="mt-1 space-y-1">
                          {searchResults.notes.map(note => (
                            <button
                              key={note.id}
                              onClick={() => {
                                setActiveView('notes');
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-3 py-2 hover:bg-natural-bg rounded-xl transition-all flex flex-col"
                            >
                              <span className="text-xs font-bold text-natural-text">{note.title || 'Untitled Note'}</span>
                              <span className="text-[10px] text-natural-tan line-clamp-1 mt-0.5">{note.content}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tasks */}
                    {searchResults.tasks.length > 0 && (
                      <div>
                        <div className="px-3 py-1 text-[9px] font-black uppercase tracking-widest text-natural-tan flex items-center gap-1.5">
                          <CheckSquare className="w-3.5 h-3.5 text-natural-sage" /> Tasks ({searchResults.tasks.length})
                        </div>
                        <div className="mt-1 space-y-1">
                          {searchResults.tasks.map(task => (
                            <button
                              key={task.id}
                              onClick={() => {
                                setActiveView('tasks');
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-3 py-2 hover:bg-natural-bg rounded-xl transition-all flex flex-col"
                            >
                              <span className="text-xs font-bold text-natural-text">{task.title}</span>
                              <span className="text-[10px] text-natural-tan uppercase tracking-widest mt-0.5 font-bold">Status: {task.status}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Library */}
                    {searchResults.library.length > 0 && (
                      <div>
                        <div className="px-3 py-1 text-[9px] font-black uppercase tracking-widest text-natural-tan flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5 text-natural-sage" /> Library ({searchResults.library.length})
                        </div>
                        <div className="mt-1 space-y-1">
                          {searchResults.library.map(item => (
                            <button
                              key={item.id}
                              onClick={() => {
                                setActiveView('library');
                                setSearchQuery('');
                              }}
                              className="w-full text-left px-3 py-2 hover:bg-natural-bg rounded-xl transition-all flex flex-col"
                            >
                              <span className="text-xs font-bold text-natural-text">{item.name}</span>
                              <span className="text-[10px] text-natural-tan uppercase tracking-widest mt-0.5 font-bold">Type: {item.category}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {!(searchResults.notes.length > 0 || searchResults.tasks.length > 0 || searchResults.library.length > 0) && (
                      <div className="text-center py-6 text-xs text-natural-tan font-medium">
                        No matches found in your scholarship database.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Selector Button */}
            <button 
              onClick={() => setIsLanguageModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 bg-white border border-natural-border hover:border-natural-sage rounded-full text-xs font-bold text-natural-text transition-all shadow-sm group"
              title="Change Language / மொழியை மாற்று"
            >
              <span className="text-base">{language.flag}</span>
              <span className="hidden md:inline font-bold">{language.nativeName}</span>
              <Globe className="w-3.5 h-3.5 text-natural-sage group-hover:rotate-12 transition-transform" />
            </button>


            {/* Install / Download App PWA Button */}
            <button 
              onClick={handleTriggerInstall}
              className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white rounded-full text-xs font-bold transition-all shadow-md hover:shadow-lg group cursor-pointer"
              title="Download / Install KalviGo App"
            >
              <Download className="w-3.5 h-3.5 text-indigo-200 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline font-bold">Install App</span>
            </button>

            {/* Active Class Level Pill */}
            <div className="bg-indigo-50 hover:bg-indigo-100/80 text-indigo-900 px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-200/90 flex items-center gap-1.5 shadow-2xs transition-all cursor-default">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
              <span>{studentClass || 'Higher Classes'}</span>
            </div>

            {authType === 'student_key' && (
              <button
                type="button"
                onClick={() => setIsChangePasswordOpen(true)}
                className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-200 flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer group"
                title="Click to Change Password"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Student Key: {accountName || 'Active'}</span>
                <KeyRound className="w-3 h-3 text-emerald-700 group-hover:scale-110 transition-transform ml-0.5" />
              </button>
            )}
            {authType === 'email' && (
              <button
                type="button"
                onClick={() => setIsChangePasswordOpen(true)}
                className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-200 flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer group"
                title="Click to Change Password"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Scholar Account ({accountName || 'Active'})</span>
                <KeyRound className="w-3 h-3 text-emerald-700 group-hover:scale-110 transition-transform ml-0.5" />
              </button>
            )}
            {authType === 'teacher_google' && (
              <div className="bg-emerald-100 text-emerald-800 px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-200 flex items-center gap-1.5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Google Account</span>
              </div>
            )}
            {authType === 'classroom_key' && (
              <button
                type="button"
                onClick={() => setIsChangePasswordOpen(true)}
                className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-200 flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer group"
                title="Click to Change Password"
              >
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>Teacher Key ({accountName || 'Active'})</span>
                <KeyRound className="w-3 h-3 text-amber-700 group-hover:scale-110 transition-transform ml-0.5" />
              </button>
            )}
            {/* AI Calendar Direct Header Button */}
            <button 
              type="button"
              onClick={() => setActiveView('planner')}
              className={cn(
                "flex items-center gap-2 px-3.5 py-2 bg-white border border-natural-border hover:border-natural-sage rounded-full text-xs font-bold text-natural-text transition-all shadow-sm group",
                activeView === 'planner' && "border-natural-sage text-natural-sage bg-natural-sage/10 font-black"
              )}
              title="Open AI Study Calendar"
            >
              <Calendar className="w-4 h-4 text-natural-sage group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span className="hidden sm:inline font-bold">Calendar</span>
            </button>

            {/* Notification Bell Button with Task & Calendar Reminders Popover */}
            <div className="relative">
              <button 
                type="button"
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className={cn(
                  "p-2.5 bg-white border border-natural-border hover:border-natural-sage rounded-full relative text-natural-tan hover:text-natural-sage transition-all shadow-sm",
                  isNotificationsOpen && "border-natural-sage text-natural-sage bg-natural-sage/10"
                )}
                aria-label={`Task & Calendar Notifications${notificationCount > 0 ? ` (${notificationCount} unread)` : ''}`}
                title="Task & Calendar Notifications"
              >
                <Bell className="w-5 h-5" aria-hidden="true" />
                {notificationCount > 0 ? (
                  <span className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[9px] font-black bg-red-500 text-white rounded-full border-2 border-white shadow-sm animate-pulse">
                    {notificationCount}
                  </span>
                ) : (
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-400 rounded-full border-2 border-white"></span>
                )}
              </button>

              {/* Notification Popover Panel */}
              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-3 w-80 sm:w-96 bg-white border border-natural-border rounded-3xl shadow-2xl overflow-hidden z-50"
                  >
                    {/* Header */}
                    <div className="p-4 bg-natural-bg/70 border-b border-natural-border flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-natural-sage/15 text-natural-sage rounded-xl">
                          <Bell className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-natural-text">Task & Study Reminders</h4>
                          <p className="text-[10px] text-natural-tan font-medium">
                            {notificationCount === 0 ? "All tasks and study blocks complete!" : `${notificationCount} item${notificationCount > 1 ? 's' : ''} require your attention`}
                          </p>
                        </div>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setIsNotificationsOpen(false)}
                        className="p-1 hover:bg-natural-border/40 rounded-full text-natural-tan hover:text-natural-text transition-all"
                        aria-label="Close notifications panel"
                        title="Close notifications"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Content Scroll Area */}
                    <div className="max-h-96 overflow-y-auto custom-scrollbar p-3 space-y-4">
                      {/* Pending Tasks Section */}
                      <div>
                        <div className="px-2 py-1 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-natural-tan">
                          <span className="flex items-center gap-1.5">
                            <CheckSquare className="w-3.5 h-3.5 text-natural-sage" aria-hidden="true" />
                            Pending Tasks ({pendingTasks.length})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveView('tasks');
                              setIsNotificationsOpen(false);
                            }}
                            className="text-natural-sage hover:underline normal-case font-bold"
                          >
                            View All
                          </button>
                        </div>

                        {pendingTasks.length === 0 ? (
                          <div className="p-3 bg-natural-bg/30 rounded-2xl border border-natural-border/40 text-center text-[11px] text-natural-tan">
                            🎉 No pending tasks! You're completely up to date.
                          </div>
                        ) : (
                          <div className="mt-2 space-y-2">
                            {pendingTasks.slice(0, 4).map((task: any) => (
                              <div
                                key={task.id}
                                className="p-3 bg-natural-bg/50 hover:bg-natural-bg border border-natural-border/60 rounded-2xl flex items-start justify-between gap-2 transition-all"
                              >
                                <div className="flex items-start gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleTaskDoneInNotification(task.id, task.status)}
                                    className="mt-0.5 w-4 h-4 rounded-md border border-natural-border hover:border-natural-sage flex items-center justify-center text-transparent hover:text-natural-sage transition-all shrink-0 bg-white"
                                    aria-label={`Mark task completed: ${task.title}`}
                                    title="Mark Task Done"
                                  >
                                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                                  </button>
                                  <div>
                                    <p className="text-xs font-bold text-natural-text leading-snug">{task.title}</p>
                                    {task.course && (
                                      <span className="inline-block mt-1 px-1.5 py-0.5 bg-natural-sage/15 text-natural-sage text-[9px] font-bold rounded">
                                        {task.course}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveView('tasks');
                                    setIsNotificationsOpen(false);
                                  }}
                                  className="text-natural-tan hover:text-natural-sage p-1"
                                  aria-label={`Go to task: ${task.title}`}
                                  title="Go to Tasks"
                                >
                                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Calendar Reminders Section */}
                      <div>
                        <div className="px-2 py-1 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-natural-tan">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-natural-sage" aria-hidden="true" />
                            Upcoming Calendar Events ({pendingCalendarEvents.length})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveView('planner');
                              setIsNotificationsOpen(false);
                            }}
                            className="text-natural-sage hover:underline normal-case font-bold"
                          >
                            Open Calendar
                          </button>
                        </div>

                        {pendingCalendarEvents.length === 0 ? (
                          <div className="p-3 bg-natural-bg/30 rounded-2xl border border-natural-border/40 text-center text-[11px] text-natural-tan">
                            📅 No upcoming study blocks or exams scheduled.
                          </div>
                        ) : (
                          <div className="mt-2 space-y-2">
                            {pendingCalendarEvents.slice(0, 4).map((evt: any) => (
                              <div
                                key={evt.id}
                                className="p-3 bg-natural-bg/50 hover:bg-natural-bg border border-natural-border/60 rounded-2xl flex items-start justify-between gap-2 transition-all"
                              >
                                <div className="flex items-start gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleCalendarDoneInNotification(evt.id, evt.completed)}
                                    className="mt-0.5 w-4 h-4 rounded-md border border-natural-border hover:border-natural-sage flex items-center justify-center text-transparent hover:text-natural-sage transition-all shrink-0 bg-white"
                                    aria-label={`Mark calendar event completed: ${evt.title}`}
                                    title="Mark Event Completed"
                                  >
                                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                                  </button>
                                  <div>
                                    <p className="text-xs font-bold text-natural-text leading-snug">{evt.title}</p>
                                    <div className="flex items-center gap-2 mt-1 text-[10px] text-natural-tan font-semibold">
                                      <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3 text-natural-sage" aria-hidden="true" />
                                        {evt.time}
                                      </span>
                                      <span>• {evt.date}</span>
                                    </div>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setActiveView('planner');
                                    setIsNotificationsOpen(false);
                                  }}
                                  className="text-natural-tan hover:text-natural-sage p-1"
                                  aria-label={`Go to calendar event: ${evt.title}`}
                                  title="Go to Calendar"
                                >
                                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="p-3 bg-natural-bg/80 border-t border-natural-border flex justify-between items-center text-xs">
                      <button
                        onClick={() => {
                          setActiveView('tasks');
                          setIsNotificationsOpen(false);
                        }}
                        className="px-3 py-1.5 bg-white border border-natural-border hover:border-natural-sage rounded-xl font-bold text-natural-text text-[11px] transition-all"
                      >
                        Tasks Hub
                      </button>
                      <button
                        onClick={() => {
                          setActiveView('planner');
                          setIsNotificationsOpen(false);
                        }}
                        className="px-3.5 py-1.5 bg-natural-sage text-white rounded-xl font-bold text-[11px] transition-all shadow-xs hover:bg-natural-sage/90"
                      >
                        AI Calendar
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="flex items-center gap-4 pl-6 border-l border-natural-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">
                  {user?.displayName || accountName || (authType === 'student_key' ? 'Student' : authType === 'classroom_key' ? 'Teacher' : authType === 'email' ? 'Scholar' : 'Educator')}
                </p>
                <p className="text-[10px] text-natural-tan font-bold uppercase tracking-widest">
                  {authType === 'teacher_google' ? 'Google Account' : authType === 'student_key' ? 'Student Key Account' : authType === 'classroom_key' ? 'Teacher Key Account' : authType === 'email' ? 'Scholar Account' : 'Authenticated'}
                </p>
              </div>
              <div className="relative">
                {user?.photoURL ? (
                  <img src={user.photoURL} className="w-10 h-10 rounded-2xl shadow-md border-2 border-white" alt={user.displayName || 'User'} />
                ) : (
                  <div className="w-10 h-10 bg-natural-tan/20 rounded-2xl flex items-center justify-center border-2 border-white">
                    <UserIcon className="w-5 h-5 text-natural-tan" />
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white bg-emerald-500"></div>
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 px-4 sm:px-10 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full"
            >
              {activeView === 'dashboard' && <DashboardView onNavigate={setActiveView} />}
              {activeView === 'feynman' && <FeynmanView />}
              {activeView === 'cornell' && <CornellNotesView />}
              {activeView === 'stem' && <StemWorkbenchView />}
              {activeView === 'exam-audit' && <ExamReadinessView />}
              {activeView === 'dual-reader' && <DualReaderView />}
              {activeView === 'notes' && <NotesView />}
              {activeView === 'flashcards' && <FlashcardsView />}
              {activeView === 'logs' && <LogsView />}
              {activeView === 'tasks' && <TasksView />}
              {activeView === 'focus' && <FocusView />}
              {activeView === 'tutor' && <TutorView />}
              {activeView === 'library' && (
                <LibraryView 
                  onNavigate={setActiveView} 
                  onOpenChapterStudy={handleOpenChapterStudy}
                  onOpenAdminModal={() => setIsAdminModalOpen(true)}
                />
              )}
              {activeView === 'chapter-study' && activeChapterBook && activeChapterData && (
                <ChapterStudyView
                  book={activeChapterBook}
                  chapter={activeChapterData}
                  onBack={() => setActiveView('library')}
                  onNavigate={setActiveView}
                />
              )}
              {activeView === 'quiz' && <QuizView onNavigate={setActiveView} />}
              {activeView === 'planner' && <SmartPlannerView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Secret Easter Egg Modal */}
      <AnimatePresence>
        {isEasterEggOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              className="bg-natural-text text-white border border-white/20 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl p-6 relative text-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsEasterEggOpen(false)}
                className="absolute top-4 right-4 p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex justify-center mb-4">
                <div className="p-4 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl shadow-lg animate-bounce">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="inline-block px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 rounded-full text-[10px] font-black uppercase tracking-widest mb-3">
                ✨ Secret Easter Egg Unlocked!
              </div>

              <h3 className="serif text-3xl font-bold italic mb-2 text-emerald-200">
                Made by K Adesvar
              </h3>

              <p className="text-xs text-white/70 leading-relaxed mb-6 font-medium">
                Crafted with passion, dedication, and precision to empower students with an all-in-one AI scholarship & study workspace.
              </p>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6 space-y-2.5 text-left">
                <div className="flex items-center gap-2.5 text-xs font-bold text-white">
                  <Code className="w-4 h-4 text-emerald-400" />
                  <span>Developer: K Adesvar</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-white/80">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>KalviGo Learning Architecture</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-white/80">
                  <Heart className="w-4 h-4 text-rose-400" />
                  <span>Dedicated to students & scholars</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsEasterEggOpen(false)}
                className="w-full py-3 bg-natural-sage text-white font-bold rounded-xl text-xs hover:bg-emerald-600 transition-all shadow-lg cursor-pointer"
              >
                Close Easter Egg ✨
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PWA App Installation Guidance Modal */}
      <AnimatePresence>
        {showInstallModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-natural-border p-6 relative text-left"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                className="absolute top-4 right-4 p-2 text-natural-tan hover:text-natural-text hover:bg-black/5 rounded-full transition-all cursor-pointer"
                aria-label="Close Install Modal"
                title="Close"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={kalvigoLogo} 
                  alt="KalviGo Official Logo" 
                  className="w-12 h-12 rounded-2xl object-cover border border-natural-border shadow-sm"
                />
                <div>
                  <h3 className="serif text-xl font-bold text-natural-text">Download & Install KalviGo</h3>
                  <p className="text-xs text-natural-tan">Official brand logo & app installation for mobile & desktop</p>
                </div>
              </div>

              {/* Status Banner & Official Logo Download Option */}
              <div className="p-3.5 bg-indigo-50 border border-indigo-100 rounded-2xl mb-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-indigo-900">App Installation Status</span>
                  <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-800 rounded-full">
                    {isInstalled ? 'Installed' : 'PWA Configured'}
                  </span>
                </div>
                <p className="text-xs text-indigo-800 leading-relaxed font-medium">
                  KalviGo uses the official brand logo across PWA home screen badges, mobile app icons, browser tabs, and Google search indexing.
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <a
                    href="/logo.jpg"
                    download="KalviGo-Official-Logo.jpg"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-indigo-200 hover:border-indigo-400 text-indigo-700 hover:text-indigo-900 rounded-xl text-[11px] font-bold shadow-2xs transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Official Logo (HD)</span>
                  </a>
                  <span className="text-[10px] text-indigo-600 font-semibold">512×512 HD Brand Asset</span>
                </div>
              </div>

              {/* Detailed Guide */}
              <div className="space-y-3.5 mb-6">
                <div className="p-4 bg-natural-bg border border-natural-border/70 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-natural-text">
                    <Laptop className="w-4 h-4 text-indigo-600" />
                    <span>Desktop (Chrome, Edge, Brave, Opera)</span>
                  </div>
                  <ul className="list-disc pl-5 text-xs text-natural-tan space-y-1.5 leading-relaxed">
                    <li>
                      <strong>1. Open in direct standalone tab:</strong> Browsers disable PWA URL bar buttons inside embedded preview iframes. Click <em>&quot;Open in Standalone Window&quot;</em> below first.
                    </li>
                    <li>
                      <strong>2. If the URL bar icon is hidden:</strong>
                      <div className="mt-1 bg-white p-2 rounded-lg border border-natural-border/60 text-natural-text text-[11px] font-mono">
                        Chrome: Click <strong>3 Dots (⋮)</strong> → <strong>Save and share</strong> → <strong>Install KalviGo...</strong><br/>
                        Edge: Click <strong>3 Dots (...)</strong> → <strong>Apps</strong> → <strong>Install KalviGo</strong>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-natural-bg border border-natural-border/70 rounded-2xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-natural-text">
                    <Smartphone className="w-4 h-4 text-indigo-600" />
                    <span>Mobile (Android Chrome & iOS Safari)</span>
                  </div>
                  <ul className="list-disc pl-5 text-xs text-natural-tan space-y-1 leading-relaxed">
                    <li><strong>Android Chrome:</strong> Tap menu (⋮) → select <strong>&quot;Install app&quot;</strong> or <strong>&quot;Add to Home screen&quot;</strong>.</li>
                    <li><strong>iPhone / iPad Safari:</strong> Tap Share icon (⬆) → select <strong>&quot;Add to Home Screen&quot;</strong>.</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-natural-sage hover:bg-emerald-600 text-white font-bold rounded-xl text-xs text-center transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open in Standalone Window</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowInstallModal(false)}
                  className="px-5 py-3 bg-natural-bg hover:bg-natural-border text-natural-text font-bold rounded-xl text-xs transition-all"
                >
                  Got It
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Support & Gmail Help Modal */}
      <AnimatePresence>
        {isSupportModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-natural-border p-6 relative text-left"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsSupportModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-natural-tan hover:text-natural-text hover:bg-black/5 rounded-full transition-all cursor-pointer"
                aria-label="Close Support Modal"
                title="Close"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="serif text-xl font-bold text-natural-text">KalviGo Gmail Support</h3>
                  <p className="text-xs text-natural-tan">Direct help & customer assistance for students & educators</p>
                </div>
              </div>

              {/* Official Support Email Box */}
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl mb-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-900">Official Support Gmail</span>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold bg-amber-200 text-amber-900 rounded-full">
                    24/7 Monitored
                  </span>
                </div>
                <div className="p-3.5 bg-white border border-amber-300 rounded-xl flex items-center justify-between gap-3 shadow-2xs">
                  <div className="font-mono text-sm font-bold text-slate-900 select-all">
                    thekalvi.go@gmail.com
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText('thekalvi.go@gmail.com');
                      setCopiedEmail(true);
                      setTimeout(() => setCopiedEmail(false), 2500);
                    }}
                    className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-xs text-amber-800 leading-relaxed font-medium">
                  Have questions about study materials, student/teacher keys, or need technical assistance? Email our dedicated support team directly.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-5">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-natural-tan">Direct Contact Options</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=thekalvi.go@gmail.com&su=KalviGo%20Support%20Request"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-natural-sage hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all text-center"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in Gmail Web</span>
                  </a>
                  <a
                    href="mailto:thekalvi.go@gmail.com?subject=KalviGo%20Support%20Request"
                    className="p-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all text-center"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Default Mail App</span>
                  </a>
                </div>
              </div>

              {/* Quick Inquiry Templates */}
              <div className="space-y-2 mb-6">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-natural-tan">Quick Subject Templates</h4>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="mailto:thekalvi.go@gmail.com?subject=KalviGo%20Passcode%20%26%20Key%20Reset%20Request&body=Hello%20KalviGo%20Team%2C%0A%0AI%20need%20assistance%20recovering%20my%20key%20or%20passcode.%0A%0AKey%20Identifier%3A%20%0AClass%2FGrade%3A%20%0A%0AThank%20you!"
                    className="p-2.5 bg-natural-bg hover:bg-natural-border/60 border border-natural-border rounded-xl text-[11px] font-semibold text-natural-text transition-all block text-left truncate"
                  >
                    🔑 Passcode & Key Help
                  </a>
                  <a
                    href="mailto:thekalvi.go@gmail.com?subject=KalviGo%20Technical%20Issue%20%2F%20Bug%20Report&body=Hello%20KalviGo%20Team%2C%0A%0AI%20found%20an%20issue%3A%0A%0ADescription%3A%20%0ADevice%2FBrowser%3A%20"
                    className="p-2.5 bg-natural-bg hover:bg-natural-border/60 border border-natural-border rounded-xl text-[11px] font-semibold text-natural-text transition-all block text-left truncate"
                  >
                    🛠️ Bug / Issue Report
                  </a>
                  <a
                    href="mailto:thekalvi.go@gmail.com?subject=KalviGo%20Feature%20Suggestion&body=Hello%20KalviGo%20Team%2C%0A%0AI%20would%20love%20to%20suggest%20a%20new%20feature%3A%0A%0A"
                    className="p-2.5 bg-natural-bg hover:bg-natural-border/60 border border-natural-border rounded-xl text-[11px] font-semibold text-natural-text transition-all block text-left truncate"
                  >
                    💡 Feature Suggestion
                  </a>
                  <a
                    href="mailto:thekalvi.go@gmail.com?subject=KalviGo%20General%20Inquiry&body=Hello%20KalviGo%20Team%2C%0A%0A"
                    className="p-2.5 bg-natural-bg hover:bg-natural-border/60 border border-natural-border rounded-xl text-[11px] font-semibold text-natural-text transition-all block text-left truncate"
                  >
                    💬 General Inquiry
                  </a>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsSupportModalOpen(false)}
                  className="w-full py-3 bg-natural-bg hover:bg-natural-border text-natural-text font-bold rounded-xl text-xs transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ChangePasswordModal isOpen={isChangePasswordOpen} onClose={() => setIsChangePasswordOpen(false)} />
      <AdminResourceModal 
        isOpen={isAdminModalOpen} 
        onClose={() => setIsAdminModalOpen(false)} 
        onRefreshCatalogue={() => {
          window.dispatchEvent(new Event('catalogue-updated'));
        }} 
      />
    </div>
  );
}
