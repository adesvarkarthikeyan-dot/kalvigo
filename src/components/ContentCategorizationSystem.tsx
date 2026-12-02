import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  Binary, 
  Globe, 
  Layers, 
  Lightbulb, 
  ShieldCheck, 
  Filter, 
  Sparkles, 
  X, 
  ArrowRight, 
  Check, 
  Copy, 
  Download, 
  BookMarked, 
  Plus, 
  Clock, 
  Tag, 
  GraduationCap, 
  ExternalLink,
  ChevronRight,
  FileText
} from 'lucide-react';
import { 
  AcademicCategory, 
  AcademicContentItem, 
  ACADEMIC_CATEGORIES, 
  INITIAL_CATEGORIZED_CONTENT,
  isJuniorOrSecondaryClass
} from '../lib/contentCategories';
import { useAuth } from '../lib/AuthContext';
import { cn } from '../lib/utils';

interface ContentCategorizationSystemProps {
  onNavigate?: (view: any) => void;
  defaultCategory?: string;
  initialSearchQuery?: string;
  onOpenInDualReader?: (item: AcademicContentItem) => void;
  onGenerateQuiz?: (item: AcademicContentItem) => void;
  onGenerateFlashcards?: (item: AcademicContentItem) => void;
}

export default function ContentCategorizationSystem({
  onNavigate,
  defaultCategory = 'All',
  initialSearchQuery = '',
  onOpenInDualReader,
  onGenerateQuiz,
  onGenerateFlashcards
}: ContentCategorizationSystemProps) {
  const { studentClass, isGuest, user } = useAuth();

  // Active Category filter
  const [activeCategory, setActiveCategory] = useState<string>(defaultCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>(studentClass || 'Class 6');
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('All');
  const [selectedFormatFilter, setSelectedFormatFilter] = useState<string>('All');

  // Custom User-added Categorized Content from storage
  const [customItems, setCustomItems] = useState<AcademicContentItem[]>(() => {
    try {
      const saved = localStorage.getItem('kalvigo_custom_categorized_content');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Selected item modal reader
  const [selectedItem, setSelectedItem] = useState<AcademicContentItem | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New item form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<AcademicCategory>('STEM & Mathematical Sciences');
  const [newSubject, setNewSubject] = useState('Science');
  const [newClassLevel, setNewClassLevel] = useState(studentClass || 'Class 6');
  const [newFormat, setNewFormat] = useState<AcademicContentItem['format']>('STEM Derivations');
  const [newSummary, setNewSummary] = useState('');
  const [newTopics, setNewTopics] = useState('');
  const [newContentBody, setNewContentBody] = useState('');

  // Combined content items
  const allItems = useMemo(() => {
    return [...customItems, ...INITIAL_CATEGORIZED_CONTENT];
  }, [customItems]);

  // Derive available subjects across all items
  const availableSubjects = useMemo(() => {
    const subjects = new Set<string>();
    allItems.forEach(i => subjects.add(i.subject));
    return ['All', ...Array.from(subjects).sort()];
  }, [allItems]);

  // Filtered Items based on Category + Search Query + Class + Subject + Format
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return allItems.filter(item => {
      // 1. Category Filter
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }

      // 2. Class Level Filter
      if (selectedClassFilter !== 'All') {
        if (item.classLevel !== 'All Classes' && item.classLevel !== selectedClassFilter) {
          if (selectedClassFilter === 'Higher Classes (Grade 11-12 & College)' && (item.classLevel === 'Class 11' || item.classLevel === 'Class 12' || item.classLevel.includes('Higher'))) {
            // keep
          } else {
            return false;
          }
        }
      }

      // 3. Subject Filter
      if (selectedSubjectFilter !== 'All' && item.subject !== selectedSubjectFilter) {
        return false;
      }

      // 4. Format Filter
      if (selectedFormatFilter !== 'All' && item.format !== selectedFormatFilter) {
        return false;
      }

      // 5. Search Query Filter across Title, Summary, Topics, ContentBody, Author
      if (q) {
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesSummary = item.summary.toLowerCase().includes(q);
        const matchesSubject = item.subject.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        const matchesTopics = item.topics.some(t => t.toLowerCase().includes(q));
        const matchesAuthor = item.authorOrSource.toLowerCase().includes(q);
        const matchesBody = item.contentBody ? item.contentBody.toLowerCase().includes(q) : false;

        return matchesTitle || matchesSummary || matchesSubject || matchesCategory || matchesTopics || matchesAuthor || matchesBody;
      }

      return true;
    });
  }, [allItems, activeCategory, searchQuery, selectedClassFilter, selectedSubjectFilter, selectedFormatFilter]);

  // Compute item count per category for badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allItems.length };
    ACADEMIC_CATEGORIES.forEach(cat => {
      counts[cat.id] = allItems.filter(i => i.category === cat.id).length;
    });
    return counts;
  }, [allItems]);

  // Handle creating custom categorized item
  const handleCreateCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;

    const parsedTopics = newTopics.split(',').map(t => t.trim()).filter(Boolean);
    const newItem: AcademicContentItem = {
      id: 'custom_cat_' + Date.now(),
      title: newTitle.trim(),
      category: newCategory,
      classLevel: newClassLevel,
      subject: newSubject.trim() || 'General',
      format: newFormat,
      summary: newSummary.trim(),
      topics: parsedTopics.length > 0 ? parsedTopics : ['Study Note', 'Active Review'],
      difficulty: isJuniorOrSecondaryClass(newClassLevel) ? 'Foundational' : 'Advanced Higher Studies',
      estimatedReadTime: '15 mins',
      authorOrSource: user?.displayName || 'Scholar Custom Contribution',
      language: 'English',
      downloadableOrExportable: true,
      coverGradient: 'from-slate-800 to-indigo-900',
      contentBody: newContentBody.trim() || `# ${newTitle.trim()}\n\n${newSummary.trim()}`
    };

    const updated = [newItem, ...customItems];
    setCustomItems(updated);
    localStorage.setItem('kalvigo_custom_categorized_content', JSON.stringify(updated));
    setIsCreateModalOpen(false);
    setNewTitle('');
    setNewSummary('');
    setNewTopics('');
    setNewContentBody('');
    setSelectedItem(newItem);
  };

  const handleCopyContent = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSaveToNotes = (item: AcademicContentItem) => {
    const existing = JSON.parse(localStorage.getItem('nexus_guest_notes') || localStorage.getItem('nova_guest_notes') || '[]');
    const newNote = {
      id: 'note_from_cat_' + Date.now(),
      title: item.title,
      content: item.contentBody || `# ${item.title}\n\n**Category:** ${item.category}\n**Grade:** ${item.classLevel}\n**Subject:** ${item.subject}\n\n${item.summary}`,
      summary: item.summary,
      pinned: true,
      category: item.category,
      createdAt: new Date().toISOString()
    };
    const updated = [newNote, ...existing];
    localStorage.setItem('nexus_guest_notes', JSON.stringify(updated));
    localStorage.setItem('nova_guest_notes', JSON.stringify(updated));
    alert(`Saved "${item.title}" to your Study Notes Hub!`);
  };

  return (
    <div className="space-y-6">
      {/* Category System Hero & Summary Header */}
      <div className="p-6 sm:p-8 bg-gradient-to-br from-white via-indigo-50/30 to-amber-50/30 border border-natural-border rounded-3xl shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 border border-indigo-200 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-indigo-600" />
                <span>Structured Academic Taxonomy</span>
              </span>
              <span className="text-[10px] text-natural-tan font-bold uppercase tracking-wider">
                {allItems.length} Curated Knowledge Artifacts
              </span>
            </div>
            <h2 className="serif text-3xl sm:text-4xl font-bold italic text-natural-text">
              Content Categorization System
            </h2>
            <p className="text-xs sm:text-sm text-natural-tan font-medium max-w-2xl">
              Explore syllabus-aligned knowledge across 6 distinct academic domains. Search by concept, derivation, active recall deck, or question bank.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>+ Add Categorized Resource</span>
            </button>
          </div>
        </div>

        {/* SEARCH BAR FOR CATEGORIZATION SYSTEM */}
        <div className="pt-2">
          <div className="relative group">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500 group-focus-within:text-indigo-600 transition-colors" />
            <input
              type="text"
              placeholder="Search across all categories (e.g. 'Calculus', 'Maxwell', 'Tamil Grammar', 'Aldol', 'Constitution', 'Past Papers')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-2 border-indigo-100 focus:border-indigo-500 rounded-2xl pl-12 pr-12 py-3.5 text-sm font-semibold text-natural-text placeholder:text-natural-tan/70 outline-none transition-all shadow-sm focus:ring-4 focus:ring-indigo-500/10"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-100 text-natural-tan hover:text-natural-text rounded-xl transition-all"
                title="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 6 DISTINCT CATEGORY SELECTOR CHIPS */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-natural-tan uppercase tracking-widest px-1">
          <span className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-indigo-600" />
            <span>Select Academic Category Domain</span>
          </span>
          <span>{filteredItems.length} matching resources</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
          {/* ALL CATEGORIES CHIP */}
          <button
            onClick={() => setActiveCategory('All')}
            className={cn(
              "p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between group",
              activeCategory === 'All'
                ? "bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-indigo-500/30"
                : "bg-white text-slate-700 border-natural-border hover:border-indigo-400 hover:bg-indigo-50/30"
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-base">✨</span>
              <span className={cn(
                "text-[10px] font-black px-1.5 py-0.5 rounded-full",
                activeCategory === 'All' ? "bg-indigo-500 text-white" : "bg-slate-100 text-slate-600"
              )}>
                {categoryCounts['All'] || 0}
              </span>
            </div>
            <span className="text-xs font-bold mt-2">All Categories</span>
          </button>

          {/* 6 SPECIFIC DISTINCT CATEGORIES */}
          {ACADEMIC_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between group",
                  isSelected
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-500/30"
                    : "bg-white text-slate-800 border-natural-border hover:border-indigo-400 hover:bg-indigo-50/30"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center text-xs",
                    isSelected ? "bg-white/20 text-white" : "bg-indigo-50 text-indigo-700"
                  )}>
                    {cat.id.includes('STEM') && <Binary className="w-3.5 h-3.5" />}
                    {cat.id.includes('Humanities') && <Globe className="w-3.5 h-3.5" />}
                    {cat.id.includes('Languages') && <BookOpen className="w-3.5 h-3.5" />}
                    {cat.id.includes('Active Recall') && <Layers className="w-3.5 h-3.5" />}
                    {cat.id.includes('Feynman') && <Lightbulb className="w-3.5 h-3.5" />}
                    {cat.id.includes('Exam') && <ShieldCheck className="w-3.5 h-3.5" />}
                  </div>
                  <span className={cn(
                    "text-[10px] font-black px-1.5 py-0.5 rounded-full",
                    isSelected ? "bg-white text-indigo-900" : "bg-slate-100 text-slate-600"
                  )}>
                    {count}
                  </span>
                </div>
                <span className="text-xs font-bold mt-2 line-clamp-1">{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECONDARY FILTER CONTROLS BAR: Class Level, Subject, Format */}
      <div className="flex flex-wrap items-center gap-3 bg-white p-3.5 border border-natural-border rounded-2xl shadow-xs">
        {/* Class Filter */}
        <div className="flex items-center gap-2">
          <GraduationCap className="w-3.5 h-3.5 text-natural-tan" />
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="bg-natural-bg/60 border border-natural-border rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="All">All Grade Levels</option>
            <option value="Higher Classes (Grade 11-12 & College)">Higher Classes (11-12 & College)</option>
            <option value="Class 12">Class 12</option>
            <option value="Class 11">Class 11</option>
            <option value="Class 10">Class 10</option>
            <option value="Class 9">Class 9</option>
            <option value="Class 8">Class 8</option>
            <option value="Class 7">Class 7</option>
            <option value="Class 6">Class 6</option>
          </select>
        </div>

        {/* Subject Filter */}
        <div className="flex items-center gap-2">
          <BookMarked className="w-3.5 h-3.5 text-natural-tan" />
          <select
            value={selectedSubjectFilter}
            onChange={(e) => setSelectedSubjectFilter(e.target.value)}
            className="bg-natural-bg/60 border border-natural-border rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-indigo-500 cursor-pointer"
          >
            {availableSubjects.map(sub => (
              <option key={sub} value={sub}>{sub === 'All' ? 'All Subjects' : sub}</option>
            ))}
          </select>
        </div>

        {/* Format Filter */}
        <div className="flex items-center gap-2">
          <FileText className="w-3.5 h-3.5 text-natural-tan" />
          <select
            value={selectedFormatFilter}
            onChange={(e) => setSelectedFormatFilter(e.target.value)}
            className="bg-natural-bg/60 border border-natural-border rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="All">All Resource Formats</option>
            <option value="STEM Derivations">STEM Derivations</option>
            <option value="Active Recall Grid">Active Recall Grid</option>
            <option value="Methodology Guide">Methodology Guide</option>
            <option value="Question Bank">Question Bank</option>
            <option value="Textbook & Chapters">Textbook & Chapters</option>
          </select>
        </div>

        {/* Reset Filters button */}
        {(activeCategory !== 'All' || selectedClassFilter !== 'All' || selectedSubjectFilter !== 'All' || selectedFormatFilter !== 'All' || searchQuery !== '') && (
          <button
            onClick={() => {
              setActiveCategory('All');
              setSelectedClassFilter('All');
              setSelectedSubjectFilter('All');
              setSelectedFormatFilter('All');
              setSearchQuery('');
            }}
            className="ml-auto text-xs font-bold text-indigo-600 hover:text-indigo-800 underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* CATEGORIZED ITEMS CARDS GRID */}
      {filteredItems.length === 0 ? (
        <div className="p-12 text-center bg-white border border-natural-border rounded-3xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="serif text-xl font-bold text-natural-text">No Matching Content Found</h3>
          <p className="text-xs text-natural-tan max-w-md mx-auto">
            Try adjusting your search terms, selecting "All Categories", or creating a custom resource in this category.
          </p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
              setSelectedClassFilter('All');
              setSelectedSubjectFilter('All');
              setSelectedFormatFilter('All');
            }}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const catMeta = ACADEMIC_CATEGORIES.find(c => c.id === item.category);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-white border border-natural-border hover:border-indigo-400 rounded-3xl transition-all shadow-xs hover:shadow-md flex flex-col justify-between group space-y-4"
              >
                <div className="space-y-3">
                  {/* Category Pill & Class Level */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border",
                      catMeta?.bgBadge || "bg-slate-100 text-slate-800 border-slate-200"
                    )}>
                      {catMeta?.shortLabel || item.category}
                    </span>

                    <span className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                      {item.classLevel}
                    </span>
                  </div>

                  {/* Title & Format */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-natural-tan flex items-center gap-1 mb-1">
                      <span>{item.subject}</span>
                      <span>•</span>
                      <span>{item.format}</span>
                    </span>
                    <h3 
                      onClick={() => setSelectedItem(item)}
                      className="text-base font-bold text-natural-text group-hover:text-indigo-600 transition-colors cursor-pointer leading-snug"
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-natural-tan line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Topics Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.topics.slice(0, 3).map((topic, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-0.5 bg-natural-bg text-natural-tan text-[10px] font-semibold rounded-md border border-natural-border/60"
                      >
                        #{topic}
                      </span>
                    ))}
                    {item.topics.length > 3 && (
                      <span className="text-[10px] text-natural-tan self-center">
                        +{item.topics.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-natural-border/60 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-natural-tan font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3 text-natural-tan" />
                    {item.estimatedReadTime}
                  </span>

                  <button
                    onClick={() => setSelectedItem(item)}
                    className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <span>Inspect & Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ITEM DETAIL INSPECTOR MODAL */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl border border-natural-border flex flex-col"
            >
              {/* Header */}
              <div className="p-6 bg-slate-900 text-white flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-indigo-500 text-white rounded-full text-[10px] font-black uppercase">
                      {selectedItem.category}
                    </span>
                    <span className="text-[11px] text-indigo-200 font-bold">
                      {selectedItem.classLevel} • {selectedItem.subject}
                    </span>
                  </div>
                  <h3 className="serif text-2xl font-bold italic text-amber-200">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs text-white/70">
                    Author / Source: {selectedItem.authorOrSource} • Read time: {selectedItem.estimatedReadTime}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 hover:bg-white/10 text-white/60 hover:text-white rounded-full transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content Body */}
              <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6 text-natural-text">
                {/* Summary Box */}
                <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-2xl text-xs text-slate-800 space-y-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-700 block">
                    Domain Overview & Synthesis
                  </span>
                  <p className="leading-relaxed font-medium">{selectedItem.summary}</p>
                </div>

                {/* Key Topic Badges */}
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-natural-tan block mb-2">
                    Core Conceptual Tags
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.topics.map((t, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-800 rounded-lg text-xs font-bold border border-slate-200">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Formatted Content Body */}
                {selectedItem.contentBody && (
                  <div className="p-5 bg-natural-bg/50 border border-natural-border rounded-2xl space-y-3 font-mono text-xs text-slate-900 whitespace-pre-wrap leading-relaxed">
                    {selectedItem.contentBody}
                  </div>
                )}
              </div>

              {/* Action Toolbar */}
              <div className="p-4 bg-natural-bg/70 border-t border-natural-border flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyContent(selectedItem.contentBody || selectedItem.summary)}
                    className="px-3.5 py-2 bg-white border border-natural-border hover:border-indigo-400 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
                    <span>{isCopied ? 'Copied Content' : 'Copy Text'}</span>
                  </button>

                  <button
                    onClick={() => handleSaveToNotes(selectedItem)}
                    className="px-3.5 py-2 bg-white border border-natural-border hover:border-emerald-500 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <BookMarked className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Save to Notes</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {!isJuniorOrSecondaryClass(studentClass) && (
                    <button
                      onClick={() => {
                        setSelectedItem(null);
                        onNavigate?.('dual-reader');
                      }}
                      className="px-4 py-2 bg-natural-sage hover:bg-natural-text text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <span>Open in Dual Reader</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CREATE NEW CATEGORIZED RESOURCE MODAL */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-natural-border p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-natural-border pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="serif text-xl font-bold italic text-slate-900">Add Categorized Resource</h3>
                    <p className="text-xs text-natural-tan">Assign to one of the 6 academic knowledge categories</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="p-1.5 text-natural-tan hover:text-slate-900 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateCustomItem} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Resource Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wave Optics: Huygens Principle & Double Slit Derivations"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Academic Category *</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as AcademicCategory)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      {ACADEMIC_CATEGORIES.map(c => (
                        <option key={c.id} value={c.id}>{c.id}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Grade Level *</label>
                    <select
                      value={newClassLevel}
                      onChange={(e) => setNewClassLevel(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      <option value="Higher Classes (Grade 11-12 & College)">Higher Classes (11-12 & College)</option>
                      <option value="Class 12">Class 12</option>
                      <option value="Class 11">Class 11</option>
                      <option value="Class 10">Class 10</option>
                      <option value="Class 9">Class 9</option>
                      <option value="Class 8">Class 8</option>
                      <option value="Class 7">Class 7</option>
                      <option value="Class 6">Class 6</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Physics, History, Tamil..."
                      value={newSubject}
                      onChange={(e) => setNewSubject(e.target.value)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Resource Format</label>
                    <select
                      value={newFormat}
                      onChange={(e) => setNewFormat(e.target.value as any)}
                      className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-indigo-500 cursor-pointer"
                    >
                      <option value="STEM Derivations">STEM Derivations</option>
                      <option value="Active Recall Grid">Active Recall Grid</option>
                      <option value="Methodology Guide">Methodology Guide</option>
                      <option value="Question Bank">Question Bank</option>
                      <option value="Textbook & Chapters">Textbook & Chapters</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Summary / Concept Overview *</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Brief 2-3 sentence overview of this knowledge item..."
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl p-3 text-xs font-medium outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Topic Tags (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Optics, Wavefront, Interference, Formulas"
                    value={newTopics}
                    onChange={(e) => setNewTopics(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Notes / Content (Markdown or plain text)</label>
                  <textarea
                    rows={4}
                    placeholder="Write detailed notes, derivations, or Cornell points here..."
                    value={newContentBody}
                    onChange={(e) => setNewContentBody(e.target.value)}
                    className="w-full bg-natural-bg border border-natural-border rounded-xl p-3 text-xs font-mono outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-natural-border">
                  <button
                    type="button"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-sm"
                  >
                    Save & Add to Taxonomy
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
