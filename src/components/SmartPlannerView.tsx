import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Calendar, 
  BookOpen, 
  Upload, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  Clock, 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft,
  Check, 
  X, 
  Loader2, 
  Info, 
  Award, 
  FileText,
  Bookmark,
  CheckSquare,
  HelpCircle,
  Plus,
  Trash2,
  File,
  Paperclip,
  CheckCircle2,
  Tag,
  AlertCircle,
  Filter,
  Layers,
  RefreshCw
} from 'lucide-react';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  updateDoc,
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { cn, safeFetchJSON } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

export interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "09:00 AM - 10:30 AM"
  title: string;
  category: 'Study Session' | 'Exam' | 'Assignment' | 'Revision' | 'Quiz';
  priority: 'High' | 'Medium' | 'Low';
  description: string;
  completed?: boolean;
  userId?: string;
  createdAt?: any;
}

interface Module {
  id: string;
  title: string;
  duration: string;
  topics: string[];
  goals: string[];
  readingSummary: string;
  moduleMaterial: string;
  completed?: boolean;
  bestScore?: number;
}

interface StudyPlan {
  id?: string;
  courseName: string;
  overview: string;
  modules: Module[];
  duration: string;
  createdAt: any;
  userId: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer' | 'multi-select';
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

interface ActiveQuiz {
  moduleIndex: number;
  title: string;
  questions: QuizQuestion[];
  instructions: string;
}

export default function SmartPlannerView() {
  const { user, isGuest } = useAuth();
  const { t, language } = useLanguage();

  // Top Tab state: 'calendar' | 'plans'
  const [topTab, setTopTab] = useState<'calendar' | 'plans'>('calendar');
  
  // App views for Study Plans: 'home' | 'active_plan'
  const [viewState, setViewState] = useState<'home' | 'active_plan'>('home');
  const [plans, setPlans] = useState<StudyPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<StudyPlan | null>(null);
  const [libraryItems, setLibraryItems] = useState<any[]>([]);

  // AI Calendar States
  const todayStr = new Date().toISOString().split('T')[0];
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  
  // Calendar Modals
  const [isAICalendarModalOpen, setIsAICalendarModalOpen] = useState(false);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);

  // AI Calendar Form States
  const [aiCourses, setAiCourses] = useState('');
  const [aiExamDates, setAiExamDates] = useState('');
  const [aiDailyHours, setAiDailyHours] = useState('2 Hours / Day');
  const [aiStartDate, setAiStartDate] = useState(todayStr);
  const [aiCustomGoals, setAiCustomGoals] = useState('');
  const [isGeneratingCalendar, setIsGeneratingCalendar] = useState(false);

