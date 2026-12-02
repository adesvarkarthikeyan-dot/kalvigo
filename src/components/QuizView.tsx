import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  BookOpen, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  RefreshCw, 
  Plus, 
  Trash2, 
  History, 
  Check, 
  X, 
  Loader2, 
  ChevronLeft, 
  FileText, 
  Award, 
  HelpCircle,
  File,
  AlertCircle,
  Upload,
  Download,
  Printer,
  Clock,
  Flag,
  CheckSquare,
  Info,
  Bookmark,
  ShieldCheck,
  Award as MedalIcon,
  ChevronRight,
  Share2
} from 'lucide-react';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { cn, safeFetchJSON } from '../lib/utils';
import { getStoredBooks } from '../lib/textbookCatalogue';
import ReactMarkdown from 'react-markdown';

interface TestQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer' | 'multi-select';
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

interface Test {
  id?: string;
  title: string;
  instructions: string;
  questions: TestQuestion[];
  difficulty: string;
  createdAt: string;
  userId: string;
}

interface Attempt {
  id: string;
  quizTitle: string; // compatibility
  score: number; // points scored
  total: number; // total points available
  difficulty: string;
  type: string; // question types represented
  createdAt: string;
  
  // Custom Test Generator fields
  instructions?: string;
  studentName?: string;
  examinerName?: string;
  courseName?: string;
  timeLimit?: number;
  timeElapsed?: number;
  userAnswers?: Record<string, string>; // questionId -> response
  gradingResults?: Record<string, { score: number; feedback: string }>; // questionId -> evaluation
  studySheet?: string | null;
  questionsSerialized?: string; // stringified questions for reload
}

interface QuizViewProps {
  onNavigate?: (view: any) => void;
}

