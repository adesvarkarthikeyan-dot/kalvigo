import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ShieldCheck, 
  Plus, 
  Check, 
  Globe, 
  Edit, 
  Trash2, 
  ExternalLink, 
  RefreshCw, 
  AlertCircle, 
  BookOpen, 
  Layers, 
  ChevronDown, 
  ChevronRight, 
  FileText, 
  Sparkles,
  Lock,
  Key,
  Eye,
  EyeOff,
  Settings,
  RotateCcw,
  LogOut,
  ShieldAlert
} from 'lucide-react';
import { Textbook, TextbookChapter, EducationalVideo, getStoredBooks, saveBooks, getStoredVideos, saveVideos, resetCatalogueToDefault } from '../lib/textbookCatalogue';

interface AdminResourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshCatalogue: () => void;
  isAdesvar?: boolean;
}

export default function AdminResourceModal({ isOpen, onClose, onRefreshCatalogue, isAdesvar }: AdminResourceModalProps) {
  // Authentication & Session state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('kalvigo_admin_session') === 'true' || !!isAdesvar;
  });
  const [pinInput, setPinInput] = useState<string>('');
  const [showPin, setShowPin] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Tabs
  const [activeTab, setActiveTab] = useState<'books' | 'chapters' | 'videos' | 'settings'>('books');
  const [books, setBooks] = useState<Textbook[]>([]);
  const [videos, setVideos] = useState<EducationalVideo[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Selected book for chapter tab
  const [selectedBookId, setSelectedBookId] = useState<string>('');

  // Form states for new textbook
  const [newBookTitle, setNewBookTitle] = useState('');
  const [newBookClass, setNewBookClass] = useState('Class 10');
  const [newBookSubject, setNewBookSubject] = useState('Mathematics');
  const [newBookLang, setNewBookLang] = useState<'English' | 'Hindi' | 'Tamil'>('English');
  const [newBookUrl, setNewBookUrl] = useState('');
  const [newBookEdition, setNewBookEdition] = useState('2024 NEP Edition');

  // Form states for new chapter
  const [targetBookId, setTargetBookId] = useState<string>('');
  const [newChNumber, setNewChNumber] = useState<number>(1);
  const [newChTitle, setNewChTitle] = useState('');
  const [newChOverview, setNewChOverview] = useState('');
  const [newChUrl, setNewChUrl] = useState('');
  const [newChConcepts, setNewChConcepts] = useState('');

  // Form states for new video
  const [newVidTitle, setNewVidTitle] = useState('');
  const [newVidClass, setNewVidClass] = useState('Class 10');
  const [newVidSubject, setNewVidSubject] = useState('Science');
  const [newVidTopic, setNewVidTopic] = useState('');
  const [newVidUrl, setNewVidUrl] = useState('');
  const [newVidDuration, setNewVidDuration] = useState('20 mins');

  // Admin PIN Settings
  const [currentPin, setCurrentPin] = useState<string>('');
  const [newPin, setNewPin] = useState<string>('');
  const [confirmPin, setConfirmPin] = useState<string>('');

  // Load latest data when modal opens
  useEffect(() => {
    if (isOpen) {
      const b = getStoredBooks();
      const v = getStoredVideos();
      setBooks(b);
      setVideos(v);
      if (b.length > 0 && !selectedBookId) {
        setSelectedBookId(b[0].id);
        setTargetBookId(b[0].id);
      }
    }
  }, [isOpen]);

  const getSavedPin = () => {
    return localStorage.getItem('kalvigo_admin_pin') || 'adesvar28072014';
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const validPin = getSavedPin();

    if (pinInput.trim() === validPin) {
      setIsAuthenticated(true);
      sessionStorage.setItem('kalvigo_admin_session', 'true');
      setPinInput('');
      showToast('🔓 Admin Portal Unlocked Successfully');
    } else {
      setAuthError('Incorrect Admin Passcode. Access denied.');
    }
  };

  const handleAdminLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('kalvigo_admin_session');
    showToast('🔒 Admin session locked');
  };

  const handleChangePin = (e: React.FormEvent) => {
    e.preventDefault();
    const validPin = getSavedPin();

    if (currentPin !== validPin) {
      showToast('⚠️ Current Admin PIN is incorrect');
      return;
    }
    if (newPin.length < 4) {
      showToast('⚠️ New PIN must be at least 4 digits/characters');
      return;
    }
    if (newPin !== confirmPin) {
      showToast('⚠️ New PIN and Confirm PIN do not match');
      return;
    }

    localStorage.setItem('kalvigo_admin_pin', newPin);
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    showToast('✅ Admin Passcode updated successfully!');
  };

  const handleResetCatalogue = () => {
    if (window.confirm('Are you sure you want to reset all textbooks and videos to official defaults? Any custom added items will be restored.')) {
      resetCatalogueToDefault();
      const b = getStoredBooks();
      const v = getStoredVideos();
      setBooks(b);
      setVideos(v);
      if (b.length > 0) {
        setSelectedBookId(b[0].id);
        setTargetBookId(b[0].id);
      }
      onRefreshCatalogue();
      showToast('🔄 Catalogue reset to official curriculum defaults');
    }
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookTitle.trim() || !newBookUrl.trim()) return;

    const bookId = 'custom_book_' + Date.now();

    const newBook: Textbook = {
      id: bookId,
      classLevel: newBookClass,
      subject: newBookSubject,
      title: newBookTitle,
      language: newBookLang,
      edition: newBookEdition,
      officialUrl: newBookUrl,
      sourceType: 'official_curriculum',
      lastVerified: new Date().toISOString().split('T')[0],
      status: 'active',
      chapterCount: 1,
      chapters: [
        {
          id: `${bookId}_ch1`,
          bookId: bookId,
          chapterNumber: 1,
          chapterTitle: 'Chapter 1: Fundamental Concepts & Overview',
          officialUrl: newBookUrl,
          sourceType: 'official_curriculum',
          lastVerified: new Date().toISOString().split('T')[0],
          status: 'active',
          overview: `Official curriculum coverage for ${newBookTitle}.`
        }
      ]
    };

    const updated = [newBook, ...books];
    setBooks(updated);
    saveBooks(updated);
    onRefreshCatalogue();
    setSelectedBookId(bookId);
    showToast('✅ Textbook Resource Added & Saved');
    setNewBookTitle('');
    setNewBookUrl('');
  };

  const handleAddChapter = (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveBookId = targetBookId || selectedBookId || books[0]?.id;
    if (!effectiveBookId) {
      showToast('⚠️ Please select a textbook first.');
      return;
    }
    if (!newChTitle.trim()) {
      showToast('⚠️ Please enter a chapter title.');
      return;
    }

    const targetBook = books.find(b => b.id === effectiveBookId);
    if (!targetBook) return;

    const conceptsArr = newChConcepts
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const newChapter: TextbookChapter = {
      id: `${effectiveBookId}_ch_${Date.now()}`,
      bookId: effectiveBookId,
      chapterNumber: Number(newChNumber) || (targetBook.chapters.length + 1),
      chapterTitle: newChTitle.trim(),
      officialUrl: newChUrl.trim() || targetBook.officialUrl,
      sourceType: 'official_curriculum',
      lastVerified: new Date().toISOString().split('T')[0],
      status: 'active',
      overview: newChOverview.trim() || `Comprehensive curriculum coverage for Chapter ${newChNumber}.`,
      keyConcepts: conceptsArr.length > 0 ? conceptsArr : undefined
    };

    const updatedBooks = books.map(book => {
      if (book.id === effectiveBookId) {
        const updatedChapters = [...book.chapters, newChapter].sort((a, b) => a.chapterNumber - b.chapterNumber);
        return {
          ...book,
          chapters: updatedChapters,
          chapterCount: updatedChapters.length,
          lastVerified: new Date().toISOString().split('T')[0]
        };
      }
      return book;
    });

    setBooks(updatedBooks);
    saveBooks(updatedBooks);
    onRefreshCatalogue();
    showToast(`✅ Added Chapter ${newChNumber}: "${newChTitle}" to ${targetBook.title}`);
    
    // Reset form
    setNewChTitle('');
    setNewChOverview('');
    setNewChUrl('');
    setNewChConcepts('');
    setNewChNumber(prev => prev + 1);
  };

  const handleDeleteChapter = (bookId: string, chapterId: string) => {
    const updatedBooks = books.map(book => {
      if (book.id === bookId) {
        const filtered = book.chapters.filter(ch => ch.id !== chapterId);
        return {
          ...book,
          chapters: filtered,
          chapterCount: filtered.length
        };
      }
      return book;
    });

    setBooks(updatedBooks);
    saveBooks(updatedBooks);
    onRefreshCatalogue();
    showToast('🗑️ Chapter deleted successfully.');
  };

  const handleVerifyBook = (id: string) => {
    const updated = books.map(b => b.id === id ? { ...b, lastVerified: new Date().toISOString().split('T')[0], status: 'active' as const } : b);
    setBooks(updated);
    saveBooks(updated);
    onRefreshCatalogue();
    showToast('✓ Verified Resource Timestamp Updated');
  };

  const handleDeleteBook = (id: string) => {
    const updated = books.filter(b => b.id !== id);
    setBooks(updated);
    saveBooks(updated);
    onRefreshCatalogue();
    if (selectedBookId === id && updated.length > 0) {
      setSelectedBookId(updated[0].id);
    }
    showToast('🗑️ Textbook Removed from Resource Database');
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVidTitle.trim() || !newVidUrl.trim()) return;

    let formattedEmbed = newVidUrl;
    if (newVidUrl.includes('youtube.com/watch?v=')) {
      formattedEmbed = newVidUrl.replace('watch?v=', 'embed/').split('&')[0];
    } else if (newVidUrl.includes('youtu.be/')) {
      const vidId = newVidUrl.split('youtu.be/')[1]?.split('?')[0];
      if (vidId) formattedEmbed = `https://www.youtube.com/embed/${vidId}`;
    }

    const newVid: EducationalVideo = {
      id: 'custom_vid_' + Date.now(),
      title: newVidTitle,
      classLevel: newVidClass,
      subject: newVidSubject,
      language: 'English',
      topic: newVidTopic || 'Educational Concept',
      thumbnailUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      officialUrl: newVidUrl,
      embedUrl: formattedEmbed,
      duration: newVidDuration,
      sourceBadge: 'Digital Library',
      lastVerified: new Date().toISOString().split('T')[0]
    };

    const updated = [newVid, ...videos];
    setVideos(updated);
    saveVideos(updated);
    onRefreshCatalogue();
    showToast('🎬 Official Educational Video Added');
    setNewVidTitle('');
    setNewVidUrl('');
    setNewVidTopic('');
  };

  const handleDeleteVideo = (id: string) => {
    const updated = videos.filter(v => v.id !== id);
    setVideos(updated);
    saveVideos(updated);
    onRefreshCatalogue();
    showToast('🗑️ Video removed from catalogue.');
  };

  const activeBookForChapters = books.find(b => b.id === (selectedBookId || books[0]?.id));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white border border-natural-border rounded-3xl max-w-4xl w-full p-6 space-y-5 shadow-2xl max-h-[90vh] flex flex-col"
      >
        {/* MODAL HEADER */}
        <div className="flex items-center justify-between border-b border-natural-border pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 text-amber-400 rounded-2xl flex items-center justify-center shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="serif text-xl font-bold italic text-slate-900">KalviGo Admin Portal</h3>
                <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                  Restricted Access
                </span>
              </div>
              <p className="text-xs text-natural-tan font-medium">
                Manage Textbooks, Chapters, Key Concepts, Educational Videos & Security Passcodes
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                type="button"
                onClick={handleAdminLogout}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                title="Lock Session"
                aria-label="Lock Admin Session"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Lock Session</span>
              </button>
            )}
            <button 
              type="button" 
              onClick={onClose} 
              className="p-2 text-natural-tan hover:text-slate-900 rounded-xl transition-all cursor-pointer"
              aria-label="Close Administrator Management Portal"
              title="Close"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* TOAST NOTIFICATION */}
        {toastMessage && (
          <div className="p-3 bg-slate-900 text-amber-400 font-bold text-xs rounded-2xl shadow-md border border-amber-400/30 flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* IF NOT AUTHENTICATED -> SHOW PRIVATE LOGIN SCREEN */}
        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col items-center justify-center py-10 px-4 text-center">
            <div className="w-16 h-16 bg-amber-50 border border-amber-200 text-amber-700 rounded-3xl flex items-center justify-center mb-4 shadow-sm">
              <Lock className="w-8 h-8" />
            </div>
            <h4 className="serif text-2xl font-bold italic text-slate-900 mb-1">
              Administrator Authentication Required
            </h4>
            <p className="text-xs text-natural-tan max-w-sm mb-6 font-medium leading-relaxed">
              This portal is restricted to authorized educators and portal admins. Enter your Admin Passcode to manage catalogue resources.
            </p>

            <form onSubmit={handleAuthenticate} className="w-full max-w-sm space-y-4">
              <div className="relative">
                <input
                  type={showPin ? 'text' : 'password'}
                  placeholder="Enter Admin PIN / Passcode"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-center text-base font-bold tracking-widest text-slate-900 outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500"
                  autoFocus
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {authError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 font-bold text-xs rounded-xl flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Key className="w-4 h-4" />
                <span>Unlock Admin Portal</span>
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* AUTHENTICATED TABS */}
            <div className="flex items-center justify-between border-b border-natural-border pb-2 gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setActiveTab('books')}
                  className={`px-4 py-2 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'books' ? 'bg-slate-900 text-amber-400 shadow' : 'bg-natural-bg text-slate-700 hover:bg-natural-border'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Textbooks ({books.length})</span>
                </button>
                
                <button
                  onClick={() => {
                    setActiveTab('chapters');
                    if (!selectedBookId && books.length > 0) {
                      setSelectedBookId(books[0].id);
                      setTargetBookId(books[0].id);
                    }
                  }}
                  className={`px-4 py-2 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'chapters' ? 'bg-slate-900 text-amber-400 shadow' : 'bg-natural-bg text-slate-700 hover:bg-natural-border'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Chapters ({books.reduce((acc, b) => acc + (b.chapters?.length || 0), 0)})</span>
                </button>

                <button
                  onClick={() => setActiveTab('videos')}
                  className={`px-4 py-2 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'videos' ? 'bg-slate-900 text-amber-400 shadow' : 'bg-natural-bg text-slate-700 hover:bg-natural-border'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Videos ({videos.length})</span>
                </button>
              </div>

              <button
                onClick={() => setActiveTab('settings')}
                className={`px-3.5 py-2 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'settings' ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Security & PIN</span>
              </button>
            </div>

            {/* TAB CONTENT */}
            <div className="flex-1 overflow-y-auto space-y-6 pr-1 custom-scrollbar">
              {/* TEXTBOOKS TAB */}
              {activeTab === 'books' && (
                <div className="space-y-6">
                  {/* ADD BOOK FORM */}
                  <form onSubmit={handleAddBook} className="bg-natural-bg/60 p-4 rounded-2xl border border-natural-border space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                      <Plus className="w-4 h-4 text-amber-500" /> Add New Official Textbook
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Book Title (e.g., Mathematics Class 10)"
                        value={newBookTitle}
                        onChange={(e) => setNewBookTitle(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                      <select
                        value={newBookClass}
                        onChange={(e) => setNewBookClass(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
                      >
                        {Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`).map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <select
                        value={newBookSubject}
                        onChange={(e) => setNewBookSubject(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
                      >
                        <option value="Mathematics">Mathematics</option>
                        <option value="Science">Science</option>
                        <option value="Social Science">Social Science</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Biology">Biology</option>
                        <option value="Environmental Studies">Environmental Studies (EVS)</option>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Tamil">Tamil</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Official URL (e.g., https://epathshala.nic.in/...)"
                        value={newBookUrl}
                        onChange={(e) => setNewBookUrl(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500 col-span-1 sm:col-span-2"
                        required
                      />
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Save Textbook
                      </button>
                    </div>
                  </form>

                  {/* BOOK LIST */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-natural-tan">Existing Textbook Resource Layer ({books.length})</h4>
                    {books.map((book) => (
                      <div key={book.id} className="bg-white border border-natural-border p-3 rounded-2xl flex items-center justify-between gap-3 hover:border-amber-400 transition-all">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="font-bold text-slate-900 text-sm truncate">{book.title}</span>
                            <span className="bg-amber-100 text-amber-900 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">{book.classLevel}</span>
                            <span className="bg-slate-100 text-slate-800 text-[9px] font-bold px-2 py-0.5 rounded-full">{book.subject}</span>
                            <span className="bg-emerald-100 text-emerald-900 text-[9px] font-bold px-2 py-0.5 rounded-full">{book.chapters?.length || 0} Chapters</span>
                          </div>
                          <p className="text-[11px] text-natural-tan truncate flex items-center gap-1 font-mono">
                            <Globe className="w-3 h-3 text-amber-500 shrink-0" /> {book.officialUrl}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => {
                              setSelectedBookId(book.id);
                              setTargetBookId(book.id);
                              setActiveTab('chapters');
                            }}
                            className="px-3 py-1.5 bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                            title="Manage Chapters for this book"
                          >
                            <Layers className="w-3 h-3 text-amber-600" />
                            <span>Chapters ({book.chapters?.length || 0})</span>
                          </button>

                          <button
                            onClick={() => handleVerifyBook(book.id)}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" /> Re-Verify
                          </button>
                          
                          <a
                            href={book.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all"
                            title="Open Official Portal"
                            aria-label={`Open official portal for ${book.title}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          
                          <button
                            type="button"
                            onClick={() => handleDeleteBook(book.id)}
                            className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all cursor-pointer"
                            title="Delete Textbook"
                            aria-label={`Delete textbook ${book.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CHAPTERS TAB */}
              {activeTab === 'chapters' && (
                <div className="space-y-6">
                  {/* SELECT TARGET TEXTBOOK BAR */}
                  <div className="bg-natural-bg p-4 rounded-2xl border border-natural-border flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-natural-tan block mb-1">
                        Select Target Textbook to Manage Chapters
                      </label>
                      <select
                        value={selectedBookId}
                        onChange={(e) => {
                          setSelectedBookId(e.target.value);
                          setTargetBookId(e.target.value);
                          const b = books.find(item => item.id === e.target.value);
                          if (b) {
                            setNewChNumber((b.chapters?.length || 0) + 1);
                          }
                        }}
                        className="bg-white border border-natural-border rounded-xl px-4 py-2.5 text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-amber-500 w-full md:w-80 cursor-pointer shadow-xs"
                      >
                        {books.map(b => (
                          <option key={b.id} value={b.id}>
                            {b.title} ({b.classLevel} - {b.subject}) [{b.chapters?.length || 0} chapters]
                          </option>
                        ))}
                      </select>
                    </div>

                    {activeBookForChapters && (
                      <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-natural-border text-xs font-bold shrink-0">
                        <BookOpen className="w-4 h-4 text-amber-600" />
                        <span className="text-slate-900">{activeBookForChapters.title}</span>
                        <span className="bg-amber-100 text-amber-900 text-[10px] px-2 py-0.5 rounded-full">
                          {activeBookForChapters.chapters?.length || 0} Total Chapters
                        </span>
                      </div>
                    )}
                  </div>

                  {/* ADD NEW CHAPTER FORM */}
                  <form onSubmit={handleAddChapter} className="bg-natural-bg/60 p-4 rounded-2xl border border-natural-border space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                      <Plus className="w-4 h-4 text-amber-500" /> Add Chapter to "{activeBookForChapters?.title || 'Selected Textbook'}"
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      <div className="md:col-span-2">
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">Chapter No.</label>
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={newChNumber}
                          onChange={(e) => setNewChNumber(parseInt(e.target.value) || 1)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-bold text-slate-900 outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>

                      <div className="md:col-span-10">
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">Chapter Title</label>
                        <input
                          type="text"
                          placeholder="Chapter Title (e.g., Quadratic Equations / Motion in a Straight Line)"
                          value={newChTitle}
                          onChange={(e) => setNewChTitle(e.target.value)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>

                      <div className="md:col-span-12">
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">Overview / Summary</label>
                        <textarea
                          placeholder="Brief chapter overview, core principles covered, and board exam focus..."
                          value={newChOverview}
                          onChange={(e) => setNewChOverview(e.target.value)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-medium outline-none focus:ring-2 focus:ring-amber-500 min-h-[60px]"
                        />
                      </div>

                      <div className="md:col-span-6">
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">Key Concepts (comma-separated)</label>
                        <input
                          type="text"
                          placeholder="Formulae, Discriminant, Roots, Standard Form"
                          value={newChConcepts}
                          onChange={(e) => setNewChConcepts(e.target.value)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>

                      <div className="md:col-span-6">
                        <label className="text-[10px] font-bold text-slate-600 block mb-1">Official Chapter PDF Link (optional)</label>
                        <input
                          type="text"
                          placeholder="https://epathshala.nic.in/..."
                          value={newChUrl}
                          onChange={(e) => setNewChUrl(e.target.value)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Save Chapter
                      </button>
                    </div>
                  </form>

                  {/* LIST CHAPTERS OF SELECTED BOOK */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-natural-tan flex items-center justify-between">
                      <span>Chapters in {activeBookForChapters?.title} ({activeBookForChapters?.chapters?.length || 0})</span>
                      <span className="text-[10px] lowercase text-slate-400 font-normal">verified official syllabus</span>
                    </h4>

                    {!activeBookForChapters || !activeBookForChapters.chapters || activeBookForChapters.chapters.length === 0 ? (
                      <div className="p-8 text-center bg-natural-bg/50 border border-dashed border-natural-border rounded-2xl text-xs text-natural-tan font-medium">
                        No chapters configured for this textbook yet. Use the form above to add chapters.
                      </div>
                    ) : (
                      activeBookForChapters.chapters.map((ch) => (
                        <div key={ch.id} className="bg-white border border-natural-border p-3.5 rounded-2xl flex items-start justify-between gap-3 hover:border-amber-400 transition-all">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <div className="w-8 h-8 bg-amber-100 text-amber-900 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border border-amber-300/60">
                              {ch.chapterNumber}
                            </div>
                            <div className="min-w-0 flex-1">
                              <h5 className="font-bold text-slate-900 text-xs">{ch.chapterTitle}</h5>
                              {ch.overview && (
                                <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5 font-medium">
                                  {ch.overview}
                                </p>
                              )}
                              {ch.keyConcepts && ch.keyConcepts.length > 0 && (
                                <div className="flex items-center gap-1.5 flex-wrap mt-2">
                                  <span className="text-[9px] font-bold uppercase text-slate-500">Concepts:</span>
                                  {ch.keyConcepts.map((c, idx) => (
                                    <span key={idx} className="bg-slate-100 text-slate-700 text-[9px] font-semibold px-2 py-0.5 rounded-md">
                                      {c}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {ch.officialUrl && (
                              <a
                                href={ch.officialUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all"
                                title="Open Official Chapter PDF"
                                aria-label={`Open official PDF for chapter ${ch.chapterTitle}`}
                              >
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => handleDeleteChapter(activeBookForChapters.id, ch.id)}
                              className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all cursor-pointer"
                              title="Delete Chapter"
                              aria-label={`Delete chapter ${ch.chapterTitle}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* VIDEOS TAB */}
              {activeTab === 'videos' && (
                <div className="space-y-6">
                  {/* ADD VIDEO FORM */}
                  <form onSubmit={handleAddVideo} className="bg-natural-bg/60 p-4 rounded-2xl border border-natural-border space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                      <Plus className="w-4 h-4 text-amber-500" /> Add Official NCERT / CIET Video Lesson
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Video Title"
                        value={newVidTitle}
                        onChange={(e) => setNewVidTitle(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                      <select
                        value={newVidClass}
                        onChange={(e) => setNewVidClass(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none"
                      >
                        {Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`).map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Topic (e.g., Ohm's Law)"
                        value={newVidTopic}
                        onChange={(e) => setNewVidTopic(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="Official Video Link (YouTube / PM eVIDYA)"
                        value={newVidUrl}
                        onChange={(e) => setNewVidUrl(e.target.value)}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500 col-span-1 sm:col-span-2"
                        required
                      />
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Save Video Lesson
                      </button>
                    </div>
                  </form>

                  {/* VIDEO LIST */}
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-natural-tan">Educational Video Catalogue ({videos.length})</h4>
                    {videos.map((vid) => (
                      <div key={vid.id} className="bg-white border border-natural-border p-3 rounded-2xl flex items-center justify-between gap-3 hover:border-amber-400 transition-all">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="font-bold text-slate-900 text-sm truncate">{vid.title}</span>
                            <span className="bg-amber-100 text-amber-900 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">{vid.sourceBadge}</span>
                          </div>
                          <p className="text-[11px] text-natural-tan">{vid.classLevel} • {vid.subject} • {vid.topic} • {vid.duration}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={vid.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all"
                            title="Open Video"
                            aria-label={`Open video ${vid.title}`}
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteVideo(vid.id)}
                            className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all cursor-pointer"
                            title="Delete Video"
                            aria-label={`Delete video ${vid.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SETTINGS & PIN CHANGE TAB */}
              {activeTab === 'settings' && (
                <div className="space-y-6">
                  {/* CHANGE ADMIN PIN FORM */}
                  <form onSubmit={handleChangePin} className="bg-natural-bg p-5 rounded-2xl border border-natural-border space-y-4">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm border-b border-natural-border/80 pb-2">
                      <Key className="w-4 h-4 text-amber-600" />
                      <span>Update Admin Access Passcode</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Current PIN</label>
                        <input
                          type="password"
                          placeholder="Enter Current PIN"
                          value={currentPin}
                          onChange={(e) => setCurrentPin(e.target.value)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">New Admin PIN</label>
                        <input
                          type="password"
                          placeholder="New PIN (min 4 characters)"
                          value={newPin}
                          onChange={(e) => setNewPin(e.target.value)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Confirm New PIN</label>
                        <input
                          type="password"
                          placeholder="Confirm New PIN"
                          value={confirmPin}
                          onChange={(e) => setConfirmPin(e.target.value)}
                          className="w-full bg-white border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow flex items-center gap-2"
                      >
                        <Check className="w-4 h-4 text-emerald-400" /> Save New Passcode
                      </button>
                    </div>
                  </form>

                  {/* RESET SYSTEM CATALOGUE */}
                  <div className="bg-rose-50/50 p-5 rounded-2xl border border-rose-200 space-y-3">
                    <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                      <RotateCcw className="w-4 h-4 text-rose-600" />
                      <span>Reset Catalogue to Official NCERT Standards</span>
                    </div>
                    <p className="text-xs text-rose-800 font-medium leading-relaxed">
                      If the catalogue data becomes fragmented or custom edits need to be cleared, click below to restore all official NCERT Class 1–12 textbooks, chapters, and PM eVIDYA videos to defaults.
                    </p>

                    <button
                      type="button"
                      onClick={handleResetCatalogue}
                      className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" /> Reset All Resources
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}


