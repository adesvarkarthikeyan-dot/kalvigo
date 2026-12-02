import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  Grid, 
  List, 
  Upload, 
  Loader2, 
  ExternalLink, 
  X, 
  Sparkles, 
  MessageSquare, 
  HelpCircle, 
  Layers, 
  Calendar, 
  FileText, 
  Trash2, 
  Plus, 
  Check, 
  ShieldCheck, 
  GraduationCap, 
  BookMarked,
  Settings,
  Folder,
  FolderPlus,
  FolderOpen,
  FilePlus,
  Edit3,
  ArrowLeft,
  UploadCloud,
  FileCode,
  Video,
  Play,
  Tv
} from 'lucide-react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';
import { 
  getStoredBooks, 
  saveBooks,
  deleteFolderFromCloud,
  extractYouTubeId,
  Textbook, 
  TextbookChapter,
  ChapterYouTubeVideo 
} from '../lib/textbookCatalogue';
import ContentCategorizationSystem from './ContentCategorizationSystem';
import { Tag } from 'lucide-react';

interface LibraryItem {
  id: string;
  name: string;
  type: string;
  size: number;
  category: string;
  url?: string;
  content?: string;
  createdAt: any;
  userId: string;
}

interface LibraryViewProps {
  onNavigate?: (view: any) => void;
  onOpenChapterStudy?: (book: Textbook, chapter: TextbookChapter) => void;
  onOpenAdminModal?: () => void;
}

const FOLDER_COLORS = [
  { label: 'Amber Orange', value: 'from-amber-500 to-orange-600' },
  { label: 'Emerald Green', value: 'from-emerald-600 to-teal-700' },
  { label: 'Deep Blue', value: 'from-blue-600 to-indigo-800' },
  { label: 'Rose Red', value: 'from-rose-500 to-red-600' },
  { label: 'Purple Violet', value: 'from-purple-600 to-pink-600' },
  { label: 'Slate Cyan', value: 'from-slate-800 to-cyan-900' }
];

