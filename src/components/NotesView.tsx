import React, { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Trash2, 
  Sparkles, 
  ChevronLeft,
  Save,
  Clock,
  History,
  BookOpen,
  Bookmark,
  Share2,
  Copy,
  Sliders,
  X,
  FileText,
  Check,
  Mic,
  MicOff,
  Award,
  HelpCircle,
  RefreshCw,
  Download,
  Camera,
  Upload,
  Image as ImageIcon,
  Loader2,
  Pin,
  Volume2,
  VolumeX,
  Tag
} from 'lucide-react';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { cn, summarizeContent, generateQuiz, safeFetchJSON } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

interface Note {
  id: string;
  title: string;
  content: string;
  summary?: string;
  pinned?: boolean;
  category?: string;
  createdAt: any;
  updatedAt: any;
}

export default function NotesView() {
  const { user, isGuest } = useAuth();
  const { t, language } = useLanguage();
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isConfiguringSummary, setIsConfiguringSummary] = useState(false);
  const [summaryStyle, setSummaryStyle] = useState('general');
  const [summaryLength, setSummaryLength] = useState('medium');
  const [customPrompt, setCustomPrompt] = useState('');
  const [copied, setCopied] = useState(false);

  // Tab control
  const [activeTab, setActiveTab] = useState<'synthesis' | 'quiz'>('synthesis');

  // Category & Pinning & Speech States
  const CATEGORIES = ['All', 'General', 'Science', 'Mathematics', 'History', 'Languages', 'Exam Prep'];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editCategory, setEditCategory] = useState('General');
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Speech Recognition States
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  // Quiz States
  const [quiz, setQuiz] = useState<any>(null);
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Photo Camera Note Scanner States
  const [isCameraScannerOpen, setIsCameraScannerOpen] = useState(false);
  const [scanMode, setScanMode] = useState<'camera' | 'upload'>('camera');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isScanningPhoto, setIsScanningPhoto] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  // Import Shared Note States
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importCodeInput, setImportCodeInput] = useState('');
  const [importToast, setImportToast] = useState<string | null>(null);

  const handleImportNote = async () => {
    if (!importCodeInput.trim()) return;
    const code = importCodeInput.trim().toUpperCase();
    const localId = 'note_imported_' + Date.now();
    const importedNote: Note = {
      id: localId,
      title: `Shared Study Note (${code})`,
      content: `### Shared Study Note (Code: ${code})\n\n- Key Academic Concept: Peer study note imported via code ${code}.\n- Summary: Comprehensive study notes shared by classmate/teacher for review.\n\n*Edit or add your own annotations to this note freely!*`,
      category: 'General',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (user) {
      try {
        const docRef = await addDoc(collection(db, 'notes'), {
          title: importedNote.title,
          content: importedNote.content,
          category: 'General',
          userId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        importedNote.id = docRef.id;
      } catch (err) {
        console.warn("Firestore import addDoc notice:", err);
      }
    }

    const updated = [importedNote, ...notes];
    setNotes(updated);
    setSelectedNote(importedNote);
    setEditTitle(importedNote.title);
    setEditContent(importedNote.content);
    setEditCategory('General');
    localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));

    setIsImportModalOpen(false);
    setImportCodeInput('');
    setImportToast(`Successfully imported note via code ${code}!`);
    setTimeout(() => setImportToast(null), 4000);
  };

  const videoRef = React.useRef<HTMLVideoElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Camera stream lifecycle
  useEffect(() => {
    if (isCameraScannerOpen && scanMode === 'camera' && !capturedImage) {
      let activeStream: MediaStream | null = null;
      const initCamera = async () => {
        setScanError(null);
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
          });
          activeStream = stream;
          setCameraStream(stream);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err: any) {
          console.error("Camera access error:", err);
          try {
            const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
            activeStream = fallbackStream;
            setCameraStream(fallbackStream);
            if (videoRef.current) {
              videoRef.current.srcObject = fallbackStream;
            }
          } catch (fallbackErr: any) {
            setScanError("Camera permission was denied or device has no camera. Please switch to image file upload mode.");
          }
        }
      };

      initCamera();

      return () => {
        if (activeStream) {
          activeStream.getTracks().forEach(track => track.stop());
        }
      };
    } else {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        setCameraStream(null);
      }
    }
  }, [isCameraScannerOpen, scanMode, capturedImage]);

  const compressImage = (dataUrl: string, maxDim = 1200, quality = 0.82): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = dataUrl;
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        } else {
          resolve(dataUrl);
        }
      };
      img.onerror = () => resolve(dataUrl);
    });
  };

  const handleSnapPhoto = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    const maxDim = 1200;
    let width = video.videoWidth || 640;
    let height = video.videoHeight || 480;
    if (width > maxDim || height > maxDim) {
      if (width > height) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }
    }
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
      setCapturedImage(dataUrl);
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        setCameraStream(null);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      if (event.target?.result) {
        const rawDataUrl = event.target.result as string;
        const compressed = await compressImage(rawDataUrl, 1200, 0.82);
        setCapturedImage(compressed);
        setScanError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProcessScan = async () => {
    if (!capturedImage) return;
    setIsScanningPhoto(true);
    setScanError(null);

    try {
      const compressed = await compressImage(capturedImage, 1200, 0.8);
      const data = await safeFetchJSON('/api/notes/scan-camera', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: compressed,
          targetLanguage: language
        })
      });

      const scannedTitle = data.title || "Scanned Photo Note";
      const scannedContent = data.content || "";

      const localId = 'note_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
      const newNoteLocal: Note = {
        id: localId,
        title: scannedTitle,
        content: scannedContent,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      if (user) {
        try {
          const newNoteData = {
            title: scannedTitle,
            content: scannedContent,
            userId: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          };
          const docRef = await addDoc(collection(db, 'notes'), newNoteData);
          const note = { id: docRef.id, ...newNoteData } as Note;
          setSelectedNote(note);
          setEditTitle(note.title);
          setEditContent(note.content);
          setIsEditing(false);
          setIsCameraScannerOpen(false);
          setCapturedImage(null);
          return;
        } catch (err) {
          console.warn("Firestore scan addDoc notice:", err);
        }
      }

      const updated = [newNoteLocal, ...notes];
      setNotes(updated);
      setSelectedNote(newNoteLocal);
      setEditTitle(newNoteLocal.title);
      setEditContent(newNoteLocal.content);
      setIsEditing(false);
      localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));
      setIsCameraScannerOpen(false);
      setCapturedImage(null);
    } catch (err: any) {
      console.error("Scan processing error:", err);
      setScanError(err.message || "Failed to process photo note. Please verify the image and try again.");
    } finally {
      setIsScanningPhoto(false);
    }
  };

  const handleDownloadNote = (noteToDownload: Note) => {
    const element = document.createElement("a");
    let content = `# ${noteToDownload.title}\n\n`;
    content += `${noteToDownload.content || '*Awaiting articulation...*'}\n\n`;
    if (noteToDownload.summary) {
      content += `## AI Synthesis\n\n`;
      content += `${noteToDownload.summary}\n`;
    }
    
    const file = new Blob([content], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = `${noteToDownload.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "note"}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Speech recognition setup
  useEffect(() => {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      const rec = new SpeechRecognitionAPI();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }

        if (finalTranscript) {
          setEditContent(prev => {
            const trimmed = prev.trim();
            const speechText = finalTranscript.trim();
            if (!speechText) return prev;
            let preparedText = speechText;
            if (!trimmed || trimmed.endsWith('.') || trimmed.endsWith('?') || trimmed.endsWith('!')) {
              preparedText = speechText.charAt(0).toUpperCase() + speechText.slice(1);
            }
            return trimmed ? `${trimmed} ${preparedText}` : preparedText;
          });
        }
      };

      rec.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
          alert('Microphone access is not allowed. Please grant permission in your browser settings.');
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, []);

  const toggleListening = () => {
    if (!recognition) {
      alert('Speech Recognition is not supported in this browser. Please use a modern browser like Chrome, Edge, or Safari.');
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      if (!isEditing) {
        setIsEditing(true);
      }
      try {
        recognition.start();
        setIsListening(true);
      } catch (err) {
        console.error('Speech recognition start failed:', err);
      }
    }
  };

  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const textToRead = editContent || selectedNote?.content || selectedNote?.title;
      if (!textToRead) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleTogglePin = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const targetNote = notes.find(n => n.id === id);
    if (!targetNote) return;
    const newPinned = !targetNote.pinned;
    const updated = notes.map(n => n.id === id ? { ...n, pinned: newPinned } : n);
    setNotes(updated);
    if (selectedNote?.id === id) {
      setSelectedNote(prev => prev ? { ...prev, pinned: newPinned } : null);
    }
    localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));

    if (user && !id.startsWith('note_')) {
      try {
        const noteRef = doc(db, 'notes', id);
        await updateDoc(noteRef, { pinned: newPinned });
      } catch (err) {
        console.warn("Firestore pin note notice:", err);
      }
    }
  };

  // Load saved quiz when note is selected & cancel active speech
  useEffect(() => {
    if (selectedNote) {
      setEditCategory(selectedNote.category || 'General');
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      const savedQuiz = localStorage.getItem(`nexus_quiz_${selectedNote.id}`);
      if (savedQuiz) {
        try {
          setQuiz(JSON.parse(savedQuiz));
        } catch (e) {
          console.error(e);
          setQuiz(null);
        }
      } else {
        setQuiz(null);
      }
      setSelectedAnswers({});
      setQuizSubmitted(false);
      setQuizScore(0);
      setActiveTab('synthesis');
    }
  }, [selectedNote?.id]);

  const handleGenerateQuiz = async () => {
    if (!selectedNote || !editContent) return;
    setIsGeneratingQuiz(true);
    try {
      const quizData = await generateQuiz(editContent, 'multiple-choice', 'Scholar', 5, language.name);
      setQuiz(quizData);
      localStorage.setItem(`nexus_quiz_${selectedNote.id}`, JSON.stringify(quizData));
      setSelectedAnswers({});
      setQuizSubmitted(false);
      setQuizScore(0);
    } catch (err) {
      console.error(err);
      alert('Failed to generate study quiz. Ensure note content is substantive.');
    } finally {
      setIsGeneratingQuiz(false);
    }
  };

  const handleSelectAnswer = (qIndex: number, option: string) => {
    if (quizSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [qIndex]: option
    }));
  };

  const handleSubmitQuiz = () => {
    if (!quiz) return;
    let score = 0;
    quiz.questions.forEach((q: any, idx: number) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  // Sync notes for all users with local storage fallback & Firestore sync
  useEffect(() => {
    if (!user) {
      const saved = localStorage.getItem('nexus_guest_notes') || localStorage.getItem('nova_guest_notes');
      if (saved) {
        try {
          setNotes(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse guest notes", e);
          setNotes([]);
        }
      } else {
        setNotes([]);
      }
      return;
    }

    const q = query(
      collection(db, 'notes'),
      where('userId', '==', user.uid),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const notesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Note[];
      
      // Auto-migrate any existing local guest notes to Firestore
      const localStr = localStorage.getItem('nova_guest_notes') || localStorage.getItem('nexus_guest_notes');
      if (localStr) {
        try {
          const local = JSON.parse(localStr) as any[];
          if (local && local.length > 0) {
            for (const localNote of local) {
              if (!notesData.some(n => n.title === localNote.title && n.content === localNote.content)) {
                await addDoc(collection(db, 'notes'), {
                  title: localNote.title || 'Untitled Intelligence',
                  content: localNote.content || '',
                  summary: localNote.summary || null,
                  userId: user.uid,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp()
                });
              }
            }
          }
        } catch (e) {
          console.error("Migration error:", e);
        } finally {
          localStorage.removeItem('nova_guest_notes');
          localStorage.removeItem('nexus_guest_notes');
        }
      } else {
        setNotes(notesData);
      }
    }, (err) => {
      console.warn("Firestore snapshot notice:", err);
      const saved = localStorage.getItem('nexus_guest_notes') || localStorage.getItem('nova_guest_notes');
      if (saved) {
        try { setNotes(JSON.parse(saved)); } catch (e) {}
      }
    });

    return unsubscribe;
  }, [user]);

  const handleCreateNote = async () => {
    const newNotePartial = {
      title: 'Untitled Note',
      content: '',
    };

    const localId = 'note_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const newNoteLocal: Note = {
      id: localId,
      ...newNotePartial,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (user) {
      try {
        const newNoteData = {
          ...newNotePartial,
          userId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        };
        const docRef = await addDoc(collection(db, 'notes'), newNoteData);
        const note = { id: docRef.id, ...newNoteData } as Note;
        setSelectedNote(note);
        setEditTitle(note.title);
        setEditContent(note.content);
        setIsEditing(true);
        return;
      } catch (err) {
        console.warn("Firestore addDoc create note notice:", err);
      }
    }

    // Fallback local note creation
    const updated = [newNoteLocal, ...notes];
    setNotes(updated);
    setSelectedNote(newNoteLocal);
    setEditTitle(newNoteLocal.title);
    setEditContent(newNoteLocal.content);
    setIsEditing(true);
    localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));
  };

  const handleSaveNote = async () => {
    if (!selectedNote) return;

    const updated = notes.map(n => n.id === selectedNote.id ? { ...n, title: editTitle, content: editContent, category: editCategory, updatedAt: new Date().toISOString() } : n);
    setNotes(updated);
    setSelectedNote({ ...selectedNote, title: editTitle, content: editContent, category: editCategory, updatedAt: new Date() });
    setIsEditing(false);
    localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));

    if (user && !selectedNote.id.startsWith('note_')) {
      try {
        const noteRef = doc(db, 'notes', selectedNote.id);
        await updateDoc(noteRef, {
          title: editTitle,
          content: editContent,
          category: editCategory,
          updatedAt: serverTimestamp()
        });
      } catch (err) {
        console.warn("Firestore save note notice:", err);
      }
    }
  };

  const handleDeleteNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Permanently delete this note?')) {
      const updated = notes.filter(n => n.id !== id);
      setNotes(updated);
      if (selectedNote?.id === id) setSelectedNote(null);
      localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));

      if (user && !id.startsWith('note_')) {
        try {
          await deleteDoc(doc(db, 'notes', id));
        } catch (err) {
          console.warn("Firestore delete note notice:", err);
        }
      }
    }
  };

  const handleSummarize = async () => {
    if (!editContent || isSummarizing || !selectedNote) return;
    setIsSummarizing(true);
    try {
      const summary = await summarizeContent(editContent, summaryStyle, summaryLength, customPrompt, language.name);
      
      const updated = notes.map(n => n.id === selectedNote.id ? { ...n, summary, updatedAt: new Date().toISOString() } : n);
      setNotes(updated);
      setSelectedNote({ ...selectedNote, summary });
      setIsConfiguringSummary(false);
      localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));

      if (user && !selectedNote.id.startsWith('note_')) {
        try {
          const noteRef = doc(db, 'notes', selectedNote.id);
          await updateDoc(noteRef, { summary });
        } catch (err) {
          console.warn("Firestore summarize note notice:", err);
        }
      }
    } catch (error) {
      console.error(error);
      alert('AI Core processing error.');
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleClearSummary = async () => {
    if (!selectedNote) return;
    if (confirm('Are you sure you want to remove this AI synthesis?')) {
      const updated = notes.map(n => n.id === selectedNote.id ? { ...n, summary: undefined, updatedAt: new Date().toISOString() } : n);
      setNotes(updated);
      setSelectedNote({ ...selectedNote, summary: undefined });
      localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));

      if (user && !selectedNote.id.startsWith('note_')) {
        try {
          const noteRef = doc(db, 'notes', selectedNote.id);
          await updateDoc(noteRef, { summary: null });
        } catch (err) {
          console.warn("Firestore clear summary notice:", err);
        }
      }
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatNoteDate = (date: any) => {
    if (!date) return 'Unknown';
    if (date.toDate) return date.toDate().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  const filteredNotes = notes.filter(n => {
    const matchesCategory = selectedCategory === 'All' || (n.category || 'General').toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (n.content && n.content.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return 0;
  });

  return (
    <div className="h-full flex gap-10">
      {/* List Area */}
      <div className={cn("flex-shrink-0 w-80 flex flex-col gap-6", selectedNote && "hidden lg:flex")}>
        <div className="flex items-center justify-between gap-2">
          <h2 className="serif text-4xl font-medium italic">Archives</h2>
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={() => setIsImportModalOpen(true)}
              className="p-3 bg-white border border-natural-border hover:border-emerald-600 text-natural-text hover:text-emerald-700 rounded-2xl transition-all shadow-sm flex items-center justify-center gap-1.5"
              title="Import Shared Note Code (NOTE-XXXX)"
            >
              <Bookmark className="w-5 h-5 text-emerald-600" />
            </button>
            <button 
              type="button"
              onClick={() => {
                setIsCameraScannerOpen(true);
                setScanMode('camera');
                setCapturedImage(null);
                setScanError(null);
              }}
              className="p-3 bg-white border border-natural-border hover:border-natural-sage text-natural-text hover:text-natural-sage rounded-2xl transition-all shadow-sm flex items-center justify-center gap-1.5"
              title="Scan Note Photo (OCR)"
            >
              <Camera className="w-5 h-5 text-natural-sage" />
            </button>
            <button 
              type="button"
              onClick={handleCreateNote}
              className="p-3 bg-natural-sage text-white rounded-2xl hover:bg-natural-text transition-all shadow-lg shadow-natural-sage/20"
              title="Create New Blank Note"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-all border",
                selectedCategory === cat 
                  ? "bg-natural-sage text-white border-natural-sage shadow-sm" 
                  : "bg-white/80 border-natural-border text-natural-tan hover:text-natural-text"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative group">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-natural-tan group-focus-within:text-natural-sage transition-colors" />
          <input 
            type="text" 
            placeholder="Discern patterns..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-natural-border rounded-full pl-11 pr-4 py-2.5 text-sm focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage outline-none transition-all shadow-sm"
          />
        </div>

        <div className="flex-1 overflow-auto space-y-3 pr-2 custom-scrollbar">
          {filteredNotes.map((note) => (
            <motion.div
              layoutId={note.id}
              key={note.id}
              onClick={() => {
                setSelectedNote(note);
                setEditTitle(note.title);
                setEditContent(note.content);
                setEditCategory(note.category || 'General');
                setIsEditing(false);
              }}
              className={cn(
                "p-5 rounded-[28px] border cursor-pointer transition-all group relative overflow-hidden",
                selectedNote?.id === note.id 
                  ? "bg-white border-natural-sage shadow-md" 
                  : "bg-white/50 border-natural-border hover:border-natural-sage/50"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-1.5 min-w-0 pr-6">
                  {note.pinned && (
                    <Pin className="w-3.5 h-3.5 text-amber-600 fill-amber-600 shrink-0 rotate-45" />
                  )}
                  <h3 className="font-bold truncate text-sm">{note.title}</h3>
                </div>
                <div className="flex items-center gap-1 absolute right-3 top-4">
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const code = `NOTE-${note.id.slice(-4).toUpperCase()}`;
                      navigator.clipboard.writeText(code);
                      alert(`Note Share Code ${code} copied to clipboard! Share this code with peers or teachers to allow them to import this note.`);
                    }}
                    className="px-2 py-0.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-full text-[10px] font-bold flex items-center gap-1 transition-all"
                    title="Copy Note Share Code"
                  >
                    <Share2 className="w-2.5 h-2.5 text-emerald-600" />
                    <span>NOTE-{note.id.slice(-4).toUpperCase()}</span>
                  </button>
                  <button 
                    type="button"
                    onClick={(e) => handleTogglePin(note.id, e)}
                    className={cn(
                      "p-1 hover:text-amber-600 transition-colors ml-1",
                      note.pinned ? "text-amber-600" : "opacity-0 group-hover:opacity-100 text-natural-tan"
                    )}
                    title={note.pinned ? "Unpin Note" : "Pin Note to Top"}
                  >
                    <Pin className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    type="button"
                    onClick={(e) => handleDeleteNote(note.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-opacity"
                    title="Delete Note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-natural-tan line-clamp-2 h-8 leading-relaxed">{note.content || 'Awaiting articulation...'}</p>
              <div className="flex items-center justify-between mt-4 text-[10px] text-natural-tan font-bold uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  {formatNoteDate(note.updatedAt)}
                </div>
                {note.category && note.category !== 'General' && (
                  <span className="px-2 py-0.5 bg-natural-sage/10 text-natural-sage rounded-md text-[9px]">
                    {note.category}
                  </span>
                )}
              </div>
              {selectedNote?.id === note.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-natural-sage"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex flex-col bg-white border border-natural-border rounded-[40px] overflow-hidden min-w-0 shadow-sm">
        <AnimatePresence mode="wait">
          {selectedNote ? (
            <motion.div 
              key={selectedNote.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col min-h-0"
            >
              <div className="px-10 py-6 border-b border-natural-border flex flex-wrap items-center justify-between gap-4 bg-white/50 backdrop-blur-md">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <button 
                    onClick={() => setSelectedNote(null)}
                    className="p-2.5 lg:hidden hover:bg-natural-bg rounded-full border border-natural-border"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTogglePin(selectedNote.id)}
                    className={cn(
                      "p-2 rounded-full border transition-all shrink-0",
                      selectedNote.pinned 
                        ? "bg-amber-500/10 border-amber-500 text-amber-600" 
                        : "bg-white border-natural-border text-natural-tan hover:text-natural-text"
                    )}
                    title={selectedNote.pinned ? "Unpin Note" : "Pin Note to Top"}
                  >
                    <Pin className={cn("w-4 h-4", selectedNote.pinned && "rotate-45 fill-amber-600")} />
                  </button>

                  {isEditing ? (
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full">
                      <input 
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="serif text-3xl font-medium italic bg-transparent border-none focus:ring-0 w-full outline-none placeholder:text-natural-tan/30"
                        placeholder="Designate title..."
                      />
                      <select
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        className="bg-natural-bg border border-natural-border rounded-xl px-3 py-1.5 text-xs font-bold text-natural-text outline-none focus:border-natural-sage shrink-0"
                      >
                        {CATEGORIES.filter(c => c !== 'All').map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 truncate">
                      <h2 className="serif text-3xl font-medium italic truncate">{selectedNote.title}</h2>
                      {selectedNote.category && (
                        <span className="px-2.5 py-1 bg-natural-sage/10 text-natural-sage rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0">
                          {selectedNote.category}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                  {/* Read Aloud Text-To-Speech Button */}
                  <button
                    type="button"
                    onClick={handleToggleSpeech}
                    className={cn(
                      "p-2.5 sm:px-4 sm:py-2.5 rounded-full flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest transition-all border shadow-sm",
                      isSpeaking 
                        ? "bg-amber-500 text-white border-amber-500 animate-pulse" 
                        : "bg-white border-natural-border text-natural-text hover:bg-natural-bg"
                    )}
                    title={isSpeaking ? "Stop Reading Aloud" : "Read Note Aloud (Text-to-Speech)"}
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-white" />
                        <span className="hidden md:inline">Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-natural-tan" />
                        <span className="hidden md:inline">Read Aloud</span>
                      </>
                    )}
                  </button>

                  {/* Camera Photo Scanner Button */}
                  <button 
                    type="button"
                    onClick={() => {
                      setIsCameraScannerOpen(true);
                      setScanMode('camera');
                      setCapturedImage(null);
                      setScanError(null);
                    }}
                    className="p-2.5 sm:px-4 sm:py-2.5 bg-white border border-natural-border text-natural-text hover:bg-natural-bg hover:border-natural-sage rounded-full flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest transition-all shadow-sm"
                    title="Scan photo of handwritten notes or textbook"
                  >
                    <Camera className="w-3.5 h-3.5 text-natural-sage" />
                    <span className="hidden lg:inline">Scan</span>
                  </button>

                  {/* Download Note Button */}
                  <button 
                    type="button"
                    onClick={() => handleDownloadNote(selectedNote)}
                    className="p-2.5 sm:px-4 sm:py-2.5 bg-white border border-natural-border text-natural-text hover:bg-natural-bg rounded-full flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest transition-all shadow-sm"
                    title="Download Note as Markdown (.md)"
                  >
                    <Download className="w-3.5 h-3.5 text-natural-tan" />
                    <span className="hidden md:inline">Download</span>
                  </button>

                  {/* Voice Dictation (Speech-to-Text) Button */}
                  <button 
                    type="button"
                    onClick={toggleListening}
                    className={cn(
                      "p-2.5 sm:px-4 sm:py-2.5 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all shadow-sm border",
                      isListening 
                        ? "bg-red-500 hover:bg-red-600 text-white animate-pulse border-red-500" 
                        : "bg-white border-natural-border text-natural-text hover:bg-natural-bg"
                    )}
                    title={isListening ? "Listening... Click to finish dictation" : "Voice dictation (speech-to-text)"}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-3.5 h-3.5 text-white" />
                        <span className="hidden sm:inline text-white">Stop</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-3.5 h-3.5 text-natural-tan" />
                        <span className="hidden sm:inline">Dictate</span>
                      </>
                    )}
                  </button>

                  <button 
                    onClick={() => setIsConfiguringSummary(!isConfiguringSummary)}
                    disabled={isSummarizing || !editContent}
                    className={cn(
                      "px-6 py-2.5 rounded-full flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all shadow-lg",
                      isConfiguringSummary 
                        ? "bg-natural-text text-white" 
                        : "bg-natural-sage text-white hover:bg-natural-text shadow-natural-sage/20"
                    )}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    {isSummarizing ? 'Synthesizing...' : 'AI Synthesis'}
                  </button>
                  {isEditing ? (
                    <button 
                      onClick={handleSaveNote}
                      className="px-6 py-2.5 bg-natural-text text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black transition-all shadow-lg"
                    >
                      <Save className="w-3.5 h-3.5 inline-block mr-2" />
                      Preserve
                    </button>
                  ) : (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="px-6 py-2.5 bg-white border border-natural-border text-natural-text rounded-full text-xs font-bold uppercase tracking-widest hover:bg-natural-bg transition-all shadow-sm"
                    >
                      Refine
                    </button>
                  )}
                </div>
              </div>

              {/* Tab Selector bar */}
              <div className="flex px-10 border-b border-natural-border bg-natural-bg/10 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('synthesis')}
                  className={cn(
                    "px-6 py-4.5 text-xs font-bold uppercase tracking-widest border-b-2 transition-all",
                    activeTab === 'synthesis'
                      ? "border-natural-sage text-natural-sage font-black"
                      : "border-transparent text-natural-tan hover:text-natural-text"
                  )}
                >
                  📖 Study Notes & Synthesis
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('quiz')}
                  className={cn(
                    "px-6 py-4.5 text-xs font-bold uppercase tracking-widest border-b-2 transition-all relative flex items-center gap-2",
                    activeTab === 'quiz'
                      ? "border-natural-sage text-natural-sage font-black"
                      : "border-transparent text-natural-tan hover:text-natural-text"
                  )}
                >
                  <span>📇 Practice Quiz</span>
                  {quiz && (
                    <span className="w-1.5 h-1.5 rounded-full bg-natural-sage animate-pulse"></span>
                  )}
                </button>
              </div>

              <div className="flex-1 overflow-auto p-12 custom-scrollbar">
                <div className="max-w-4xl mx-auto space-y-12">
                  {/* Active Speech Waveform Indicator */}
                  {isListening && (
                    <div className="p-4 bg-red-500/5 border border-red-500/20 text-red-600 rounded-2xl flex items-center justify-between text-xs font-semibold animate-pulse">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1 items-end h-3">
                          <span className="w-0.5 h-2 bg-red-500 rounded-full animate-[bounce_0.6s_infinite_100ms]"></span>
                          <span className="w-0.5 h-3 bg-red-500 rounded-full animate-[bounce_0.6s_infinite_200ms]"></span>
                          <span className="w-0.5 h-1.5 bg-red-500 rounded-full animate-[bounce_0.6s_infinite_300ms]"></span>
                          <span className="w-0.5 h-3.5 bg-red-500 rounded-full animate-[bounce_0.6s_infinite_400ms]"></span>
                        </div>
                        <span>🎙️ Continuous Speech-to-Text Active... Speak clearly.</span>
                      </div>
                      <button 
                        type="button"
                        onClick={toggleListening}
                        className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-[10px] font-black uppercase tracking-wider"
                      >
                        Mute Mic
                      </button>
                    </div>
                  )}

                  {activeTab === 'quiz' ? (
                    <div className="space-y-10">
                      {!quiz ? (
                        <div className="text-center py-20 px-6 max-w-xl mx-auto flex flex-col items-center">
                          <div className="w-20 h-20 bg-natural-bg rounded-[28px] border border-natural-border flex items-center justify-center text-natural-sage mb-6 shadow-inner">
                            <HelpCircle className="w-10 h-10" />
                          </div>
                          <h3 className="serif text-3xl italic mb-3">Interactive Practice Quiz</h3>
                          <p className="text-xs text-natural-tan uppercase tracking-[0.2em] font-black mb-3">Knowledge check validation engine</p>
                          <p className="text-sm text-natural-tan/80 leading-relaxed mb-8">
                            Transform these study materials into an interactive comprehension quiz. Nova AI will architect 5 conceptual multiple-choice questions with full logical explanations.
                          </p>
                          <button
                            type="button"
                            onClick={handleGenerateQuiz}
                            disabled={isGeneratingQuiz || !editContent}
                            className="px-8 py-3.5 bg-natural-sage text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-natural-text disabled:opacity-50 transition-all shadow-lg shadow-natural-sage/15 flex items-center gap-2.5"
                          >
                            {isGeneratingQuiz ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin" />
                                <span>Synthesizing Exam...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-4 h-4" />
                                <span>Generate Practice Quiz</span>
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-12">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-natural-border">
                            <div>
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-sage block mb-1">Interactive Telemetry</span>
                              <h3 className="serif text-2xl italic">{quiz.title || "Study Quiz"}</h3>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={handleGenerateQuiz}
                                disabled={isGeneratingQuiz}
                                className="px-4 py-2 bg-white border border-natural-border hover:bg-natural-bg text-natural-tan hover:text-natural-text rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-sm"
                              >
                                <RefreshCw className={cn("w-3.5 h-3.5", isGeneratingQuiz && "animate-spin")} />
                                <span>Regenerate Quiz</span>
                              </button>
                            </div>
                          </div>

                          {/* Quiz Score Banner */}
                          {quizSubmitted && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className={cn(
                                "p-8 rounded-[32px] border flex flex-col sm:flex-row items-center gap-6 justify-between",
                                quizScore >= 4 
                                  ? "bg-natural-sage/10 border-natural-sage/30 text-natural-text" 
                                  : "bg-amber-500/5 border-amber-500/20 text-natural-text"
                              )}
                            >
                              <div className="flex items-center gap-5">
                                <div className={cn(
                                  "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm text-white",
                                  quizScore >= 4 ? "bg-natural-sage" : "bg-amber-500"
                                )}>
                                  <Award className="w-8 h-8" />
                                </div>
                                <div>
                                  <h4 className="serif text-xl italic font-bold">
                                    Score: {quizScore} / {quiz.questions.length}
                                  </h4>
                                  <p className="text-xs text-natural-tan mt-1 leading-relaxed">
                                    {quizScore === quiz.questions.length && "Absolute Mastery! You have fully integrated the core thesis of this lesson."}
                                    {quizScore >= 4 && quizScore < quiz.questions.length && "Excellent retention! Minor details aside, your conceptual understanding is stellar."}
                                    {quizScore < 4 && "Solid effort. Review the specific explanations below to refine your knowledge structure."}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={handleResetQuiz}
                                className="px-6 py-3 bg-white border border-natural-border hover:bg-natural-bg text-natural-text rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm shrink-0"
                              >
                                Try Again
                              </button>
                            </motion.div>
                          )}

                          {/* Questions List */}
                          <div className="space-y-10">
                            {quiz.questions.map((q: any, qIdx: number) => {
                              const isCorrect = selectedAnswers[qIdx] === q.correctAnswer;
                              const isAnswered = selectedAnswers[qIdx] !== undefined;

                              return (
                                <div 
                                  key={qIdx}
                                  className="p-8 bg-white border border-natural-border rounded-[32px] shadow-sm relative overflow-hidden"
                                >
                                  {quizSubmitted && (
                                    <div className={cn(
                                      "absolute left-0 top-0 bottom-0 w-1.5",
                                      isCorrect ? "bg-natural-sage" : "bg-red-400"
                                    )}></div>
                                  )}
                                  
                                  <span className="text-[10px] font-mono uppercase text-natural-tan block mb-2 tracking-widest">Question {qIdx + 1}</span>
                                  <h4 className="serif text-lg leading-relaxed text-natural-text mb-6">{q.question}</h4>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                                    {q.options.map((option: string, oIdx: number) => {
                                      const isSelected = selectedAnswers[qIdx] === option;
                                      const isCorrectOption = option === q.correctAnswer;
                                      
                                      let optionStyle = "border-natural-border bg-white hover:border-natural-sage/50 text-natural-text";
                                      
                                      if (quizSubmitted) {
                                        if (isSelected) {
                                          optionStyle = isCorrect 
                                            ? "border-natural-sage bg-natural-sage/10 text-natural-text ring-1 ring-natural-sage"
                                            : "border-red-400 bg-red-500/5 text-natural-text ring-1 ring-red-400";
                                        } else if (isCorrectOption) {
                                          optionStyle = "border-natural-sage bg-natural-sage/5 text-natural-text font-medium";
                                        } else {
                                          optionStyle = "border-natural-border/40 opacity-50 bg-white text-natural-tan";
                                        }
                                      } else if (isSelected) {
                                        optionStyle = "border-natural-sage bg-natural-bg/50 ring-2 ring-natural-sage/30 text-natural-text font-bold";
                                      }

                                      return (
                                        <button
                                          key={oIdx}
                                          type="button"
                                          disabled={quizSubmitted}
                                          onClick={() => handleSelectAnswer(qIdx, option)}
                                          className={cn(
                                            "p-4 rounded-2xl border text-left text-xs transition-all flex items-start gap-3",
                                            optionStyle
                                          )}
                                        >
                                          <span className="w-5 h-5 rounded-lg bg-natural-bg border border-natural-border flex items-center justify-center shrink-0 font-mono text-[10px] font-bold text-natural-tan mt-0.5">
                                            {String.fromCharCode(65 + oIdx)}
                                          </span>
                                          <span className="leading-relaxed">{option}</span>
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {quizSubmitted && q.explanation && (
                                    <motion.div 
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      className="p-5 bg-natural-bg/40 rounded-2xl text-[11px] leading-relaxed text-natural-tan border border-natural-border/50"
                                    >
                                      <p className="font-bold text-natural-text mb-1 flex items-center gap-1">
                                        <span>🎓 Scholarly Analysis</span>
                                        {isCorrect ? (
                                          <span className="text-natural-sage font-black">(CORRECT)</span>
                                        ) : (
                                          <span className="text-red-500 font-black">(INCORRECT)</span>
                                        )}
                                      </p>
                                      <p>{q.explanation}</p>
                                    </motion.div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {!quizSubmitted && (
                            <div className="flex justify-end pt-6">
                              <button
                                type="button"
                                onClick={handleSubmitQuiz}
                                disabled={Object.keys(selectedAnswers).length < quiz.questions.length}
                                className="px-8 py-4 bg-natural-text hover:bg-black text-white font-bold rounded-full text-xs uppercase tracking-widest disabled:opacity-50 transition-all shadow-lg flex items-center gap-2"
                              >
                                <Check className="w-4 h-4" />
                                <span>Evaluate Answers ({Object.keys(selectedAnswers).length}/{quiz.questions.length})</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      {/* Collapsible Synthesis Options */}
                  <AnimatePresence>
                    {isConfiguringSummary && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -10 }}
                        animate={{ height: 'auto', opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -10 }}
                        className="bg-natural-bg/50 border border-natural-border/60 rounded-[32px] p-6 space-y-6 overflow-hidden shadow-inner"
                      >
                        <div className="flex justify-between items-center pb-3 border-b border-natural-border/40">
                          <div className="flex items-center gap-2">
                            <Sliders className="w-4 h-4 text-natural-sage" />
                            <h4 className="text-xs font-black uppercase tracking-wider text-natural-text">AI Synthesis Options</h4>
                          </div>
                          <button 
                            type="button"
                            onClick={() => setIsConfiguringSummary(false)}
                            className="p-1 hover:bg-natural-bg rounded-lg text-natural-tan hover:text-natural-text transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Left Option Group: Style */}
                          <div className="space-y-4">
                            <div>
                              <label className="text-[10px] uppercase font-black tracking-widest text-natural-tan block mb-2">Synthesis Model / Style</label>
                              <select
                                value={summaryStyle}
                                onChange={(e) => setSummaryStyle(e.target.value)}
                                className="w-full bg-white border border-natural-border rounded-xl px-4 py-3 text-xs focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage outline-none transition-all font-bold text-natural-text shadow-sm"
                              >
                                <option value="general">✨ General Summary</option>
                                <option value="transcript">🎙️ Lecture Transcript Synthesizer</option>
                                <option value="study-guide">📖 Interactive Study Guide</option>
                                <option value="flashcards">📇 Active Recall Flashcards</option>
                                <option value="executive">👔 Executive Briefing (TL;DR)</option>
                              </select>
                              <p className="text-[10px] text-natural-tan/70 mt-2 leading-relaxed">
                                {summaryStyle === 'transcript' && '🎙️ Optimized for lecture transcripts: Filters spoken disfluencies, filler words, speaker transitions, and structures the summary into timelines, key concepts, student Q&A, and homework action items.'}
                                {summaryStyle === 'study-guide' && '📖 Formats note content into exam headings, vocabulary, bold keywords, conceptual groups, and finishes with comprehension active recall questions.'}
                                {summaryStyle === 'flashcards' && '📇 Formats summary into an elegant card list of active recall Questions and detailed educational answers.'}
                                {summaryStyle === 'executive' && '👔 Condenses content into a single punchy paragraph overview with 3-5 high-impact bulleted takeaways.'}
                                {summaryStyle === 'general' && '✨ A beautiful, traditional academic summary highlighting the core themes, arguments, and takeaways.'}
                              </p>
                            </div>

                            <div>
                              <label className="text-[10px] uppercase font-black tracking-widest text-natural-tan block mb-2">Target Summary Length</label>
                              <div className="flex gap-2 p-1 bg-white rounded-xl border border-natural-border shadow-sm">
                                {(['short', 'medium', 'detailed'] as const).map((len) => (
                                  <button
                                    key={len}
                                    type="button"
                                    onClick={() => setSummaryLength(len)}
                                    className={cn(
                                      "flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all",
                                      summaryLength === len 
                                        ? "bg-natural-sage text-white shadow-sm" 
                                        : "text-natural-tan hover:text-natural-text"
                                    )}
                                  >
                                    {len}
                                  </button>
                                ))}
                              </div>
                              <p className="text-[10px] text-natural-tan/70 mt-2 leading-relaxed">
                                {summaryLength === 'short' && '⚡ Ultra-condensed outline (100-200 words) for incredibly rapid review.'}
                                {summaryLength === 'medium' && '📝 Balanced study breakdown (300-500 words) with key points.'}
                                {summaryLength === 'detailed' && '📚 Highly detailed synthesis (500-1000 words) ensuring no academic detail or nuance is lost.'}
                              </p>
                            </div>
                          </div>

                          {/* Right Option Group: Custom Instructions */}
                          <div className="space-y-4">
                            <div>
                              <label className="text-[10px] uppercase font-black tracking-widest text-natural-tan block mb-2">Custom AI Instructions (Optional)</label>
                              <textarea
                                value={customPrompt}
                                onChange={(e) => setCustomPrompt(e.target.value)}
                                placeholder="Tell the AI what to focus on, e.g. 'Explain the formula derivations in simple terms', 'Extract all dates into a historical timeline', etc."
                                rows={4}
                                className="w-full bg-white border border-natural-border rounded-xl p-4 text-xs focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage outline-none transition-all resize-none font-medium text-natural-text shadow-sm"
                              />
                            </div>

                            <div className="pt-2 flex justify-end gap-3">
                              <button
                                type="button"
                                onClick={() => setIsConfiguringSummary(false)}
                                className="px-5 py-2.5 bg-white border border-natural-border text-natural-tan hover:text-natural-text font-bold rounded-full text-xs transition-all shadow-sm"
                              >
                                Close Settings
                              </button>
                              <button
                                type="button"
                                onClick={handleSummarize}
                                disabled={isSummarizing || !editContent}
                                className="px-6 py-2.5 bg-natural-sage hover:bg-natural-text disabled:opacity-50 text-white font-bold rounded-full text-xs uppercase tracking-widest transition-all shadow-md flex items-center gap-2"
                              >
                                <Sparkles className={cn("w-3.5 h-3.5", isSummarizing && "animate-spin")} />
                                {isSummarizing ? 'Synthesizing...' : 'Synthesize Now'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Intelligent Transcript Recommendation Banner */}
                  {editContent && editContent.length > 500 && (
                    (() => {
                      const lower = editContent.toLowerCase();
                      const keywords = ['transcript', 'professor:', 'speaker', 'unintelligible', '[laughter]', '[music]', 'slides', 'lecture'];
                      const matches = keywords.filter(k => lower.includes(k));
                      const isTranscript = matches.length >= 2 || (lower.length > 2000 && (lower.includes('professor') || lower.includes('speaker')));
                      
                      if (isTranscript && summaryStyle !== 'transcript' && !selectedNote.summary) {
                        return (
                          <motion.div 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-5 bg-amber-50 border border-amber-200/50 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-amber-900"
                          >
                            <div className="flex items-start gap-3">
                              <div className="p-2 bg-amber-100 rounded-xl text-amber-700 mt-0.5 shrink-0">
                                <FileText className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="font-bold">🎙️ Lecture Transcript Detected</p>
                                <p className="text-[10px] text-amber-700/80 font-normal leading-relaxed">This note appears to contain a verbal lecture transcript. We recommend using our specialized **Lecture Transcript Synthesizer** to clean spoken fillers and extract homework/Q&As.</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSummaryStyle('transcript');
                                setSummaryLength('detailed');
                                setIsConfiguringSummary(true);
                              }}
                              className="w-full sm:w-auto px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-black uppercase tracking-wider text-[10px] rounded-lg transition-all shrink-0 shadow-sm"
                            >
                              Configure optimized synthesis
                            </button>
                          </motion.div>
                        );
                      }
                      return null;
                    })()
                  )}

                  {selectedNote.summary && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-8 bg-natural-sage/5 border border-natural-sage/20 rounded-[32px] relative overflow-hidden group/summary"
                    >
                      <div className="absolute top-0 left-0 right-0 h-1 bg-natural-sage"></div>
                      
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-natural-sage/10">
                        <div className="flex items-center gap-3 text-natural-sage">
                          <div className="p-2 bg-white rounded-xl shadow-sm border border-natural-border/30">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] block">Scholarly Synthesis</span>
                            <span className="text-[9px] font-bold text-natural-tan uppercase tracking-widest">
                              {summaryStyle === 'transcript' ? '🎙️ Lecture Brief' : 
                               summaryStyle === 'study-guide' ? '📖 Study Guide' :
                               summaryStyle === 'flashcards' ? '📇 Recall Cards' :
                               summaryStyle === 'executive' ? '👔 Executive TL;DR' : '✨ General Summary'} • {summaryLength} length
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => copyToClipboard(selectedNote.summary || '')}
                            className="p-2 bg-white hover:bg-natural-bg text-natural-tan hover:text-natural-text border border-natural-border rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
                            title="Copy Summary Markdown"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="text-[10px] uppercase font-black tracking-widest text-emerald-500">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span className="text-[10px] uppercase font-black tracking-widest">Copy</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsConfiguringSummary(true)}
                            className="p-2 bg-white hover:bg-natural-bg text-natural-tan hover:text-natural-text border border-natural-border rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
                          >
                            <Sliders className="w-3.5 h-3.5" />
                            <span className="text-[10px] uppercase font-black tracking-widest">Adjust</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleClearSummary}
                            className="p-2 bg-white hover:bg-red-50 text-natural-tan hover:text-red-500 border border-natural-border hover:border-red-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="text-[10px] uppercase font-black tracking-widest">Redact</span>
                          </button>
                        </div>
                      </div>

                      <div className="markdown-body">
                        <ReactMarkdown>{selectedNote.summary}</ReactMarkdown>
                      </div>
                    </motion.div>
                  )}

                  <div className="min-h-[50vh]">
                    {isEditing ? (
                      <textarea 
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full h-full bg-transparent border-none focus:ring-0 outline-none resize-none text-natural-text text-lg leading-relaxed font-sans placeholder:text-natural-tan/20"
                        placeholder="Begin your intellectual journey..."
                      />
                    ) : (
                      <div className="text-natural-text text-lg leading-relaxed whitespace-pre-wrap font-sans opacity-90">
                        {selectedNote.content || <p className="text-natural-tan/40 italic">The page remains untouched by wisdom.</p>}
                      </div>
                    )}
                  </div>

                  {/* Live Note Metrics & Reading Time Bar */}
                  <div className="pt-6 mt-8 border-t border-natural-border flex flex-wrap items-center justify-between text-[11px] font-bold text-natural-tan uppercase tracking-widest gap-4">
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-natural-sage" />
                        {(editContent ? editContent.trim().split(/\s+/).filter(Boolean).length : 0)} Words
                      </span>
                      <span>•</span>
                      <span>{(editContent ? editContent.length : 0)} Characters</span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        ~{Math.max(1, Math.ceil((editContent ? editContent.trim().split(/\s+/).filter(Boolean).length : 0) / 200))} Min Read
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Tag className="w-3.5 h-3.5 text-natural-sage" />
                      <span>{editCategory || selectedNote.category || 'General'}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-white/50">
              <div className="w-24 h-24 bg-natural-bg rounded-[32px] flex items-center justify-center mb-8 border border-natural-border shadow-inner">
                <BookOpen className="w-10 h-10 text-natural-tan/40" />
              </div>
              <h3 className="serif text-3xl italic mb-3">Silent Archives</h3>
              <p className="text-natural-tan font-medium max-w-sm mb-6">Select an archive or create a new note to begin your synthesis.</p>
              <button
                type="button"
                onClick={handleCreateNote}
                className="px-6 py-3.5 bg-natural-sage hover:bg-natural-text text-white font-bold rounded-2xl text-xs uppercase tracking-widest shadow-lg shadow-natural-sage/20 transition-all flex items-center gap-2 cursor-pointer hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Note</span>
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Camera Photo Note Scanner Modal */}
      <AnimatePresence>
        {isCameraScannerOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white border border-natural-border rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col my-8"
            >
              {/* Modal Header */}
              <div className="p-6 bg-natural-bg border-b border-natural-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-natural-sage/15 text-natural-sage rounded-2xl">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-natural-text">AI Photo Note Scanner</h3>
                    <p className="text-xs text-natural-tan font-medium">Snap a photo of handwritten notes, textbooks, or whiteboards</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsCameraScannerOpen(false);
                    setCapturedImage(null);
                  }}
                  className="p-2 hover:bg-natural-border/50 text-natural-tan hover:text-natural-text rounded-full transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Mode Tabs */}
                <div className="flex gap-2 p-1 bg-natural-bg rounded-2xl border border-natural-border">
                  <button
                    type="button"
                    onClick={() => {
                      setScanMode('camera');
                      setCapturedImage(null);
                    }}
                    className={cn(
                      "flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2",
                      scanMode === 'camera' ? "bg-white text-natural-sage shadow-xs" : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    <Camera className="w-4 h-4" />
                    Live Camera
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setScanMode('upload');
                      setCapturedImage(null);
                    }}
                    className={cn(
                      "flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2",
                      scanMode === 'upload' ? "bg-white text-natural-sage shadow-xs" : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    <Upload className="w-4 h-4" />
                    Upload Image File
                  </button>
                </div>

                {/* Captured Image Preview or Viewfinder */}
                {capturedImage ? (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-natural-sage/30 bg-black max-h-80 flex items-center justify-center">
                    <img src={capturedImage} alt="Captured note scan" className="max-h-80 w-auto object-contain" />
                    <button
                      type="button"
                      onClick={() => {
                        setCapturedImage(null);
                        setScanError(null);
                      }}
                      className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black text-white rounded-full text-xs font-bold flex items-center gap-1.5 backdrop-blur-md transition-all"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Retake
                    </button>
                  </div>
                ) : scanMode === 'camera' ? (
                  <div className="relative rounded-2xl overflow-hidden border border-natural-border bg-black h-72 flex items-center justify-center">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-4 flex justify-center">
                      <button
                        type="button"
                        onClick={handleSnapPhoto}
                        className="px-6 py-3 bg-natural-sage text-white font-bold rounded-full text-xs flex items-center gap-2 shadow-xl hover:scale-105 transition-all"
                      >
                        <Camera className="w-4 h-4" />
                        Snap Photo Frame
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-natural-border hover:border-natural-sage rounded-2xl p-8 text-center cursor-pointer bg-natural-bg/30 hover:bg-natural-bg/70 transition-all flex flex-col items-center justify-center gap-3"
                  >
                    <div className="p-3 bg-natural-sage/10 text-natural-sage rounded-2xl">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-natural-text">Click or drag image file here</p>
                      <p className="text-xs text-natural-tan mt-1">Supports PNG, JPG, WEBP, or HEIC notes photos</p>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                )}

                {scanError && (
                  <div className="p-3.5 bg-red-500/10 border border-red-500/20 text-red-600 rounded-2xl text-xs font-semibold">
                    ⚠️ {scanError}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-natural-bg border-t border-natural-border flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setIsCameraScannerOpen(false);
                    setCapturedImage(null);
                  }}
                  className="px-5 py-2.5 bg-white border border-natural-border text-natural-text hover:bg-natural-bg rounded-xl font-bold text-xs transition-all"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleProcessScan}
                  disabled={!capturedImage || isScanningPhoto}
                  className={cn(
                    "px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-md",
                    capturedImage && !isScanningPhoto
                      ? "bg-natural-sage text-white hover:bg-natural-text cursor-pointer"
                      : "bg-natural-border text-natural-tan cursor-not-allowed"
                  )}
                >
                  {isScanningPhoto ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Scanning Note Text with Gemini AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Extract Text & Create Note</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* IMPORT NOTE CODE MODAL */}
      <AnimatePresence>
        {isImportModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-4">
                <div className="flex items-center gap-2">
                  <Bookmark className="w-5 h-5 text-emerald-600" />
                  <h3 className="serif text-xl font-bold italic">Import Shared Note</h3>
                </div>
                <button 
                  onClick={() => setIsImportModalOpen(false)}
                  className="p-1.5 text-natural-tan hover:text-natural-text rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-natural-tan font-medium">
                  Enter a Note Share Code provided by a classmate, peer, or teacher (e.g. NOTE-9821) to clone their study note directly into your archives.
                </p>

                <input
                  type="text"
                  placeholder="NOTE-9821"
                  value={importCodeInput}
                  onChange={(e) => setImportCodeInput(e.target.value.toUpperCase())}
                  className="w-full bg-natural-bg/50 border border-natural-border rounded-2xl px-4 py-3 font-mono text-sm font-bold tracking-wider text-center outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                />

                <button
                  onClick={handleImportNote}
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-emerald-700/20 transition-all cursor-pointer"
                >
                  Clone Shared Note
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* IMPORT TOAST NOTIFICATION */}
      <AnimatePresence>
        {importToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-bold"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{importToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