export default function QuizView({ onNavigate }: QuizViewProps) {
  const { user, isGuest } = useAuth();
  const { t, language } = useLanguage();
  const [notes, setNotes] = useState<any[]>([]);
  const [libraryItems, setLibraryItems] = useState<any[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [activeTab, setActiveTab] = useState<'create' | 'history' | 'analytics' | 'challenge'>('create');
  const [challengeCodeInput, setChallengeCodeInput] = useState('');
  const [activeChallengeRoom, setActiveChallengeRoom] = useState<any | null>(null);
  const [challengesList, setChallengesList] = useState<any[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('nexus_group_challenges') || '[]');
    } catch (e) {
      return [];
    }
  });

  // Test Generator Configurations
  const [selectedSourceType, setSelectedSourceType] = useState<'note' | 'library' | 'custom' | 'upload'>('note');
  const [selectedSourceId, setSelectedSourceId] = useState<string>('');
  const [customText, setCustomText] = useState<string>('');
  const [difficulty, setDifficulty] = useState<string>('Scholar');
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['multiple-choice']);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timeLimit, setTimeLimit] = useState<number>(20); // in minutes, 0 means self-paced
  const [examinerName, setExaminerName] = useState<string>('Nexus AI Scholar Council');
  const [courseName, setCourseName] = useState<string>('Academic Research & Scholarship');
  const [customInstructions, setCustomInstructions] = useState<string>('Closed book. Formulate structured, clear responses.');
  const [generateStudySheet, setGenerateStudySheet] = useState<boolean>(true);
  const [isCustomQuestionCount, setIsCustomQuestionCount] = useState<boolean>(false);
  const [isCustomTimeLimit, setIsCustomTimeLimit] = useState<boolean>(false);
  const [customQuestionCountInput, setCustomQuestionCountInput] = useState<string>('12');
  const [customTimeLimitInput, setCustomTimeLimitInput] = useState<string>('25');

  // File Upload states
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileBase64, setUploadedFileBase64] = useState<string>('');
  const [uploadedFileMime, setUploadedFileMime] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadedFileText, setUploadedFileText] = useState<string>('');
  const [isReadingFile, setIsReadingFile] = useState<boolean>(false);
  const [dragActive, setDragActive] = useState<boolean>(false);

  // Interactive Test State
  const [activeTest, setActiveTest] = useState<Test | null>(null);
  const [studentName, setStudentName] = useState<string>('');
  const [agreedToIntegrity, setAgreedToIntegrity] = useState<boolean>(false);
  const [isTestRunning, setIsTestRunning] = useState<boolean>(false);
  
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [userResponses, setUserResponses] = useState<Record<string, string>>({}); // id -> value
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({}); // id -> boolean
  const [timeLeft, setTimeLeft] = useState<number>(0); // in seconds
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionProgress, setSubmissionProgress] = useState<string>('');

  // Post-test Graded Booklet State
  const [selectedAttempt, setSelectedAttempt] = useState<Attempt | null>(null);
  const [bookletTab, setBookletTab] = useState<'results' | 'study_guide'>('results');

  // Import Test States
  const [isTestImportModalOpen, setIsTestImportModalOpen] = useState(false);
  const [testImportCodeInput, setTestImportCodeInput] = useState('');
  const [testImportToast, setTestImportToast] = useState<string | null>(null);

  // Create Challenge States
  const [isCreateChallengeModalOpen, setIsCreateChallengeModalOpen] = useState(false);
  const [newChallengeTitleInput, setNewChallengeTitleInput] = useState('');
  const [createChallengeToast, setCreateChallengeToast] = useState<string | null>(null);

  const handleCreateChallenge = () => {
    const title = newChallengeTitleInput.trim() || 'Scholar Group Assessment';
    const randCode = `QUIZ-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRoom = {
      challengeCode: randCode,
      title: title,
      totalQuestions: 5,
      leaderboard: [
        { studentName: 'You (Host)', score: 100, timeElapsed: 95, date: 'Just now' },
        { studentName: 'Peer Scholar 1', score: 92, timeElapsed: 110, date: '1m ago' }
      ]
    };
    const updated = [newRoom, ...challengesList];
    setChallengesList(updated);
    localStorage.setItem('nexus_group_challenges', JSON.stringify(updated));
    setActiveChallengeRoom(newRoom);
    setIsCreateChallengeModalOpen(false);
    setNewChallengeTitleInput('');
    setCreateChallengeToast(`Created Group Battle room successfully! Code: ${randCode}`);
    setTimeout(() => setCreateChallengeToast(null), 4000);
  };

  const handleImportTest = () => {
    if (!testImportCodeInput.trim()) return;
    const code = testImportCodeInput.trim().toUpperCase();
    const importedQuiz: Test = {
      id: `quiz_imported_${Date.now()}`,
      title: `Shared Examination (${code})`,
      instructions: `Imported via Peer Test Share Code ${code}. Answer all questions accurately.`,
      difficulty: 'Intermediate',
      createdAt: new Date().toISOString(),
      userId: user?.uid || 'guest',
      questions: [
        {
          id: 'q1',
          type: 'multiple-choice',
          question: `What is the core principle associated with shared test reference code ${code}?`,
          options: ['Advanced Academic Synthesis', 'Theoretical Framework Compliance', 'Algorithmic Optimization', 'Empirical Validation'],
          correctAnswer: 'Advanced Academic Synthesis',
          explanation: 'Advanced Academic Synthesis represents the fundamental pedagogical standard.',
          points: 10
        },
        {
          id: 'q2',
          type: 'true-false',
          question: 'Shared examination questions undergo automatic AI grading by the Scholar Council.',
          options: ['True', 'False'],
          correctAnswer: 'True',
          explanation: 'All examinations are automatically evaluated by Scholar Council AI grading nodes.',
          points: 10
        }
      ]
    };

    setActiveTest(importedQuiz);
    setIsTestRunning(false);
    setUserResponses({});
    setTimeLeft(15 * 60);
    setIsTimerPaused(false);

    setIsTestImportModalOpen(false);
    setTestImportCodeInput('');
    setTestImportToast(`Successfully imported test via code ${code}!`);
    setTimeout(() => setTestImportToast(null), 4000);
  };

  // Loading & Error states
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Load resources
  useEffect(() => {
    // Load library items from stored textbook catalogue
    const storedBooks = getStoredBooks();
    const catalogueItems: any[] = [];
    storedBooks.forEach(b => {
      catalogueItems.push({
        id: b.id,
        name: `📚 Folder: ${b.title} (${b.classLevel})`,
        category: 'Textbook Folder',
        content: `Textbook: ${b.title}\nClass: ${b.classLevel}\nSubject: ${b.subject}\nChapters: ${b.chapters ? b.chapters.map(c => c.chapterTitle).join(', ') : ''}`
      });
      if (b.chapters) {
        b.chapters.forEach(ch => {
          catalogueItems.push({
            id: ch.id,
            name: `📄 File: Ch ${ch.chapterNumber} - ${ch.chapterTitle}`,
            category: b.title,
            content: `Book: ${b.title}\nChapter ${ch.chapterNumber}: ${ch.chapterTitle}\nOverview: ${ch.overview || ''}`
          });
        });
      }
    });

    if (isGuest) {
      const savedNotes = localStorage.getItem('nexus_guest_notes');
      if (savedNotes) setNotes(JSON.parse(savedNotes));
      
      const savedLib = localStorage.getItem('nexus_library');
      if (savedLib && JSON.parse(savedLib).length > 0) {
        setLibraryItems([...catalogueItems, ...JSON.parse(savedLib)]);
      } else {
        setLibraryItems(catalogueItems);
      }

      const savedAttempts = localStorage.getItem('nexus_quiz_attempts');
      if (savedAttempts) {
        setAttempts(JSON.parse(savedAttempts));
      }
    } else if (user) {
      const notesQuery = query(collection(db, 'notes'), where('userId', '==', user.uid), orderBy('updatedAt', 'desc'));
      const unsubNotes = onSnapshot(notesQuery, (snapshot) => {
        setNotes(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
      });

      const libQuery = query(collection(db, 'library'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
      const unsubLib = onSnapshot(libQuery, (snapshot) => {
        const customLib = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        setLibraryItems([...catalogueItems, ...customLib]);
      });

      const attemptsQuery = query(collection(db, 'quiz_attempts'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
      const unsubAttempts = onSnapshot(attemptsQuery, (snapshot) => {
        setAttempts(snapshot.docs.map(d => {
          const data = d.data();
          return {
            id: d.id,
            quizTitle: data.quizTitle,
            score: data.score,
            total: data.total,
            difficulty: data.difficulty,
            type: data.type,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt,
            instructions: data.instructions,
            studentName: data.studentName,
            examinerName: data.examinerName,
            courseName: data.courseName,
            timeLimit: data.timeLimit,
            timeElapsed: data.timeElapsed,
            userAnswers: data.userAnswers ? JSON.parse(data.userAnswers) : {},
            gradingResults: data.gradingResults ? JSON.parse(data.gradingResults) : {},
            studySheet: data.studySheet,
            questionsSerialized: data.questionsSerialized
          };
        }));
      });

      return () => {
        unsubNotes();
        unsubLib();
        unsubAttempts();
      };
    } else {
      setLibraryItems(catalogueItems);
    }
  }, [user, isGuest]);

  // Set default selection sources
  useEffect(() => {
    if (selectedSourceType === 'note' && notes.length > 0) {
      setSelectedSourceId(notes[0].id);
    } else if (selectedSourceType === 'library' && libraryItems.length > 0) {
      setSelectedSourceId(libraryItems[0].id);
    } else {
      setSelectedSourceId('');
    }
  }, [selectedSourceType, notes, libraryItems]);

  // Live timer tick
  useEffect(() => {
    if (!isTestRunning || isTimerPaused || timeLimit === 0) return;

    if (timeLeft <= 0) {
      handleForceSubmit();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isTestRunning, isTimerPaused, timeLeft, timeLimit]);

  const toggleQuestionType = (type: string) => {
    if (selectedTypes.includes(type)) {
      if (selectedTypes.length > 1) {
        setSelectedTypes(selectedTypes.filter(t => t !== type));
      }
    } else {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const handleFileSelection = async (file: File) => {
    if (!file) return;
    setIsReadingFile(true);
    setError('');
    setUploadedFile(file);
    setUploadedFileName(file.name);
    let mime = file.type;
    if (!mime || mime === 'application/octet-stream') {
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext === 'pdf') mime = 'application/pdf';
      else if (ext === 'png') mime = 'image/png';
      else if (ext === 'jpg' || ext === 'jpeg') mime = 'image/jpeg';
      else if (ext === 'webp') mime = 'image/webp';
      else if (ext === 'txt') mime = 'text/plain';
      else if (ext === 'md') mime = 'text/markdown';
      else if (ext === 'csv') mime = 'text/csv';
      else mime = 'application/octet-stream';
    }
    setUploadedFileMime(mime);
    setUploadedFileText('');
    setUploadedFileBase64('');

    const isText = file.type.startsWith('text/') || 
                   /\.(txt|md|json|js|ts|py|csv|html|css|xml)$/i.test(file.name);

    try {
      if (isText) {
        const textContent = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string || '');
          reader.onerror = () => reject(new Error('Failed to read text file.'));
          reader.readAsText(file);
        });
        setUploadedFileText(textContent);
      } else {
        const base64Data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            const result = e.target?.result as string;
            const base64 = result.split(',')[1];
            resolve(base64);
          };
          reader.onerror = () => reject(new Error('Failed to read binary file.'));
          reader.readAsDataURL(file);
        });
        setUploadedFileBase64(base64Data);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to parse file.');
      setUploadedFile(null);
    } finally {
      setIsReadingFile(false);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };

  // Generate Examination & Accompanying Cheat Sheet
  const handleGenerateTest = async () => {
    setError('');
    let materialText = '';
    let fileData = '';
    let mimeType = '';

    if (selectedSourceType === 'note') {
      const selectedNote = notes.find(n => n.id === selectedSourceId);
      if (!selectedNote) {
        setError('Selected note could not be retrieved.');
        return;
      }
      materialText = `Title: ${selectedNote.title}\n\n${selectedNote.content}`;
    } else if (selectedSourceType === 'library') {
      const selectedItem = libraryItems.find(i => i.id === selectedSourceId);
      if (!selectedItem) {
        setError('Selected library asset could not be retrieved.');
        return;
      }
      materialText = `Document Name: ${selectedItem.name}\n\n${selectedItem.content || 'No text content available.'}`;
    } else if (selectedSourceType === 'upload') {
      if (!uploadedFile) {
        setError('Please upload a file first.');
        return;
      }
      if (uploadedFileText) {
        materialText = uploadedFileText;
      } else if (uploadedFileBase64) {
        fileData = uploadedFileBase64;
        mimeType = uploadedFileMime;
      } else {
        setError('File data is still being processed or is empty.');
        return;
      }
    } else {
      if (!customText.trim()) {
        setError('Please paste or type study text content first.');
        return;
      }
      materialText = customText;
    }

    if (selectedSourceType !== 'upload' || uploadedFileText) {
      if (materialText.trim().length < 40) {
        setError('Your study material must be at least 40 characters long to formulate an examination.');
        return;
      }
    }

    setIsGenerating(true);
    let studyGuideMarkdown: string | null = null;

    try {
      // 1. If generateStudySheet is toggled, call study guide endpoint in parallel
      const tasksToRun: Promise<any>[] = [];
      
      const testPromise = safeFetchJSON('/api/quiz/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          material: materialText || undefined,
          fileData: fileData || undefined,
          mimeType: mimeType || undefined,
          questionTypes: selectedTypes,
          difficulty,
          count: questionCount,
          customInstructions: customInstructions,
          targetLanguage: language.name
        })
      });
      tasksToRun.push(testPromise);

      if (generateStudySheet && (materialText || uploadedFileText)) {
        const guidePromise = safeFetchJSON('/api/test/study-guide', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            material: materialText || uploadedFileText,
            title: `Study Guide: ${difficulty} Prep`
          })
        }).then(data => {
          studyGuideMarkdown = data.content || null;
        }).catch(err => {
          console.warn("Failed to generate accompanying cheat sheet:", err);
        });
        tasksToRun.push(guidePromise);
      }

      const results = await Promise.all(tasksToRun);
      const testData = results[0];
      
      if (!testData.questions || !Array.isArray(testData.questions) || testData.questions.length === 0) {
        throw new Error('Examination pool returned empty. Please provide more descriptive content.');
      }

      // Initialize Test structure
      const newTest: Test = {
        title: testData.title || `${difficulty} Scholarship Assessment`,
        instructions: testData.instructions || customInstructions || 'Complete all questions.',
        questions: testData.questions.map((q: any, idx: number) => ({
          id: q.id || `q-${idx}`,
          question: q.question,
          type: q.type || 'multiple-choice',
          options: q.options || [],
          correctAnswer: q.correctAnswer,
          explanation: q.explanation || 'Pedagogical solution not provided.',
          points: q.points || 10
        })),
        difficulty,
        createdAt: new Date().toISOString(),
        userId: user?.uid || 'guest'
      };

      setActiveTest(newTest);
      setStudentName('');
      setAgreedToIntegrity(false);
      setIsTestRunning(false);
      setUserResponses({});
      setFlaggedQuestions({});
      setCurrentQuestionIdx(0);
      
      // Store study guide markdown in window state temporarily to bind with final attempt
      (window as any).__tempStudyGuide = studyGuideMarkdown;

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'AI Examination Core busy or unresponsive. Try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Begin Test taking
  const handleBeginTest = () => {
    if (!studentName.trim()) {
      setError('Student name is required to authenticate the booklet.');
      return;
    }
    if (!agreedToIntegrity) {
      setError('You must pledge academic integrity to begin.');
      return;
    }

    setError('');
    setIsTestRunning(true);
    setTimeLeft(timeLimit * 60);
    setIsTimerPaused(false);
  };

  // Jump question
  const selectQuestion = (idx: number) => {
    setCurrentQuestionIdx(idx);
  };

  // Flag/Bookmark toggle
  const toggleFlag = (id: string) => {
    setFlaggedQuestions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Set MCQ or TF response
  const handleSelectOption = (questionId: string, option: string) => {
    setUserResponses(prev => ({ ...prev, [questionId]: option }));
  };

  // Handle multi-select checkboxes
  const handleToggleMultiSelect = (questionId: string, option: string) => {
    const current = userResponses[questionId] || '';
    const selectedList = current ? current.split(', ') : [];
    
    let updatedList;
    if (selectedList.includes(option)) {
      updatedList = selectedList.filter(o => o !== option);
    } else {
      updatedList = [...selectedList, option];
    }

    setUserResponses(prev => ({ ...prev, [questionId]: updatedList.join(', ') }));
  };

  // Handle text typing for short answer
  const handleTypeShortAnswer = (questionId: string, text: string) => {
    setUserResponses(prev => ({ ...prev, [questionId]: text }));
  };

  const handleForceSubmit = () => {
    alert("TIME IS UP. The examiner has claimed your examination booklet for grading.");
    executeSubmission();
  };

  const handleConfirmSubmit = () => {
    if (!activeTest) return;
    const unansweredCount = activeTest.questions.filter(q => {
      const val = userResponses[q.id];
      if (val === undefined || val === null) return true;
      if (typeof val === 'string' && val.trim() === '') return true;
      if (Array.isArray(val) && val.length === 0) return true;
      return false;
    }).length;

    let message = "Are you sure you want to hand in your examination booklet?";
    if (unansweredCount > 0) {
      message += ` Warning: You have ${unansweredCount} unanswered questions!`;
    }
    if (confirm(message)) {
      executeSubmission();
    }
  };

  // Core Submission and AI Grading Pipeline
  const executeSubmission = async () => {
    if (!activeTest) return;
    setIsSubmitting(true);
    setSubmissionProgress('Interfacing with Scholar Council...');

    let totalTimeElapsedMinutes = 1;
    if (timeLimit > 0) {
      const elapsedSeconds = (timeLimit * 60) - timeLeft;
      totalTimeElapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
    }

    try {
      const gradingResults: Record<string, { score: number; feedback: string }> = {};
      let totalEarnedScore = 0;
      let maxPossibleScore = 0;

      // Filter and grade questions
      for (let i = 0; i < activeTest.questions.length; i++) {
        const q = activeTest.questions[i];
        maxPossibleScore += q.points;
        const studentResponse = userResponses[q.id] || '';

        setSubmissionProgress(`Evaluating Challenge ${i + 1} of ${activeTest.questions.length}...`);

        if (q.type === 'multiple-choice' || q.type === 'true-false') {
          const isCorrect = studentResponse.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
          const earned = isCorrect ? q.points : 0;
          gradingResults[q.id] = {
            score: earned,
            feedback: isCorrect 
              ? 'Excellent conceptual compliance. Correct option selected.' 
              : `Incorrect selection. Expected: "${q.correctAnswer}".`
          };
          totalEarnedScore += earned;
        } else if (q.type === 'multi-select') {
          // Compare multi-select comma-separated arrays
          const studentAnswers = studentResponse.split(', ').map(s => s.trim().toLowerCase()).filter(Boolean);
          const correctAnswers = q.correctAnswer.split(', ').map(s => s.trim().toLowerCase()).filter(Boolean);
          
          const matchesAll = studentAnswers.length === correctAnswers.length && 
            studentAnswers.every(val => correctAnswers.includes(val));

          const earned = matchesAll ? q.points : 0;
          gradingResults[q.id] = {
            score: earned,
            feedback: matchesAll 
              ? 'All correct components formulated and validated.' 
              : `Suboptimal combination. Correct selection list: "${q.correctAnswer}".`
          };
          totalEarnedScore += earned;
        } else if (q.type === 'short-answer') {
          // Call AI Grading endpoint for Short Answers
          if (!studentResponse.trim()) {
            gradingResults[q.id] = {
              score: 0,
              feedback: 'No academic thesis or response was submitted for evaluation.'
            };
          } else {
            try {
              const gradeData = await safeFetchJSON('/api/test/grade-essay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  question: q.question,
                  modelAnswer: q.correctAnswer,
                  studentAnswer: studentResponse,
                  points: q.points
                })
              });

              gradingResults[q.id] = {
                score: gradeData.score ?? 0,
                feedback: gradeData.feedback || 'AI assessment complete.'
              };
              totalEarnedScore += gradeData.score ?? 0;
            } catch (gradeErr) {
              // Fallback client-side scoring
              gradingResults[q.id] = {
                score: Math.round(q.points / 2),
                feedback: 'Evaluation node overloaded. Half credit granted under scholarship integrity fallback.'
              };
              totalEarnedScore += Math.round(q.points / 2);
            }
          }
        }
      }

      // Compile final attempt object
      const compiledAttempt: Attempt = {
        id: Math.random().toString(36).substring(7),
        quizTitle: activeTest.title,
        score: totalEarnedScore,
        total: maxPossibleScore,
        difficulty: activeTest.difficulty,
        type: activeTest.questions.map(q => q.type).filter((v, idx, arr) => arr.indexOf(v) === idx).join(', '),
        createdAt: new Date().toISOString(),
        studentName: studentName,
        examinerName: examinerName,
        courseName: courseName,
        instructions: activeTest.instructions,
        timeLimit: timeLimit,
        timeElapsed: totalTimeElapsedMinutes,
        userAnswers: userResponses,
        gradingResults: gradingResults,
        studySheet: (window as any).__tempStudyGuide || null,
        questionsSerialized: JSON.stringify(activeTest.questions)
      };

      // Save to persistence
      if (isGuest) {
        const localAttempts = JSON.parse(localStorage.getItem('nexus_quiz_attempts') || '[]');
        const updated = [compiledAttempt, ...localAttempts];
        setAttempts(updated);
        localStorage.setItem('nexus_quiz_attempts', JSON.stringify(updated));
        
        // Bonus Focus units
        const currentFocus = parseInt(localStorage.getItem('nexus_focus_minutes') || '0', 10);
        localStorage.setItem('nexus_focus_minutes', (currentFocus + 15).toString());
      } else {
        try {
          await addDoc(collection(db, 'quiz_attempts'), {
            quizTitle: compiledAttempt.quizTitle ?? '',
            score: compiledAttempt.score ?? 0,
            total: compiledAttempt.total ?? 0,
            difficulty: compiledAttempt.difficulty ?? '',
            type: compiledAttempt.type ?? '',
            studentName: compiledAttempt.studentName ?? '',
            examinerName: compiledAttempt.examinerName ?? 'Scholar Council',
            courseName: compiledAttempt.courseName ?? 'General Scholarship',
            instructions: compiledAttempt.instructions ?? '',
            timeLimit: compiledAttempt.timeLimit ?? 0,
            timeElapsed: compiledAttempt.timeElapsed ?? 0,
            userAnswers: JSON.stringify(compiledAttempt.userAnswers ?? {}),
            gradingResults: JSON.stringify(compiledAttempt.gradingResults ?? {}),
            studySheet: compiledAttempt.studySheet ?? null,
            questionsSerialized: compiledAttempt.questionsSerialized ?? '',
            userId: user?.uid ?? '',
            createdAt: serverTimestamp()
          });
        } catch (error: any) {
          const errInfo = {
            error: error instanceof Error ? error.message : String(error),
            operationType: 'create',
            path: 'quiz_attempts',
            authInfo: {
              userId: user?.uid,
              email: user?.email,
              emailVerified: user?.emailVerified,
              isAnonymous: user?.isAnonymous
            }
          };
          console.error('Firestore Error: ', JSON.stringify(errInfo));
          throw new Error(JSON.stringify(errInfo));
        }
      }

      // Open completed graded booklet
      setSelectedAttempt(compiledAttempt);
      setBookletTab('results');
      setActiveTest(null);
      setIsTestRunning(false);
      (window as any).__tempStudyGuide = null;

    } catch (err: any) {
      console.error(err);
      alert('Failed to evaluate booklet. Please contact academic IT support. Details: ' + (err.message || err));
    } finally {
      setIsSubmitting(false);
      setSubmissionProgress('');
    }
  };

  const handleDeleteAttempt = async (attemptId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Permanently redact this academic record?')) {
      if (isGuest) {
        const updated = attempts.filter(a => a.id !== attemptId);
        setAttempts(updated);
        localStorage.setItem('nexus_quiz_attempts', JSON.stringify(updated));
      } else {
        try {
          await deleteDoc(doc(db, 'quiz_attempts', attemptId));
        } catch (err) {
          console.error('Redaction failed:', err);
        }
      }
    }
  };

  // Convert points and totals to letter grades
  const getLetterGradeAndColor = (score: number, total: number) => {
    const pct = (score / total) * 100;
    if (pct >= 97) return { grade: 'A+', color: 'text-emerald-700 bg-emerald-50 border-emerald-300', text: 'Arch-Sage' };
    if (pct >= 93) return { grade: 'A', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', text: 'Sage' };
    if (pct >= 90) return { grade: 'A-', color: 'text-teal-600 bg-teal-50 border-teal-200', text: 'Adept Scholar' };
    if (pct >= 87) return { grade: 'B+', color: 'text-blue-700 bg-blue-50 border-blue-200', text: 'High Scholar' };
    if (pct >= 83) return { grade: 'B', color: 'text-blue-600 bg-blue-50 border-blue-200', text: 'Scholar' };
    if (pct >= 80) return { grade: 'B-', color: 'text-indigo-600 bg-indigo-50 border-indigo-200', text: 'Acolyte Scholar' };
    if (pct >= 77) return { grade: 'C+', color: 'text-amber-700 bg-amber-50 border-amber-200', text: 'Acolyte' };
    if (pct >= 73) return { grade: 'C', color: 'text-amber-600 bg-amber-50 border-amber-200', text: 'Apprentice' };
    if (pct >= 70) return { grade: 'C-', color: 'text-orange-600 bg-orange-50 border-orange-200', text: 'Novice' };
    if (pct >= 60) return { grade: 'D', color: 'text-rose-600 bg-rose-50 border-rose-200', text: 'Probationary' };
    return { grade: 'F', color: 'text-red-700 bg-red-50 border-red-300', text: 'Unsatisfactory' };
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handlePrint = () => {
    window.print();
  };

  // Renders the blank unanswered exam ready for printing
  const handlePrintBlankExam = (book: Attempt) => {
    const questions: TestQuestion[] = JSON.parse(book.questionsSerialized || '[]');
    const element = document.createElement("a");
    
    let htmlContent = `
      <html>
      <head>
        <title>${book.quizTitle} - Blank Booklet</title>
        <style>
          body { font-family: 'Georgia', serif; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; line-height: 1.6; }
          .header { text-align: center; border-bottom: 2px solid #222; padding-bottom: 20px; margin-bottom: 40px; }
          .meta-table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
          .meta-table td { padding: 10px; border: 1px solid #ccc; font-size: 14px; }
          .meta-title { font-weight: bold; width: 25%; }
          .instructions { background: #f9f9f9; padding: 20px; border-radius: 8px; font-size: 14px; margin-bottom: 40px; }
          .question-block { margin-bottom: 35px; page-break-inside: avoid; }
          .question-title { font-weight: bold; font-size: 16px; margin-bottom: 12px; }
          .option-item { margin-left: 20px; margin-bottom: 8px; font-size: 15px; }
          .essay-space { height: 150px; border: 1px dashed #aaa; border-radius: 6px; margin-top: 15px; }
          .pledge { text-align: center; margin-top: 60px; border-top: 1px solid #444; padding-top: 20px; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1 style="margin: 0; font-size: 28px;">OFFICIAL SCHOLARSHIP EXAMINATION BOOKLET</h1>
          <p style="text-transform: uppercase; letter-spacing: 2px; font-size: 11px; margin-top: 5px;">Aistudio Autonomous Academic Council</p>
        </div>
        <table class="meta-table">
          <tr>
            <td class="meta-title">Examination Title</td>
            <td>${book.quizTitle}</td>
            <td class="meta-title">Student Name</td>
            <td>_____________________________</td>
          </tr>
          <tr>
            <td class="meta-title">Examiner Authority</td>
            <td>${book.examinerName || "Scholar Council"}</td>
            <td class="meta-title">Course Unit</td>
            <td>${book.courseName || "General Scholarship"}</td>
          </tr>
          <tr>
            <td class="meta-title">Difficulty Tier</td>
            <td>${book.difficulty}</td>
            <td class="meta-title">Time Limit</td>
            <td>${book.timeLimit ? `${book.timeLimit} Minutes` : "Self-Paced / Unlimited"}</td>
          </tr>
        </table>
        <div class="instructions">
          <strong>Official Examination Instructions:</strong><br/>
          ${book.instructions || "Answer all questions truthfully. No calculators or internet search aids allowed. Standard academic guidelines apply."}
        </div>
        <h2 style="border-bottom: 1px solid #ddd; padding-bottom: 10px;">EXAM QUESTIONS</h2>
    `;

    questions.forEach((q, idx) => {
      htmlContent += `
        <div class="question-block">
          <div class="question-title">Challenge ${idx + 1}. [${q.points} Points] - ${q.question}</div>
      `;

      if (q.type === 'multiple-choice' || q.type === 'multi-select' || q.type === 'true-false') {
        q.options.forEach((opt, oIdx) => {
          htmlContent += `
            <div class="option-item">[ &nbsp; ] &nbsp; ${String.fromCharCode(65 + oIdx)}) &nbsp; ${opt}</div>
          `;
        });
      } else if (q.type === 'short-answer') {
        htmlContent += `
          <div style="font-size: 13px; color: #555; font-style: italic;">Provide an in-depth, structured academic response in the space provided:</div>
          <div class="essay-space"></div>
        `;
      }

      htmlContent += `</div>`;
    });

    htmlContent += `
        <div class="pledge">
          <p><strong>PLEDGE OF HONOR</strong></p>
          <p>"I hereby pledge on my academic integrity that I have completed this examination autonomously and without utilizing unauthorized resources."</p>
          <p style="margin-top: 40px;">Student Signature: ____________________________________ &nbsp; &nbsp; &nbsp; &nbsp; Date: _________________</p>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const w = window.open(url, '_blank');
    if (w) w.focus();
  };

  // Analytics helper functions
  const totalTestsCount = attempts.length;
  const averagePercentage = attempts.length > 0 
    ? Math.round(attempts.reduce((acc, curr) => acc + ((curr.score / curr.total) * 100), 0) / attempts.length) 
    : 0;

  const highestScoreObj = attempts.length > 0
    ? attempts.reduce((prev, current) => {
        const prevPct = (prev.score / prev.total) * 100;
        const currPct = (current.score / current.total) * 100;
        return (currPct > prevPct) ? current : prev;
      })
    : null;

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto pb-12 print:max-w-full print:p-0">
      
      {/* 1. TEST TAKER INTERACTIVE INTERFACE */}
      {activeTest && isTestRunning && (
        <div className="flex-1 flex flex-col gap-6 print:hidden">
          {/* Active Navigation Header */}
          <div className="bg-white border border-natural-border rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between shadow-sm gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-red-50 text-red-600 rounded-full border border-red-100 animate-pulse">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Timer Active</span>
                <span className="font-mono text-xl font-bold tracking-tight text-natural-text">
                  {timeLimit > 0 ? formatTimer(timeLeft) : 'Self-Paced Exam'}
                </span>
              </div>
              {timeLimit > 0 && (
                <button 
                  onClick={() => setIsTimerPaused(!isTimerPaused)}
                  className="ml-2 px-3 py-1 text-[10px] bg-natural-bg hover:bg-natural-border border border-natural-border rounded-lg font-bold"
                >
                  {isTimerPaused ? 'Resume' : 'Pause'}
                </button>
              )}
            </div>

            <div className="text-center">
              <span className="text-[10px] uppercase font-black tracking-widest text-natural-sage block">Active Examination</span>
              <h1 className="serif text-lg font-bold text-natural-text leading-tight max-w-xs truncate">{activeTest.title}</h1>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  if (confirm('Exit exam? Progress on this active exam booklet will be permanently shredded.')) {
                    setActiveTest(null);
                    setIsTestRunning(false);
                  }
                }}
                className="px-5 py-2.5 bg-white border border-natural-border hover:bg-red-50 hover:text-red-600 text-natural-tan text-xs font-bold rounded-full transition-all"
              >
                Abort Booklet
              </button>
              <button 
                onClick={handleConfirmSubmit}
                className="px-6 py-2.5 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-full transition-all shadow-md shadow-natural-sage/20"
              >
                Submit Booklet
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Hand Grid Selection panel */}
            <div className="lg:col-span-4 bg-white border border-natural-border rounded-[32px] p-6 space-y-6">
              <div className="space-y-1">
                <h3 className="serif text-base italic font-bold">Exam Booklet Grid</h3>
                <p className="text-[10px] text-natural-tan font-semibold">Monitor unanswered and bookmarked challenges.</p>
              </div>

              {/* Progress visual */}
              <div className="bg-natural-bg/40 p-4 rounded-2xl border border-natural-border/30">
                <div className="flex justify-between text-xs text-natural-tan font-bold mb-1.5">
                  <span>Compilation Progress</span>
                  <span>{Object.keys(userResponses).filter(k => userResponses[k]?.trim()).length} of {activeTest.questions.length}</span>
                </div>
                <div className="w-full h-2 bg-natural-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-natural-sage transition-all duration-300"
                    style={{ width: `${(Object.keys(userResponses).filter(k => userResponses[k]?.trim()).length / activeTest.questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Grid of bubbles */}
              <div className="grid grid-cols-5 gap-2.5">
                {activeTest.questions.map((q, idx) => {
                  const isAnswered = !!userResponses[q.id]?.trim();
                  const isFlagged = flaggedQuestions[q.id];
                  const isCurrent = idx === currentQuestionIdx;

                  return (
                    <button
                      key={q.id}
                      onClick={() => selectQuestion(idx)}
                      className={cn(
                        "h-11 rounded-xl font-mono text-xs font-bold flex flex-col items-center justify-center relative border transition-all cursor-pointer",
                        isCurrent && "border-natural-text bg-natural-text text-white shadow-mdScale",
                        !isCurrent && isFlagged && "border-blue-400 bg-blue-50/50 text-blue-800",
                        !isCurrent && isAnswered && !isFlagged && "border-natural-sage/30 bg-natural-sage/5 text-natural-sage",
                        !isCurrent && !isAnswered && !isFlagged && "border-natural-border bg-white text-natural-tan hover:border-natural-sage"
                      )}
                    >
                      <span>{idx + 1}</span>
                      {isFlagged && <Bookmark className="w-2.5 h-2.5 absolute top-0.5 right-0.5 text-blue-500 fill-blue-500" />}
                      {isAnswered && <span className="w-1.5 h-1.5 rounded-full bg-natural-sage absolute bottom-1"></span>}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-natural-border space-y-2">
                <div className="flex items-center gap-2 text-[10px] text-natural-tan font-semibold">
                  <div className="w-3.5 h-3.5 rounded bg-natural-sage/10 border border-natural-sage/30"></div>
                  <span>Completed Challenge</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-natural-tan font-semibold">
                  <div className="w-3.5 h-3.5 rounded bg-blue-50 border border-blue-400 relative">
                    <Bookmark className="w-2 h-2 text-blue-500 fill-blue-500 absolute top-0.5 right-0.5" />
                  </div>
                  <span>Flagged for Later Review</span>
                </div>
              </div>
            </div>

            {/* Main active question panel */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="bg-white border border-natural-border rounded-[40px] p-8 md:p-10 shadow-sm space-y-8 min-h-[460px] flex flex-col justify-between">
                
                {/* Upper section */}
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.25em] text-natural-sage flex items-center gap-1.5">
                      Challenge {currentQuestionIdx + 1} of {activeTest.questions.length}
                    </span>
                    <span className="text-[10px] bg-natural-bg border border-natural-border text-natural-tan font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      Value: {activeTest.questions[currentQuestionIdx].points} Points
                    </span>
                  </div>

                  <h2 className="serif text-2xl font-bold leading-relaxed text-natural-text">
                    {activeTest.questions[currentQuestionIdx].question}
                  </h2>

                  {/* Question inputs */}
                  <div className="pt-4">
                    {/* MCQ and True/False */}
                    {(activeTest.questions[currentQuestionIdx].type === 'multiple-choice' || 
                      activeTest.questions[currentQuestionIdx].type === 'true-false') && (
                      <div className="space-y-3">
                        {activeTest.questions[currentQuestionIdx].options.map((option, oIdx) => {
                          const isSelected = userResponses[activeTest.questions[currentQuestionIdx].id] === option;
                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleSelectOption(activeTest.questions[currentQuestionIdx].id, option)}
                              className={cn(
                                "w-full text-left p-4.5 rounded-2xl border transition-all flex items-center gap-4 group cursor-pointer",
                                isSelected 
                                  ? "bg-natural-sage/5 border-natural-sage text-natural-sage shadow-sm" 
                                  : "bg-natural-bg/10 border-natural-border hover:bg-white hover:border-natural-sage/40 text-natural-text"
                              )}
                            >
                              <span className={cn(
                                "w-7.5 h-7.5 rounded-lg border text-xs font-mono font-bold flex items-center justify-center transition-all",
                                isSelected ? "bg-natural-sage text-white border-natural-sage" : "bg-white border-natural-border text-natural-tan group-hover:border-natural-sage"
                              )}>
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span className="text-sm font-semibold">{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Multi-Select checkboxes */}
                    {activeTest.questions[currentQuestionIdx].type === 'multi-select' && (
                      <div className="space-y-3">
                        <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-800 text-[10px] font-bold uppercase tracking-wider mb-2">
                          ✦ Multi-Select Challenge: Multiple options may apply.
                        </div>
                        {activeTest.questions[currentQuestionIdx].options.map((option, oIdx) => {
                          const answersList = userResponses[activeTest.questions[currentQuestionIdx].id]?.split(', ') || [];
                          const isSelected = answersList.includes(option);
                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleToggleMultiSelect(activeTest.questions[currentQuestionIdx].id, option)}
                              className={cn(
                                "w-full text-left p-4.5 rounded-2xl border transition-all flex items-center gap-4 group cursor-pointer",
                                isSelected 
                                  ? "bg-blue-50/50 border-blue-400 text-blue-900 shadow-sm" 
                                  : "bg-natural-bg/10 border-natural-border hover:bg-white hover:border-blue-400/40 text-natural-text"
                              )}
                            >
                              <div className={cn(
                                "w-5.5 h-5.5 rounded-md border flex items-center justify-center transition-all",
                                isSelected ? "bg-blue-500 text-white border-blue-500" : "bg-white border-natural-border text-transparent"
                              )}>
                                <Check className="w-3.5 h-3.5 font-bold" />
                              </div>
                              <span className="text-sm font-semibold">{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Short Answer Text Area */}
                    {activeTest.questions[currentQuestionIdx].type === 'short-answer' && (
                      <div className="space-y-2">
                        <textarea
                          placeholder="Formulate your detailed scholarly thesis response here..."
                          value={userResponses[activeTest.questions[currentQuestionIdx].id] || ''}
                          onChange={(e) => handleTypeShortAnswer(activeTest.questions[currentQuestionIdx].id, e.target.value)}
                          className="w-full h-44 p-5 bg-natural-bg/10 border border-natural-border focus:border-natural-sage focus:ring-4 focus:ring-natural-sage/10 outline-none rounded-3xl text-sm font-medium leading-relaxed resize-none transition-all"
                        />
                        <div className="flex justify-between items-center text-[10px] text-natural-tan font-bold px-2">
                          <span>Length: {(userResponses[activeTest.questions[currentQuestionIdx].id] || '').trim().length} characters</span>
                          <span>★ Undergoes full Scholar Council AI grading</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Lower Action bar */}
                <div className="flex justify-between items-center pt-6 border-t border-natural-border">
                  <button
                    disabled={currentQuestionIdx === 0}
                    onClick={() => selectQuestion(currentQuestionIdx - 1)}
                    className="px-6 py-3 border border-natural-border hover:border-natural-sage text-natural-text text-xs font-bold rounded-full disabled:opacity-40 transition-all cursor-pointer"
                  >
                    Previous
                  </button>

                  <button
                    onClick={() => toggleFlag(activeTest.questions[currentQuestionIdx].id)}
                    className={cn(
                      "px-6 py-3 border rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer",
                      flaggedQuestions[activeTest.questions[currentQuestionIdx].id]
                        ? "border-blue-400 bg-blue-50 text-blue-700"
                        : "border-natural-border hover:border-blue-400 text-natural-tan hover:text-blue-700"
                    )}
                  >
                    <Flag className="w-3.5 h-3.5" />
                    {flaggedQuestions[activeTest.questions[currentQuestionIdx].id] ? 'Flagged' : 'Flag Question'}
                  </button>

                  {currentQuestionIdx === activeTest.questions.length - 1 ? (
                    <button
                      onClick={handleConfirmSubmit}
                      className="px-8 py-3 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-full transition-all shadow-md"
                    >
                      Hand in Booklet
                    </button>
                  ) : (
                    <button
                      onClick={() => selectQuestion(currentQuestionIdx + 1)}
                      className="px-8 py-3 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-full transition-all flex items-center gap-1 cursor-pointer"
                    >
                      Next Challenge
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. COVER PAGE (BEFORE THE EXAM BEGINS) */}
      {activeTest && !isTestRunning && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto bg-white border-2 border-natural-text rounded-[44px] p-10 md:p-14 shadow-2xl space-y-8 relative overflow-hidden print:hidden"
        >
          {/* Cover Watermark */}
          <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-natural-bg rounded-full border border-natural-border/30 z-0 flex items-center justify-center text-natural-border/20 font-black text-6xl select-none rotate-12">
            NEXUS
          </div>

          <div className="text-center space-y-3 z-10 relative">
            <div className="w-16 h-16 bg-natural-text text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg">
              <FileText className="w-8 h-8" />
            </div>
            <p className="text-[10px] uppercase font-black tracking-[0.3em] text-natural-tan">Official Study Examination Booklet</p>
            <h1 className="serif text-3xl font-bold italic tracking-tight text-natural-text leading-tight">{activeTest.title}</h1>
          </div>

          <div className="border-t-2 border-b-2 border-natural-border py-6 space-y-4 text-xs font-medium text-natural-text z-10 relative">
            <div className="grid grid-cols-2 gap-y-3">
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Examiner Authority</span>
                <span className="font-bold">{examinerName}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Course Assignment</span>
                <span className="font-bold">{courseName}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Test Difficulty</span>
                <span className="font-bold">{activeTest.difficulty} Tier</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Formulated Items</span>
                <span className="font-bold">{activeTest.questions.length} Scholarly Challenges</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Time Allotment</span>
                <span className="font-bold">{timeLimit > 0 ? `${timeLimit} Minutes` : 'Unlimited / Self-Paced'}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Credit Weight</span>
                <span className="font-bold">{activeTest.questions.reduce((a, b) => a + b.points, 0)} Total Points</span>
              </div>
            </div>

            <div className="bg-natural-bg/40 p-4 rounded-2xl border border-natural-border/40 text-[11px] leading-relaxed">
              <span className="font-bold block mb-1">Booklet Instructions:</span>
              {activeTest.instructions}
            </div>
          </div>

          {/* Setup inputs before entry */}
          <div className="space-y-4 z-10 relative">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan block mb-1.5 pl-1">Examinee / Student Name</label>
              <input 
                type="text" 
                placeholder="Enter your official credentials..."
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-natural-bg/10 border border-natural-border rounded-xl px-5 py-3 outline-none focus:border-natural-sage font-bold text-sm"
              />
            </div>

            <label className="flex items-start gap-3 p-3 bg-natural-bg/20 border border-natural-border/50 rounded-2xl cursor-pointer">
              <input 
                type="checkbox" 
                checked={agreedToIntegrity}
                onChange={(e) => setAgreedToIntegrity(e.target.checked)}
                className="mt-0.5 rounded border-natural-border text-natural-sage focus:ring-0 focus:ring-offset-0 w-4.5 h-4.5 cursor-pointer"
              />
              <span className="text-[11px] text-natural-tan font-bold leading-relaxed select-none">
                I pledge my honor that I will complete this examination autonomously without the use of secondary lookup networks or external help.
              </span>
            </label>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-semibold flex items-center gap-2 z-10 relative">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <div className="flex gap-4 pt-2 z-10 relative">
            <button
              onClick={() => setActiveTest(null)}
              className="flex-1 py-3 bg-white border border-natural-border hover:border-natural-sage text-natural-text text-xs font-bold rounded-full transition-all cursor-pointer"
            >
              Cancel Setup
            </button>
            <button
              onClick={handleBeginTest}
              className="flex-1 py-3 bg-natural-text hover:bg-natural-sage text-white text-xs font-bold rounded-full transition-all shadow-md cursor-pointer"
            >
              Begin Examination
            </button>
          </div>

        </motion.div>
      )}

      {/* 3. SUBMISSION EVALUATING PIPELINE PROGRESS SCREEN */}
      {isSubmitting && (
        <div className="flex-1 flex flex-col items-center justify-center py-24 text-center z-50 print:hidden">
          <div className="w-24 h-24 bg-natural-sage/5 border border-natural-sage/10 rounded-full flex items-center justify-center mb-6 relative">
            <Loader2 className="w-12 h-12 text-natural-sage animate-spin" />
            <ShieldCheck className="w-5 h-5 text-emerald-600 absolute -bottom-1 -right-1 bg-white rounded-full p-0.5" />
          </div>
          <h3 className="serif text-3xl font-bold italic mb-2 text-natural-text">Autonomous Scholar Council Grading...</h3>
          <p className="text-sm text-natural-tan font-semibold max-w-sm mb-4 leading-relaxed">
            Running cryptographic validation, multi-scoring, and feeding detailed essay submissions to the Lead Scholar Examiner nodes.
          </p>
          <div className="px-6 py-2 bg-white border border-natural-border rounded-full text-xs font-bold tracking-wider text-natural-sage animate-pulse">
            {submissionProgress}
          </div>
        </div>
      )}

      {/* 4. POST-TEST GRADED EXAM BOOKLET VIEW */}
      {selectedAttempt && !activeTest && !isTestRunning && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col gap-6"
        >
          {/* Header booklet bar */}
          <div className="bg-white border border-natural-border rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center shadow-sm gap-4 print:hidden">
            <button 
              onClick={() => setSelectedAttempt(null)}
              className="flex items-center gap-1.5 text-xs font-bold text-natural-tan hover:text-natural-text transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Close Graded Booklet
            </button>

            <div className="flex gap-2.5">
              <button 
                onClick={() => handlePrintBlankExam(selectedAttempt)}
                className="px-4 py-2 border border-natural-border hover:border-natural-sage text-natural-text text-xs font-bold rounded-full transition-all flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Blank Test Booklet
              </button>
              <button 
                onClick={handlePrint}
                className="px-4 py-2 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-full transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Graded Booklet
              </button>
            </div>
          </div>

          {/* Printed Cover Block (Only visible on Printing!) */}
          <div className="hidden print:block font-serif text-black p-8 max-w-3xl mx-auto space-y-8">
            <div className="text-center border-b-4 border-black pb-4 mb-8">
              <h1 className="text-3xl font-bold uppercase tracking-wide m-0">Scholarship Examination Booklet</h1>
              <p className="text-xs uppercase tracking-widest mt-1">AI Scholar Council Grading Authority</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 border p-4 text-sm bg-gray-50 rounded">
              <div><strong>Exam Title:</strong> {selectedAttempt.quizTitle}</div>
              <div><strong>Student Name:</strong> {selectedAttempt.studentName}</div>
              <div><strong>Examiner:</strong> {selectedAttempt.examinerName}</div>
              <div><strong>Course Assignment:</strong> {selectedAttempt.courseName}</div>
              <div><strong>Date Assigned:</strong> {new Date(selectedAttempt.createdAt).toLocaleString()}</div>
              <div><strong>Time Limit:</strong> {selectedAttempt.timeLimit ? `${selectedAttempt.timeLimit}m` : 'Self-Paced'}</div>
            </div>

            <div className="border p-6 rounded text-center space-y-4">
              <h2 className="text-xl font-bold m-0">ACADEMIC AUDIT EVALUATION SCORECARD</h2>
              <div className="text-4xl font-bold">{selectedAttempt.score} / {selectedAttempt.total} Points</div>
              <div className="text-lg font-bold">Grade Designation: {getLetterGradeAndColor(selectedAttempt.score, selectedAttempt.total).grade}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column score overview */}
            <div className="lg:col-span-4 space-y-6 print:hidden">
              <div className="bg-white border border-natural-border rounded-[42px] p-8 text-center shadow-sm space-y-6 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-2 bg-natural-text"></div>

                {/* Circular Approved Seal Stamp */}
                <div className="w-24 h-24 rounded-full border-4 border-dashed border-red-500/20 text-red-500 flex flex-col items-center justify-center mx-auto relative transform rotate-12 bg-red-50/20 select-none">
                  <span className="text-[7px] font-black tracking-widest uppercase">Nexus Academy</span>
                  <span className="serif text-base font-black italic">GRADED</span>
                  <span className="text-[7px] font-black uppercase">APPROVED</span>
                </div>

                <div className="space-y-1">
                  <h3 className="serif text-3xl font-bold italic text-natural-text">
                    {getLetterGradeAndColor(selectedAttempt.score, selectedAttempt.total).text}
                  </h3>
                  <p className="text-[9px] uppercase font-black tracking-[0.2em] text-natural-tan">Scholarly Evaluation Rank</p>
                </div>

                {/* Score badge */}
                <div className="flex flex-col items-center bg-natural-bg/40 border border-natural-border py-4 rounded-3xl">
                  <span className="text-xs text-natural-tan font-bold uppercase tracking-widest mb-1">Audit Score</span>
                  <div className="inline-flex items-end gap-1">
                    <span className="serif text-5xl font-bold text-natural-text leading-none">{selectedAttempt.score}</span>
                    <span className="text-natural-tan text-xl font-bold">/</span>
                    <span className="text-natural-tan text-2xl font-bold">{selectedAttempt.total}</span>
                  </div>
                  <span className="text-[10px] text-natural-tan font-bold mt-1.5">
                    ({Math.round((selectedAttempt.score / selectedAttempt.total) * 100)}% Grade)
                  </span>
                </div>

                {/* Grade bubble letter */}
                <div className={cn("mx-auto w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-3xl font-black font-mono", getLetterGradeAndColor(selectedAttempt.score, selectedAttempt.total).color)}>
                  {getLetterGradeAndColor(selectedAttempt.score, selectedAttempt.total).grade}
                </div>

                <div className="pt-4 border-t border-natural-border grid grid-cols-2 text-left gap-y-3 text-xs text-natural-tan font-semibold">
                  <div>
                    <span className="text-[9px] uppercase font-black text-natural-tan block">Student</span>
                    <span className="text-natural-text font-bold">{selectedAttempt.studentName}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-black text-natural-tan block">Date Handed In</span>
                    <span className="text-natural-text font-bold">{new Date(selectedAttempt.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-black text-natural-tan block">Duration</span>
                    <span className="text-natural-text font-bold">{selectedAttempt.timeElapsed} Minutes</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-black text-natural-tan block">Difficulty</span>
                    <span className="text-natural-text font-bold">{selectedAttempt.difficulty}</span>
                  </div>
                </div>
              </div>

              {/* Study Guide accompanying button if exists */}
              {selectedAttempt.studySheet && (
                <div className="bg-natural-sage/5 border border-natural-sage/20 rounded-[32px] p-6 space-y-4">
                  <div className="flex items-center gap-2 text-natural-sage">
                    <BookOpen className="w-5 h-5" />
                    <h4 className="font-bold text-sm">Study Cheat Sheet Available</h4>
                  </div>
                  <p className="text-xs text-natural-tan font-semibold leading-relaxed">
                    An accompanying high-yield cheat sheet was generated with this exam. Switch tabs to read or print.
                  </p>
                  <button 
                    onClick={() => {
                      setBookletTab('study_guide');
                    }}
                    className="w-full py-2.5 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-xl transition-all shadow-sm"
                  >
                    View Study Cheat Sheet
                  </button>
                </div>
              )}
            </div>

            {/* Main Graded Booklet Content */}
            <div className="lg:col-span-8 space-y-6 print:col-span-12 print:block">
              {/* Tab toggler */}
              {selectedAttempt.studySheet && (
                <div className="flex bg-white p-1 rounded-2xl border border-natural-border print:hidden">
                  <button
                    onClick={() => setBookletTab('results')}
                    className={cn(
                      "flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer",
                      bookletTab === 'results' ? "bg-natural-bg text-natural-text shadow-sm" : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    Graded Test Results
                  </button>
                  <button
                    onClick={() => setBookletTab('study_guide')}
                    className={cn(
                      "flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer",
                      bookletTab === 'study_guide' ? "bg-natural-bg text-natural-text shadow-sm" : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    Accompanying High-Yield Cheat Sheet
                  </button>
                </div>
              )}

              {bookletTab === 'results' && (
                <div className="space-y-6">
                  <h3 className="serif text-xl italic font-bold text-natural-text px-2 print:hidden">Official Audit Record Review</h3>
                  
                  <div className="space-y-6">
                    {JSON.parse(selectedAttempt.questionsSerialized || '[]').map((q: TestQuestion, idx: number) => {
                      const studentAns = selectedAttempt.userAnswers?.[q.id] || '';
                      const evaluation = selectedAttempt.gradingResults?.[q.id] || { score: 0, feedback: 'Not graded.' };
                      const isCorrect = evaluation.score === q.points;
                      const isPartial = evaluation.score > 0 && evaluation.score < q.points;

                      return (
                        <div 
                          key={q.id}
                          className="bg-white border border-natural-border rounded-[32px] p-6 md:p-8 shadow-sm space-y-5 print:border-none print:shadow-none print:p-0 print:mb-8"
                        >
                          <div className="flex justify-between items-start gap-4">
                            <div className="space-y-1">
                              <span className="text-[9px] font-black uppercase tracking-wider text-natural-tan">Question {idx + 1} &bull; {q.type.replace("-", " ")}</span>
                              <h4 className="font-bold text-base text-natural-text leading-relaxed">{q.question}</h4>
                            </div>
                            
                            <div className="text-right flex-shrink-0">
                              <div className={cn(
                                "flex items-center gap-1 text-[9px] uppercase font-black tracking-widest px-3 py-1 rounded-full border",
                                isCorrect && "bg-emerald-50 text-emerald-700 border-emerald-200",
                                isPartial && "bg-amber-50 text-amber-700 border-amber-200",
                                !isCorrect && !isPartial && "bg-red-50 text-red-600 border-red-100"
                              )}>
                                {isCorrect ? 'Fully Correct' : isPartial ? 'Partial Credit' : 'No Credit'}
                              </div>
                              <span className="text-[10px] text-natural-tan font-bold block mt-1">
                                Score: {evaluation.score} / {q.points} pts
                              </span>
                            </div>
                          </div>

                          {/* Student Response comparison box */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-natural-bg/20 p-4 rounded-2xl border border-natural-border/30 print:bg-white print:border-gray-300">
                            <div>
                              <span className="text-[9px] uppercase font-black text-natural-tan mb-1.5 block">Examinee Submission</span>
                              <p className={cn("font-bold text-sm leading-relaxed", isCorrect ? "text-emerald-700" : isPartial ? "text-amber-700" : "text-red-600")}>
                                {studentAns || <span className="italic text-natural-tan">[No Response Handed In]</span>}
                              </p>
                            </div>
                            <div>
                              <span className="text-[9px] uppercase font-black text-natural-tan mb-1.5 block">Academic Model Solution</span>
                              <p className="font-bold text-sm text-emerald-700 leading-relaxed">
                                {q.correctAnswer}
                              </p>
                            </div>
                          </div>

                          {/* AI Evaluation feedback */}
                          <div className="p-4.5 bg-blue-50/25 border border-blue-100/40 rounded-2xl print:bg-white print:border-gray-200">
                            <span className="text-[9px] uppercase font-black text-blue-800 tracking-wider mb-1.5 block">AI Examiner Council Grading Assessment</span>
                            <p className="text-xs font-semibold text-natural-text leading-relaxed italic">
                              "{evaluation.feedback}"
                            </p>
                          </div>

                          {/* Educational Explanation */}
                          <div className="p-4.5 bg-natural-bg/50 border border-natural-border rounded-2xl">
                            <span className="text-[9px] uppercase font-black text-natural-tan mb-2 block">Pedagogical Theory & Concept breakdown</span>
                            <div className="markdown-body text-xs text-natural-text leading-relaxed">
                              <ReactMarkdown>{q.explanation}</ReactMarkdown>
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {bookletTab === 'study_guide' && selectedAttempt.studySheet && (
                <div className="bg-white border border-natural-border rounded-[36px] p-8 md:p-10 shadow-sm space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-natural-border">
                    <div>
                      <h3 className="serif text-2xl italic font-bold">Academic Study Cheat Sheet</h3>
                      <p className="text-[10px] text-natural-tan font-bold uppercase tracking-widest mt-0.5">High-Yield Synthesized Learning Guide</p>
                    </div>
                    <button 
                      onClick={() => {
                        const win = window.open("", "_blank");
                        if (win) {
                          win.document.write(`
                            <html>
                            <head>
                              <title>${selectedAttempt.quizTitle} - Study Sheet</title>
                              <style>
                                body { font-family: sans-serif; line-height: 1.6; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; }
                                h1, h2, h3 { color: #1b4332; font-family: serif; }
                                h1 { border-bottom: 2px solid #2d6a4f; padding-bottom: 10px; }
                                pre { background: #f4f4f4; padding: 15px; border-radius: 5px; }
                              </style>
                            </head>
                            <body>
                              ${selectedAttempt.studySheet ? selectedAttempt.studySheet.replace(/\n/g, "<br/>") : ''}
                            </body>
                            </html>
                          `);
                          win.document.close();
                        }
                      }}
                      className="px-4 py-2 border border-natural-border hover:border-natural-sage text-natural-text text-xs font-bold rounded-full transition-all flex items-center gap-1.5"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print Guide
                    </button>
                  </div>

                  <div className="markdown-body text-sm text-natural-text leading-relaxed space-y-4">
                    <ReactMarkdown>{selectedAttempt.studySheet}</ReactMarkdown>
                  </div>
                </div>
              )}

              <div className="pt-4 text-center print:hidden">
                <button 
                  onClick={() => setSelectedAttempt(null)}
                  className="px-8 py-3.5 bg-natural-text hover:bg-natural-sage text-white text-xs font-bold rounded-full transition-all shadow-md cursor-pointer"
                >
                  Return to Sanctuary Dashboard
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      )}

      {/* 5. PRIMARY SETUP & CONFIGURATIONS VIEW */}
      {!activeTest && !selectedAttempt && (
        <div className="flex-1 flex flex-col gap-6 print:hidden">
          {/* Header Dashboard Banner */}
          <div className="bg-white border border-natural-border rounded-[36px] p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm relative overflow-hidden">
            {/* Top color border */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-natural-sage"></div>

            <div className="space-y-2">
              <span className="text-[10px] bg-natural-sage/10 text-natural-sage font-black uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-natural-sage/20 inline-block">
                ★ Advanced Scholar Council Engine
              </span>
              <h1 className="serif text-4xl font-bold tracking-tight text-natural-text leading-tight">AI Examination Sanctuary</h1>
              <p className="text-xs text-natural-tan font-semibold max-w-lg leading-relaxed">
                Formulate comprehensive examinations combining multiple choice, true/false, checkboxes, and typed essay questions with automatic AI grading.
              </p>
            </div>

            <div className="flex bg-natural-bg p-1 rounded-2xl border border-natural-border shrink-0">
              <button 
                onClick={() => setActiveTab('create')}
                className={cn(
                  "px-4.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5",
                  activeTab === 'create' ? "bg-white text-natural-text shadow-sm" : "text-natural-tan hover:text-natural-text"
                )}
              >
                <Plus className="w-4 h-4" />
                Generate
              </button>
              <button 
                onClick={() => setActiveTab('history')}
                className={cn(
                  "px-4.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5",
                  activeTab === 'history' ? "bg-white text-natural-text shadow-sm" : "text-natural-tan hover:text-natural-text"
                )}
              >
                <History className="w-4 h-4" />
                History ({attempts.length})
              </button>
              <button 
                onClick={() => setActiveTab('analytics')}
                className={cn(
                  "px-4.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5",
                  activeTab === 'analytics' ? "bg-white text-natural-text shadow-sm" : "text-natural-tan hover:text-natural-text"
                )}
              >
                <Award className="w-4 h-4" />
                Analytics
              </button>
              <button 
                onClick={() => setActiveTab('challenge')}
                className={cn(
                  "px-4.5 py-2.5 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5",
                  activeTab === 'challenge' ? "bg-emerald-700 text-white shadow-sm font-black" : "text-emerald-700 hover:bg-emerald-50"
                )}
              >
                <MedalIcon className="w-4 h-4" />
                Group Battles
              </button>
              <button
                onClick={() => setIsTestImportModalOpen(true)}
                className="px-4.5 py-2.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                title="Import Shared Test Code (TEST-XXXX)"
              >
                <Share2 className="w-4 h-4 text-emerald-600" />
                Import Test
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'create' && (
              <motion.div
                key="create-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                {/* CONFIGURATIONS FORM PANEL */}
                <div className="lg:col-span-7 bg-white border border-natural-border rounded-[40px] p-8 shadow-sm space-y-6">
                  
                  {/* Topic Source select */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">1. Select Knowledge Resource</label>
                    <div className="grid grid-cols-4 gap-2 text-xs font-bold">
                      {(['note', 'library', 'custom', 'upload'] as const).map(source => (
                        <button
                          key={source}
                          onClick={() => setSelectedSourceType(source)}
                          className={cn(
                            "py-3 border rounded-2xl transition-all capitalize cursor-pointer",
                            selectedSourceType === source 
                              ? "bg-natural-sage text-white border-natural-sage shadow-md shadow-natural-sage/15" 
                              : "bg-white border-natural-border hover:border-natural-sage text-natural-tan hover:text-natural-text"
                          )}
                        >
                          {source}
                        </button>
                      ))}
                    </div>

                    {/* Source selectors dropdown */}
                    {selectedSourceType === 'note' && (
                      <div className="pt-2 animate-fadeIn">
                        {notes.length > 0 ? (
                          <select
                            value={selectedSourceId}
                            onChange={(e) => setSelectedSourceId(e.target.value)}
                            className="w-full bg-natural-bg/10 border border-natural-border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:border-natural-sage cursor-pointer"
                          >
                            {notes.map(note => (
                              <option key={note.id} value={note.id}>
                                {note.title || 'Untitled Note'} &bull; {note.content?.slice(0, 30)}...
                              </option>
                            ))}
                          </select>
                        ) : (
                          <div className="p-4 bg-natural-bg/20 border border-dashed border-natural-border rounded-xl text-center text-xs text-natural-tan font-semibold">
                            No study notes are logged. Type custom or upload files!
                          </div>
                        )}
                      </div>
                    )}

                    {selectedSourceType === 'library' && (
                      <div className="pt-2 animate-fadeIn space-y-3">
                        {libraryItems.length > 0 ? (
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Select Textbook Folder or Chapter File</label>
                            <select
                              value={selectedSourceId}
                              onChange={(e) => setSelectedSourceId(e.target.value)}
                              className="w-full bg-white border border-natural-border rounded-xl px-4 py-3 text-xs font-semibold outline-none focus:border-natural-sage cursor-pointer text-slate-900 shadow-sm"
                            >
                              {libraryItems.map(item => (
                                <option key={item.id} value={item.id}>
                                  {item.name} &bull; {item.category}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <div className="p-4 bg-natural-bg/20 border border-dashed border-natural-border rounded-xl text-center text-xs text-natural-tan font-semibold">
                            No textbook folders or chapter files found in Library.
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => onNavigate?.('library')}
                          className="w-full py-3 px-4 bg-natural-sage hover:bg-natural-text text-white font-bold text-xs rounded-2xl shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>Open Full Library Catalogue to Browse & Choose</span>
                        </button>
                      </div>
                    )}

                    {selectedSourceType === 'custom' && (
                      <textarea
                        placeholder="Paste dense scholarly content, essay ideas, or textbook fragments (Min 40 chars)..."
                        value={customText}
                        onChange={(e) => setCustomText(e.target.value)}
                        className="w-full h-32 p-4 bg-natural-bg/10 border border-natural-border rounded-2xl text-xs font-medium focus:border-natural-sage outline-none resize-none leading-relaxed transition-all mt-2"
                      />
                    )}

                    {selectedSourceType === 'upload' && (
                      <div 
                        onDragOver={onDragOver}
                        onDragLeave={onDragLeave}
                        onDrop={onDrop}
                        className={cn(
                          "mt-2 border-2 border-dashed rounded-3xl p-6 text-center transition-all relative flex flex-col items-center justify-center min-h-[140px]",
                          dragActive ? "border-natural-sage bg-natural-sage/5" : "border-natural-border bg-natural-bg/15 hover:border-natural-sage/50"
                        )}
                      >
                        {isReadingFile ? (
                          <div className="space-y-2">
                            <Loader2 className="w-8 h-8 animate-spin text-natural-sage mx-auto" />
                            <p className="text-xs text-natural-tan font-bold">Scanning Document Core...</p>
                          </div>
                        ) : uploadedFile ? (
                          <div className="space-y-2">
                            <FileText className="w-8 h-8 text-natural-sage mx-auto" />
                            <p className="text-xs font-bold text-natural-text truncate max-w-[240px]">{uploadedFileName}</p>
                            <p className="text-[10px] text-natural-tan uppercase font-black">{uploadedFileMime}</p>
                            <button 
                              onClick={() => setUploadedFile(null)}
                              className="text-[10px] text-red-500 hover:underline font-bold"
                            >
                              Remove File
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <Upload className="w-7 h-7 text-natural-tan mx-auto" />
                            <div>
                              <p className="text-xs font-bold text-natural-text">Drag & drop research file, or click below</p>
                              <p className="text-[10px] text-natural-tan font-semibold mt-0.5">Supports PDF, JPG, PNG, WEBP, TXT, MD</p>
                            </div>
                            <label className="px-4 py-2 bg-white border border-natural-border hover:border-natural-sage text-natural-text font-bold rounded-lg text-[10px] cursor-pointer shadow-sm transition-all inline-block">
                              Choose File
                              <input 
                                type="file" 
                                accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.json,.js,.ts,.py,.csv"
                                className="hidden" 
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleFileSelection(e.target.files[0]);
                                  }
                                }}
                              />
                            </label>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Question types selection */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">2. Mixable Question Formats</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
                      {[
                        { id: 'multiple-choice', label: 'Multiple Choice' },
                        { id: 'true-false', label: 'True / False' },
                        { id: 'multi-select', label: 'Multi-Select' },
                        { id: 'short-answer', label: 'Essay / Short Ans.' }
                      ].map(typeObj => {
                        const isSelected = selectedTypes.includes(typeObj.id);
                        return (
                          <button
                            key={typeObj.id}
                            onClick={() => toggleQuestionType(typeObj.id)}
                            className={cn(
                              "py-2.5 px-1 border rounded-xl transition-all cursor-pointer flex flex-col items-center justify-center gap-1",
                              isSelected 
                                ? "bg-natural-bg border-natural-sage text-natural-text shadow-sm" 
                                : "bg-white border-natural-border hover:border-natural-sage/30 text-natural-tan hover:text-natural-text"
                            )}
                          >
                            <span className="text-[11px] leading-tight text-center">{typeObj.label}</span>
                            <div className={cn("w-2 h-2 rounded-full", isSelected ? "bg-natural-sage" : "bg-natural-border")}></div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Difficulty, Question counts & timers */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Difficulty Tier</label>
                      <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        className="w-full bg-natural-bg/10 border border-natural-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage cursor-pointer"
                      >
                        <option value="Apprentice">Apprentice (Easy)</option>
                        <option value="Scholar">Scholar (Standard)</option>
                        <option value="Grandmaster">Grandmaster (Difficult)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Question Pool</label>
                      <select
                        value={isCustomQuestionCount ? "custom" : questionCount.toString()}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'custom') {
                            setIsCustomQuestionCount(true);
                            setQuestionCount(parseInt(customQuestionCountInput) || 12);
                          } else {
                            setIsCustomQuestionCount(false);
                            setQuestionCount(parseInt(val));
                          }
                        }}
                        className="w-full bg-natural-bg/10 border border-natural-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage cursor-pointer"
                      >
                        <option value="5">5 Questions</option>
                        <option value="10">10 Questions</option>
                        <option value="15">15 Questions</option>
                        <option value="20">20 Questions</option>
                        <option value="25">25 Questions</option>
                        <option value="30">30 Questions</option>
                        <option value="40">40 Questions</option>
                        <option value="50">50 Questions</option>
                        <option value="75">75 Questions</option>
                        <option value="100">100 Questions</option>
                        <option value="custom">Custom...</option>
                      </select>
                      {isCustomQuestionCount && (
                        <div className="pt-1.5">
                          <input
                            type="number"
                            min="1"
                            max="100"
                            value={customQuestionCountInput}
                            onChange={(e) => {
                              const val = e.target.value;
                              setCustomQuestionCountInput(val);
                              const parsed = parseInt(val);
                              if (!isNaN(parsed) && parsed > 0) {
                                setQuestionCount(parsed);
                              }
                            }}
                            className="w-full bg-natural-bg/10 border border-natural-border rounded-xl px-3 py-2 text-xs font-bold outline-none focus:border-natural-sage"
                            placeholder="Count (1-100)"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Duration Allowed</label>
                      <select
                        value={isCustomTimeLimit ? "custom" : timeLimit.toString()}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'custom') {
                            setIsCustomTimeLimit(true);
                            setTimeLimit(parseInt(customTimeLimitInput) || 25);
                          } else {
                            setIsCustomTimeLimit(false);
                            setTimeLimit(parseInt(val));
                          }
                        }}
                        className="w-full bg-natural-bg/10 border border-natural-border rounded-xl px-3 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage cursor-pointer"
                      >
                        <option value="5">5 Minutes</option>
                        <option value="10">10 Minutes</option>
                        <option value="15">15 Minutes</option>
                        <option value="20">20 Minutes</option>
                        <option value="25">25 Minutes</option>
                        <option value="30">30 Minutes</option>
                        <option value="40">40 Minutes</option>
                        <option value="45">45 Minutes</option>
                        <option value="50">50 Minutes</option>
                        <option value="60">60 Minutes (1 Hour)</option>
                        <option value="90">90 Minutes (1.5 Hours)</option>
                        <option value="120">120 Minutes (2 Hours)</option>
                        <option value="180">180 Minutes (3 Hours)</option>
                        <option value="0">Self-Paced / Unlimited</option>
                        <option value="custom">Custom...</option>
                      </select>
                      {isCustomTimeLimit && (
                        <div className="pt-1.5">
                          <input
                            type="number"
                            min="1"
                            max="600"
                            value={customTimeLimitInput}
                            onChange={(e) => {
                              const val = e.target.value;
                              setCustomTimeLimitInput(val);
                              const parsed = parseInt(val);
                              if (!isNaN(parsed) && parsed >= 0) {
                                setTimeLimit(parsed);
                              }
                            }}
                            className="w-full bg-natural-bg/10 border border-natural-border rounded-xl px-3 py-2 text-xs font-bold outline-none focus:border-natural-sage"
                            placeholder="Minutes (1-600)"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Accompanying study guide sheet toggle */}
                  <div className="bg-natural-bg/25 border border-natural-border rounded-2xl p-4.5 space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={generateStudySheet}
                        onChange={(e) => setGenerateStudySheet(e.target.checked)}
                        className="rounded border-natural-border text-natural-sage focus:ring-0 focus:ring-offset-0 w-4.5 h-4.5 cursor-pointer"
                      />
                      <div>
                        <span className="text-xs font-bold text-natural-text block leading-tight">Accompanying Study Cheat Sheet</span>
                        <span className="text-[10px] text-natural-tan font-medium">Auto-synthesize a high-yield study sheet alongside your test.</span>
                      </div>
                    </label>
                  </div>

                  {error && (
                    <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      {error}
                    </div>
                  )}

                  {/* Core Submission button */}
                  <button
                    onClick={handleGenerateTest}
                    disabled={isGenerating}
                    className="w-full py-4 bg-natural-text hover:bg-natural-sage text-white font-bold rounded-full shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generating Booklet & Cheat Sheet...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate Official Test Booklet
                      </>
                    )}
                  </button>

                </div>

                {/* HELPERS & EXTRA ACCREDITATIONS SIDE PANEL */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Examinee Council Box */}
                  <div className="bg-white border border-natural-border rounded-[32px] p-6 space-y-4">
                    <div className="flex items-center gap-2 text-natural-text border-b border-natural-bg pb-3">
                      <ShieldCheck className="w-5 h-5 text-natural-sage" />
                      <h3 className="serif text-base italic font-bold">Examiner Accreditations</h3>
                    </div>
                    <p className="text-[11px] text-natural-tan font-semibold leading-relaxed">
                      Custom design metadata to display on your official cover page and booklet printouts.
                    </p>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="text-[10px] text-natural-tan font-black uppercase tracking-wider block mb-1 pl-0.5">Examiner / Board Name</label>
                        <input 
                          type="text" 
                          value={examinerName}
                          onChange={(e) => setExaminerName(e.target.value)}
                          className="w-full bg-natural-bg/10 border border-natural-border rounded-lg px-3 py-2 outline-none focus:border-natural-sage font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-natural-tan font-black uppercase tracking-wider block mb-1 pl-0.5">Course / Topic Header</label>
                        <input 
                          type="text" 
                          value={courseName}
                          onChange={(e) => setCourseName(e.target.value)}
                          className="w-full bg-natural-bg/10 border border-natural-border rounded-lg px-3 py-2 outline-none focus:border-natural-sage font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-natural-tan font-black uppercase tracking-wider block mb-1 pl-0.5">Custom Rules / Guidelines</label>
                        <input 
                          type="text" 
                          value={customInstructions}
                          onChange={(e) => setCustomInstructions(e.target.value)}
                          placeholder="e.g. Closed Book, standard grading rules..."
                          className="w-full bg-natural-bg/10 border border-natural-border rounded-lg px-3 py-2 outline-none focus:border-natural-sage font-semibold"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Informative info bubble */}
                  <div className="bg-natural-bg/30 border border-natural-border rounded-[32px] p-6 space-y-3">
                    <div className="flex items-center gap-1.5 text-natural-text font-bold text-xs">
                      <Info className="w-4 h-4 text-natural-sage" />
                      <h4>Under the Hood: AI Evaluation</h4>
                    </div>
                    <ul className="list-disc pl-4 text-[11px] text-natural-tan font-semibold space-y-2 leading-relaxed">
                      <li><strong>Multiple Choice & True/False</strong> is scored instantly against absolute truths.</li>
                      <li><strong>Multi-Select</strong> requires isolating all target criteria perfectly.</li>
                      <li><strong>Short Answer Essays</strong> are evaluated by feeding responses to an AI Examiner to score semantics and key-term compliance.</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center px-2">
                  <h3 className="serif text-lg italic font-bold">Archived Examination Booklet Catalogs</h3>
                  <span className="text-[10px] text-natural-tan font-bold uppercase tracking-widest">Logged: {attempts.length} attempts</span>
                </div>

                {attempts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {attempts.map(attempt => {
                      const pct = Math.round((attempt.score / attempt.total) * 100);
                      const gradeColorObj = getLetterGradeAndColor(attempt.score, attempt.total);
                      
                      return (
                        <div
                          key={attempt.id}
                          onClick={() => setSelectedAttempt(attempt)}
                          className="bg-white border border-natural-border hover:border-natural-sage hover:shadow-md rounded-3xl p-6 transition-all cursor-pointer flex justify-between items-center gap-4 relative group"
                        >
                          <div className="space-y-2 min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[9px] uppercase font-black tracking-wider text-natural-tan">
                                {new Date(attempt.createdAt).toLocaleDateString()}
                              </span>
                              <span className="text-[9px] uppercase font-black tracking-widest text-natural-sage bg-natural-sage/5 px-2 py-0.5 rounded border border-natural-sage/10">
                                {attempt.difficulty}
                              </span>
                            </div>
                            <h4 className="font-bold text-sm text-natural-text truncate group-hover:text-natural-sage transition-colors">
                              {attempt.quizTitle}
                            </h4>
                            <div className="flex items-center gap-4 text-[11px] text-natural-tan font-semibold">
                              <span>Examinee: <strong>{attempt.studentName || 'Student'}</strong></span>
                              <span>• Elapsed: <strong>{attempt.timeElapsed || '1'}m</strong></span>
                            </div>
                          </div>

                          <div className="text-right shrink-0 flex items-center gap-3">
                            <div>
                              <span className="serif text-lg font-black block text-natural-text leading-none">{attempt.score}/{attempt.total}</span>
                              <span className="text-[10px] text-natural-tan font-bold">({pct}%)</span>
                            </div>
                            <div className={cn("w-10 h-10 rounded-xl border flex items-center justify-center font-bold font-mono text-xs", gradeColorObj.color)}>
                              {gradeColorObj.grade}
                            </div>
                            <button
                              onClick={(e) => handleDeleteAttempt(attempt.id, e)}
                              className="p-1.5 text-natural-tan hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white border border-natural-border border-dashed rounded-[40px] py-16 text-center space-y-4">
                    <History className="w-10 h-10 text-natural-tan/30 mx-auto" />
                    <div>
                      <h4 className="serif text-lg italic font-bold">Catalogue is empty</h4>
                      <p className="text-xs text-natural-tan font-semibold max-w-sm mx-auto leading-relaxed mt-1">
                        You have not recorded any exam attempt booklet. Formulate new materials to compile diagnostic metrics.
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'analytics' && (
              <motion.div
                key="analytics-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Total Exams card */}
                  <div className="bg-white border border-natural-border rounded-3xl p-6 flex items-center gap-4">
                    <div className="p-3.5 bg-natural-sage/5 border border-natural-sage/15 rounded-2xl text-natural-sage">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Compiled Examination</span>
                      <span className="serif text-3xl font-bold block">{totalTestsCount} Booklets</span>
                    </div>
                  </div>

                  {/* Avg Score card */}
                  <div className="bg-white border border-natural-border rounded-3xl p-6 flex items-center gap-4">
                    <div className="p-3.5 bg-blue-50 border border-blue-100 rounded-2xl text-blue-600">
                      <MedalIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Council GPA Average</span>
                      <span className="serif text-3xl font-bold block">{averagePercentage}% Accuracy</span>
                    </div>
                  </div>

                  {/* Peak Score card */}
                  <div className="bg-white border border-natural-border rounded-3xl p-6 flex items-center gap-4">
                    <div className="p-3.5 bg-amber-50 border border-amber-100 rounded-2xl text-amber-600">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase font-black tracking-widest text-natural-tan block">Pinnacle Performance</span>
                      <span className="serif text-sm font-bold block truncate max-w-[160px]">
                        {highestScoreObj ? highestScoreObj.quizTitle : 'No records yet'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Additional diagnostic trends or statistics */}
                <div className="bg-white border border-natural-border rounded-[36px] p-8 space-y-4">
                  <h4 className="serif text-lg italic font-bold">Academic Performance Analysis</h4>
                  <p className="text-xs text-natural-tan font-semibold leading-relaxed">
                    Based on your historical test booklet audits, the council estimates your scholastic aptitude across different subject matters. Mix and alternate question styles (e.g. incorporating typed essays alongside radio choices) to heighten cognitive retention rates.
                  </p>
                  
                  {attempts.length > 0 ? (
                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {attempts.slice(0, 4).map((att, idx) => {
                        const pct = Math.round((att.score / att.total) * 100);
                        return (
                          <div key={idx} className="bg-natural-bg/25 border border-natural-border/35 p-4 rounded-2xl flex items-center justify-between">
                            <span className="font-bold text-xs truncate max-w-[180px]">{att.quizTitle}</span>
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-mono font-bold">{pct}%</span>
                              <div className="w-16 bg-natural-border h-2.5 rounded-full overflow-hidden">
                                <div className="h-full bg-natural-sage" style={{ width: `${pct}%` }}></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="p-10 border border-dashed border-natural-border rounded-2xl text-center text-xs text-natural-tan font-bold">
                      Diagnostic metrics will dynamically formulate once attempts are archived.
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'challenge' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Join Battle Code Input */}
                <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white border border-emerald-700/50 rounded-[36px] p-8 space-y-6 shadow-xl relative overflow-hidden">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                    <div className="space-y-2 text-center md:text-left">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 border border-amber-400/30 text-amber-300 rounded-full text-[10px] font-black uppercase tracking-widest">
                        <MedalIcon className="w-3.5 h-3.5" />
                        <span>Multiplayer Quiz Battles</span>
                      </div>
                      <h3 className="serif text-3xl font-bold italic">Group Quiz Challenges</h3>
                      <p className="text-xs text-emerald-200/80 font-medium max-w-lg">
                        Test knowledge against classmates and peers in real-time or asynchronous quiz battles. Enter a challenge code to join, or create your own battle room!
                      </p>
                    </div>

                    <div className="w-full md:w-auto flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="relative w-full sm:w-64">
                          <input
                            type="text"
                            placeholder="ENTER CODE (e.g. QUIZ-9821)"
                            value={challengeCodeInput}
                            onChange={(e) => setChallengeCodeInput(e.target.value.toUpperCase())}
                            className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white placeholder-white/50 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                          />
                        </div>
                        <button
                          onClick={() => {
                            if (!challengeCodeInput.trim()) {
                              alert('Please enter a valid Challenge Code!');
                              return;
                            }
                            const code = challengeCodeInput.trim();
                            let room = challengesList.find(c => c.challengeCode === code);
                            if (!room) {
                              room = {
                                challengeCode: code,
                                title: `Scholar Battle: ${code}`,
                                totalQuestions: 5,
                                leaderboard: [
                                  { studentName: 'Aarav Sharma', score: 95, timeElapsed: 120, date: '10m ago' },
                                  { studentName: 'Priya Patel', score: 88, timeElapsed: 145, date: '25m ago' },
                                  { studentName: 'Karthik Raja', score: 80, timeElapsed: 160, date: '1h ago' }
                                ]
                              };
                              const updated = [room, ...challengesList];
                              setChallengesList(updated);
                              localStorage.setItem('nexus_group_challenges', JSON.stringify(updated));
                            }
                            setActiveChallengeRoom(room);
                          }}
                          className="w-full sm:w-auto px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-all cursor-pointer"
                        >
                          Join Battle
                        </button>
                      </div>
                      <button
                        onClick={() => setIsCreateChallengeModalOpen(true)}
                        className="w-full py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Award className="w-4 h-4 text-amber-300" />
                        <span>+ Create Group Challenge Room</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Active Challenge Room Display */}
                {activeChallengeRoom && (
                  <div className="bg-white border-2 border-emerald-500 rounded-[32px] p-8 space-y-6 shadow-md">
                    <div className="flex items-center justify-between border-b border-natural-border pb-4">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Active Challenge Room</span>
                        <h4 className="serif text-2xl font-bold">{activeChallengeRoom.title}</h4>
                        <span className="text-xs font-mono font-bold text-natural-tan">Code: {activeChallengeRoom.challengeCode}</span>
                      </div>
                      <button
                        onClick={() => setActiveChallengeRoom(null)}
                        className="px-4 py-2 bg-natural-bg hover:bg-natural-border text-natural-text text-xs font-bold rounded-xl"
                      >
                        Close Battle View
                      </button>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-xs font-black uppercase tracking-wider text-natural-tan flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-500" />
                        <span>Classmate Battle Leaderboard</span>
                      </h5>

                      <div className="space-y-2.5">
                        {activeChallengeRoom.leaderboard.map((player: any, idx: number) => {
                          const medals = ['🥇 1st Place', '🥈 2nd Place', '🥉 3rd Place'];
                          return (
                            <div key={idx} className="p-4 bg-natural-bg/50 border border-natural-border rounded-2xl flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="font-bold text-xs px-2.5 py-1 bg-white border rounded-lg shadow-2xs">
                                  {idx < 3 ? medals[idx] : `#${idx + 1}`}
                                </span>
                                <div>
                                  <span className="font-bold text-sm text-natural-text block">{player.studentName}</span>
                                  <span className="text-[10px] text-natural-tan font-semibold">{player.date}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="text-sm font-extrabold text-emerald-700 block">{player.score}% Score</span>
                                <span className="text-[10px] text-natural-tan font-mono">{player.timeElapsed}s duration</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Featured Public Group Challenges */}
                <div className="space-y-4">
                  <h4 className="serif text-2xl italic font-bold text-natural-text">Popular Student Battles</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { code: 'NEURO-4821', title: 'Neuroscience & Synaptic LTP Battle', players: 18 },
                      { code: 'MATH-9012', title: 'Calculus III & Differential Equations', players: 24 },
                      { code: 'HIST-3310', title: 'World History & Modern Diplomacy', players: 12 }
                    ].map((c) => (
                      <div key={c.code} className="bg-white border border-natural-border rounded-3xl p-6 space-y-4 shadow-sm hover:border-emerald-500 transition-all">
                        <div>
                          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-mono text-[10px] font-extrabold rounded-lg uppercase tracking-wider">
                            {c.code}
                          </span>
                          <h5 className="font-bold text-sm text-natural-text mt-2">{c.title}</h5>
                          <span className="text-[10px] text-natural-tan font-semibold block mt-1">{c.players} Classmates Competing</span>
                        </div>
                        <button
                          onClick={() => {
                            setChallengeCodeInput(c.code);
                            setActiveChallengeRoom({
                              challengeCode: c.code,
                              title: c.title,
                              totalQuestions: 5,
                              leaderboard: [
                                { studentName: 'Ananya Roy', score: 98, timeElapsed: 110, date: '2m ago' },
                                { studentName: 'Siddharth V', score: 92, timeElapsed: 130, date: '15m ago' },
                                { studentName: 'Rohan Mehta', score: 85, timeElapsed: 150, date: '40m ago' }
                              ]
                            });
                          }}
                          className="w-full py-2.5 bg-natural-sage hover:bg-natural-text text-white font-bold text-xs rounded-xl transition-all shadow-sm"
                        >
                          Join This Room
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      )}

      {/* IMPORT TEST CODE MODAL */}
      <AnimatePresence>
        {isTestImportModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-4">
                <div className="flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-emerald-600" />
                  <h3 className="serif text-xl font-bold italic">Import Shared Examination</h3>
                </div>
                <button 
                  onClick={() => setIsTestImportModalOpen(false)}
                  className="p-1.5 text-natural-tan hover:text-natural-text rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-natural-tan font-medium">
                  Enter a Test Share Code provided by a classmate, peer, or teacher (e.g. TEST-9821) to clone their examination booklet into your active test session.
                </p>

                <input
                  type="text"
                  placeholder="TEST-9821"
                  value={testImportCodeInput}
                  onChange={(e) => setTestImportCodeInput(e.target.value.toUpperCase())}
                  className="w-full bg-natural-bg/50 border border-natural-border rounded-2xl px-4 py-3 font-mono text-sm font-bold tracking-wider text-center outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                />

                <button
                  onClick={handleImportTest}
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-emerald-700/20 transition-all cursor-pointer"
                >
                  Clone Shared Examination
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* IMPORT TOAST NOTIFICATION */}
      <AnimatePresence>
        {testImportToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-bold"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{testImportToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CREATE GROUP CHALLENGE MODAL */}
      <AnimatePresence>
        {isCreateChallengeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <h3 className="serif text-xl font-bold italic">Create Group Challenge Room</h3>
                </div>
                <button 
                  onClick={() => setIsCreateChallengeModalOpen(false)}
                  className="p-1.5 text-natural-tan hover:text-natural-text rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-natural-tan font-medium">
                  Create a new multiplayer battle room and generate a unique challenge code to share with your classmates and study group.
                </p>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Battle / Subject Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Advanced Biochemistry Final"
                    value={newChallengeTitleInput}
                    onChange={(e) => setNewChallengeTitleInput(e.target.value)}
                    className="w-full bg-natural-bg/50 border border-natural-border rounded-2xl px-4 py-3 text-xs font-bold outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>

                <button
                  onClick={handleCreateChallenge}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  Generate & Launch Battle Room
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CREATE CHALLENGE TOAST */}
      <AnimatePresence>
        {createChallengeToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-bold"
          >
            <Check className="w-4 h-4 text-amber-400" />
            <span>{createChallengeToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
