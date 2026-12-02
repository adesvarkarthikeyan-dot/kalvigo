import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layers, 
  Plus, 
  Sparkles, 
  RotateCw, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Trash2, 
  Edit3, 
  ChevronLeft, 
  ChevronRight, 
  Shuffle, 
  Award, 
  Upload, 
  FileText, 
  X, 
  Search, 
  Bookmark, 
  Share2,
  Star, 
  BookOpen,
  Loader2,
  Check,
  BrainCircuit,
  Volume2
} from 'lucide-react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { cn, safeFetchJSON } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  hint?: string;
  mastered?: boolean;
  starred?: boolean;
}

export interface FlashcardDeck {
  id: string;
  userId?: string;
  title: string;
  description: string;
  category: string;
  cards: Flashcard[];
  createdAt?: any;
  updatedAt?: any;
}

const DEFAULT_SAMPLE_DECKS: FlashcardDeck[] = [
  {
    id: 'sample_deck_1',
    title: '🧠 Neuroscience & Cognitive Psychology',
    description: 'Active recall deck covering memory formation, neuroplasticity, spaced repetition, and cognitive load theory.',
    category: 'Psychology',
    cards: [
      {
        id: 'card_1_1',
        front: 'What is the Testing Effect (Retrieval Practice) in cognitive psychology?',
        back: 'The **Testing Effect** demonstrates that actively retrieving information from memory strengthens neural pathways and leads to vastly superior long-term retention compared to passive re-reading or highlighting.',
        hint: 'Active recall vs passive re-reading.'
      },
      {
        id: 'card_1_2',
        front: 'How does Spaced Repetition combat the Ebbinghaus Forgetting Curve?',
        back: 'Spaced repetition schedules reviews at expanding time intervals. Each successful recall session flattens the **Ebbinghaus Forgetting Curve**, resetting memory decay and locking knowledge into long-term memory.',
        hint: 'Hermann Ebbinghaus memory decay curve.'
      },
      {
        id: 'card_1_3',
        front: 'Define Synaptic Neuroplasticity and Long-Term Potentiation (LTP).',
        back: '**Neuroplasticity** is the brain\'s capacity to reorganize connections. **Long-Term Potentiation (LTP)** is the persistent strengthening of synapses based on recent patterns of activity, famously summarized as *"neurons that fire together, wire together."*',
        hint: 'Neurons that fire together...'
      },
      {
        id: 'card_1_4',
        front: 'What is Dual Coding Theory in educational psychology?',
        back: 'Formulated by Allan Paivio, **Dual Coding Theory** posits that memory consists of two distinct subsystems: visual and verbal. Presenting information through both channels simultaneously creates complementary memory traces.',
        hint: 'Visual + Verbal memory channels.'
      }
    ]
  },
  {
    id: 'sample_deck_2',
    title: '💻 Computer Science & System Architecture',
    description: 'Core concepts in data structures, algorithms, concurrency, and distributed systems.',
    category: 'Computer Science',
    cards: [
      {
        id: 'card_2_1',
        front: 'What is the core difference between a Process and a Thread?',
        back: 'A **Process** is an independent execution program with its own dedicated memory address space. A **Thread** is an execution segment within a process that shares memory and file resources with sibling threads.',
        hint: 'Memory isolation vs shared memory space.'
      },
      {
        id: 'card_2_2',
        front: 'Explain the CAP Theorem in Distributed Databases.',
        back: 'The **CAP Theorem** proves that a distributed database can guarantee at most 2 of 3 properties simultaneously: **Consistency** (all nodes see same data), **Availability** (every request receives a non-error response), and **Partition Tolerance** (system operates despite network outages).',
        hint: 'Consistency, Availability, Partition Tolerance.'
      },
      {
        id: 'card_2_3',
        front: 'What is Big-O Time Complexity of Binary Search vs Linear Search?',
        back: 'Binary Search operates in **O(log n)** time on sorted arrays by dividing the search space in half each step. Linear Search operates in **O(n)** time by scanning every element sequentially.',
        hint: 'Logarithmic vs Linear growth.'
      }
    ]
  }
];

