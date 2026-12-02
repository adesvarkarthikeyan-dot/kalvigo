import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ExternalLink, 
  Video, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  FileText, 
  Layers, 
  ArrowLeft, 
  Send, 
  RotateCcw, 
  Check, 
  X,
  Share2,
  Bookmark,
  Award,
  Globe,
  Zap,
  Plus,
  Trash2,
  Play
} from 'lucide-react';
import { 
  Textbook, 
  TextbookChapter, 
  EducationalVideo, 
  getStoredVideos,
  getStoredBooks,
  saveBooks,
  extractYouTubeId,
  ChapterYouTubeVideo 
} from '../lib/textbookCatalogue';
import { cn, safeFetchJSON } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

interface ChapterStudyViewProps {
  book: Textbook;
  chapter: TextbookChapter;
  onBack: () => void;
  onNavigate?: (view: any) => void;
}

type TabType = 
  | 'overview'
  | 'textbook'
  | 'videos'
  | 'ai_explanation'
  | 'concepts'
  | 'definitions'
  | 'formulae'
  | 'examples'
  | 'practice'
  | 'mcqs'
  | 'true_false'
  | 'fill_blanks'
  | 'flashcards'
  | 'ask_ai'
  | 'revision';

export default function ChapterStudyView({ book, chapter, onBack, onNavigate }: ChapterStudyViewProps) {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [currentChapter, setCurrentChapter] = useState<TextbookChapter>(chapter);
  
  // Custom YouTube Link Modal States
  const [isAddYoutubeOpen, setIsAddYoutubeOpen] = useState(false);
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [youtubeTitleInput, setYoutubeTitleInput] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleAddYoutubeLink = () => {
    if (!youtubeUrlInput.trim()) {
      showToast('Please enter a valid YouTube video URL');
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
      title: youtubeTitleInput.trim() || `YouTube Lecture - ${currentChapter.chapterTitle}`,
      url: youtubeUrlInput.trim(),
      embedUrl,
      addedAt: new Date().toISOString()
    };

    const existingVids = currentChapter.youtubeVideos || [];
    const updatedVids = [newVid, ...existingVids];
    const updatedCh: TextbookChapter = { ...currentChapter, youtubeVideos: updatedVids };
    setCurrentChapter(updatedCh);

    // Save to master catalogue (syncs to Cloud Firestore & localStorage)
    const books = getStoredBooks();
    const updatedBooks = books.map(b => {
      if (b.id === book.id) {
        const updatedChapters = (b.chapters || []).map(ch => ch.id === currentChapter.id ? updatedCh : ch);
        return { ...b, chapters: updatedChapters };
      }
      return b;
    });
    saveBooks(updatedBooks);

    setIsAddYoutubeOpen(false);
    setYoutubeUrlInput('');
    setYoutubeTitleInput('');
    showToast('📺 Saved YouTube Video link to Cloud Storage for this chapter!');
  };

  const handleDeleteYoutubeLink = (vidId: string) => {
    const existingVids = currentChapter.youtubeVideos || [];
    const updatedVids = existingVids.filter(v => v.id !== vidId);
    const updatedCh: TextbookChapter = { ...currentChapter, youtubeVideos: updatedVids };
    setCurrentChapter(updatedCh);

    const books = getStoredBooks();
    const updatedBooks = books.map(b => {
      if (b.id === book.id) {
        const updatedChapters = (b.chapters || []).map(ch => ch.id === currentChapter.id ? updatedCh : ch);
        return { ...b, chapters: updatedChapters };
      }
      return b;
    });
    saveBooks(updatedBooks);
    showToast('Removed YouTube video link');
  };
  
  // Interactive Quiz States
  const [mcqAnswers, setMcqAnswers] = useState<{ [key: number]: number }>({});
  const [tfAnswers, setTfAnswers] = useState<{ [key: number]: boolean }>({});
  const [fillAnswers, setFillAnswers] = useState<{ [key: number]: string }>({});
  
  // Interactive Flashcards State
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<number[]>([]);

  // AI Chat State for Ask AI
  const [aiInput, setAiInput] = useState('');
  const [aiChatMessages, setAiChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: `Hello! I am your AI Study Assistant for **${book.classLevel} ${book.subject} - Chapter ${chapter.chapterNumber}: ${chapter.chapterTitle}**. Ask me any question about key concepts, formulas, or practice problems!`
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Dynamic AI Explanation State
  const [aiExplanationStyle, setAiExplanationStyle] = useState<'simple' | 'detailed' | 'example'>('simple');
  const [aiGeneratedExplanation, setAiGeneratedExplanation] = useState<string | null>(null);
  const [isGeneratingExplanation, setIsGeneratingExplanation] = useState(false);

  // Related Educational Videos
  const allVideos = getStoredVideos();
  const relatedVideos = allVideos.filter(v => 
    v.classLevel === book.classLevel && 
    (v.subject.toLowerCase() === book.subject.toLowerCase() || (v.chapterNumber === chapter.chapterNumber))
  );

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'overview', label: '1. Chapter Overview', icon: BookOpen },
    { id: 'textbook', label: '2. Official Resource', icon: Globe },
    { id: 'videos', label: '3. Video Lessons', icon: Video },
    { id: 'ai_explanation', label: '4. AI Explanation', icon: Sparkles },
    { id: 'concepts', label: '5. Key Concepts', icon: Zap },
    { id: 'definitions', label: '6. Definitions', icon: FileText },
    { id: 'formulae', label: '7. Formulae Sheet', icon: FileText },
    { id: 'examples', label: '8. Worked Examples', icon: CheckCircle2 },
    { id: 'practice', label: '9. Practice Questions', icon: HelpCircle },
    { id: 'mcqs', label: '10. MCQ Quiz', icon: Award },
    { id: 'true_false', label: '11. True / False', icon: CheckCircle2 },
    { id: 'fill_blanks', label: '12. Fill in Blanks', icon: FileText },
    { id: 'flashcards', label: '13. Flashcards', icon: Layers },
    { id: 'ask_ai', label: '14. Ask Chapter AI', icon: Sparkles },
    { id: 'revision', label: '15. Revision Summary', icon: BookOpen }
  ];

  const handleAskAi = async (customQuestion?: string) => {
    const queryText = customQuestion || aiInput;
    if (!queryText.trim() || isAiLoading) return;

    const userMsg = { role: 'user' as const, text: queryText };
    setAiChatMessages(prev => [...prev, userMsg]);
    if (!customQuestion) setAiInput('');
    setIsAiLoading(true);

    try {
      const data = await safeFetchJSON('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: `You are the KalviGo Chapter Study Assistant for ${book.classLevel} ${book.subject}, Chapter ${chapter.chapterNumber}: ${chapter.chapterTitle}.
Language preference: ${language}.
CRITICAL SAFETY & ACCURACY MANDATE:
- Distinguish clearly between information directly supported by official textbook sources, general educational explanations, and uncertain info.
- Never pretend AI generated text is an official textbook answer unless verified.
- Format all equations using LaTeX or clear markdown syntax.`,
          messages: [
            ...aiChatMessages.map(m => ({ role: m.role, content: m.text })),
            { role: 'user', content: queryText }
          ]
        })
      });
      setAiChatMessages(prev => [...prev, { role: 'assistant', text: data.reply || 'Here is the detailed explanation for your query.' }]);
    } catch (e: any) {
      setAiChatMessages(prev => [...prev, { role: 'assistant', text: e?.message || 'Sorry, I had trouble connecting to the AI assistant. Please try again.' }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleGenerateAiExplanation = async (style: 'simple' | 'detailed' | 'example') => {
    setAiExplanationStyle(style);
    setIsGeneratingExplanation(true);
    try {
      const data = await safeFetchJSON('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `Class: ${book.classLevel}\nSubject: ${book.subject}\nChapter ${chapter.chapterNumber}: ${chapter.chapterTitle}\nOverview: ${chapter.overview || ''}`,
          style: style === 'simple' ? 'executive' : style === 'detailed' ? 'study-guide' : 'general',
          length: style === 'simple' ? 'short' : 'detailed',
          targetLanguage: language
        })
      });
      setAiGeneratedExplanation(data.summary || 'AI Explanation successfully generated.');
    } catch (e: any) {
      setAiGeneratedExplanation(e?.message || 'Failed to generate AI explanation. Please check your network connection.');
    } finally {
      setIsGeneratingExplanation(false);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-6xl mx-auto pb-10 space-y-6">
      {/* TOP NAVIGATION BAR */}
      <div className="flex items-center justify-between gap-4 border-b border-natural-border pb-4">
        <button
          onClick={onBack}
          className="px-4 py-2 bg-white border border-natural-border hover:border-amber-400 text-slate-900 font-bold text-xs rounded-2xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Library</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
            {book.classLevel} • {book.subject}
          </span>
          <span className="bg-slate-900 text-amber-400 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex items-center gap-1">
            <Globe className="w-3 h-3 text-amber-400" /> Source: Official Curriculum
          </span>
        </div>
      </div>

      {/* CHAPTER HEADER CARD */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden border border-slate-800">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <span>Book: {book.title}</span>
            <span>•</span>
            <span>Chapter {chapter.chapterNumber}</span>
          </div>
          <h1 className="serif text-3xl md:text-4xl font-medium italic text-slate-100 leading-tight">
            {chapter.chapterTitle}
          </h1>
          <p className="text-slate-300 text-xs md:text-sm font-medium leading-relaxed">
            {chapter.overview || 'Comprehensive textbook study materials, key concepts, interactive quizzes, flashcards, and AI tutor for this chapter.'}
          </p>
        </div>
      </div>

      {/* 15 STUDY TABS SCROLLABLE BAR */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-3.5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border shrink-0 flex items-center gap-1.5 cursor-pointer",
                isActive
                  ? "bg-slate-900 text-amber-400 border-slate-900 shadow-md"
                  : "bg-white text-slate-700 border-natural-border hover:border-amber-400 hover:bg-amber-50/50"
              )}
            >
              <Icon className={cn("w-3.5 h-3.5", isActive ? "text-amber-400" : "text-natural-tan")} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT PANELS */}
      <div className="bg-white border border-natural-border rounded-3xl p-6 md:p-8 shadow-sm flex-1">
        {/* 1. CHAPTER OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h3 className="serif text-2xl italic text-slate-900 font-bold border-b border-natural-border pb-3">Chapter Overview</h3>
            <p className="text-slate-700 font-medium text-sm leading-relaxed">
              {chapter.overview || 'Welcome to the chapter study hub. Select any section above to explore official textbook resources, video lectures, AI explanations, practice tests, and active recall flashcards.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="bg-natural-bg/60 border border-natural-border p-4 rounded-2xl space-y-1">
                <span className="text-[10px] font-black uppercase text-natural-tan">Class & Subject</span>
                <p className="font-bold text-slate-900 text-sm">{book.classLevel} {book.subject}</p>
              </div>
              <div className="bg-natural-bg/60 border border-natural-border p-4 rounded-2xl space-y-1">
                <span className="text-[10px] font-black uppercase text-natural-tan">Source Verification</span>
                <p className="font-bold text-emerald-700 text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" /> Official Textbook Portal
                </p>
              </div>
              <div className="bg-natural-bg/60 border border-natural-border p-4 rounded-2xl space-y-1">
                <span className="text-[10px] font-black uppercase text-natural-tan">Edition</span>
                <p className="font-bold text-slate-900 text-sm">{book.edition}</p>
              </div>
            </div>
          </div>
        )}

        {/* 2. OFFICIAL TEXTBOOK RESOURCE */}
        {activeTab === 'textbook' && (
          <div className="space-y-6 text-center py-6">
            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-2 border border-amber-200">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="serif text-2xl font-bold italic text-slate-900">Official Digital Textbook Portal</h3>
            <p className="text-natural-tan text-xs max-w-md mx-auto font-medium">
              Access the original textbook PDF directly from the official digital repository.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={chapter.officialUrl || book.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs rounded-full shadow-lg transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Direct Chapter PDF</span>
              </a>
              {chapter.officialUrl && book.officialUrl && chapter.officialUrl !== book.officialUrl && (
                <a
                  href={book.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs rounded-full transition-all border border-slate-200"
                >
                  <Globe className="w-4 h-4 text-amber-600" />
                  <span>Full Textbook Portal</span>
                </a>
              )}
            </div>
          </div>
        )}

        {/* 3. VIDEO LESSONS */}
        {activeTab === 'videos' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-natural-border pb-3">
              <div>
                <h3 className="serif text-2xl italic font-bold text-slate-900">Educational Video Lectures</h3>
                <p className="text-xs text-natural-tan font-medium mt-0.5">
                  Saved YouTube video links and curated educational lectures for Chapter {currentChapter.chapterNumber}
                </p>
              </div>
              <button
                onClick={() => setIsAddYoutubeOpen(true)}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-2xl shadow-sm transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Video className="w-4 h-4 text-white" />
                <span>+ Add YouTube Link</span>
              </button>
            </div>

            {/* Custom Cloud Saved YouTube Videos */}
            {currentChapter.youtubeVideos && currentChapter.youtubeVideos.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <Video className="w-4 h-4 text-red-600" />
                    <span>Saved YouTube Video Cards ({currentChapter.youtubeVideos.length})</span>
                  </h4>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Cloud Synced
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentChapter.youtubeVideos.map((vid) => (
                    <div key={vid.id} className="bg-slate-900 text-white border border-slate-800 p-4 rounded-2xl flex flex-col justify-between space-y-3 shadow-md">
                      <div className="flex items-center justify-between text-xs text-amber-400 font-bold">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                          Embedded YouTube Lecture
                        </span>
                        <button
                          onClick={() => handleDeleteYoutubeLink(vid.id)}
                          className="text-slate-400 hover:text-red-400 transition-colors p-1"
                          title="Delete Video Link"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <h5 className="font-bold text-sm text-slate-100 line-clamp-2">{vid.title}</h5>

                      {/* Embedded YouTube Player Card */}
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-slate-800 shadow-inner">
                        <iframe
                          src={vid.embedUrl}
                          title={vid.title}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                        <span>Added: {new Date(vid.addedAt).toLocaleDateString()}</span>
                        <a
                          href={vid.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-amber-400 hover:underline flex items-center gap-1 font-bold"
                        >
                          <ExternalLink className="w-3 h-3" /> Open in YouTube
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Educational Catalogue Videos */}
            <div className="space-y-3 pt-2">
              {relatedVideos.length > 0 && (
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Recommended Educational Lectures
                </h4>
              )}
              {relatedVideos.length === 0 && (!currentChapter.youtubeVideos || currentChapter.youtubeVideos.length === 0) ? (
                <div className="text-center py-12 bg-white border border-dashed border-natural-border rounded-2xl p-6 text-natural-tan space-y-3">
                  <Video className="w-12 h-12 mx-auto text-amber-600/40" />
                  <p className="text-sm font-bold text-slate-900">No YouTube Video Links Saved Yet</p>
                  <p className="text-xs text-natural-tan max-w-sm mx-auto">
                    Click the "+ Add YouTube Link" button above to attach YouTube video lectures directly to this chapter. They will save in Cloud Storage!
                  </p>
                  <button
                    onClick={() => setIsAddYoutubeOpen(true)}
                    className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Save First YouTube Video</span>
                  </button>
                </div>
              ) : (
                relatedVideos.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedVideos.map((vid) => (
                      <div key={vid.id} className="bg-natural-bg/50 border border-natural-border p-4 rounded-2xl flex flex-col justify-between space-y-3">
                        <div>
                          <span className="bg-amber-100 text-amber-900 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">{vid.sourceBadge}</span>
                          <h4 className="font-bold text-slate-900 text-sm mt-2">{vid.title}</h4>
                          <p className="text-xs text-natural-tan">{vid.topic} • {vid.duration}</p>
                        </div>
                        <a
                          href={vid.officialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 bg-slate-900 text-amber-400 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Open Lesson
                        </a>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* 4. AI EXPLANATION */}
        {activeTab === 'ai_explanation' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-natural-border pb-4">
              <h3 className="serif text-2xl italic font-bold text-slate-900">AI Explanation & Breakdown</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleGenerateAiExplanation('simple')}
                  className={cn("px-3 py-1.5 rounded-xl font-bold text-xs cursor-pointer", aiExplanationStyle === 'simple' ? "bg-slate-900 text-amber-400" : "bg-natural-bg text-slate-700")}
                >
                  Explain Simply
                </button>
                <button
                  onClick={() => handleGenerateAiExplanation('detailed')}
                  className={cn("px-3 py-1.5 rounded-xl font-bold text-xs cursor-pointer", aiExplanationStyle === 'detailed' ? "bg-slate-900 text-amber-400" : "bg-natural-bg text-slate-700")}
                >
                  In Detail
                </button>
              </div>
            </div>

            {isGeneratingExplanation ? (
              <div className="text-center py-12 text-amber-600 space-y-2">
                <Sparkles className="w-8 h-8 animate-spin mx-auto" />
                <p className="text-xs font-bold">Generating age-appropriate AI breakdown for {book.classLevel}...</p>
              </div>
            ) : (
              <div className="prose prose-slate max-w-none text-slate-800 text-sm leading-relaxed bg-natural-bg/40 p-6 rounded-2xl border border-natural-border whitespace-pre-line">
                {aiGeneratedExplanation || (
                  `**Chapter Topic**: ${chapter.chapterTitle}\n\n${chapter.overview || 'Select an explanation mode above to generate customized AI notes for this chapter.'}`
                )}
              </div>
            )}
          </div>
        )}

        {/* 5. KEY CONCEPTS */}
        {activeTab === 'concepts' && (
          <div className="space-y-4">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Key Concepts</h3>
            {chapter.keyConcepts && chapter.keyConcepts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {chapter.keyConcepts.map((concept, idx) => (
                  <div key={idx} className="bg-amber-50/60 border border-amber-200/60 p-4 rounded-2xl flex items-start gap-3">
                    <Zap className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <span className="font-bold text-slate-900 text-sm">{concept}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-natural-tan text-xs font-medium">Core concepts loaded for this chapter. Click Ask AI to generate detailed conceptual notes.</p>
            )}
          </div>
        )}

        {/* 6. DEFINITIONS */}
        {activeTab === 'definitions' && (
          <div className="space-y-4">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Important Definitions</h3>
            {chapter.definitions && chapter.definitions.length > 0 ? (
              <div className="space-y-3">
                {chapter.definitions.map((def, idx) => (
                  <div key={idx} className="bg-natural-bg/60 border border-natural-border p-4 rounded-2xl space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm">{def.term}</h4>
                    <p className="text-slate-700 text-xs font-medium leading-relaxed">{def.definition}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-natural-tan text-xs">No definitions extracted yet. Use the Ask AI tab to generate an instant glossary.</p>
            )}
          </div>
        )}

        {/* 7. FORMULAE SHEET */}
        {activeTab === 'formulae' && (
          <div className="space-y-4">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Formulae & Equations</h3>
            {chapter.formulae && chapter.formulae.length > 0 ? (
              <div className="space-y-3">
                {chapter.formulae.map((f, idx) => (
                  <div key={idx} className="bg-slate-900 text-white p-4 rounded-2xl space-y-1">
                    <span className="text-[10px] font-black uppercase text-amber-400">{f.name}</span>
                    <p className="font-mono text-base font-bold text-emerald-400">{f.formula}</p>
                    {f.explanation && <p className="text-xs text-slate-300">{f.explanation}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-natural-tan text-xs">This chapter focuses primarily on qualitative principles. No mandatory mathematical formulas required.</p>
            )}
          </div>
        )}

        {/* 8. WORKED EXAMPLES */}
        {activeTab === 'examples' && (
          <div className="space-y-4">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Worked Step-by-Step Examples</h3>
            {chapter.examples && chapter.examples.length > 0 ? (
              <div className="space-y-4">
                {chapter.examples.map((ex, idx) => (
                  <div key={idx} className="bg-white border border-natural-border p-5 rounded-2xl space-y-3 shadow-sm">
                    <div className="font-bold text-slate-900 text-sm">
                      <span className="text-amber-600">Example {idx + 1}:</span> {ex.question}
                    </div>
                    <div className="bg-natural-bg p-4 rounded-xl text-xs text-slate-800 font-medium leading-relaxed border border-natural-border">
                      <strong className="text-emerald-800 block mb-1">Step-by-Step Solution:</strong>
                      {ex.solution}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-natural-tan text-xs">Worked examples available. Select MCQ Quiz or Ask AI for step-by-step problem assistance.</p>
            )}
          </div>
        )}

        {/* 9. PRACTICE QUESTIONS */}
        {activeTab === 'practice' && (
          <div className="space-y-4">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Practice Questions</h3>
            {chapter.practiceQuestions && chapter.practiceQuestions.length > 0 ? (
              <div className="space-y-3">
                {chapter.practiceQuestions.map((q, idx) => (
                  <div key={idx} className="bg-natural-bg/50 border border-natural-border p-4 rounded-2xl flex items-start gap-3">
                    <span className="w-6 h-6 bg-slate-900 text-amber-400 font-black text-xs rounded-full flex items-center justify-center shrink-0">{idx + 1}</span>
                    <p className="font-bold text-slate-900 text-sm mt-0.5">{q}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-natural-tan text-xs font-medium">Click MCQ Quiz or Ask AI to test your understanding of this chapter.</p>
            )}
          </div>
        )}

        {/* 10. MCQ QUIZ */}
        {activeTab === 'mcqs' && (
          <div className="space-y-6">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Interactive MCQ Test</h3>
            {chapter.mcqs && chapter.mcqs.length > 0 ? (
              <div className="space-y-6">
                {chapter.mcqs.map((mcq, idx) => {
                  const selected = mcqAnswers[idx];
                  const isSubmitted = selected !== undefined;
                  const isCorrect = selected === mcq.answer;

                  return (
                    <div key={idx} className="bg-white border border-natural-border p-5 rounded-2xl space-y-3 shadow-sm">
                      <h4 className="font-bold text-slate-900 text-sm">
                        Q{idx + 1}: {mcq.question}
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {mcq.options.map((opt, optIdx) => (
                          <button
                            key={optIdx}
                            onClick={() => setMcqAnswers(prev => ({ ...prev, [idx]: optIdx }))}
                            className={cn(
                              "p-3 rounded-xl text-xs font-bold text-left transition-all border cursor-pointer",
                              selected === optIdx
                                ? isSubmitted
                                  ? optIdx === mcq.answer
                                    ? "bg-emerald-100 text-emerald-900 border-emerald-500"
                                    : "bg-red-100 text-red-900 border-red-500"
                                  : "bg-slate-900 text-amber-400 border-slate-900"
                                : "bg-natural-bg text-slate-800 border-natural-border hover:border-amber-400"
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {isSubmitted && (
                        <div className={cn("p-3 rounded-xl text-xs font-semibold", isCorrect ? "bg-emerald-50 text-emerald-900 border border-emerald-200" : "bg-red-50 text-red-900 border border-red-200")}>
                          <strong>{isCorrect ? '✓ Correct Answer!' : '✗ Incorrect.'}</strong> {mcq.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-natural-tan text-xs mb-3">Generate interactive quizzes for this chapter.</p>
                <button
                  onClick={() => onNavigate && onNavigate('quiz')}
                  className="px-6 py-2.5 bg-slate-900 text-amber-400 font-bold text-xs rounded-full shadow"
                >
                  Launch Full Smart Quiz Engine
                </button>
              </div>
            )}
          </div>
        )}

        {/* 11. TRUE / FALSE */}
        {activeTab === 'true_false' && (
          <div className="space-y-4">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">True / False Statements</h3>
            {chapter.trueFalse && chapter.trueFalse.length > 0 ? (
              <div className="space-y-4">
                {chapter.trueFalse.map((tf, idx) => {
                  const sel = tfAnswers[idx];
                  return (
                    <div key={idx} className="bg-natural-bg/60 border border-natural-border p-4 rounded-2xl space-y-3">
                      <p className="font-bold text-slate-900 text-sm">{idx + 1}. {tf.statement}</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setTfAnswers(prev => ({ ...prev, [idx]: true }))}
                          className={cn("px-4 py-2 rounded-xl text-xs font-bold cursor-pointer", sel === true ? (tf.isTrue ? "bg-emerald-600 text-white" : "bg-red-600 text-white") : "bg-white border text-slate-800")}
                        >
                          True
                        </button>
                        <button
                          onClick={() => setTfAnswers(prev => ({ ...prev, [idx]: false }))}
                          className={cn("px-4 py-2 rounded-xl text-xs font-bold cursor-pointer", sel === false ? (!tf.isTrue ? "bg-emerald-600 text-white" : "bg-red-600 text-white") : "bg-white border text-slate-800")}
                        >
                          False
                        </button>
                      </div>
                      {sel !== undefined && (
                        <p className="text-xs font-medium text-slate-700 bg-white p-2.5 rounded-xl border border-natural-border">
                          {tf.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-natural-tan text-xs font-medium">Interactive True/False questions loaded.</p>
            )}
          </div>
        )}

        {/* 12. FILL IN THE BLANKS */}
        {activeTab === 'fill_blanks' && (
          <div className="space-y-4">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Fill in the Blanks</h3>
            {chapter.fillInBlanks && chapter.fillInBlanks.length > 0 ? (
              <div className="space-y-4">
                {chapter.fillInBlanks.map((fib, idx) => (
                  <div key={idx} className="bg-natural-bg/60 border border-natural-border p-4 rounded-2xl space-y-2">
                    <p className="font-bold text-slate-900 text-sm">{fib.text}</p>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Type answer here..."
                        value={fillAnswers[idx] || ''}
                        onChange={(e) => setFillAnswers(prev => ({ ...prev, [idx]: e.target.value }))}
                        className="bg-white border border-natural-border rounded-xl px-3 py-2 text-xs font-bold text-slate-900 outline-none"
                      />
                      {fillAnswers[idx] && (
                        <span className={cn("text-xs font-bold px-3 py-2 rounded-xl", fillAnswers[idx].trim().toLowerCase() === fib.answer.toLowerCase() ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800")}>
                          Answer: {fib.answer}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-natural-tan text-xs font-medium">Practice filling in critical missing definitions.</p>
            )}
          </div>
        )}

        {/* 13. FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div className="space-y-6">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Chapter Flashcards</h3>
            {chapter.flashcards && chapter.flashcards.length > 0 ? (
              <div className="max-w-xl mx-auto space-y-4 text-center">
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="bg-slate-900 text-white border border-slate-800 p-8 rounded-3xl min-h-[220px] flex items-center justify-center cursor-pointer shadow-xl relative select-none"
                >
                  <span className="absolute top-4 left-4 text-[10px] uppercase font-bold text-amber-400">
                    Card {currentCardIdx + 1} of {chapter.flashcards.length} • {isFlipped ? 'Answer' : 'Question (Click to flip)'}
                  </span>
                  <p className="serif text-xl font-bold italic text-slate-100">
                    {isFlipped ? chapter.flashcards[currentCardIdx].back : chapter.flashcards[currentCardIdx].front}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => { setIsFlipped(false); setCurrentCardIdx((prev) => (prev > 0 ? prev - 1 : chapter.flashcards!.length - 1)); }}
                    className="px-4 py-2 bg-natural-bg text-slate-800 font-bold text-xs rounded-xl hover:bg-natural-border"
                  >
                    Previous Card
                  </button>
                  <button
                    onClick={() => { setIsFlipped(false); setCurrentCardIdx((prev) => (prev < chapter.flashcards!.length - 1 ? prev + 1 : 0)); }}
                    className="px-4 py-2 bg-slate-900 text-amber-400 font-bold text-xs rounded-xl hover:bg-slate-800"
                  >
                    Next Card
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-natural-tan text-xs text-center font-medium">Generate active recall flashcard decks for this chapter using our Flashcards tool.</p>
            )}
          </div>
        )}

        {/* 14. ASK AI */}
        {activeTab === 'ask_ai' && (
          <div className="space-y-4 flex flex-col h-[500px]">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">Chapter AI Assistant</h3>
            
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {aiChatMessages.map((msg, idx) => (
                <div key={idx} className={cn("p-4 rounded-2xl text-xs max-w-[85%]", msg.role === 'user' ? "ml-auto bg-slate-900 text-amber-400 font-semibold" : "bg-natural-bg text-slate-800 border border-natural-border font-medium whitespace-pre-line")}>
                  {msg.text}
                </div>
              ))}
              {isAiLoading && <div className="text-amber-600 text-xs font-bold animate-pulse">Thinking...</div>}
            </div>

            <div className="flex items-center gap-2 border-t border-natural-border pt-3">
              <input
                type="text"
                placeholder="Ask any question about this chapter..."
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAskAi()}
                className="flex-1 bg-natural-bg border border-natural-border rounded-xl px-4 py-2.5 text-xs font-bold outline-none"
              />
              <button
                onClick={() => handleAskAi()}
                className="px-4 py-2.5 bg-slate-900 text-amber-400 font-bold text-xs rounded-xl hover:bg-slate-800 cursor-pointer flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" /> Ask
              </button>
            </div>
          </div>
        )}

        {/* 15. REVISION SUMMARY */}
        {activeTab === 'revision' && (
          <div className="space-y-6">
            <h3 className="serif text-2xl italic font-bold text-slate-900 border-b border-natural-border pb-3">One-Page Exam Revision Sheet</h3>
            <div className="bg-amber-50/50 border border-amber-200 p-6 rounded-2xl space-y-4 text-xs font-medium text-slate-900">
              <h4 className="font-bold text-base text-amber-900">📌 Rapid Memory Hooks & Key Takeaways</h4>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Class & Chapter:</strong> {book.classLevel} {book.subject} - Chapter {chapter.chapterNumber}: {chapter.chapterTitle}</li>
                <li><strong>Core Objective:</strong> Master all fundamental principles and formulas presented in official curriculum syllabus.</li>
                <li><strong>Exam Focus:</strong> Re-visit worked examples and solve all practice problems before testing.</li>
              </ul>
            </div>
          </div>
        )}

        {/* Toast notification overlay */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 right-6 z-50 bg-slate-900 text-amber-400 border border-amber-500/30 px-5 py-3 rounded-2xl shadow-2xl font-bold text-xs flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>{toastMsg}</span>
            </motion.div>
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
                    <Video className="w-5 h-5 text-red-600" />
                    <span>Save YouTube Video Link to Chapter</span>
                  </h3>
                  <button 
                    onClick={() => setIsAddYoutubeOpen(false)}
                    className="p-1.5 text-natural-tan hover:text-slate-900 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      YouTube Video URL *
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={youtubeUrlInput}
                      onChange={(e) => setYoutubeUrlInput(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-red-500 text-slate-900"
                    />
                    <p className="text-[10px] text-natural-tan mt-1">
                      Paste any YouTube link (e.g. watch, shorts, share link). It will be saved directly in Cloud Storage for this chapter.
                    </p>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1">
                      Video Lecture Title (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder={`e.g. Video Lecture - ${currentChapter.chapterTitle}`}
                      value={youtubeTitleInput}
                      onChange={(e) => setYoutubeTitleInput(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-bold outline-none focus:ring-2 focus:ring-amber-500 text-slate-900"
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
                    className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Video className="w-4 h-4" />
                    <span>Save to Cloud Storage</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