  // Manual Event Form States
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState(todayStr);
  const [eventTime, setEventTime] = useState('09:00 AM - 10:30 AM');
  const [eventCategory, setEventCategory] = useState<'Study Session' | 'Exam' | 'Assignment' | 'Revision' | 'Quiz'>('Study Session');
  const [eventPriority, setEventPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [eventDescription, setEventDescription] = useState('');

  // Generation Form State
  const [courseName, setCourseName] = useState('');
  const [duration, setDuration] = useState('4 Weeks');
  const [syllabusInput, setSyllabusInput] = useState('');
  const [materialInput, setMaterialInput] = useState('');

  // File Upload States (Syllabus) - Any Format Support
  const [syllabusFileName, setSyllabusFileName] = useState('');
  const [syllabusFileData, setSyllabusFileData] = useState('');
  const [syllabusFileMime, setSyllabusFileMime] = useState('');
  const [syllabusFileSize, setSyllabusFileSize] = useState('');
  const [isReadingSyllabusFile, setIsReadingSyllabusFile] = useState(false);

  // File Upload States (Material) - Any Format Support
  const [materialFileName, setMaterialFileName] = useState('');
  const [materialFileData, setMaterialFileData] = useState('');
  const [materialFileMime, setMaterialFileMime] = useState('');
  const [materialFileSize, setMaterialFileSize] = useState('');
  const [isReadingMaterialFile, setIsReadingMaterialFile] = useState(false);
  
  // Library picker modals
  const [syllabusLibModal, setSyllabusLibModal] = useState(false);
  const [materialLibModal, setMaterialLibModal] = useState(false);

  // States for generation loaders
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [genStep, setGenStep] = useState(0);
  const [error, setError] = useState('');

  // Expandable study sheets inside the timeline
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(null);

  // Inline Quiz States
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuiz | null>(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotalPoints, setQuizTotalPoints] = useState(0);
  const [gradedQuestions, setGradedQuestions] = useState<Record<string, { score: number; feedback: string }>>({});
  const [isGrading, setIsGrading] = useState(false);

  // Load plans, library & calendar events
  useEffect(() => {
    if (isGuest) {
      const savedPlans = localStorage.getItem('nexus_study_plans');
      if (savedPlans) {
        setPlans(JSON.parse(savedPlans));
      }
      const savedLib = localStorage.getItem('nexus_library');
      if (savedLib) {
        setLibraryItems(JSON.parse(savedLib));
      }
      const savedCalendar = localStorage.getItem('nexus_calendar_events');
      if (savedCalendar) {
        setCalendarEvents(JSON.parse(savedCalendar));
      } else {
        setCalendarEvents([]);
      }
    } else if (user) {
      // Sync study plans
      const plansQuery = query(
        collection(db, 'study_plans'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const unsubPlans = onSnapshot(plansQuery, (snapshot) => {
        setPlans(snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as StudyPlan)));
      });

      // Sync library items for pickers
      const libQuery = query(
        collection(db, 'library'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const unsubLib = onSnapshot(libQuery, (snapshot) => {
        setLibraryItems(snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })));
      });

      // Sync calendar events
      const calendarQuery = query(
        collection(db, 'calendar_events'),
        where('userId', '==', user.uid),
        orderBy('date', 'asc')
      );
      const unsubCalendar = onSnapshot(calendarQuery, (snapshot) => {
        setCalendarEvents(snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as CalendarEvent)));
      });

      return () => {
        unsubPlans();
        unsubLib();
        unsubCalendar();
      };
    }
  }, [user, isGuest]);

  // Loading stepper simulator
  useEffect(() => {
    if (!isGeneratingPlan) return;
    const steps = [
      "Analyzing course syllabus structures...",
      "Extracting critical milestones & timelines...",
      "Mapping and summarizing aligned learning materials...",
      "Compiling high-yield study sheet modules...",
      "Architecting modular exam questions..."
    ];
    
    setGenStep(0);
    const interval = setInterval(() => {
      setGenStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [isGeneratingPlan]);

  // Handle plan deletion
  const handleDeletePlan = async (e: React.MouseEvent, planId?: string) => {
    e.stopPropagation();
    if (!planId) return;
    if (!window.confirm("Are you sure you want to permanently delete this Smart Study Plan?")) return;

    try {
      if (isGuest) {
        const updated = plans.filter(p => p.id !== planId);
        setPlans(updated);
        localStorage.setItem('nexus_study_plans', JSON.stringify(updated));
        if (selectedPlan?.id === planId) {
          setSelectedPlan(null);
          setViewState('home');
        }
      } else {
        await deleteDoc(doc(db, 'study_plans', planId));
        if (selectedPlan?.id === planId) {
          setSelectedPlan(null);
          setViewState('home');
        }
      }
    } catch (err: any) {
      console.error(err);
      setError("Failed to delete study plan.");
    }
  };

  // Toggle Module Completion Status
  const handleToggleModuleComplete = async (index: number) => {
    if (!selectedPlan) return;
    const updatedModules = [...selectedPlan.modules];
    updatedModules[index].completed = !updatedModules[index].completed;
    
    const updatedPlan = {
      ...selectedPlan,
      modules: updatedModules
    };

    setSelectedPlan(updatedPlan);

    try {
      if (isGuest) {
        const updatedPlans = plans.map(p => p.id === selectedPlan.id ? updatedPlan : p);
        setPlans(updatedPlans);
        localStorage.setItem('nexus_study_plans', JSON.stringify(updatedPlans));
      } else if (selectedPlan.id) {
        await updateDoc(doc(db, 'study_plans', selectedPlan.id), {
          modules: updatedModules
        });
      }
    } catch (err) {
      console.error("Failed to update module completion", err);
    }
  };

  // Format bytes helper
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // Universal file processor for ANY file format (text, pdf, docx, pptx, xlsx, images, audio, etc.)
  const processUploadedFile = async (
    file: File,
    onText: (text: string) => void,
    onFileData: (base64: string, mime: string, name: string, size: string) => void,
    setIsLoading: (loading: boolean) => void
  ) => {
    if (!file) return;
    setIsLoading(true);

    let mime = file.type;
    const ext = file.name.split('.').pop()?.toLowerCase();

    if (!mime || mime === 'application/octet-stream') {
      if (ext === 'pdf') mime = 'application/pdf';
      else if (ext === 'docx') mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      else if (ext === 'doc') mime = 'application/msword';
      else if (ext === 'pptx') mime = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
      else if (ext === 'ppt') mime = 'application/vnd.ms-powerpoint';
      else if (ext === 'xlsx') mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      else if (ext === 'xls') mime = 'application/vnd.ms-excel';
      else if (ext === 'png') mime = 'image/png';
      else if (ext === 'jpg' || ext === 'jpeg') mime = 'image/jpeg';
      else if (ext === 'webp') mime = 'image/webp';
      else if (ext === 'mp3') mime = 'audio/mp3';
      else if (ext === 'wav') mime = 'audio/wav';
      else if (ext === 'm4a') mime = 'audio/m4a';
      else if (ext === 'txt') mime = 'text/plain';
      else if (ext === 'md') mime = 'text/markdown';
      else if (ext === 'csv') mime = 'text/csv';
      else mime = 'application/octet-stream';
    }

    const sizeStr = formatFileSize(file.size);
    const isText = file.type.startsWith('text/') || 
                   /\.(txt|md|json|js|ts|py|csv|html|css|xml|sql|yaml|yml|log|rtf|tex)$/i.test(file.name);

    try {
      if (isText) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result as string || '';
          onText(text);
          onFileData('', mime, file.name, sizeStr);
          setIsLoading(false);
        };
        reader.onerror = () => setIsLoading(false);
        reader.readAsText(file);
      } else {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          const base64 = result.includes(',') ? result.split(',')[1] : result;
          onFileData(base64, mime, file.name, sizeStr);
          setIsLoading(false);
        };
        reader.onerror = () => setIsLoading(false);
        reader.readAsDataURL(file);
      }
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  // Syllabus file reader helper
  const handleSyllabusFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processUploadedFile(
        file,
        (text) => setSyllabusInput(text),
        (base64, mime, name, size) => {
          setSyllabusFileName(name);
          setSyllabusFileData(base64);
          setSyllabusFileMime(mime);
          setSyllabusFileSize(size);
        },
        setIsReadingSyllabusFile
      );
    }
  };

  // Materials file reader helper
  const handleMaterialFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      processUploadedFile(
        file,
        (text) => setMaterialInput(text),
        (base64, mime, name, size) => {
          setMaterialFileName(name);
          setMaterialFileData(base64);
          setMaterialFileMime(mime);
          setMaterialFileSize(size);
        },
        setIsReadingMaterialFile
      );
    }
  };

  const clearSyllabusFile = () => {
    setSyllabusFileName('');
    setSyllabusFileData('');
    setSyllabusFileMime('');
    setSyllabusFileSize('');
  };

  const clearMaterialFile = () => {
    setMaterialFileName('');
    setMaterialFileData('');
    setMaterialFileMime('');
    setMaterialFileSize('');
  };

  // Submit and Generate Plan action
  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!courseName.trim()) {
      setError("Course Name is required.");
      return;
    }
    if (!syllabusInput.trim() && !materialInput.trim() && !syllabusFileData && !materialFileData) {
      setError("Please provide a syllabus or study material (via text or file upload in any format) to build a plan.");
      return;
    }

    setIsGeneratingPlan(true);

    try {
      const planData = await safeFetchJSON('/api/planner/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseName,
          duration,
          syllabus: syllabusInput,
          syllabusFileData: syllabusFileData || undefined,
          syllabusMimeType: syllabusFileMime || undefined,
          material: materialInput,
          materialFileData: materialFileData || undefined,
          materialMimeType: materialFileMime || undefined,
          targetLanguage: language.name
        })
      });
      
      const newPlan: StudyPlan = {
        id: isGuest ? `plan_${Date.now()}` : undefined,
        courseName: planData.courseName || courseName,
        overview: planData.overview || "Structured study path aligned with your learning resources.",
        modules: (planData.modules || []).map((m: any) => ({
          ...m,
          completed: false
        })),
        duration: duration,
        createdAt: isGuest ? new Date().toISOString() : serverTimestamp(),
        userId: user?.uid || 'guest'
      };

      if (isGuest) {
        const updated = [newPlan, ...plans];
        setPlans(updated);
        localStorage.setItem('nexus_study_plans', JSON.stringify(updated));
        setSelectedPlan(newPlan);
      } else {
        const docRef = await addDoc(collection(db, 'study_plans'), newPlan);
        setSelectedPlan({ ...newPlan, id: docRef.id });
      }

      // Reset form states
      setCourseName('');
      setSyllabusInput('');
      setMaterialInput('');
      clearSyllabusFile();
      clearMaterialFile();
      setViewState('active_plan');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred while constructing your smart plan.");
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // Generate interactive practice test for a specific module
  const handleStartPracticeTest = async (moduleIndex: number) => {
    if (!selectedPlan) return;
    const mod = selectedPlan.modules[moduleIndex];
    setError('');
    setIsGeneratingQuiz(true);
    setActiveQuiz(null);
    setShowQuizResults(false);
    setQuizAnswers({});
    setGradedQuestions({});

    try {
      const quizData = await safeFetchJSON('/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          material: mod.moduleMaterial,
          quizType: 'multiple-choice',
          difficulty: 'Scholar',
          count: 5,
          questionTypes: ['multiple-choice', 'true-false', 'short-answer']
        })
      });
      
      setActiveQuiz({
        moduleIndex,
        title: quizData.title || `Practice Test: ${mod.title}`,
        questions: quizData.questions || [],
        instructions: quizData.instructions || "Answer all questions to analyze your mastery of this study module."
      });
    } catch (err: any) {
      console.error(err);
      setError("Failed to construct practice quiz. Please try again.");
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  // Handle quiz answer selection
  const handleAnswerSelect = (questionId: string, answer: string) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  // Submit and grade the interactive test
  const handleSubmitQuiz = async () => {
    if (!activeQuiz) return;
    setIsGrading(true);
    
    let totalScore = 0;
    let totalPossible = 0;
    const evaluations: Record<string, { score: number; feedback: string }> = {};

    try {
      // Grade each question
      for (const question of activeQuiz.questions) {
        totalPossible += question.points;
        const studentAns = quizAnswers[question.id] || '';

        if (question.type === 'short-answer') {
          // Send to server-side AI evaluation
          try {
            const evaluation = await safeFetchJSON('/api/test/grade-essay', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                question: question.question,
                modelAnswer: question.correctAnswer,
                studentAnswer: studentAns,
                points: question.points
              })
            });
            evaluations[question.id] = {
              score: evaluation.score || 0,
              feedback: evaluation.feedback || ""
            };
            totalScore += evaluation.score;
          } catch (e) {
            console.error(e);
            evaluations[question.id] = {
              score: 0,
              feedback: "Error scoring this short answer question."
            };
          }
        } else if (question.type === 'multi-select') {
          // Check for multi-select
          const studentPills = studentAns.split(',').map(s => s.trim().toLowerCase());
          const correctPills = question.correctAnswer.split(',').map(s => s.trim().toLowerCase());
          const isCorrect = studentPills.length === correctPills.length && studentPills.every(p => correctPills.includes(p));
          
          evaluations[question.id] = {
            score: isCorrect ? question.points : 0,
            feedback: isCorrect ? "Excellent, all selected options match perfectly!" : `Incorrect. The correct selections were: ${question.correctAnswer}.`
          };
          if (isCorrect) totalScore += question.points;
        } else {
          // Standard MCQ or TF
          const isCorrect = studentAns.trim().toLowerCase() === question.correctAnswer.trim().toLowerCase();
          evaluations[question.id] = {
            score: isCorrect ? question.points : 0,
            feedback: isCorrect ? "Correct!" : `Incorrect. Correct answer is: ${question.correctAnswer}.`
          };
          if (isCorrect) totalScore += question.points;
        }
      }

      setQuizScore(totalScore);
      setQuizTotalPoints(totalPossible);
      setGradedQuestions(evaluations);
      setShowQuizResults(true);

      // Save best score into the module of this study plan
      if (selectedPlan) {
        const percentage = Math.round((totalScore / totalPossible) * 100);
        const updatedModules = [...selectedPlan.modules];
        const currentBest = updatedModules[activeQuiz.moduleIndex].bestScore || 0;
        
        if (percentage > currentBest) {
          updatedModules[activeQuiz.moduleIndex].bestScore = percentage;
          // Auto-complete module if score is 80% or higher
          if (percentage >= 80) {
            updatedModules[activeQuiz.moduleIndex].completed = true;
          }

          const updatedPlan = {
            ...selectedPlan,
            modules: updatedModules
          };
          setSelectedPlan(updatedPlan);

          if (isGuest) {
            const updatedPlans = plans.map(p => p.id === selectedPlan.id ? updatedPlan : p);
            setPlans(updatedPlans);
            localStorage.setItem('nexus_study_plans', JSON.stringify(updatedPlans));
          } else if (selectedPlan.id) {
            await updateDoc(doc(db, 'study_plans', selectedPlan.id), {
              modules: updatedModules
            });
          }
        }
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while evaluating your answers.");
    } finally {
      setIsGrading(false);
    }
  };

  // Calendar Helper Logic
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const monthName = currentMonth.toLocaleString('default', { month: 'long' });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentMonth(new Date());
    setSelectedDate(todayStr);
  };

  const handleToggleEventComplete = async (eventId: string, currentCompleted?: boolean) => {
    const updated = calendarEvents.map(evt => evt.id === eventId ? { ...evt, completed: !currentCompleted } : evt);
    setCalendarEvents(updated);
    
    if (isGuest) {
      localStorage.setItem('nexus_calendar_events', JSON.stringify(updated));
    } else {
      try {
        await updateDoc(doc(db, 'calendar_events', eventId), {
          completed: !currentCompleted
        });
      } catch (e) {
        console.error("Error updating event completion", e);
      }
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    const updated = calendarEvents.filter(evt => evt.id !== eventId);
    setCalendarEvents(updated);

    if (isGuest) {
      localStorage.setItem('nexus_calendar_events', JSON.stringify(updated));
    } else {
      try {
        await deleteDoc(doc(db, 'calendar_events', eventId));
      } catch (e) {
        console.error("Error deleting event", e);
      }
    }
  };

  const handleAddManualEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim()) return;

    const newEvt: CalendarEvent = {
      id: `evt_${Date.now()}`,
      title: eventTitle.trim(),
      date: eventDate,
      time: eventTime.trim() || '09:00 AM - 10:30 AM',
      category: eventCategory,
      priority: eventPriority,
      description: eventDescription.trim(),
      completed: false
    };

    if (isGuest) {
      const updated = [...calendarEvents, newEvt];
      setCalendarEvents(updated);
      localStorage.setItem('nexus_calendar_events', JSON.stringify(updated));
    } else if (user) {
      try {
        const docRef = await addDoc(collection(db, 'calendar_events'), {
          ...newEvt,
          userId: user.uid,
          createdAt: serverTimestamp()
        });
        newEvt.id = docRef.id;
      } catch (e) {
        console.error("Error adding event to Firestore", e);
      }
    }

    setEventTitle('');
    setEventDescription('');
    setIsAddEventModalOpen(false);
  };

  const handleGenerateAICalendar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiCourses.trim() && !aiCustomGoals.trim()) return;

    setIsGeneratingCalendar(true);
    setError('');

    try {
      const calendarData = await safeFetchJSON('/api/calendar/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courses: aiCourses,
          examDates: aiExamDates,
          dailyStudyHours: aiDailyHours,
          startDate: aiStartDate,
          customGoals: aiCustomGoals,
          targetLanguage: language
        })
      });

      const generatedEvents: CalendarEvent[] = (calendarData.events || []).map((eItem: any) => ({
        id: eItem.id || `ai_evt_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        date: eItem.date,
        time: eItem.time || '09:00 AM - 10:30 AM',
        title: eItem.title,
        category: eItem.category || 'Study Session',
        priority: eItem.priority || 'Medium',
        description: eItem.description || '',
        completed: false
      }));

      if (isGuest) {
        const merged = [...calendarEvents, ...generatedEvents];
        setCalendarEvents(merged);
        localStorage.setItem('nexus_calendar_events', JSON.stringify(merged));
      } else if (user) {
        for (const evt of generatedEvents) {
          await addDoc(collection(db, 'calendar_events'), {
            ...evt,
            userId: user.uid,
            createdAt: serverTimestamp()
          });
        }
      }

      setIsAICalendarModalOpen(false);
      setAiCourses('');
      setAiExamDates('');
      setAiCustomGoals('');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error generating AI schedule.');
    } finally {
      setIsGeneratingCalendar(false);
    }
  };

  const stepsList = [
    "Analyzing course syllabus structures...",
    "Extracting critical milestones & timelines...",
    "Mapping and summarizing aligned learning materials...",
    "Compiling high-yield study sheet modules...",
    "Architecting modular exam questions..."
  ];

  return (
    <div className="h-full flex flex-col max-w-6xl mx-auto relative pb-12">
      <header className="mb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h2 className="serif text-5xl font-medium italic">Smart Planner & AI Calendar</h2>
          <p className="text-natural-tan font-semibold mt-2">
            Schedule AI-driven study sessions, exam countdowns, and syllabus learning modules.
          </p>
        </div>
        <div className="flex gap-3">
          {viewState === 'active_plan' && topTab === 'plans' && (
            <button
              onClick={() => {
                setViewState('home');
                setSelectedPlan(null);
                setActiveQuiz(null);
              }}
              className="px-6 py-2.5 border border-natural-border hover:border-natural-sage font-semibold text-xs rounded-full transition-all bg-white"
            >
              Back to Plans
            </button>
          )}
        </div>
      </header>

      {/* Navigation Top Tabs */}
      <div className="flex border-b border-natural-border mb-8 gap-6">
        <button
          onClick={() => {
            setTopTab('calendar');
            setViewState('home');
          }}
          className={cn(
            "pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all",
            topTab === 'calendar' ? "border-natural-sage text-natural-text" : "border-transparent text-natural-tan hover:text-natural-text"
          )}
        >
          <Calendar className="w-4 h-4 text-natural-sage" />
          <span>AI Study Calendar & Schedule</span>
          {calendarEvents.length > 0 && (
            <span className="ml-1.5 px-2 py-0.5 text-[10px] font-black rounded-full bg-natural-sage/20 text-natural-sage">
              {calendarEvents.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setTopTab('plans')}
          className={cn(
            "pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all",
            topTab === 'plans' ? "border-natural-sage text-natural-text" : "border-transparent text-natural-tan hover:text-natural-text"
          )}
        >
          <BookOpen className="w-4 h-4 text-natural-sage" />
          <span>Syllabus & Course Plans</span>
          {plans.length > 0 && (
            <span className="ml-1.5 px-2 py-0.5 text-[10px] font-black rounded-full bg-natural-sage/20 text-natural-sage">
              {plans.length}
            </span>
          )}
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-2xl flex items-center gap-2">
          <XCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ================= AI CALENDAR TAB ================= */}
      {topTab === 'calendar' && (
        <div className="space-y-8">
          {/* Calendar Toolbar Header */}
          <div className="bg-white rounded-3xl p-6 border border-natural-border shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-natural-sage/10 text-natural-sage">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="serif text-2xl font-bold">{monthName} {year}</h3>
                <p className="text-xs text-natural-tan font-medium">
                  {calendarEvents.filter(e => e.date && e.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length} study events scheduled this month
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              {/* Month Controls */}
              <div className="flex items-center bg-natural-bg rounded-2xl p-1 border border-natural-border/60">
                <button
                  onClick={handlePrevMonth}
                  className="p-1.5 hover:bg-white rounded-xl transition-all text-natural-text"
                  title="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleToday}
                  className="px-3 py-1 text-xs font-bold text-natural-text hover:bg-white rounded-xl transition-all"
                >
                  Today
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-1.5 hover:bg-white rounded-xl transition-all text-natural-text"
                  title="Next Month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Add Event Button */}
              <button
                onClick={() => {
                  setEventDate(selectedDate || todayStr);
                  setIsAddEventModalOpen(true);
                }}
                className="px-4 py-2 border border-natural-border hover:border-natural-sage font-bold text-xs rounded-2xl transition-all bg-white text-natural-text flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Event</span>
              </button>

              {/* AI Calendar Builder Button */}
              <button
                onClick={() => setIsAICalendarModalOpen(true)}
                className="px-5 py-2.5 bg-natural-sage text-white font-bold text-xs rounded-2xl transition-all shadow-sm hover:shadow-md hover:bg-natural-sage/90 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Schedule Generator</span>
              </button>
            </div>
          </div>

          {/* Grid + Day Details Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Interactive Month Grid (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-natural-border shadow-sm">
              {/* Days of Week Headers */}
              <div className="grid grid-cols-7 gap-1 text-center mb-3">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <span key={day} className="text-[11px] font-black uppercase tracking-wider text-natural-tan py-1">
                    {day}
                  </span>
                ))}
              </div>

              {/* Calendar Days Matrix */}
              <div className="grid grid-cols-7 gap-1.5">
                {/* Empty padding cells for previous month */}
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`pad-${i}`} className="h-16 rounded-2xl bg-natural-bg/30 border border-transparent opacity-30" />
                ))}

                {/* Days of current month */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const dateFormatted = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const isSelected = selectedDate === dateFormatted;
                  const isToday = todayStr === dateFormatted;

                  const dayEvents = calendarEvents.filter(e => e.date === dateFormatted);

                  return (
                    <button
                      key={`day-${dayNum}`}
                      onClick={() => setSelectedDate(dateFormatted)}
                      className={cn(
                        "h-16 p-1.5 rounded-2xl border text-left flex flex-col justify-between transition-all relative group",
                        isSelected
                          ? "bg-natural-sage/10 border-natural-sage shadow-sm font-bold"
                          : "bg-white border-natural-border/60 hover:border-natural-sage/60 hover:bg-natural-bg/40",
                        isToday && !isSelected && "border-natural-sage/50 font-bold bg-amber-50/30"
                      )}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className={cn(
                          "text-xs font-bold inline-flex items-center justify-center rounded-full w-5 h-5",
                          isToday ? "bg-natural-sage text-white" : "text-natural-text"
                        )}>
                          {dayNum}
                        </span>
                        {dayEvents.length > 0 && (
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-natural-sage/20 text-natural-sage">
                            {dayEvents.length}
                          </span>
                        )}
                      </div>

                      {/* Event category indicator dots */}
                      <div className="flex flex-wrap gap-1 mt-1 max-h-5 overflow-hidden">
                        {dayEvents.slice(0, 3).map((evt, idx) => (
                          <div
                            key={idx}
                            className={cn(
                              "w-2 h-2 rounded-full",
                              evt.category === 'Exam' ? "bg-red-500" :
                              evt.category === 'Assignment' ? "bg-amber-500" :
                              evt.category === 'Quiz' ? "bg-blue-500" : "bg-natural-sage"
                            )}
                            title={`${evt.time}: ${evt.title}`}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Date Timeline & Event List (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-natural-border shadow-sm">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-natural-border/60">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-natural-tan">Day Agenda</span>
                    <h4 className="serif text-xl font-bold text-natural-text">
                      {new Date(selectedDate + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                    </h4>
                  </div>
                  <button
                    onClick={() => {
                      setEventDate(selectedDate);
                      setIsAddEventModalOpen(true);
                    }}
                    className="p-2 rounded-xl bg-natural-bg hover:bg-natural-sage/10 text-natural-sage transition-all"
                    title="Add event for this day"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Day Events List */}
                {calendarEvents.filter(e => e.date === selectedDate).length === 0 ? (
                  <div className="text-center py-10 px-4">
                    <Calendar className="w-10 h-10 text-natural-tan/40 mx-auto mb-3" />
                    <p className="text-xs text-natural-tan font-bold">No events scheduled for this date.</p>
                    <p className="text-[11px] text-natural-tan/80 mt-1 mb-4">Click below to add a custom event or generate an AI schedule.</p>
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEventDate(selectedDate);
                          setIsAddEventModalOpen(true);
                        }}
                        className="px-3.5 py-1.5 border border-natural-border hover:border-natural-sage text-xs font-bold rounded-xl transition-all"
                      >
                        + Add Event
                      </button>
                      <button
                        onClick={() => setIsAICalendarModalOpen(true)}
                        className="px-3.5 py-1.5 bg-natural-sage text-white text-xs font-bold rounded-xl transition-all"
                      >
                        AI Schedule
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[480px] overflow-y-auto custom-scrollbar pr-1">
                    {calendarEvents
                      .filter(e => e.date === selectedDate)
                      .map(evt => (
                        <motion.div
                          key={evt.id}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn(
                            "p-4 rounded-2xl border transition-all relative group",
                            evt.completed 
                              ? "bg-natural-bg/40 border-natural-border/40 opacity-75"
                              : "bg-white border-natural-border shadow-xs hover:border-natural-sage"
                          )}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() => handleToggleEventComplete(evt.id, evt.completed)}
                                className={cn(
                                  "mt-0.5 w-5 h-5 rounded-lg border flex items-center justify-center transition-all shrink-0",
                                  evt.completed
                                    ? "bg-natural-sage border-natural-sage text-white"
                                    : "border-natural-border hover:border-natural-sage text-transparent"
                                )}
                              >
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </button>

                              <div>
                                <h5 className={cn(
                                  "text-xs font-bold text-natural-text leading-snug",
                                  evt.completed && "line-through text-natural-tan"
                                )}>
                                  {evt.title}
                                </h5>

                                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                  <span className="text-[10px] font-bold text-natural-tan flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-natural-sage" />
                                    {evt.time}
                                  </span>

                                  <span className={cn(
                                    "px-2 py-0.5 text-[9px] font-black rounded-md uppercase tracking-wider",
                                    evt.category === 'Exam' ? "bg-red-100 text-red-700" :
                                    evt.category === 'Assignment' ? "bg-amber-100 text-amber-700" :
                                    evt.category === 'Quiz' ? "bg-blue-100 text-blue-700" : "bg-natural-sage/15 text-natural-sage"
                                  )}>
                                    {evt.category}
                                  </span>

                                  {evt.priority === 'High' && (
                                    <span className="px-1.5 py-0.5 text-[9px] font-bold bg-red-50 text-red-600 rounded">
                                      High Priority
                                    </span>
                                  )}
                                </div>

                                {evt.description && (
                                  <p className="text-[11px] text-natural-text/70 mt-2 leading-relaxed bg-natural-bg/50 p-2 rounded-xl border border-natural-border/30">
                                    {evt.description}
                                  </p>
                                )}
                              </div>
                            </div>

                            <button
                              onClick={() => handleDeleteEvent(evt.id)}
                              className="text-natural-tan/60 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-1"
                              title="Delete event"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ================= SYLLABUS & COURSE PLANS TAB ================= */}
      {topTab === 'plans' && (
        <>
          {/* RENDER STUDY PLAN TIMELINE / WORKSPACE COCKPIT */}
      {viewState === 'active_plan' && selectedPlan && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline Milestones Navigation */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-[32px] p-8 border border-natural-border shadow-sm">
              <div className="flex items-center gap-3 text-natural-sage font-black uppercase tracking-widest text-[10px] mb-2">
                <Calendar className="w-4 h-4" />
                <span>AI Chronological Study Schedule</span>
              </div>
              <h1 className="serif text-3xl font-bold mb-4">{selectedPlan.courseName}</h1>
              <p className="text-natural-text/80 text-sm leading-relaxed mb-6">
                {selectedPlan.overview}
              </p>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-natural-tan">
                  <span>Syllabus Progress</span>
                  <span>
                    {Math.round(
                      (selectedPlan.modules.filter(m => m.completed).length / selectedPlan.modules.length) * 100
                    )}% Completed
                  </span>
                </div>
                <div className="h-2 w-full bg-natural-bg rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-natural-sage transition-all duration-500"
                    style={{ 
                      width: `${(selectedPlan.modules.filter(m => m.completed).length / selectedPlan.modules.length) * 100}%` 
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Staggered Timeline Modules */}
            <div className="relative border-l border-natural-border/80 ml-6 pl-8 space-y-8 py-2">
              {selectedPlan.modules.map((mod, idx) => (
                <div key={mod.id || idx} className="relative group">
                  {/* Timeline Badge Bullet */}
                  <button
                    onClick={() => handleToggleModuleComplete(idx)}
                    className={cn(
                      "absolute -left-[50px] top-1.5 w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all shadow-md z-10",
                      mod.completed 
                        ? "bg-natural-sage border-natural-sage text-white scale-110" 
                        : "bg-white border-natural-border hover:border-natural-sage text-natural-tan group-hover:scale-105"
                    )}
                  >
                    {mod.completed ? (
                      <Check className="w-5 h-5 stroke-[3]" />
                    ) : (
                      <span className="text-xs font-black">{idx + 1}</span>
                    )}
                  </button>

                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-natural-border/60 hover:border-natural-sage/40 hover:shadow-md transition-all">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="bg-natural-sage/10 text-natural-sage px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider">
                            {mod.duration || `Milestone ${idx + 1}`}
                          </span>
                          {mod.bestScore !== undefined && (
                            <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-full text-[9px] font-bold">
                              Best Score: {mod.bestScore}%
                            </span>
                          )}
                        </div>
                        <h3 className="serif text-xl font-bold text-natural-text group-hover:text-natural-sage transition-colors">
                          {mod.title}
                        </h3>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStartPracticeTest(idx)}
                          className="px-5 py-2.5 bg-natural-sage text-white hover:bg-natural-text font-semibold text-xs rounded-full transition-all shadow-md shadow-natural-sage/15 flex items-center gap-1.5 shrink-0"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Practice Test
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4 text-xs text-natural-text/80 leading-relaxed">
                      {/* Topics pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {mod.topics.map((topic, tIdx) => (
                          <span key={tIdx} className="bg-natural-bg border border-natural-border/50 text-natural-text/70 px-2.5 py-1 rounded-lg font-medium text-[11px]">
                            {topic}
                          </span>
                        ))}
                      </div>

                      {/* Goals */}
                      <div className="space-y-2 mt-2">
                        <p className="font-bold text-natural-tan uppercase tracking-widest text-[9px]">Module Objectives</p>
                        <ul className="list-disc pl-4 space-y-1 text-natural-text/70">
                          {mod.goals.map((goal, gIdx) => (
                            <li key={gIdx}>{goal}</li>
                          ))}
                        </ul>
                      </div>

                      {/* References / Reading list */}
                      {mod.readingSummary && (
                        <div className="p-3.5 bg-natural-bg/50 rounded-2xl border border-natural-border/30 flex gap-2.5 items-start">
                          <BookOpen className="w-4 h-4 text-natural-sage shrink-0 mt-0.5" />
                          <div>
                            <p className="font-bold text-natural-text text-[11px]">Reading Focus:</p>
                            <p className="text-natural-text/70 text-[11px] mt-0.5">{mod.readingSummary}</p>
                          </div>
                        </div>
                      )}

                      {/* High-Yield Expandable study sheets */}
                      <div className="pt-2 border-t border-natural-border/50">
                        <button
                          onClick={() => setExpandedModuleId(expandedModuleId === mod.id ? null : mod.id)}
                          className="w-full flex items-center justify-between py-2 text-left text-natural-sage hover:text-natural-text transition-colors font-bold text-xs"
                        >
                          <span className="flex items-center gap-1.5">
                            <FileText className="w-4 h-4" />
                            {expandedModuleId === mod.id ? "Hide High-Yield Study Notes" : "Expand Module Reference Material"}
                          </span>
                          <ChevronDown className={cn("w-4 h-4 transition-transform", expandedModuleId === mod.id && "rotate-180")} />
                        </button>
                        
                        <AnimatePresence>
                          {expandedModuleId === mod.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-2 p-5 bg-white border border-natural-border rounded-2xl prose prose-sm max-w-none text-natural-text/80 leading-relaxed shadow-inner">
                                <ReactMarkdown>{mod.moduleMaterial}</ReactMarkdown>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side: Interactive Quiz Section / Performance History */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Active Test Widget */}
            <div className="bg-white rounded-[32px] p-6 border border-natural-border shadow-sm sticky top-28">
              <div className="flex items-center gap-2 text-natural-sage font-black uppercase tracking-widest text-[10px] mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Companion Exam Simulator</span>
              </div>

              {isGeneratingQuiz && (
                <div className="py-12 text-center space-y-4">
                  <Loader2 className="w-10 h-10 animate-spin mx-auto text-natural-sage" />
                  <div>
                    <p className="font-bold text-xs text-natural-text">Constructing Interactive Test...</p>
                    <p className="text-[10px] text-natural-tan mt-1">Formulating aligned questions & grading criteria.</p>
                  </div>
                </div>
              )}

              {!isGeneratingQuiz && !activeQuiz && (
                <div className="py-10 text-center space-y-3">
                  <Award className="w-12 h-12 mx-auto text-natural-tan/40" />
                  <h4 className="serif text-lg font-bold">Ready to Practice?</h4>
                  <p className="text-xs text-natural-tan leading-relaxed px-4">
                    Click the **Practice Test** button on any study module above to automatically generate a targeted, AI-evaluated exam.
                  </p>
                </div>
              )}

              {!isGeneratingQuiz && activeQuiz && (
                <div className="space-y-6">
                  <div>
                    <h3 className="serif text-xl font-bold leading-tight text-natural-text">{activeQuiz.title}</h3>
                    <p className="text-[11px] text-natural-tan mt-1 leading-relaxed">{activeQuiz.instructions}</p>
                  </div>

                  {!showQuizResults ? (
                    <div className="space-y-6 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                      {activeQuiz.questions.map((q, idx) => (
                        <div key={q.id} className="p-4 bg-natural-bg/40 rounded-2xl border border-natural-border/50 space-y-3 text-left">
                          <p className="text-xs font-bold text-natural-text">
                            <span className="text-natural-sage font-mono mr-1.5">{idx + 1}.</span> 
                            {q.question}
                          </p>

                          {/* Multiple Choice */}
                          {q.type === 'multiple-choice' && (
                            <div className="space-y-1.5">
                              {q.options.map(opt => (
                                <button
                                  key={opt}
                                  onClick={() => handleAnswerSelect(q.id, opt)}
                                  className={cn(
                                    "w-full text-left px-3.5 py-2.5 rounded-xl border text-[11px] font-medium transition-all",
                                    quizAnswers[q.id] === opt
                                      ? "bg-natural-sage/10 border-natural-sage text-natural-text font-bold"
                                      : "bg-white border-natural-border/60 hover:bg-natural-bg/50 text-natural-text/80"
                                  )}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* True / False */}
                          {q.type === 'true-false' && (
                            <div className="grid grid-cols-2 gap-2">
                              {["True", "False"].map(val => (
                                <button
                                  key={val}
                                  onClick={() => handleAnswerSelect(q.id, val)}
                                  className={cn(
                                    "py-2.5 rounded-xl border text-[11px] font-bold text-center transition-all",
                                    quizAnswers[q.id] === val
                                      ? "bg-natural-sage/10 border-natural-sage text-natural-text"
                                      : "bg-white border-natural-border/60 hover:bg-natural-bg/50 text-natural-text/80"
                                  )}
                                >
                                  {val}
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Short Answer Essay */}
                          {q.type === 'short-answer' && (
                            <textarea
                              rows={3}
                              value={quizAnswers[q.id] || ''}
                              onChange={(e) => handleAnswerSelect(q.id, e.target.value)}
                              placeholder="Write your scholarly response..."
                              className="w-full text-[11px] p-3 rounded-xl border border-natural-border bg-white outline-none focus:border-natural-sage focus:ring-2 focus:ring-natural-sage/5 transition-all leading-relaxed"
                            />
                          )}
                        </div>
                      ))}

                      <button
                        onClick={handleSubmitQuiz}
                        disabled={isGrading}
                        className="w-full py-3.5 bg-natural-sage text-white font-bold rounded-full hover:bg-natural-text transition-all shadow-md shadow-natural-sage/15 flex items-center justify-center gap-2 text-xs"
                      >
                        {isGrading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Grading responses...</span>
                          </>
                        ) : (
                          <span>Submit & Score Exam</span>
                        )}
                      </button>
                    </div>
                  ) : (
                    // Results View
                    <div className="space-y-6">
                      <div className="text-center bg-natural-bg/50 p-6 rounded-3xl border border-natural-border">
                        <Award className="w-10 h-10 text-natural-sage mx-auto mb-2" />
                        <h4 className="serif text-2xl font-bold">{Math.round((quizScore / quizTotalPoints) * 100)}%</h4>
                        <p className="text-[10px] text-natural-tan font-bold uppercase tracking-widest mt-1">
                          Score: {quizScore} / {quizTotalPoints} points
                        </p>
                      </div>

                      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                        {activeQuiz.questions.map((q, idx) => {
                          const grade = gradedQuestions[q.id] || { score: 0, feedback: '' };
                          const studentAns = quizAnswers[q.id] || '(No Answer)';
                          return (
                            <div key={q.id} className="p-4 bg-white border border-natural-border rounded-2xl text-left space-y-2">
                              <div className="flex justify-between items-start gap-2">
                                <p className="text-[11px] font-bold text-natural-text">
                                  <span className="font-mono text-natural-sage mr-1">{idx + 1}.</span> 
                                  {q.question}
                                </p>
                                <span className={cn(
                                  "px-2 py-0.5 rounded text-[9px] font-bold shrink-0",
                                  grade.score === q.points 
                                    ? "bg-green-50 text-green-700 border border-green-200" 
                                    : grade.score > 0 
                                      ? "bg-yellow-50 text-yellow-700 border border-yellow-200" 
                                      : "bg-red-50 text-red-700 border border-red-200"
                                )}>
                                  {grade.score} / {q.points} pts
                                </span>
                              </div>

                              <p className="text-[10px] text-natural-tan">
                                <span className="font-bold uppercase tracking-widest text-[9px]">Your Answer:</span> {studentAns}
                              </p>
                              {grade.score !== q.points && (
                                <p className="text-[10px] text-emerald-700 font-medium">
                                  <span className="font-bold uppercase tracking-widest text-[9px] text-natural-tan">Correct Answer:</span> {q.correctAnswer}
                                </p>
                              )}

                              <div className="p-2.5 bg-natural-bg/50 rounded-xl border border-natural-border/30 text-[10px] text-natural-text/80 leading-relaxed">
                                <p className="font-bold text-[9px] text-natural-tan uppercase tracking-widest mb-1">Scholar Feedback & Logic:</p>
                                <p className="italic">{grade.feedback || q.explanation}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStartPracticeTest(activeQuiz.moduleIndex)}
                          className="flex-1 py-3 border border-natural-border hover:border-natural-sage text-natural-text text-xs font-bold rounded-full transition-all bg-white"
                        >
                          Retake Test
                        </button>
                        <button
                          onClick={() => {
                            setActiveQuiz(null);
                            setShowQuizResults(false);
                          }}
                          className="flex-1 py-3 bg-natural-sage text-white text-xs font-bold rounded-full hover:bg-natural-text transition-all"
                        >
                          Finish Review
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RENDER PLANNER GENERATION HOME / ENTRY FORM */}
      {viewState === 'home' && !isGeneratingPlan && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Create Form card */}
          <div className="lg:col-span-7 bg-white rounded-[40px] p-8 sm:p-10 border border-natural-border shadow-sm">
            <div className="flex items-center gap-2 text-natural-sage font-black uppercase tracking-widest text-[10px] mb-2">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>Instantly Build AI Smart study plans</span>
            </div>
            <h2 className="serif text-3xl font-bold mb-6">Create New Study Path</h2>
            
            <form onSubmit={handleGeneratePlan} className="space-y-6 text-left">
              {/* Course Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Course / Topic Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Microeconomics, AP Biology, Corporate Finance"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  className="w-full bg-natural-bg/40 border border-natural-border rounded-2xl px-5 py-3.5 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all"
                />
              </div>

              {/* Timeline duration preference */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Target Study Pacing</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["2 Weeks", "4 Weeks", "6 Weeks", "8 Weeks"].map(opt => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDuration(opt)}
                      className={cn(
                        "py-3 rounded-xl border text-xs font-bold text-center transition-all",
                        duration === opt
                          ? "bg-natural-sage text-white border-natural-sage shadow-md"
                          : "bg-white border-natural-border/70 hover:bg-natural-bg text-natural-text"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Syllabus Source */}
              <div className="space-y-2">
                <div className="flex justify-between items-center pl-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan">Course Syllabus or Outline</label>
                  <button
                    type="button"
                    onClick={() => setSyllabusLibModal(true)}
                    className="text-[9px] font-black text-natural-sage hover:text-natural-text uppercase tracking-widest underline decoration-2"
                  >
                    Pick from Library
                  </button>
                </div>
                
                <textarea
                  rows={4}
                  placeholder="Paste syllabus/topics text here or upload ANY file format below (PDF, Word, PPT, Image, Text, etc.)..."
                  value={syllabusInput}
                  onChange={(e) => setSyllabusInput(e.target.value)}
                  className="w-full bg-natural-bg/40 border border-natural-border rounded-2xl p-4 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all leading-relaxed"
                />

                <div className="flex flex-wrap justify-between items-center gap-3 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer bg-natural-bg/80 hover:bg-natural-sage/10 border border-natural-border hover:border-natural-sage/50 px-3.5 py-2 rounded-xl text-[10px] text-natural-sage font-bold uppercase tracking-wider transition-all">
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span>Upload Syllabus (Any Format: PDF, Word, PPT, Image, Text...)</span>
                    <input
                      type="file"
                      accept="*"
                      onChange={handleSyllabusFileChange}
                      className="hidden"
                    />
                  </label>

                  {isReadingSyllabusFile && (
                    <span className="text-[10px] text-natural-tan font-bold flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-natural-sage" /> Processing file...
                    </span>
                  )}

                  {syllabusFileName && !isReadingSyllabusFile && (
                    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-2xl text-[11px] font-bold text-emerald-800">
                      <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate max-w-[180px]">{syllabusFileName}</span>
                      {syllabusFileSize && <span className="text-[9px] text-emerald-600/80 font-mono">({syllabusFileSize})</span>}
                      <button
                        type="button"
                        onClick={clearSyllabusFile}
                        className="p-0.5 hover:bg-emerald-100 rounded-full text-emerald-700 hover:text-red-600 transition-colors ml-1"
                        title="Remove uploaded syllabus file"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  {!syllabusFileName && syllabusInput.trim() && (
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      <Check className="w-3.5 h-3.5" /> Syllabus Text Provided
                    </span>
                  )}
                </div>
              </div>

              {/* Study Material Source */}
              <div className="space-y-2">
                <div className="flex justify-between items-center pl-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan">Learning Material / Textbook Chapters</label>
                  <button
                    type="button"
                    onClick={() => setMaterialLibModal(true)}
                    className="text-[9px] font-black text-natural-sage hover:text-natural-text uppercase tracking-widest underline decoration-2"
                  >
                    Pick from Library
                  </button>
                </div>
                
                <textarea
                  rows={5}
                  placeholder="Paste notes, raw text, slides, chapters, or upload ANY file format below (PDF, Word, PPT, Image, Audio, Text)..."
                  value={materialInput}
                  onChange={(e) => setMaterialInput(e.target.value)}
                  className="w-full bg-natural-bg/40 border border-natural-border rounded-2xl p-4 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all leading-relaxed"
                />

                <div className="flex flex-wrap justify-between items-center gap-3 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer bg-natural-bg/80 hover:bg-natural-sage/10 border border-natural-border hover:border-natural-sage/50 px-3.5 py-2 rounded-xl text-[10px] text-natural-sage font-bold uppercase tracking-wider transition-all">
                    <Upload className="w-3.5 h-3.5 shrink-0" />
                    <span>Upload Study Material (Any Format: PDF, Word, PPT, Image, Audio...)</span>
                    <input
                      type="file"
                      accept="*"
                      onChange={handleMaterialFileChange}
                      className="hidden"
                    />
                  </label>

                  {isReadingMaterialFile && (
                    <span className="text-[10px] text-natural-tan font-bold flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-natural-sage" /> Processing file...
                    </span>
                  )}

                  {materialFileName && !isReadingMaterialFile && (
                    <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-2xl text-[11px] font-bold text-emerald-800">
                      <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate max-w-[180px]">{materialFileName}</span>
                      {materialFileSize && <span className="text-[9px] text-emerald-600/80 font-mono">({materialFileSize})</span>}
                      <button
                        type="button"
                        onClick={clearMaterialFile}
                        className="p-0.5 hover:bg-emerald-100 rounded-full text-emerald-700 hover:text-red-600 transition-colors ml-1"
                        title="Remove uploaded material file"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}

                  {!materialFileName && materialInput.trim() && (
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                      <Check className="w-3.5 h-3.5" /> Study Content Provided
                    </span>
                  )}
                </div>
              </div>

              {/* Generate Trigger */}
              <button
                type="submit"
                className="w-full py-4.5 bg-natural-sage text-white hover:bg-natural-text font-semibold rounded-full shadow-lg shadow-natural-sage/20 transition-all flex items-center justify-center gap-2.5 text-xs mt-4"
              >
                <Sparkles className="w-4 h-4" />
                <span>Formulate Smart Study Plan</span>
              </button>
            </form>
          </div>

          {/* Existing study plans list */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[40px] p-8 border border-natural-border shadow-sm">
              <h3 className="serif text-2xl font-bold mb-4">Your Saved Courses</h3>
              
              {plans.length === 0 ? (
                <div className="py-12 text-center text-natural-tan space-y-3">
                  <BookOpen className="w-12 h-12 mx-auto text-natural-tan/40" />
                  <p className="text-xs leading-relaxed px-6 font-medium">
                    No active study plans yet. Submit your syllabus and material to formulate your first chronological smart course.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {plans.map((plan) => {
                    const completedCount = plan.modules.filter(m => m.completed).length;
                    const percent = Math.round((completedCount / plan.modules.length) * 100);
                    return (
                      <button
                        key={plan.id}
                        onClick={() => {
                          setSelectedPlan(plan);
                          setViewState('active_plan');
                        }}
                        className="w-full text-left p-5 rounded-3xl border border-natural-border hover:border-natural-sage hover:shadow-md transition-all group flex flex-col justify-between"
                      >
                        <div className="w-full">
                          <div className="flex justify-between items-start gap-2 mb-1.5">
                            <span className="bg-natural-sage/10 text-natural-sage px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider">
                              {plan.duration || `${plan.modules.length} Modules`}
                            </span>
                            <button
                              onClick={(e) => handleDeletePlan(e, plan.id)}
                              className="p-1 hover:text-red-500 rounded-full transition-colors text-natural-tan"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <h4 className="serif text-lg font-bold text-natural-text group-hover:text-natural-sage transition-colors line-clamp-1">
                            {plan.courseName}
                          </h4>
                          <p className="text-[11px] text-natural-tan line-clamp-2 mt-1 leading-relaxed">
                            {plan.overview}
                          </p>
                        </div>

                        {/* Progress */}
                        <div className="w-full mt-4 space-y-1">
                          <div className="flex justify-between text-[10px] font-bold text-natural-tan">
                            <span>Syllabus Progress</span>
                            <span>{percent}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-natural-bg rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-natural-sage transition-all duration-300"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Explanatory Info Card */}
            <div className="bg-natural-bg/50 border border-natural-border/80 p-6 rounded-[32px] space-y-3 text-left">
              <div className="flex items-center gap-1.5 text-natural-sage font-black uppercase tracking-widest text-[10px]">
                <Info className="w-4 h-4 shrink-0" />
                <span>Why Use Smart Planner?</span>
              </div>
              <p className="text-xs text-natural-text/70 leading-relaxed">
                Traditional exam generation requires you to manually upload textbooks and learning files inside the general test workspace every single time you want to practice.
              </p>
              <p className="text-xs text-natural-text/70 leading-relaxed font-semibold">
                With the Smart Planner, AI organizes your entire semester syllabus once, compiling chronological study milestones. Each study milestone comes with a dedicated exam built dynamically from its context.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* GENERATION LOADING COCKPIT */}
      {isGeneratingPlan && (
        <div className="bg-white rounded-[40px] border border-natural-border shadow-2xl max-w-xl mx-auto p-12 text-center my-12 space-y-8">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 border-4 border-natural-sage/10 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-natural-sage border-t-transparent rounded-full animate-spin"></div>
            <Sparkles className="w-8 h-8 text-natural-sage absolute inset-0 m-auto animate-pulse" />
          </div>

          <div className="space-y-3">
            <h3 className="serif text-3xl italic">Syllabus Synthesis in Progress</h3>
            <p className="text-natural-tan text-xs font-semibold tracking-wider uppercase">
              {stepsList[genStep]}
            </p>
            <p className="text-xs text-natural-text/70 max-w-sm mx-auto leading-relaxed">
              We are aligning your syllabus timeline objectives with compiled high-yield reference modules so you can study chronologically.
            </p>
          </div>

          {/* Simulated progress indicators */}
          <div className="space-y-2 max-w-md mx-auto">
            {stepsList.map((step, idx) => (
              <div key={idx} className="flex items-center gap-3 text-left text-xs">
                <div className={cn(
                  "w-4 h-4 rounded-full border flex items-center justify-center shrink-0",
                  idx < genStep 
                    ? "bg-natural-sage border-natural-sage text-white" 
                    : idx === genStep 
                      ? "border-natural-sage text-natural-sage animate-pulse" 
                      : "border-natural-border text-natural-tan"
                )}>
                  {idx < genStep && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </div>
                <span className={cn(
                  "font-medium",
                  idx < genStep 
                    ? "text-natural-text/50 line-through" 
                    : idx === genStep 
                      ? "text-natural-text font-bold" 
                      : "text-natural-text/40"
                )}>
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
        </>
      )}

      {/* AI CALENDAR GENERATOR MODAL */}
      <AnimatePresence>
        {isAICalendarModalOpen && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-natural-border max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="p-6 bg-natural-bg/60 border-b border-natural-border flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-natural-sage text-white">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="serif text-xl font-bold text-natural-text">AI Calendar Schedule Architect</h3>
                    <p className="text-xs text-natural-tan font-medium">Generate a spaced-repetition exam & study schedule</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAICalendarModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-natural-border/40 text-natural-tan hover:text-natural-text transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleGenerateAICalendar} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-natural-text mb-1">
                    Courses / Subjects <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Quantum Mechanics, Cellular Biology, Calculus III"
                    value={aiCourses}
                    onChange={(e) => setAiCourses(e.target.value)}
                    className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Upcoming Exams / Deadlines
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Physics Midterm on Aug 12"
                      value={aiExamDates}
                      onChange={(e) => setAiExamDates(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Daily Study Allocation
                    </label>
                    <select
                      value={aiDailyHours}
                      onChange={(e) => setAiDailyHours(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    >
                      <option value="1 Hour / Day">1 Hour / Day</option>
                      <option value="2 Hours / Day">2 Hours / Day</option>
                      <option value="3 Hours / Day">3 Hours / Day</option>
                      <option value="4+ Hours / Day">4+ Hours / Day</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Schedule Start Date
                    </label>
                    <input
                      type="date"
                      value={aiStartDate}
                      onChange={(e) => setAiStartDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Target Focus / Strategy
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Active recall & problem sets"
                      value={aiCustomGoals}
                      onChange={(e) => setAiCustomGoals(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    />
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAICalendarModalOpen(false)}
                    className="px-5 py-2.5 border border-natural-border hover:border-natural-tan font-bold text-xs rounded-2xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isGeneratingCalendar || (!aiCourses.trim() && !aiCustomGoals.trim())}
                    className="px-6 py-2.5 bg-natural-sage text-white font-bold text-xs rounded-2xl transition-all shadow-sm hover:shadow flex items-center gap-2 disabled:opacity-50"
                  >
                    {isGeneratingCalendar ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Architecting Schedule...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Build AI Calendar</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MANUAL ADD EVENT MODAL */}
      <AnimatePresence>
        {isAddEventModalOpen && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-natural-border max-w-md w-full overflow-hidden shadow-2xl"
            >
              <div className="p-6 bg-natural-bg/60 border-b border-natural-border flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-natural-sage/15 text-natural-sage">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="serif text-xl font-bold text-natural-text">Add Study Event</h3>
                    <p className="text-xs text-natural-tan font-medium">Schedule a custom exam, study session, or deadline</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAddEventModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-natural-border/40 text-natural-tan hover:text-natural-text transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddManualEvent} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-natural-text mb-1">
                    Event Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Physics Quantum Mechanics Review"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Time Slot
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 09:00 AM - 10:30 AM"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Category
                    </label>
                    <select
                      value={eventCategory}
                      onChange={(e: any) => setEventCategory(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    >
                      <option value="Study Session">Study Session</option>
                      <option value="Exam">Exam</option>
                      <option value="Assignment">Assignment</option>
                      <option value="Revision">Revision</option>
                      <option value="Quiz">Quiz</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-natural-text mb-1">
                      Priority
                    </label>
                    <select
                      value={eventPriority}
                      onChange={(e: any) => setEventPriority(e.target.value)}
                      className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all"
                    >
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="Low">Low Priority</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-natural-text mb-1">
                    Actionable Notes / Objectives
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Brief overview of topics to complete during this block..."
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    className="w-full px-4 py-2.5 bg-natural-bg/50 border border-natural-border rounded-xl text-xs font-medium focus:outline-none focus:border-natural-sage transition-all resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddEventModalOpen(false)}
                    className="px-5 py-2.5 border border-natural-border hover:border-natural-tan font-bold text-xs rounded-2xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!eventTitle.trim()}
                    className="px-6 py-2.5 bg-natural-sage text-white font-bold text-xs rounded-2xl transition-all shadow-sm hover:shadow disabled:opacity-50"
                  >
                    Add to Calendar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SYLLABUS PICK FROM LIBRARY MODAL */}
      <AnimatePresence>
        {syllabusLibModal && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-natural-border max-w-md w-full overflow-hidden shadow-2xl"
            >
              <div className="p-5 bg-natural-bg/50 border-b border-natural-border flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-natural-tan">Pick Syllabus from Scholar Library</span>
                <button onClick={() => setSyllabusLibModal(false)} className="text-natural-tan hover:text-natural-text">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 max-h-80 overflow-y-auto custom-scrollbar space-y-2">
                {libraryItems.length === 0 ? (
                  <p className="text-xs text-natural-tan text-center py-6 font-medium">Your Scholar Library is empty.</p>
                ) : (
                  libraryItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSyllabusInput(item.content || `[Library Document: ${item.name}]\nSyllabus Reference`);
                        setSyllabusLibModal(false);
                      }}
                      className="w-full text-left p-3 hover:bg-natural-bg rounded-xl transition-all border border-natural-border/50 hover:border-natural-sage flex items-center gap-3"
                    >
                      <BookOpen className="w-4 h-4 text-natural-sage" />
                      <div>
                        <p className="text-xs font-bold text-natural-text">{item.name}</p>
                        <p className="text-[10px] text-natural-tan font-bold uppercase tracking-widest">{item.category}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MATERIAL PICK FROM LIBRARY MODAL */}
      <AnimatePresence>
        {materialLibModal && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl border border-natural-border max-w-md w-full overflow-hidden shadow-2xl"
            >
              <div className="p-5 bg-natural-bg/50 border-b border-natural-border flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-natural-tan">Pick Material from Scholar Library</span>
                <button onClick={() => setMaterialLibModal(false)} className="text-natural-tan hover:text-natural-text">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 max-h-80 overflow-y-auto custom-scrollbar space-y-2">
                {libraryItems.length === 0 ? (
                  <p className="text-xs text-natural-tan text-center py-6 font-medium">Your Scholar Library is empty.</p>
                ) : (
                  libraryItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setMaterialInput(item.content || `[Library Document: ${item.name}]\nContent Reference`);
                        setMaterialLibModal(false);
                      }}
                      className="w-full text-left p-3 hover:bg-natural-bg rounded-xl transition-all border border-natural-border/50 hover:border-natural-sage flex items-center gap-3"
                    >
                      <BookOpen className="w-4 h-4 text-natural-sage" />
                      <div>
                        <p className="text-xs font-bold text-natural-text">{item.name}</p>
                        <p className="text-[10px] text-natural-tan font-bold uppercase tracking-widest">{item.category}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