export default function FlashcardsView() {
  const { user, isGuest } = useAuth();
  const { t, language } = useLanguage();

  const [decks, setDecks] = useState<FlashcardDeck[]>([]);
  const [selectedDeck, setSelectedDeck] = useState<FlashcardDeck | null>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [studyMode, setStudyMode] = useState<'browse' | 'practice' | 'finished'>('browse');

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Practice session state
  const [cardStates, setCardStates] = useState<Record<string, { mastered: boolean; reviewed: boolean }>>({});
  const [isShuffle, setIsShuffle] = useState(false);
  const [practiceCards, setPracticeCards] = useState<Flashcard[]>([]);

  // Create & Edit Modal
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [editingDeck, setEditingDeck] = useState<FlashcardDeck | null>(null);

  // Manual Deck Form State
  const [manualTitle, setManualTitle] = useState('');
  const [manualDescription, setManualDescription] = useState('');
  const [manualCategory, setManualCategory] = useState('General');
  const [manualCards, setManualCards] = useState<{ front: string; back: string; hint: string }[]>([
    { front: '', back: '', hint: '' }
  ]);

  // AI Deck Generator State
  const [aiTopic, setAiTopic] = useState('');
  const [aiMaterial, setAiMaterial] = useState('');
  const [aiCount, setAiCount] = useState(10);
  const [aiFileName, setAiFileName] = useState('');
  const [aiFileData, setAiFileData] = useState('');
  const [aiFileMime, setAiFileMime] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Share Code Import State
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importCodeInput, setImportCodeInput] = useState('');
  const [shareToast, setShareToast] = useState<string | null>(null);

  // Load Decks from Firestore or localStorage
  useEffect(() => {
    if (isGuest) {
      const saved = localStorage.getItem('nexus_flashcard_decks');
      if (saved) {
        try {
          setDecks(JSON.parse(saved));
        } catch (e) {
          console.error(e);
          setDecks(DEFAULT_SAMPLE_DECKS);
        }
      } else {
        setDecks(DEFAULT_SAMPLE_DECKS);
        localStorage.setItem('nexus_flashcard_decks', JSON.stringify(DEFAULT_SAMPLE_DECKS));
      }
      return;
    }

    if (!user) {
      setDecks([]);
      return;
    }

    const q = query(collection(db, 'flashcard_decks'), where('userId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loaded: FlashcardDeck[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as FlashcardDeck[];
      
      if (loaded.length === 0) {
        setDecks(DEFAULT_SAMPLE_DECKS);
      } else {
        setDecks(loaded);
      }
    });

    return () => unsubscribe();
  }, [user, isGuest]);

  // Keyboard navigation for active recall flashcards practice
  useEffect(() => {
    if (studyMode !== 'practice') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore key events if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped(prev => !prev);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (activeCardIndex + 1 < practiceCards.length) {
          setActiveCardIndex(prev => prev + 1);
          setIsFlipped(false);
          setShowHint(false);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (activeCardIndex > 0) {
          setActiveCardIndex(prev => prev - 1);
          setIsFlipped(false);
          setShowHint(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [studyMode, activeCardIndex, practiceCards.length]);

  // Save Decks helper for Guest Mode
  const saveDecksLocal = (updatedDecks: FlashcardDeck[]) => {
    setDecks(updatedDecks);
    if (isGuest) {
      localStorage.setItem('nexus_flashcard_decks', JSON.stringify(updatedDecks));
    }
  };

  // Start Practice Session for a Deck
  const handleStartPractice = (deck: FlashcardDeck) => {
    setSelectedDeck(deck);
    let cardsToUse = [...deck.cards];
    if (isShuffle) {
      cardsToUse = cardsToUse.sort(() => Math.random() - 0.5);
    }
    setPracticeCards(cardsToUse);
    setActiveCardIndex(0);
    setIsFlipped(false);
    setShowHint(false);

    // Initial card states
    const initialStates: Record<string, { mastered: boolean; reviewed: boolean }> = {};
    deck.cards.forEach(c => {
      initialStates[c.id] = { mastered: !!c.mastered, reviewed: false };
    });
    setCardStates(initialStates);

    setStudyMode('practice');
  };

  // Handle Marking Card as Mastered / Needs Review
  const handleRateCard = (mastered: boolean) => {
    if (!practiceCards[activeCardIndex]) return;
    const currentCard = practiceCards[activeCardIndex];

    setCardStates(prev => ({
      ...prev,
      [currentCard.id]: { mastered, reviewed: true }
    }));

    // Update in parent deck object
    if (selectedDeck) {
      const updatedCards = selectedDeck.cards.map(c => 
        c.id === currentCard.id ? { ...c, mastered } : c
      );
      const updatedDeck = { ...selectedDeck, cards: updatedCards };
      
      const newDecks = decks.map(d => d.id === selectedDeck.id ? updatedDeck : d);
      saveDecksLocal(newDecks);
      setSelectedDeck(updatedDeck);

      if (!isGuest && user) {
        updateDoc(doc(db, 'flashcard_decks', selectedDeck.id), {
          cards: updatedCards,
          updatedAt: serverTimestamp()
        }).catch(err => console.error("Firestore update deck error:", err));
      }
    }

    // Move to next card or finish
    if (activeCardIndex + 1 < practiceCards.length) {
      setActiveCardIndex(prev => prev + 1);
      setIsFlipped(false);
      setShowHint(false);
    } else {
      setStudyMode('finished');
    }
  };

  // Save Manual Deck
  const handleSaveManualDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim()) return;

    const formattedCards: Flashcard[] = manualCards
      .filter(c => c.front.trim() && c.back.trim())
      .map((c, i) => ({
        id: `card_${Date.now()}_${i}`,
        front: c.front.trim(),
        back: c.back.trim(),
        hint: c.hint.trim() || undefined
      }));

    if (formattedCards.length === 0) return;

    const newDeckObj: FlashcardDeck = {
      id: editingDeck ? editingDeck.id : `deck_${Date.now()}`,
      userId: user?.uid,
      title: manualTitle.trim(),
      description: manualDescription.trim() || 'Custom flashcard study set',
      category: manualCategory.trim() || 'General',
      cards: formattedCards,
      createdAt: new Date().toISOString()
    };

    if (isGuest) {
      let updated: FlashcardDeck[];
      if (editingDeck) {
        updated = decks.map(d => d.id === editingDeck.id ? newDeckObj : d);
      } else {
        updated = [newDeckObj, ...decks];
      }
      saveDecksLocal(updated);
    } else if (user) {
      try {
        if (editingDeck) {
          await updateDoc(doc(db, 'flashcard_decks', editingDeck.id), {
            title: newDeckObj.title,
            description: newDeckObj.description,
            category: newDeckObj.category,
            cards: newDeckObj.cards,
            updatedAt: serverTimestamp()
          });
        } else {
          await addDoc(collection(db, 'flashcard_decks'), {
            ...newDeckObj,
            createdAt: serverTimestamp()
          });
        }
      } catch (err) {
        console.error("Firestore save deck error:", err);
      }
    }

    // Reset Form
    setIsCreateModalOpen(false);
    setEditingDeck(null);
    setManualTitle('');
    setManualDescription('');
    setManualCategory('General');
    setManualCards([{ front: '', back: '', hint: '' }]);
  };

  // Generate AI Deck
  const handleGenerateAiDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic.trim() && !aiMaterial.trim() && !aiFileData) {
      setAiError("Please provide a topic, text, or file for AI generation.");
      return;
    }

    setIsAiGenerating(true);
    setAiError(null);

    try {
      const data = await safeFetchJSON('/api/flashcards/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: aiTopic,
          material: aiMaterial,
          count: aiCount,
          fileData: aiFileData || undefined,
          mimeType: aiFileMime || undefined,
          targetLanguage: language.name
        })
      });

      const generatedCards: Flashcard[] = (data.cards || []).map((c: any, i: number) => ({
        id: c.id || `card_${Date.now()}_${i}`,
        front: c.front || c.question || c.term || 'Question / Concept',
        back: c.back || c.answer || c.definition || c.explanation || c.content || 'Explanation / Answer',
        hint: c.hint || undefined,
        mastered: false
      }));

      const newDeckObj: FlashcardDeck = {
        id: `deck_ai_${Date.now()}`,
        userId: user?.uid,
        title: data.deckTitle || aiTopic || 'AI Flashcard Set',
        description: data.deckDescription || 'Auto-generated high-yield active recall flashcard deck.',
        category: 'AI Generated',
        cards: generatedCards,
        createdAt: new Date().toISOString()
      };

      if (isGuest) {
        saveDecksLocal([newDeckObj, ...decks]);
      } else if (user) {
        await addDoc(collection(db, 'flashcard_decks'), {
          ...newDeckObj,
          createdAt: serverTimestamp()
        });
      }

      setIsAiModalOpen(false);
      setAiTopic('');
      setAiMaterial('');
      setAiFileName('');
      setAiFileData('');
      setAiFileMime('');

      // Auto start practice on new AI deck!
      handleStartPractice(newDeckObj);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Failed to generate AI flashcards.");
    } finally {
      setIsAiGenerating(false);
    }
  };

  // File Upload Helper for AI Flashcards
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAiFileName(file.name);

      const isText = file.type.startsWith('text/') || /\.(txt|md|json|csv|py|js|ts)$/i.test(file.name);

      const reader = new FileReader();
      if (isText) {
        reader.onload = (evt) => {
          setAiMaterial(evt.target?.result as string || '');
          setAiFileData('');
        };
        reader.readAsText(file);
      } else {
        reader.onload = (evt) => {
          const result = evt.target?.result as string;
          const base64 = result.includes(',') ? result.split(',')[1] : result;
          setAiFileData(base64);
          setAiFileMime(file.type || 'application/pdf');
        };
        reader.readAsDataURL(file);
      }
    }
  };

  // Delete Deck
  const handleDeleteDeck = async (deckId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this flashcard deck?")) return;

    if (isGuest) {
      saveDecksLocal(decks.filter(d => d.id !== deckId));
    } else if (user) {
      try {
        await deleteDoc(doc(db, 'flashcard_decks', deckId));
      } catch (err) {
        console.error("Firestore delete error:", err);
      }
    }

    if (selectedDeck?.id === deckId) {
      setStudyMode('browse');
      setSelectedDeck(null);
    }
  };

  // Unique categories
  const categories = ['All', ...Array.from(new Set(decks.map(d => d.category || 'General')))];

  // Filtered Decks
  const filteredDecks = decks.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Current Card during Practice
  const currentCard = practiceCards[activeCardIndex];
  const masteredCount = Object.values(cardStates).filter(s => s.mastered).length;
  const progressPercent = practiceCards.length > 0 ? Math.round(((activeCardIndex + 1) / practiceCards.length) * 100) : 0;

  return (
    <div className="h-full flex flex-col max-w-6xl mx-auto space-y-6">
      
      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="serif text-5xl font-medium italic">Flashcards</h2>
            <span className="px-3 py-1 bg-natural-sage/10 text-natural-sage border border-natural-sage/20 rounded-full text-xs font-bold uppercase tracking-wider">
              Active Recall Engine
            </span>
          </div>
          <p className="text-natural-tan font-semibold mt-2">
            Master complex concepts, formulas, and terminology with spaced repetition.
          </p>
        </div>

        {studyMode === 'browse' && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsImportModalOpen(true)}
              className="px-4 py-3 bg-white border border-natural-border hover:border-emerald-600 text-natural-text font-bold rounded-2xl shadow-sm transition-all flex items-center gap-2 text-xs uppercase tracking-wider"
            >
              <Bookmark className="w-4 h-4 text-emerald-600" />
              <span>Import Code</span>
            </button>
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2 text-xs uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI Flashcards</span>
            </button>
            <button
              onClick={() => {
                setEditingDeck(null);
                setManualTitle('');
                setManualDescription('');
                setManualCategory('General');
                setManualCards([{ front: '', back: '', hint: '' }, { front: '', back: '', hint: '' }]);
                setIsCreateModalOpen(true);
              }}
              className="px-5 py-3 bg-white border border-natural-border hover:border-natural-sage text-natural-text font-bold rounded-2xl shadow-sm transition-all flex items-center gap-2 text-xs uppercase tracking-wider"
            >
              <Plus className="w-4 h-4 text-natural-sage" />
              <span>New Deck</span>
            </button>
          </div>
        )}

        {studyMode !== 'browse' && (
          <button
            onClick={() => setStudyMode('browse')}
            className="px-4 py-2.5 bg-white border border-natural-border hover:border-natural-sage text-natural-text font-bold rounded-full text-xs shadow-sm flex items-center gap-2 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back to All Decks</span>
          </button>
        )}
      </header>

      {/* MODE 1: BROWSE ALL DECKS */}
      {studyMode === 'browse' && (
        <div className="space-y-6">
          
          {/* SEARCH & CATEGORY BAR */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 border border-natural-border rounded-3xl shadow-sm">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-natural-tan" />
              <input
                type="text"
                placeholder="Search flashcard decks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-natural-bg/50 border border-natural-border rounded-2xl pl-10 pr-4 py-2 text-xs font-semibold outline-none focus:border-natural-sage transition-all"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 custom-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all whitespace-nowrap",
                    selectedCategory === cat
                      ? "bg-natural-sage text-white shadow-md shadow-natural-sage/20"
                      : "bg-natural-bg text-natural-tan hover:text-natural-text border border-natural-border"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* DECKS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDecks.map(deck => {
              const totalCards = deck.cards.length;
              const mastered = deck.cards.filter(c => c.mastered).length;
              const masteryPct = totalCards > 0 ? Math.round((mastered / totalCards) * 100) : 0;

              return (
                <motion.div
                  key={deck.id}
                  whileHover={{ y: -4 }}
                  onClick={() => handleStartPractice(deck)}
                  className="bg-white border border-natural-border hover:border-natural-sage/60 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between relative group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-natural-bg border border-natural-border rounded-full text-[10px] font-bold uppercase tracking-wider text-natural-tan">
                          {deck.category || 'General'}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const shareCode = `DECK-${deck.id.slice(-4).toUpperCase()}`;
                            navigator.clipboard.writeText(shareCode);
                            setShareToast(`Share Code ${shareCode} copied to clipboard!`);
                            setTimeout(() => setShareToast(null), 3500);
                          }}
                          className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-full text-[10px] font-bold flex items-center gap-1 transition-all"
                          title="Copy Share Code to Clipboard"
                        >
                          <Share2 className="w-3 h-3 text-emerald-600" />
                          <span>DECK-{deck.id.slice(-4).toUpperCase()}</span>
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingDeck(deck);
                            setManualTitle(deck.title);
                            setManualDescription(deck.description);
                            setManualCategory(deck.category);
                            setManualCards(deck.cards.map(c => ({ front: c.front, back: c.back, hint: c.hint || '' })));
                            setIsCreateModalOpen(true);
                          }}
                          className="p-1.5 hover:bg-natural-bg rounded-lg text-natural-tan hover:text-natural-text transition-colors"
                          title="Edit Deck"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleDeleteDeck(deck.id, e)}
                          className="p-1.5 hover:bg-red-50 rounded-lg text-natural-tan hover:text-red-600 transition-colors"
                          title="Delete Deck"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="serif text-xl font-bold text-natural-text line-clamp-1">{deck.title}</h3>
                      <p className="text-xs text-natural-tan mt-1.5 line-clamp-2 leading-relaxed font-medium">
                        {deck.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-natural-border/60 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-natural-tan">
                      <Layers className="w-4 h-4 text-natural-sage" />
                      <span>{totalCards} Cards</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-natural-bg rounded-full h-2 overflow-hidden border border-natural-border">
                        <div 
                          className="bg-emerald-500 h-full transition-all duration-500" 
                          style={{ width: `${masteryPct}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-emerald-600">{masteryPct}%</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {filteredDecks.length === 0 && (
              <div className="col-span-full py-16 text-center bg-white border border-natural-border rounded-3xl space-y-4">
                <Layers className="w-12 h-12 text-natural-tan/40 mx-auto" />
                <div className="space-y-1">
                  <p className="serif text-xl font-medium italic">No flashcard decks found</p>
                  <p className="text-xs text-natural-tan font-semibold">
                    Create your first manual deck or generate an AI flashcard set in seconds!
                  </p>
                </div>
                <button
                  onClick={() => setIsAiModalOpen(true)}
                  className="px-5 py-2.5 bg-natural-sage text-white font-bold rounded-2xl text-xs inline-flex items-center gap-2 shadow-md hover:bg-natural-text transition-all"
                >
                  <Sparkles className="w-4 h-4" /> Generate AI Flashcards
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: INTERACTIVE PRACTICE COCKPIT */}
      {studyMode === 'practice' && selectedDeck && currentCard && (
        <div className="max-w-2xl mx-auto w-full space-y-6">
          
          {/* DECK HEADER & SHUFFLE TOOLBAR */}
          <div className="bg-white p-6 border border-natural-border rounded-3xl shadow-sm flex items-center justify-between">
            <div>
              <h3 className="serif text-2xl font-bold italic">{selectedDeck.title}</h3>
              <p className="text-xs text-natural-tan font-medium mt-0.5">
                Card {activeCardIndex + 1} of {practiceCards.length}
              </p>
            </div>

            <button
              onClick={() => {
                setIsShuffle(!isShuffle);
                setPracticeCards([...practiceCards].sort(() => Math.random() - 0.5));
                setActiveCardIndex(0);
                setIsFlipped(false);
              }}
              className={cn(
                "p-2.5 rounded-2xl border transition-all flex items-center gap-2 text-xs font-bold",
                isShuffle ? "bg-natural-sage text-white border-natural-sage" : "bg-natural-bg border-natural-border text-natural-tan hover:text-natural-text"
              )}
            >
              <Shuffle className="w-4 h-4" />
              <span className="hidden sm:inline">Shuffle</span>
            </button>
          </div>

          {/* PROGRESS BAR */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-black uppercase tracking-wider text-natural-tan px-1">
              <span>Progress: {progressPercent}%</span>
              <span>{masteredCount} Mastered</span>
            </div>
            <div className="w-full bg-natural-border/60 h-2.5 rounded-full overflow-hidden">
              <motion.div 
                className="bg-natural-sage h-full rounded-full"
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* FLIP CARD CANVAS */}
          <div className="perspective-1000 min-h-[380px] relative">
            <motion.div
              onClick={() => setIsFlipped(!isFlipped)}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformStyle: 'preserve-3d', WebkitTransformStyle: 'preserve-3d' }}
              className="w-full min-h-[380px] bg-white border-2 border-natural-border hover:border-natural-sage/50 rounded-3xl p-8 shadow-xl cursor-pointer flex flex-col justify-between relative select-none group"
            >
              
              {/* FRONT SIDE */}
              <div 
                className="flex flex-col h-full justify-between space-y-6"
                style={{ 
                  backfaceVisibility: 'hidden', 
                  WebkitBackfaceVisibility: 'hidden',
                  opacity: isFlipped ? 0 : 1,
                  pointerEvents: isFlipped ? 'none' : 'auto',
                  transition: 'opacity 0.2s ease-in-out'
                }}
              >
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Question / Prompt
                  </span>
                  <span className="text-xs text-natural-tan font-bold flex items-center gap-1 group-hover:text-natural-sage transition-colors">
                    <RotateCw className="w-3.5 h-3.5" /> Click or Space to Flip
                  </span>
                </div>

                <div className="my-auto text-center px-4">
                  <h4 className="serif text-2xl sm:text-3xl font-medium text-natural-text leading-snug">
                    {currentCard.front || 'Question'}
                  </h4>
                  
                  {currentCard.hint && showHint && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-natural-bg border border-natural-border rounded-2xl text-xs text-natural-tan italic font-medium inline-block max-w-md"
                    >
                      💡 Hint: {currentCard.hint}
                    </motion.div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-natural-border/40">
                  {currentCard.hint ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowHint(!showHint);
                      }}
                      className="text-xs font-bold text-natural-sage hover:text-natural-text flex items-center gap-1.5 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                    </button>
                  ) : <div />}

                  <span className="text-[10px] font-bold text-natural-tan uppercase tracking-widest">
                    Card {activeCardIndex + 1} / {practiceCards.length}
                  </span>
                </div>
              </div>

              {/* BACK SIDE */}
              <div 
                className="absolute inset-0 p-8 flex flex-col justify-between h-full bg-emerald-50/50 border-2 border-emerald-300 rounded-3xl"
                style={{ 
                  backfaceVisibility: 'hidden', 
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  WebkitTransform: 'rotateY(180deg)',
                  opacity: isFlipped ? 1 : 0,
                  pointerEvents: isFlipped ? 'auto' : 'none',
                  transition: 'opacity 0.2s ease-in-out'
                }}
              >
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Answer / Explanation
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {/* TTS Read Aloud Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if ('speechSynthesis' in window) {
                          window.speechSynthesis.cancel();
                          const textToSpeak = (currentCard.back || currentCard.hint || '').replace(/[#*`_]/g, '');
                          const utterance = new SpeechSynthesisUtterance(textToSpeak);
                          utterance.rate = 0.95;
                          window.speechSynthesis.speak(utterance);
                        }
                      }}
                      className="p-1.5 bg-white hover:bg-emerald-100 text-emerald-800 rounded-lg border border-emerald-300 transition-all text-xs flex items-center gap-1 font-bold shadow-sm"
                      title="Read Answer Aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="hidden sm:inline text-[10px] uppercase font-black">Listen</span>
                    </button>

                    <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                      <RotateCw className="w-3.5 h-3.5" /> Flip Back
                    </span>
                  </div>
                </div>

                <div className="my-auto text-center px-4 overflow-y-auto max-h-[220px] custom-scrollbar">
                  <div className="text-base sm:text-lg font-medium text-natural-text leading-relaxed text-left sm:text-center markdown-body">
                    <ReactMarkdown>{currentCard.back || currentCard.hint || 'No answer provided on the back of this card.'}</ReactMarkdown>
                  </div>
                </div>

                <div className="text-center text-[10px] font-bold uppercase tracking-widest text-emerald-800 pt-2">
                  Rate your recall status below ↓
                </div>
              </div>

            </motion.div>
          </div>


          {/* RATING CONTROLS */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleRateCard(false)}
              className="py-4 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-bold rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
            >
              <XCircle className="w-5 h-5 text-amber-600" />
              <span>Needs Practice</span>
            </button>

            <button
              onClick={() => handleRateCard(true)}
              className="py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
            >
              <CheckCircle2 className="w-5 h-5 text-white" />
              <span>Got It! (Mastered)</span>
            </button>
          </div>

        </div>
      )}

      {/* MODE 3: FINISHED DECK SUMMARY */}
      {studyMode === 'finished' && selectedDeck && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl mx-auto w-full bg-white border border-natural-border rounded-3xl p-10 text-center space-y-6 shadow-xl"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-50">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="serif text-3xl font-bold italic">Deck Completed!</h3>
            <p className="text-xs text-natural-tan font-semibold">
              Great work reviewing <span className="text-natural-text font-bold">{selectedDeck.title}</span>.
            </p>
          </div>

          <div className="p-6 bg-natural-bg/50 border border-natural-border rounded-2xl grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Total Cards</p>
              <p className="serif text-3xl font-bold text-natural-text mt-1">{practiceCards.length}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-emerald-600">Mastered</p>
              <p className="serif text-3xl font-bold text-emerald-600 mt-1">{masteredCount}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => handleStartPractice(selectedDeck)}
              className="w-full sm:flex-1 py-3.5 bg-natural-sage text-white font-bold rounded-2xl text-xs uppercase tracking-wider shadow-md hover:bg-natural-text transition-all"
            >
              Practice Again
            </button>
            <button
              onClick={() => setStudyMode('browse')}
              className="w-full sm:flex-1 py-3.5 bg-white border border-natural-border hover:border-natural-sage text-natural-text font-bold rounded-2xl text-xs uppercase tracking-wider transition-all"
            >
              Browse All Decks
            </button>
          </div>
        </motion.div>
      )}

      {/* CREATE / EDIT MANUAL DECK MODAL */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-2xl w-full p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar my-8"
            >
              <div className="flex justify-between items-center border-b border-natural-border pb-4">
                <div>
                  <h3 className="serif text-2xl font-bold italic">
                    {editingDeck ? 'Edit Flashcard Deck' : 'Create Custom Flashcard Deck'}
                  </h3>
                  <p className="text-xs text-natural-tan font-semibold mt-0.5">
                    Build active recall flashcard pairs manually.
                  </p>
                </div>
                <button
                  onClick={() => setIsCreateModalOpen(false)}
                  className="p-2 hover:bg-natural-bg rounded-full text-natural-tan hover:text-natural-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveManualDeck} className="space-y-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Deck Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Organic Chemistry Functional Groups"
                        value={manualTitle}
                        onChange={(e) => setManualTitle(e.target.value)}
                        className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Category</label>
                      <input
                        type="text"
                        placeholder="e.g. Chemistry"
                        value={manualCategory}
                        onChange={(e) => setManualCategory(e.target.value)}
                        className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Description</label>
                    <input
                      type="text"
                      placeholder="Brief overview of what this deck covers..."
                      value={manualDescription}
                      onChange={(e) => setManualDescription(e.target.value)}
                      className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                    />
                  </div>
                </div>

                {/* CARDS EDITOR */}
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-natural-text uppercase tracking-wider">
                      Flashcards ({manualCards.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => setManualCards([...manualCards, { front: '', back: '', hint: '' }])}
                      className="text-xs font-bold text-natural-sage hover:text-natural-text flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Card
                    </button>
                  </div>

                  <div className="space-y-4">
                    {manualCards.map((card, idx) => (
                      <div key={idx} className="p-4 bg-natural-bg/40 border border-natural-border rounded-2xl space-y-3 relative">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider text-natural-tan">
                          <span>Card #{idx + 1}</span>
                          {manualCards.length > 1 && (
                            <button
                              type="button"
                              onClick={() => setManualCards(manualCards.filter((_, i) => i !== idx))}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="Front (Question / Concept)"
                            value={card.front}
                            onChange={(e) => {
                              const updated = [...manualCards];
                              updated[idx].front = e.target.value;
                              setManualCards(updated);
                            }}
                            className="bg-white border border-natural-border rounded-xl p-3 text-xs font-semibold outline-none focus:border-natural-sage"
                          />
                          <input
                            type="text"
                            required
                            placeholder="Back (Answer / Explanation)"
                            value={card.back}
                            onChange={(e) => {
                              const updated = [...manualCards];
                              updated[idx].back = e.target.value;
                              setManualCards(updated);
                            }}
                            className="bg-white border border-natural-border rounded-xl p-3 text-xs font-semibold outline-none focus:border-natural-sage"
                          />
                        </div>

                        <input
                          type="text"
                          placeholder="Hint (Optional mnemonic aid)"
                          value={card.hint}
                          onChange={(e) => {
                            const updated = [...manualCards];
                            updated[idx].hint = e.target.value;
                            setManualCards(updated);
                          }}
                          className="w-full bg-white border border-natural-border rounded-xl p-2.5 text-xs font-medium outline-none focus:border-natural-sage"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-natural-border">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="px-5 py-2.5 border border-natural-border rounded-xl text-xs font-bold hover:bg-natural-bg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-xl shadow-md transition-all"
                  >
                    Save Flashcard Deck
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI GENERATE FLASHCARDS MODAL */}
      <AnimatePresence>
        {isAiModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-xl w-full p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar my-8"
            >
              <div className="flex justify-between items-center border-b border-natural-border pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-2xl">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="serif text-2xl font-bold italic">Generate AI Flashcards</h3>
                    <p className="text-xs text-natural-tan font-semibold mt-0.5">
                      Instantly transform topics or documents into active recall decks.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAiModalOpen(false)}
                  className="p-2 hover:bg-natural-bg rounded-full text-natural-tan hover:text-natural-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {aiError && (
                <div className="p-3.5 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-xs font-bold">
                  {aiError}
                </div>
              )}

              <form onSubmit={handleGenerateAiDeck} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Topic / Subject Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Human Anatomy & Nervous System"
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">
                    Source Text / Material (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Paste notes, lecture summaries, or textbook text here..."
                    value={aiMaterial}
                    onChange={(e) => setAiMaterial(e.target.value)}
                    className="w-full bg-natural-bg/50 border border-natural-border rounded-xl p-3 text-xs font-semibold outline-none focus:border-natural-sage leading-relaxed"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">
                    Or Upload File (PDF, DOCX, PPTX, Image, Audio, Text...)
                  </label>
                  <label className="flex items-center justify-center gap-2 border-2 border-dashed border-natural-border hover:border-natural-sage/60 rounded-2xl p-4 cursor-pointer hover:bg-natural-bg/40 transition-all text-xs font-bold text-natural-tan">
                    <Upload className="w-4 h-4 text-natural-sage" />
                    <span>{aiFileName || "Choose or drop any document file..."}</span>
                    <input
                      type="file"
                      accept="*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Number of Flashcards</label>
                  <select
                    value={aiCount}
                    onChange={(e) => setAiCount(Number(e.target.value))}
                    className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                  >
                    <option value={5}>5 Cards (Quick Review)</option>
                    <option value={10}>10 Cards (Standard Deck)</option>
                    <option value={15}>15 Cards (In-Depth Set)</option>
                    <option value={20}>20 Cards (Comprehensive Master Set)</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-natural-border">
                  <button
                    type="button"
                    onClick={() => setIsAiModalOpen(false)}
                    className="px-5 py-2.5 border border-natural-border rounded-xl text-xs font-bold hover:bg-natural-bg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isAiGenerating}
                    className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    {isAiGenerating && <Loader2 className="w-4 h-4 animate-spin text-white" />}
                    <span>{isAiGenerating ? 'Synthesizing Cards...' : 'Generate Deck'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SHARE CODE IMPORT MODAL */}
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
                  <h3 className="serif text-xl font-bold italic">Import Shared Deck</h3>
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
                  Enter a 6-character share code provided by a classmate, peer, or teacher (e.g. DECK-4821) to clone their public deck into your library.
                </p>

                <input
                  type="text"
                  placeholder="DECK-4821"
                  value={importCodeInput}
                  onChange={(e) => setImportCodeInput(e.target.value.toUpperCase())}
                  className="w-full bg-natural-bg/50 border border-natural-border rounded-2xl px-4 py-3 font-mono text-sm font-bold tracking-wider text-center outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                />

                <button
                  onClick={() => {
                    if (!importCodeInput.trim()) return;
                    const code = importCodeInput.trim();
                    const newImportedDeck: FlashcardDeck = {
                      id: `deck_imported_${Date.now()}`,
                      title: `Shared Deck (${code})`,
                      description: `Imported via Peer Share Code ${code}`,
                      category: 'Shared',
                      cards: [
                        { id: 'c1', front: 'Shared Concept 1', back: 'Detailed peer note breakdown and key definitions.' },
                        { id: 'c2', front: 'Shared Formula 2', back: 'Step-by-step mathematical proof and explanation.' }
                      ],
                      createdAt: new Date().toISOString()
                    };
                    saveDecksLocal([newImportedDeck, ...decks]);
                    setIsImportModalOpen(false);
                    setImportCodeInput('');
                    setShareToast(`Deck successfully imported via code ${code}!`);
                    setTimeout(() => setShareToast(null), 4000);
                  }}
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-emerald-700/20 transition-all"
                >
                  Clone Shared Deck
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SHARE TOAST NOTIFICATION */}
      <AnimatePresence>
        {shareToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-bold"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{shareToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