export default function LibraryView({ onNavigate, onOpenChapterStudy, onOpenAdminModal }: LibraryViewProps) {
  const { user, isGuest, studentClass, setStudentClass } = useAuth();
  const { t } = useLanguage();

  // State for Textbook Catalogue (Textbook Folders)
  const [ncertBooks, setNcertBooks] = useState<Textbook[]>([]);
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>(studentClass || 'All');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Currently opened folder (Textbook) view
  const [activeFolder, setActiveFolder] = useState<Textbook | null>(null);

  // Active Library subtab
  const [activeLibraryTab, setActiveLibraryTab] = useState<'categorization' | 'folders' | 'uploads'>('categorization');

  // Modal States
  const [isCreateFolderOpen, setIsCreateFolderOpen] = useState(false);
  const [newFolderTitle, setNewFolderTitle] = useState('');
  const [newFolderSubject, setNewFolderSubject] = useState('Mathematics');
  const [newFolderClass, setNewFolderClass] = useState('Class 10');
  const [newFolderLang, setNewFolderLang] = useState<'English' | 'Hindi' | 'Tamil'>('English');
  const [newFolderColor, setNewFolderColor] = useState(FOLDER_COLORS[0].value);

  // Add Chapter File Modal States
  const [isAddFileOpen, setIsAddFileOpen] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileNumber, setNewFileNumber] = useState<number>(1);
  const [newFileOverview, setNewFileOverview] = useState('');

  // Add Custom YouTube Video Link Modal States
  const [isAddYoutubeOpen, setIsAddYoutubeOpen] = useState(false);
  const [targetChapterIdForYoutube, setTargetChapterIdForYoutube] = useState<string>('');
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [youtubeTitleInput, setYoutubeTitleInput] = useState('');

  // Editing state
  const [editingFolder, setEditingFolder] = useState<Textbook | null>(null);
  const [editingChapter, setEditingChapter] = useState<{ book: Textbook; chapter: TextbookChapter } | null>(null);

  // Uploaded Items State
  const [userItems, setUserItems] = useState<LibraryItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Load Textbooks (Folders) from Catalogue Data Store
  const refreshCatalogueData = () => {
    const books = getStoredBooks();
    setNcertBooks(books);

    if (activeFolder) {
      const updatedActive = books.find(b => b.id === activeFolder.id);
      if (updatedActive) {
        setActiveFolder(updatedActive);
      }
    }
  };

  useEffect(() => {
    refreshCatalogueData();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'kalvigo_textbooks' || e.key === 'kalvigo_ncert_books') {
        refreshCatalogueData();
      }
    };

    const handleCustomEvent = () => {
      refreshCatalogueData();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('catalogue-updated', handleCustomEvent);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('catalogue-updated', handleCustomEvent);
    };
  }, []);

  // Real-time Firestore Cloud Storage listener for Textbook Folders & Chapters
  useEffect(() => {
    if (!user || isGuest) return;

    try {
      const qFolders = query(
        collection(db, 'textbook_folders'),
        where('userId', '==', user.uid)
      );

      const unsubscribe = onSnapshot(qFolders, (snapshot) => {
        if (!snapshot.empty) {
          const cloudFolders = snapshot.docs.map(docSnap => {
            const data = docSnap.data();
            let parsedChapters: TextbookChapter[] = [];
            if (data.chapters) {
              try { parsedChapters = JSON.parse(data.chapters); } catch (e) {}
            }
            return {
              id: docSnap.id,
              title: data.title,
              subject: data.subject,
              classLevel: data.classLevel,
              language: data.language || 'English',
              edition: 'Custom Folder',
              officialUrl: '',
              sourceType: 'official_curriculum' as const,
              lastVerified: new Date().toISOString().split('T')[0],
              status: 'active' as const,
              chapterCount: parsedChapters.length,
              coverColor: data.coverColor || 'from-amber-500 to-orange-600',
              chapters: parsedChapters
            };
          });

          setNcertBooks(cloudFolders);
          localStorage.setItem('kalvigo_textbooks', JSON.stringify(cloudFolders));
          if (activeFolder) {
            const updatedActive = cloudFolders.find(b => b.id === activeFolder.id);
            if (updatedActive) setActiveFolder(updatedActive);
          }
        }
      }, (err) => {
        console.warn("Firestore textbook_folders listener error:", err);
      });

      return () => unsubscribe();
    } catch (e) {
      console.warn("Error setting up Firestore textbook_folders listener:", e);
    }
  }, [user, isGuest]);

  useEffect(() => {
    if (studentClass && selectedClassFilter === 'All') {
      setSelectedClassFilter(studentClass);
    }
  }, [studentClass]);

  // Load User Uploads
  useEffect(() => {
    const saved = localStorage.getItem('nexus_library');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const uploadsOnly = parsed.filter((i: LibraryItem) => !i.id.startsWith('ncert_'));
        setUserItems(uploadsOnly);
      } catch (e) {
        setUserItems([]);
      }
    }

    if (!user || isGuest) return;

    const q = query(
      collection(db, 'library'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const remoteData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as LibraryItem[];
      setUserItems(remoteData);
    }, (err) => {
      console.warn("Firestore snapshot listener error:", err);
    });

    return () => unsubscribe();
  }, [user, isGuest]);

  // List of all 12 Classes
  const classFilterOptions = [
    { id: 'All', label: 'All Folders (1-12)', count: ncertBooks.length },
    { id: 'Class 1', label: 'Class 1', count: ncertBooks.filter(b => b.classLevel === 'Class 1').length },
    { id: 'Class 2', label: 'Class 2', count: ncertBooks.filter(b => b.classLevel === 'Class 2').length },
    { id: 'Class 3', label: 'Class 3', count: ncertBooks.filter(b => b.classLevel === 'Class 3').length },
    { id: 'Class 4', label: 'Class 4', count: ncertBooks.filter(b => b.classLevel === 'Class 4').length },
    { id: 'Class 5', label: 'Class 5', count: ncertBooks.filter(b => b.classLevel === 'Class 5').length },
    { id: 'Class 6', label: 'Class 6', count: ncertBooks.filter(b => b.classLevel === 'Class 6').length },
    { id: 'Class 7', label: 'Class 7', count: ncertBooks.filter(b => b.classLevel === 'Class 7').length },
    { id: 'Class 8', label: 'Class 8', count: ncertBooks.filter(b => b.classLevel === 'Class 8').length },
    { id: 'Class 9', label: 'Class 9', count: ncertBooks.filter(b => b.classLevel === 'Class 9').length },
    { id: 'Class 10', label: 'Class 10', count: ncertBooks.filter(b => b.classLevel === 'Class 10').length },
    { id: 'Class 11', label: 'Class 11', count: ncertBooks.filter(b => b.classLevel === 'Class 11').length },
    { id: 'Class 12', label: 'Class 12', count: ncertBooks.filter(b => b.classLevel === 'Class 12').length },
    { id: 'Uploads', label: '📁 My Uploads', count: userItems.length },
  ];

  // Derive Available Subjects dynamically
  const availableSubjects = useMemo(() => {
    let filtered = ncertBooks;
    if (selectedClassFilter !== 'All' && selectedClassFilter !== 'Uploads') {
      filtered = ncertBooks.filter(b => b.classLevel === selectedClassFilter);
    }
    const subjectsSet = new Set(filtered.map(b => b.subject));
    return ['All', ...Array.from(subjectsSet).sort()];
  }, [ncertBooks, selectedClassFilter]);

  // Filtered Folders List
  const filteredBooks = useMemo(() => {
    if (selectedClassFilter === 'Uploads') return [];

    return ncertBooks.filter(book => {
      if (selectedClassFilter !== 'All' && book.classLevel !== selectedClassFilter) return false;
      if (selectedSubjectFilter !== 'All' && book.subject !== selectedSubjectFilter) return false;

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = book.title.toLowerCase().includes(q);
        const matchesSubject = book.subject.toLowerCase().includes(q);
        const matchesClass = book.classLevel.toLowerCase().includes(q);
        const matchesChapters = (book.chapters || []).some(ch => 
          ch.chapterTitle.toLowerCase().includes(q) || 
          (ch.overview && ch.overview.toLowerCase().includes(q))
        );
        return matchesTitle || matchesSubject || matchesClass || matchesChapters;
      }

      return true;
    });
  }, [ncertBooks, selectedClassFilter, selectedSubjectFilter, searchQuery]);

  // Handle Creating a New Textbook Folder
  const handleCreateFolder = () => {
    if (!newFolderTitle.trim()) {
      showToast('Please enter a Folder / Textbook Title');
      return;
    }

    const folderId = 'folder_' + Date.now();
    const newBook: Textbook = {
      id: folderId,
      title: newFolderTitle.trim(),
      subject: newFolderSubject,
      classLevel: newFolderClass,
      language: newFolderLang,
      edition: 'Custom Folder',
      officialUrl: '',
      sourceType: 'official_curriculum',
      lastVerified: new Date().toISOString().split('T')[0],
      status: 'active',
      chapterCount: 0,
      coverColor: newFolderColor,
      chapters: []
    };

    const updated = [newBook, ...ncertBooks];
    saveBooks(updated);
    setNcertBooks(updated);
    setIsCreateFolderOpen(false);
    setNewFolderTitle('');
    showToast(`📁 Created Folder "${newBook.title}"`);
  };

  // Handle Updating Folder Details
  const handleUpdateFolder = () => {
    if (!editingFolder || !newFolderTitle.trim()) return;

    const updated = ncertBooks.map(b => {
      if (b.id === editingFolder.id) {
        return {
          ...b,
          title: newFolderTitle.trim(),
          subject: newFolderSubject,
          classLevel: newFolderClass,
          language: newFolderLang,
          coverColor: newFolderColor
        };
      }
      return b;
    });

    saveBooks(updated);
    setNcertBooks(updated);
    if (activeFolder && activeFolder.id === editingFolder.id) {
      setActiveFolder({ ...activeFolder, title: newFolderTitle.trim(), subject: newFolderSubject, classLevel: newFolderClass, coverColor: newFolderColor });
    }
    setEditingFolder(null);
    setNewFolderTitle('');
    showToast('Updated Folder Details');
  };

  // Handle Deleting a Textbook Folder
  const handleDeleteFolder = (folderId: string, folderTitle: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!confirm(`Are you sure you want to delete folder "${folderTitle}" and all its files?`)) return;

    const updated = ncertBooks.filter(b => b.id !== folderId);
    saveBooks(updated);
    deleteFolderFromCloud(folderId);
    setNcertBooks(updated);
    if (activeFolder && activeFolder.id === folderId) {
      setActiveFolder(null);
    }
    showToast(`Deleted Folder "${folderTitle}"`);
  };

  // Handle Adding YouTube Video Link to Chapter File in Active Folder
  const handleAddYoutubeLink = () => {
    if (!activeFolder) return;
    if (!youtubeUrlInput.trim()) {
      showToast('Please enter a YouTube video URL');
      return;
    }

    const ytid = extractYouTubeId(youtubeUrlInput.trim());
    if (!ytid) {
      showToast('Invalid YouTube URL format. Please paste a standard YouTube video link.');
      return;
    }

    const embedUrl = `https://www.youtube.com/embed/${ytid}`;
    const newVid: ChapterYouTubeVideo = {
      id: `yt_${Date.now()}`,
      title: youtubeTitleInput.trim() || `YouTube Lecture - ${activeFolder.title}`,
      url: youtubeUrlInput.trim(),
      embedUrl,
      addedAt: new Date().toISOString()
    };

    const targetChId = targetChapterIdForYoutube || (activeFolder.chapters[0]?.id);
    if (!targetChId) {
      // If folder has no chapters, auto-create Chapter 1 file for it
      const autoChId = `${activeFolder.id}_ch_1`;
      const autoCh: TextbookChapter = {
        id: autoChId,
        bookId: activeFolder.id,
        chapterNumber: 1,
        chapterTitle: 'Chapter 1: Study Resources & Video Lectures',
        overview: 'Chapter study materials and YouTube lectures.',
        officialUrl: '',
        sourceType: 'official_curriculum',
        lastVerified: new Date().toISOString().split('T')[0],
        status: 'active',
        youtubeVideos: [newVid]
      };
      const updatedBook: Textbook = {
        ...activeFolder,
        chapterCount: 1,
        chapters: [autoCh]
      };
      const updatedBooks = ncertBooks.map(b => b.id === activeFolder.id ? updatedBook : b);
      saveBooks(updatedBooks);
      setNcertBooks(updatedBooks);
      setActiveFolder(updatedBook);
    } else {
      const updatedChapters = activeFolder.chapters.map(ch => {
        if (ch.id === targetChId) {
          const existingVids = ch.youtubeVideos || [];
          return {
            ...ch,
            youtubeVideos: [newVid, ...existingVids]
          };
        }
        return ch;
      });

      const updatedBook: Textbook = {
        ...activeFolder,
        chapters: updatedChapters
      };

      const updatedBooks = ncertBooks.map(b => b.id === activeFolder.id ? updatedBook : b);
      saveBooks(updatedBooks);
      setNcertBooks(updatedBooks);
      setActiveFolder(updatedBook);
    }

    setIsAddYoutubeOpen(false);
    setYoutubeUrlInput('');
    setYoutubeTitleInput('');
    showToast('📺 YouTube video link saved to Cloud!');
  };

  const handleDeleteYoutubeLink = (chapterId: string, videoId: string) => {
    if (!activeFolder) return;
    const updatedChapters = activeFolder.chapters.map(ch => {
      if (ch.id === chapterId) {
        return {
          ...ch,
          youtubeVideos: (ch.youtubeVideos || []).filter(v => v.id !== videoId)
        };
      }
      return ch;
    });

    const updatedBook: Textbook = {
      ...activeFolder,
      chapters: updatedChapters
    };

    const updatedBooks = ncertBooks.map(b => b.id === activeFolder.id ? updatedBook : b);
    saveBooks(updatedBooks);
    setNcertBooks(updatedBooks);
    setActiveFolder(updatedBook);
    showToast('Removed YouTube video link');
  };

  // Handle Creating / Adding a Chapter File into Current Folder
  const handleAddChapterFile = () => {
    if (!activeFolder || !newFileName.trim()) {
      showToast('Please enter a Chapter / File Title');
      return;
    }

    const fileId = `${activeFolder.id}_ch_${Date.now()}`;
    const newCh: TextbookChapter = {
      id: fileId,
      bookId: activeFolder.id,
      chapterNumber: newFileNumber || (activeFolder.chapters.length + 1),
      chapterTitle: newFileName.trim(),
      overview: newFileOverview.trim() || `Chapter file notes for ${newFileName.trim()}`,
      officialUrl: '',
      sourceType: 'official_curriculum',
      lastVerified: new Date().toISOString().split('T')[0],
      status: 'active'
    };

    const updatedChapters = [...(activeFolder.chapters || []), newCh];
    const updatedBook: Textbook = {
      ...activeFolder,
      chapterCount: updatedChapters.length,
      chapters: updatedChapters
    };

    const updatedBooks = ncertBooks.map(b => b.id === activeFolder.id ? updatedBook : b);
    saveBooks(updatedBooks);
    setNcertBooks(updatedBooks);
    setActiveFolder(updatedBook);
    setIsAddFileOpen(false);
    setNewFileName('');
    setNewFileOverview('');
    showToast(`📄 Added Chapter File "${newCh.chapterTitle}"`);
  };

  // Handle Deleting a Chapter File
  const handleDeleteChapterFile = (chapterId: string, chapterTitle: string) => {
    if (!activeFolder) return;
    if (!confirm(`Are you sure you want to delete chapter file "${chapterTitle}"?`)) return;

    const updatedChapters = activeFolder.chapters.filter(ch => ch.id !== chapterId);
    const updatedBook: Textbook = {
      ...activeFolder,
      chapterCount: updatedChapters.length,
      chapters: updatedChapters
    };

    const updatedBooks = ncertBooks.map(b => b.id === activeFolder.id ? updatedBook : b);
    saveBooks(updatedBooks);
    setNcertBooks(updatedBooks);
    setActiveFolder(updatedBook);
    showToast(`Deleted Chapter File "${chapterTitle}"`);
  };

  // Handle Direct Uploading of Files into Folder as Chapter Files
  const handleUploadFileToFolder = async (files: FileList | null) => {
    if (!files || files.length === 0 || !activeFolder) return;
    setIsUploading(true);

    let updatedChapters = [...(activeFolder.chapters || [])];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      let textContent = '';
      if (file.type.startsWith('text/') || file.name.endsWith('.md') || file.name.endsWith('.txt') || file.name.endsWith('.json')) {
        textContent = await file.text();
      }

      const fileCh: TextbookChapter = {
        id: `${activeFolder.id}_up_${Date.now()}_${i}`,
        bookId: activeFolder.id,
        chapterNumber: updatedChapters.length + 1,
        chapterTitle: file.name.replace(/\.[^/.]+$/, ""),
        overview: textContent ? textContent.substring(0, 300) + '...' : `Uploaded file document (${file.name})`,
        officialUrl: '',
        sourceType: 'official_curriculum',
        lastVerified: new Date().toISOString().split('T')[0],
        status: 'active'
      };

      updatedChapters.push(fileCh);
    }

    const updatedBook: Textbook = {
      ...activeFolder,
      chapterCount: updatedChapters.length,
      chapters: updatedChapters
    };

    const updatedBooks = ncertBooks.map(b => b.id === activeFolder.id ? updatedBook : b);
    saveBooks(updatedBooks);
    setNcertBooks(updatedBooks);
    setActiveFolder(updatedBook);
    setIsUploading(false);
    showToast(`Uploaded ${files.length} file(s) into folder`);
  };

  // Quick Action AI Triggers
  const handleStartChapterStudy = (book: Textbook, chapter?: TextbookChapter) => {
    const targetChapter = chapter || (book.chapters && book.chapters.length > 0 ? book.chapters[0] : {
      id: `${book.id}_ch1`,
      bookId: book.id,
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: Overview',
      officialUrl: book.officialUrl,
      sourceType: 'official_curriculum' as const,
      lastVerified: new Date().toISOString().split('T')[0],
      status: 'active' as const,
      overview: `Study overview for ${book.title}`
    });

    if (onOpenChapterStudy) {
      onOpenChapterStudy(book, targetChapter);
    } else {
      onNavigate?.('chapter-study');
    }
  };

  const handleLaunchTutor = (book: Textbook, chapter?: TextbookChapter) => {
    const chName = chapter ? `Chapter ${chapter.chapterNumber}: ${chapter.chapterTitle}` : 'Chapter 1';
    const prefill = {
      source: `${book.title} (${book.classLevel})`,
      prompt: `Hello AI Tutor! Please explain ${chName} from ${book.title} (${book.classLevel}). Walk me through core concepts, formulas, and exercise problem solutions step-by-step.`
    };
    localStorage.setItem('nexus_tutor_prefill', JSON.stringify(prefill));
    showToast(`Launching AI Tutor for ${book.title}...`);
    setTimeout(() => {
      onNavigate?.('tutor');
    }, 800);
  };

  const handleGenerateNotes = (book: Textbook, chapter?: TextbookChapter) => {
    const chTitle = chapter ? `Chapter ${chapter.chapterNumber}: ${chapter.chapterTitle}` : 'Complete Textbook Overview';
    const existingNotes = JSON.parse(localStorage.getItem('nexus_guest_notes') || localStorage.getItem('nova_guest_notes') || '[]');
    const newNote = {
      id: 'note_tb_' + Math.random().toString(36).substring(2, 9),
      title: `${book.title} - ${chTitle}`,
      content: `# Textbook Study Companion & Board Exam Notes\n\n**Textbook:** ${book.title}\n**Grade Level:** ${book.classLevel}\n**Subject:** ${book.subject}\n\n---\n\n## 1. Key Learning Objectives & Core Concepts\n- Comprehensive overview of fundamental principles and definitions for ${chTitle}.\n- Systematic methodologies and analytical problem-solving procedures.\n- Important exercise highlights, diagrams, and formulas.\n\n## 2. Core Formulae & Key Definitions\n1. **Primary Principle / Law:** Fundamental concepts required for board examinations.\n2. **Standard Methods:** Analytical approaches to solving numerical and theoretical problems.\n\n## 3. Practice Questions & Self Assessment\n- **Question 1:** Explain the primary definitions introduced in ${chTitle}.\n- **Question 2:** Derive key formulas and state their practical real-world applications.\n\n*Generated automatically by KalviGo AI Scholar Suite.*`,
      summary: `Comprehensive study notes generated for ${book.title}.`,
      pinned: true,
      category: 'Exam Prep',
      createdAt: new Date().toISOString(),
    };
    const updated = [newNote, ...existingNotes];
    localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));
    localStorage.setItem('nova_guest_notes', JSON.stringify(updated));
    showToast(`Generated AI Study Notes for "${book.title}"! Opening Notes Hub...`);
    setTimeout(() => {
      onNavigate?.('notes');
    }, 1000);
  };

  const handleGenerateQuiz = (book: Textbook, chapter?: TextbookChapter) => {
    const chTitle = chapter ? `Chapter ${chapter.chapterNumber}: ${chapter.chapterTitle}` : 'Chapter 1';
    const mockQuiz = {
      id: 'quiz_tb_' + Math.random().toString(36).substring(2, 9),
      title: `${book.title} - ${chTitle} Practice Test`,
      instructions: `10-question official multiple-choice practice assessment for ${book.title} (${book.classLevel}).`,
      difficulty: 'Curriculum Scholar',
      createdAt: new Date().toISOString(),
      userId: user?.uid || 'guest',
      questions: (chapter?.mcqs && chapter.mcqs.length > 0) ? chapter.mcqs.map((m, idx) => ({
        id: `q_${idx}`,
        type: 'multiple-choice',
        question: m.question,
        options: m.options,
        correctAnswer: m.options[m.answer] || m.options[0],
        explanation: m.explanation,
        points: 10
      })) : [
        {
          id: 'q1',
          type: 'multiple-choice',
          question: `What is the primary theme explored in ${chTitle} of ${book.title}?`,
          options: ['Core Theoretical Principles', 'Practical Laboratory Applications', 'Mathematical Formula Derivations', 'Historical Background & Evolution'],
          correctAnswer: 'Core Theoretical Principles',
          explanation: 'Standard curriculum textbooks begin with foundational theoretical principles.',
          points: 10
        }
      ]
    };

    localStorage.setItem('nexus_active_quiz_preview', JSON.stringify(mockQuiz));
    showToast(`Created Practice Quiz for ${book.title}! Opening Quiz Hub...`);
    setTimeout(() => {
      onNavigate?.('quiz');
    }, 1000);
  };

  const handleGenerateFlashcards = (book: Textbook, chapter?: TextbookChapter) => {
    const chTitle = chapter ? `Chapter ${chapter.chapterNumber}` : 'Full Book';
    const cards = (chapter?.flashcards && chapter.flashcards.length > 0) 
      ? chapter.flashcards 
      : [
          { id: 'f1', front: `What is the main topic of ${book.title}?`, back: `Explores fundamental concepts in ${book.subject} for ${book.classLevel}.`, category: book.subject },
          { id: 'f2', front: `Why is ${chTitle} important for exams?`, back: 'Contains key definitions, formulas, and standard problem-solving patterns.', category: 'Exam Prep' }
        ];

    localStorage.setItem('nexus_active_flashcard_deck', JSON.stringify({
      title: `${book.title} - ${chTitle} Cards`,
      cards
    }));
    showToast(`Generated Revision Flashcards for ${book.title}! Opening Flashcards...`);
    setTimeout(() => {
      onNavigate?.('flashcards');
    }, 1000);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className="h-full flex flex-col max-w-7xl mx-auto pb-10">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 bg-slate-900 text-amber-300 border border-amber-500/40 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-bold"
          >
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER BAR */}
      <header className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span className="bg-amber-100 text-amber-900 border border-amber-300/60 text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider flex items-center gap-1.5 shadow-xs">
              <Folder className="w-3.5 h-3.5 text-amber-700" />
              <span>Textbook Folder Manager</span>
            </span>
            <span className="bg-emerald-100 text-emerald-900 border border-emerald-200 text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>Local Storage Folders & Chapter Files</span>
            </span>
          </div>
          <h2 className="serif text-4xl lg:text-5xl font-medium italic text-slate-900">
            {activeFolder ? activeFolder.title : (t('library') || 'Textbook Library')}
          </h2>
          <p className="text-natural-tan font-semibold mt-1 text-sm max-w-2xl">
            {activeFolder 
              ? `Manage chapter files and study notes inside ${activeFolder.title} (${activeFolder.classLevel} • ${activeFolder.subject})`
              : 'Organize your digital textbooks as folders and chapter study notes as files. Create folders, upload files, and launch AI study tools.'
            }
          </p>
        </div>

        {/* TOP CONTROLS & ACTIONS */}
        <div className="flex items-center gap-3 flex-wrap shrink-0">
          {activeFolder ? (
            <button
              onClick={() => setActiveFolder(null)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-slate-600" />
              <span>All Folders</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setNewFolderTitle('');
                setNewFolderClass('Class 10');
                setNewFolderSubject('Mathematics');
                setIsCreateFolderOpen(true);
              }}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <FolderPlus className="w-4 h-4" />
              <span>+ New Textbook Folder</span>
            </button>
          )}

          <div className="flex bg-white border border-natural-border p-1 rounded-2xl shadow-xs">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-xl transition-all cursor-pointer",
                viewMode === 'grid' ? "bg-slate-900 text-amber-400" : "text-natural-tan hover:text-natural-text"
              )}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2 rounded-xl transition-all cursor-pointer",
                viewMode === 'list' ? "bg-slate-900 text-amber-400" : "text-natural-tan hover:text-natural-text"
              )}
              title="List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* FOLDER EXPLORER & CATEGORIZATION SYSTEM CONTENT */}
      {!activeFolder ? (
        <div className="flex-1 flex flex-col min-h-0 space-y-6">
          {/* TOP-LEVEL LIBRARY SUBTABS */}
          <div className="flex items-center gap-2 border-b border-natural-border pb-3 overflow-x-auto">
            <button
              onClick={() => setActiveLibraryTab('categorization')}
              className={cn(
                "px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-xs",
                activeLibraryTab === 'categorization'
                  ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-500/20"
                  : "bg-white text-slate-700 border border-natural-border hover:bg-indigo-50/50 hover:border-indigo-300"
              )}
            >
              <Tag className="w-4 h-4" />
              <span>Categorized Academic Resources</span>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-black",
                activeLibraryTab === 'categorization' ? "bg-white text-indigo-900" : "bg-slate-100 text-slate-700"
              )}>
                6 Categories
              </span>
            </button>

            <button
              onClick={() => setActiveLibraryTab('folders')}
              className={cn(
                "px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-xs",
                activeLibraryTab === 'folders'
                  ? "bg-slate-900 text-amber-400 shadow-md ring-2 ring-amber-400/20"
                  : "bg-white text-slate-700 border border-natural-border hover:bg-amber-50/50 hover:border-amber-300"
              )}
            >
              <Folder className="w-4 h-4 text-amber-500" />
              <span>Textbook Folders & Chapters</span>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-black",
                activeLibraryTab === 'folders' ? "bg-amber-400 text-slate-950" : "bg-slate-100 text-slate-700"
              )}>
                {ncertBooks.length}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveLibraryTab('folders');
                setSelectedClassFilter('Uploads');
              }}
              className={cn(
                "px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0 shadow-xs",
                selectedClassFilter === 'Uploads' && activeLibraryTab === 'folders'
                  ? "bg-emerald-600 text-white shadow-md ring-2 ring-emerald-500/20"
                  : "bg-white text-slate-700 border border-natural-border hover:bg-emerald-50/50 hover:border-emerald-300"
              )}
            >
              <Upload className="w-4 h-4 text-emerald-600" />
              <span>Uploaded Library Files</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-100 text-slate-700">
                {userItems.length}
              </span>
            </button>
          </div>

          {activeLibraryTab === 'categorization' ? (
            /* ================= CATEGORIZATION SYSTEM VIEW ================= */
            <ContentCategorizationSystem onNavigate={onNavigate} />
          ) : (
            /* ================= MAIN FOLDERS VIEW ================= */
            <div className="flex-1 flex flex-col min-h-0">
          {/* CLASS LEVEL SELECTOR BAR */}
          <div className="mb-4 space-y-2 shrink-0">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 px-1">
              <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px] text-natural-tan">
                <GraduationCap className="w-4 h-4 text-amber-600" />
                <span>Filter Folders by Grade Level</span>
              </span>
              <span className="text-natural-tan text-[11px]">
                Showing {filteredBooks.length} Textbook Folders
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
              {classFilterOptions.map((opt) => {
                const isSelected = selectedClassFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => {
                      setSelectedClassFilter(opt.id);
                      if (opt.id !== 'All' && opt.id !== 'Uploads') {
                        setStudentClass(opt.id);
                      }
                    }}
                    className={cn(
                      "px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer flex items-center gap-2 shadow-xs",
                      isSelected
                        ? "bg-slate-900 text-amber-400 border-slate-900 shadow-md ring-2 ring-amber-400/20"
                        : "bg-white text-slate-700 border-natural-border hover:border-amber-400 hover:bg-amber-50/40"
                    )}
                  >
                    <span>{opt.label}</span>
                    <span className={cn(
                      "text-[10px] px-1.5 py-0.5 rounded-full font-black",
                      isSelected ? "bg-amber-400 text-slate-950" : "bg-slate-100 text-slate-600"
                    )}>
                      {opt.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SEARCH BAR & SUBJECT FILTER ROW */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-12 gap-3 shrink-0">
            <div className="md:col-span-7 relative">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-natural-tan" />
              <input 
                type="text" 
                placeholder="Search textbook folders, subjects, chapters..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-natural-border rounded-2xl pl-12 pr-10 py-3 text-sm focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 outline-none transition-all shadow-xs font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-natural-tan hover:text-slate-900 p-1 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-5 flex items-center gap-2">
              <div className="relative flex-1">
                <select
                  value={selectedSubjectFilter}
                  onChange={(e) => setSelectedSubjectFilter(e.target.value)}
                  className="w-full bg-white border border-natural-border rounded-2xl px-4 py-3 text-xs font-bold text-slate-800 outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 cursor-pointer shadow-xs appearance-none pr-8"
                >
                  {availableSubjects.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub === 'All' ? 'All Subjects' : sub}
                    </option>
                  ))}
                </select>
              </div>

              {(selectedClassFilter !== 'All' || selectedSubjectFilter !== 'All' || searchQuery !== '') && (
                <button
                  onClick={() => {
                    setSelectedClassFilter('All');
                    setSelectedSubjectFilter('All');
                    setSearchQuery('');
                  }}
                  className="px-3.5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* FOLDERS GRID CONTAINER */}
          <div className="flex-1 overflow-auto pr-1 custom-scrollbar">
            {filteredBooks.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20 bg-white border border-dashed border-natural-border rounded-3xl p-6"
              >
                <div className="w-16 h-16 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-center mb-4 text-amber-600 shadow-xs">
                  <Folder className="w-8 h-8" />
                </div>
                <h3 className="serif text-2xl italic font-bold mb-2 text-slate-900">No Textbook Folders Yet</h3>
                <p className="text-natural-tan max-w-md mx-auto font-medium text-xs leading-relaxed mb-6">
                  Folders are organizers for your uploads, study materials, and custom YouTube video lectures. Create a folder to start organizing your study resources!
                </p>
                <button
                  onClick={() => {
                    setNewFolderTitle('');
                    setIsCreateFolderOpen(true);
                  }}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-2xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FolderPlus className="w-4 h-4" />
                  <span>Create Your First Textbook Folder</span>
                </button>
              </motion.div>
            ) : (
              <div className={cn(
                viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" 
                  : "space-y-3"
              )}>
                {filteredBooks.map((book) => {
                  const bgGradient = book.coverColor || 'from-amber-500 to-orange-600';
                  const chaptersCount = book.chapters ? book.chapters.length : 0;

                  return (
                    <motion.div
                      key={book.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => setActiveFolder(book)}
                      className={cn(
                        "bg-white border border-natural-border hover:border-amber-400 transition-all shadow-xs hover:shadow-md relative flex flex-col justify-between group overflow-hidden cursor-pointer",
                        viewMode === 'grid' ? "rounded-3xl p-5" : "rounded-2xl p-4 flex-row items-center justify-between"
                      )}
                    >
                      <div>
                        {/* Folder Header Badge & Color Accent */}
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div className={cn(
                            "w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold shadow-xs bg-gradient-to-tr shrink-0",
                            bgGradient
                          )}>
                            <Folder className="w-6 h-6 fill-white/20" />
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className="bg-slate-100 text-slate-800 border border-slate-200 text-[10px] font-black uppercase px-2 py-0.5 rounded-lg">
                              {book.classLevel}
                            </span>
                            <button
                              onClick={(e) => handleDeleteFolder(book.id, book.title, e)}
                              className="p-1.5 text-natural-tan hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                              title="Delete Folder"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Folder Name & Info */}
                        <div className="min-w-0 mb-4">
                          <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100/80 inline-block mb-1">
                            {book.subject}
                          </span>
                          <h4 className="font-bold text-slate-900 text-base leading-snug group-hover:text-amber-700 transition-colors line-clamp-2">
                            {book.title}
                          </h4>
                          <p className="text-[11px] text-natural-tan font-medium mt-1 flex items-center gap-2">
                            <span>📂 {chaptersCount} Chapter Files</span>
                            <span>•</span>
                            <span>{book.language}</span>
                          </p>
                        </div>
                      </div>

                      {/* Folder Bottom Quick Action */}
                      <div className="pt-3 border-t border-natural-border/70 flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-700 flex items-center gap-1">
                          <FolderOpen className="w-3.5 h-3.5" />
                          <span>Open Folder</span>
                        </span>
                        <div className="w-7 h-7 bg-amber-50 text-amber-800 rounded-xl flex items-center justify-center font-bold group-hover:bg-amber-500 group-hover:text-slate-950 transition-all">
                          →
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        )}
      </div>
      ) : (
        /* ================= INSIDE ACTIVE TEXTBOOK FOLDER ================= */
        <div className="flex-1 flex flex-col min-h-0 bg-white border border-natural-border rounded-3xl p-6 shadow-xs overflow-hidden">
          {/* Active Folder Navigation Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-natural-border shrink-0">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold shadow-md bg-gradient-to-tr shrink-0",
                activeFolder.coverColor || 'from-amber-500 to-orange-600'
              )}>
                <FolderOpen className="w-6 h-6 fill-white/20" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="bg-amber-100 text-amber-900 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    {activeFolder.classLevel} • {activeFolder.subject}
                  </span>
                  <span className="text-xs text-natural-tan font-medium">
                    {activeFolder.chapters.length} Chapter Files
                  </span>
                </div>
                <h3 className="serif text-2xl font-bold italic text-slate-900">
                  {activeFolder.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setIsAddFileOpen(true)}
                className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <FilePlus className="w-4 h-4" />
                <span>+ Add Chapter File</span>
              </button>

              <button
                onClick={() => {
                  setTargetChapterIdForYoutube(activeFolder.chapters[0]?.id || '');
                  setIsAddYoutubeOpen(true);
                }}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Video className="w-4 h-4 text-white" />
                <span>+ Add YouTube Link</span>
              </button>

              <label className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-amber-400 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs">
                <UploadCloud className="w-4 h-4 text-amber-400" />
                <span>Upload Document File</span>
                <input 
                  type="file" 
                  className="hidden" 
                  multiple 
                  onChange={(e) => handleUploadFileToFolder(e.target.files)}
                />
              </label>

              <button
                onClick={() => {
                  setEditingFolder(activeFolder);
                  setNewFolderTitle(activeFolder.title);
                  setNewFolderSubject(activeFolder.subject);
                  setNewFolderClass(activeFolder.classLevel);
                  setNewFolderColor(activeFolder.coverColor || FOLDER_COLORS[0].value);
                }}
                className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition-all"
                title="Edit Folder Details"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chapter Files Explorer List */}
          <div className="flex-1 overflow-auto py-5 custom-scrollbar">
            {activeFolder.chapters.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 border-2 border-dashed border-natural-border rounded-2xl p-6">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-3">
                  <FileText className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-lg text-slate-900 mb-1">No Chapter Files in this Folder</h4>
                <p className="text-xs text-natural-tan max-w-sm mb-4">
                  Add custom chapter files, upload study materials, or attach YouTube video lectures to organize this folder.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAddFileOpen(true)}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                  >
                    + Add First Chapter File
                  </button>
                  <button
                    onClick={() => {
                      setTargetChapterIdForYoutube('');
                      setIsAddYoutubeOpen(true);
                    }}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>+ Add YouTube Link</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {activeFolder.chapters.map((ch) => (
                  <motion.div 
                    key={ch.id || ch.chapterNumber}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-natural-bg/50 border border-natural-border hover:border-amber-400 rounded-2xl p-4 transition-all hover:bg-white shadow-xs space-y-3"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-10 h-10 bg-amber-500 text-slate-950 font-black rounded-xl flex items-center justify-center text-xs shrink-0 shadow-xs mt-0.5">
                          Ch.{ch.chapterNumber}
                        </div>
                        <div className="min-w-0">
                          <h5 className="font-bold text-sm text-slate-900 leading-snug">{ch.chapterTitle}</h5>
                          {ch.overview && (
                            <p className="text-xs text-natural-tan font-medium line-clamp-1 mt-0.5">
                              {ch.overview}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action Triggers for Chapter File */}
                      <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                        <button
                          onClick={() => {
                            setTargetChapterIdForYoutube(ch.id);
                            setIsAddYoutubeOpen(true);
                          }}
                          className="px-2.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                          title="Add YouTube Video Link to this chapter"
                        >
                          <Video className="w-3 h-3 text-emerald-600" />
                          <span>+ YouTube Link</span>
                        </button>

                        <button
                          onClick={() => handleStartChapterStudy(activeFolder, ch)}
                          className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          <span>Study Mode</span>
                        </button>

                        <button
                          onClick={() => handleLaunchTutor(activeFolder, ch)}
                          className="px-2.5 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                          title="AI Tutor"
                        >
                          <MessageSquare className="w-3 h-3 text-amber-600" />
                          <span>AI Tutor</span>
                        </button>

                      <button
                        onClick={() => handleGenerateNotes(activeFolder, ch)}
                        className="px-2.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                        title="Notes"
                      >
                        <FileText className="w-3 h-3 text-emerald-600" />
                        <span>Notes</span>
                      </button>

                      <button
                        onClick={() => handleGenerateQuiz(activeFolder, ch)}
                        className="px-2.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                        title="Quiz"
                      >
                        <HelpCircle className="w-3 h-3 text-indigo-600" />
                        <span>Quiz</span>
                      </button>

                      {ch.officialUrl && (
                        <a
                          href={ch.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-2.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                          title="Open NCERT Official Chapter Link"
                        >
                          <ExternalLink className="w-3 h-3 text-blue-600" />
                          <span>NCERT Link</span>
                        </a>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteChapterFile(ch.id, ch.chapterTitle);
                        }}
                        className="p-2 text-natural-tan hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                        title="Delete File"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                    {/* EMBEDDED YOUTUBE VIDEO CARDS FOR THIS CHAPTER */}
                    {ch.youtubeVideos && ch.youtubeVideos.length > 0 && (
                      <div className="pt-3 border-t border-natural-border/70 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                          <span className="flex items-center gap-1.5 text-red-600">
                            <Video className="w-3.5 h-3.5" />
                            <span>Saved YouTube Lectures ({ch.youtubeVideos.length})</span>
                          </span>
                          <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                            Cloud Synced
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {ch.youtubeVideos.map(vid => (
                            <div key={vid.id} className="bg-slate-900 text-white rounded-2xl p-3 border border-slate-800 space-y-2.5 shadow-sm">
                              <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold">
                                <span className="flex items-center gap-1">
                                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                                  YouTube Card
                                </span>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteYoutubeLink(ch.id, vid.id);
                                  }} 
                                  className="text-slate-400 hover:text-red-400 p-1 transition-colors cursor-pointer"
                                  title="Delete YouTube Video Link"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              <h6 className="font-bold text-xs text-slate-100 line-clamp-1">{vid.title}</h6>
                              <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-slate-800">
                                <iframe
                                  src={vid.embedUrl}
                                  title={vid.title}
                                  className="w-full h-full border-0"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* CREATE / EDIT FOLDER MODAL */}
      <AnimatePresence>
        {(isCreateFolderOpen || editingFolder) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-3">
                <h3 className="serif text-xl font-bold italic text-slate-900 flex items-center gap-2">
                  <FolderPlus className="w-5 h-5 text-amber-600" />
                  <span>{editingFolder ? 'Edit Textbook Folder' : 'Create New Textbook Folder'}</span>
                </h3>
                <button 
                  onClick={() => { setIsCreateFolderOpen(false); setEditingFolder(null); }}
                  className="p-1.5 text-natural-tan hover:text-slate-900 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                    Folder / Textbook Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Physics Class 12 - Mechanics & Electromagnetism"
                    value={newFolderTitle}
                    onChange={(e) => setNewFolderTitle(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Mathematics"
                      value={newFolderSubject}
                      onChange={(e) => setNewFolderSubject(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Class / Grade Level
                    </label>
                    <select
                      value={newFolderClass}
                      onChange={(e) => setNewFolderClass(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {classFilterOptions.filter(c => c.id !== 'All' && c.id !== 'Uploads').map(c => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                    Folder Theme Color
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {FOLDER_COLORS.map(color => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setNewFolderColor(color.value)}
                        className={cn(
                          "h-10 rounded-xl bg-gradient-to-tr text-white text-[10px] font-bold flex items-center justify-center transition-all cursor-pointer border-2",
                          color.value,
                          newFolderColor === color.value ? "border-slate-900 ring-2 ring-amber-400" : "border-transparent"
                        )}
                      >
                        {color.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-natural-border flex items-center justify-end gap-2">
                <button
                  onClick={() => { setIsCreateFolderOpen(false); setEditingFolder(null); }}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={editingFolder ? handleUpdateFolder : handleCreateFolder}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl shadow-xs"
                >
                  {editingFolder ? 'Save Changes' : 'Create Folder'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADD CHAPTER FILE MODAL */}
      <AnimatePresence>
        {isAddFileOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-3">
                <h3 className="serif text-xl font-bold italic text-slate-900 flex items-center gap-2">
                  <FilePlus className="w-5 h-5 text-amber-600" />
                  <span>Add Chapter File to {activeFolder?.title}</span>
                </h3>
                <button 
                  onClick={() => setIsAddFileOpen(false)}
                  className="p-1.5 text-natural-tan hover:text-slate-900 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-3">
                  <div className="col-span-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Ch #
                    </label>
                    <input
                      type="number"
                      value={newFileNumber}
                      onChange={(e) => setNewFileNumber(Number(e.target.value))}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500 text-center"
                    />
                  </div>

                  <div className="col-span-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Chapter File Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Chapter 1: Electric Charges & Fields"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                    Overview / Notes Content
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Brief description, formula notes, or key concepts for this chapter file..."
                    value={newFileOverview}
                    onChange={(e) => setNewFileOverview(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl p-3 text-xs font-medium outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-natural-border flex items-center justify-end gap-2">
                <button
                  onClick={() => setIsAddFileOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddChapterFile}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl shadow-xs"
                >
                  Save Chapter File
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADD YOUTUBE LINK MODAL */}
      <AnimatePresence>
        {isAddYoutubeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-3">
                <h3 className="serif text-xl font-bold italic text-slate-900 flex items-center gap-2">
                  <Video className="w-5 h-5 text-emerald-600" />
                  <span>Save YouTube Video Link</span>
                </h3>
                <button 
                  onClick={() => setIsAddYoutubeOpen(false)}
                  className="p-1.5 text-natural-tan hover:text-slate-900 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {activeFolder && activeFolder.chapters.length > 0 && (
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Attach to Chapter File
                    </label>
                    <select
                      value={targetChapterIdForYoutube || activeFolder.chapters[0]?.id}
                      onChange={(e) => setTargetChapterIdForYoutube(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {activeFolder.chapters.map(ch => (
                        <option key={ch.id} value={ch.id}>
                          Chapter {ch.chapterNumber}: {ch.chapterTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                    YouTube Video URL *
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={youtubeUrlInput}
                    onChange={(e) => setYoutubeUrlInput(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <p className="text-[10px] text-natural-tan mt-1">
                    Paste any standard YouTube URL, Shorts, or Embed link. It will save directly to Cloud Storage.
                  </p>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                    Video Title / Description (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Detailed Mechanics Concept Lecture"
                    value={youtubeTitleInput}
                    onChange={(e) => setYoutubeTitleInput(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-natural-border flex items-center justify-end gap-2">
                <button
                  onClick={() => setIsAddYoutubeOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddYoutubeLink}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Video className="w-4 h-4" />
                  <span>Save Video to Cloud</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
