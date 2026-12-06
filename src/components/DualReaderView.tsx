import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Columns2, 
  BookOpen, 
  FileText, 
  Sparkles, 
  Copy, 
  Check, 
  ArrowRight, 
  RefreshCw, 
  Plus, 
  Download, 
  Scissors, 
  CheckCircle2,
  Maximize2,
  Split
} from 'lucide-react';
import { cn, safeFetchJSON } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';
import { initialTextbooks } from '../lib/textbookCatalogue';

export default function DualReaderView() {
  const { language } = useLanguage();
  
  // Left Pane (Source Material)
  const [selectedBookIndex, setSelectedBookIndex] = useState(0);
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
  const [customSourceText, setCustomSourceText] = useState('');
  const [sourceMode, setSourceMode] = useState<'textbook' | 'custom'>('textbook');
  
  // Right Pane (Student Working Notes)
  const [workingNotes, setWorkingNotes] = useState(() => {
    return localStorage.getItem('kalvigo_dual_notes') || `# Active Study & Cross-Reference Notes\n\n- Select or paste reference text on the left pane.\n- Use 'Clip Selected' or 'Synthesize' to distill key insights directly into this working scratchpad.\n`;
  });

  const [splitRatio, setSplitRatio] = useState<'50-50' | '60-40' | '40-60'>('50-50');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [synthesisError, setSynthesisError] = useState<string | null>(null);
  const [copiedStatus, setCopiedStatus] = useState(false);

  const currentBook = initialTextbooks[selectedBookIndex] || initialTextbooks[0];
  const currentChapter = currentBook?.chapters?.[selectedChapterIndex] || currentBook?.chapters?.[0];

  const sourceContent = sourceMode === 'textbook' 
    ? (currentChapter?.overview || currentChapter?.chapterTitle || '') + 
      '\n\n' + (currentChapter?.keyConcepts?.map(k => `• ${k}`).join('\n') || '') +
      '\n\n' + (currentChapter?.definitions?.map(d => `**${d.term}**: ${d.definition}`).join('\n\n') || '')
    : customSourceText;

  const handleSaveNotes = (newText: string) => {
    setWorkingNotes(newText);
    localStorage.setItem('kalvigo_dual_notes', newText);
  };

  const handleClipSelection = () => {
    const selection = window.getSelection()?.toString();
    if (selection && selection.trim()) {
      const clipped = `\n\n> **Excerpt [${sourceMode === 'textbook' ? currentChapter?.chapterTitle : 'Source'}]:**\n> ${selection.trim()}\n\n`;
      handleSaveNotes(workingNotes + clipped);
    }
  };

  const handleSynthesize = async (mode: 'synthesize' | 'compare' | 'extract-cues') => {
    if (!sourceContent.trim()) return;
    setIsSynthesizing(true);
    setSynthesisError(null);

    try {
      const data = await safeFetchJSON('/api/dual/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceText: sourceContent.slice(0, 4000),
          userNotes: workingNotes.slice(0, 3000),
          mode,
          targetLanguage: language.name
        })
      });

      if (data.synthesis) {
        const appended = `\n\n## 📝 AI Synthesis (${mode === 'compare' ? 'Cross-Check Audit' : 'Distilled Takeaway'})\n\n${data.synthesis}\n`;
        handleSaveNotes(workingNotes + appended);
      }
    } catch (e: any) {
      console.error(e);
      setSynthesisError(e?.message || "Failed to synthesize content. Please check your connection and try again.");
    } finally {
      setIsSynthesizing(false);
    }
  };

  const handleCopyNotes = () => {
    navigator.clipboard.writeText(workingNotes);
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="p-2 bg-emerald-500/10 text-emerald-800 rounded-xl">
              <Columns2 className="w-5 h-5" />
            </span>
            <h2 className="serif text-3xl font-bold tracking-tight text-natural-text">
              Dual-Pane Source & Note Cross-Referencing Viewer
            </h2>
          </div>
          <p className="text-xs text-natural-tan font-medium max-w-2xl leading-relaxed">
            Side-by-side active reading: Inspect primary textbooks, lecture slides, or syllabi on the left while articulating, clipping excerpts, and synthesizing working notes on the right.
          </p>
        </div>

        {/* Layout & Split Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-natural-bg p-1 rounded-xl border border-natural-border">
            <button
              type="button"
              onClick={() => setSplitRatio('50-50')}
              className={cn(
                "px-2.5 py-1 text-xs font-bold rounded-lg transition-all",
                splitRatio === '50-50' ? "bg-white text-natural-text shadow-2xs" : "text-natural-tan"
              )}
            >
              50 / 50
            </button>
            <button
              type="button"
              onClick={() => setSplitRatio('60-40')}
              className={cn(
                "px-2.5 py-1 text-xs font-bold rounded-lg transition-all",
                splitRatio === '60-40' ? "bg-white text-natural-text shadow-2xs" : "text-natural-tan"
              )}
            >
              60 / 40
            </button>
            <button
              type="button"
              onClick={() => setSplitRatio('40-60')}
              className={cn(
                "px-2.5 py-1 text-xs font-bold rounded-lg transition-all",
                splitRatio === '40-60' ? "bg-white text-natural-text shadow-2xs" : "text-natural-tan"
              )}
            >
              40 / 60
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyNotes}
            className="px-3.5 py-2 bg-white border border-natural-border hover:border-natural-sage text-natural-text rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {copiedStatus ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copiedStatus ? "Copied" : "Copy Notes"}</span>
          </button>
        </div>
      </div>

      {/* Dual Split Container */}
      <div className="grid grid-cols-12 gap-6 items-stretch min-h-[620px]">
        
        {/* Left Pane: Source Document */}
        <div className={cn(
          "bg-white rounded-3xl border border-natural-border p-6 shadow-sm flex flex-col space-y-4",
          splitRatio === '50-50' ? 'col-span-12 lg:col-span-6' : splitRatio === '60-40' ? 'col-span-12 lg:col-span-7' : 'col-span-12 lg:col-span-5'
        )}>
          {/* Source Header Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-natural-border pb-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan">
                Left Pane: Source Material
              </span>
              <div className="flex bg-natural-bg p-0.5 rounded-lg text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setSourceMode('textbook')}
                  className={cn(
                    "px-2 py-0.5 rounded-md transition-all",
                    sourceMode === 'textbook' ? "bg-white text-natural-text shadow-2xs" : "text-natural-tan"
                  )}
                >
                  Catalogue
                </button>
                <button
                  type="button"
                  onClick={() => setSourceMode('custom')}
                  className={cn(
                    "px-2 py-0.5 rounded-md transition-all",
                    sourceMode === 'custom' ? "bg-white text-natural-text shadow-2xs" : "text-natural-tan"
                  )}
                >
                  Custom
                </button>
              </div>
            </div>

            {sourceMode === 'textbook' && (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={selectedBookIndex}
                  onChange={(e) => {
                    setSelectedBookIndex(parseInt(e.target.value, 10));
                    setSelectedChapterIndex(0);
                  }}
                  className="text-xs bg-natural-bg/50 border border-natural-border rounded-lg px-2 py-1 font-semibold max-w-[160px] truncate"
                >
                  {initialTextbooks.map((b, i) => (
                    <option key={b.id} value={i}>{b.title}</option>
                  ))}
                </select>
                <select
                  value={selectedChapterIndex}
                  onChange={(e) => setSelectedChapterIndex(parseInt(e.target.value, 10))}
                  className="text-xs bg-natural-bg/50 border border-natural-border rounded-lg px-2 py-1 font-semibold max-w-[140px] truncate"
                >
                  {currentBook?.chapters?.map((ch, i) => (
                    <option key={ch.id} value={i}>{ch.chapterTitle}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Source Document Viewer / Editor */}
          <div className="flex-1 overflow-y-auto max-h-[500px] pr-2 space-y-4">
            {sourceMode === 'textbook' ? (
              <div className="space-y-4 select-text">
                <div className="p-3 bg-natural-bg/40 rounded-2xl border border-natural-border/60">
                  <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Chapter Overview</span>
                  <p className="text-xs text-natural-text/90 leading-relaxed mt-1">{currentChapter?.overview || 'No overview provided.'}</p>
                </div>

                {currentChapter?.keyConcepts && currentChapter.keyConcepts.length > 0 && (
                  <div className="p-4 bg-natural-bg/20 rounded-2xl border border-natural-border/50 space-y-1.5">
                    <h4 className="text-xs font-bold text-natural-text">Key Concepts</h4>
                    <ul className="text-xs text-natural-text space-y-1">
                      {currentChapter.keyConcepts.map((k, i) => (
                        <li key={i} className="leading-relaxed">• {k}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentChapter?.definitions && currentChapter.definitions.length > 0 && (
                  <div className="p-4 bg-natural-bg/20 rounded-2xl border border-natural-border/50 space-y-1.5">
                    <h4 className="text-xs font-bold text-natural-text">Core Definitions</h4>
                    <div className="space-y-2">
                      {currentChapter.definitions.map((d, i) => (
                        <div key={i} className="text-xs leading-relaxed">
                          <span className="font-bold text-natural-text">{d.term}:</span>{' '}
                          <span className="text-natural-text/90">{d.definition}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <textarea
                value={customSourceText}
                onChange={(e) => setCustomSourceText(e.target.value)}
                placeholder="Paste external reading material, research paper abstract, syllabus chapter, or lecture transcript here to study side-by-side..."
                className="w-full h-full min-h-[440px] p-4 bg-natural-bg/30 border border-natural-border rounded-2xl text-xs leading-relaxed focus:outline-none focus:border-natural-sage text-natural-text font-sans resize-none"
              />
            )}
          </div>

          {/* Quick Clip Trigger */}
          <div className="pt-2 border-t border-natural-border flex items-center justify-between">
            <span className="text-[10px] text-natural-tan">Tip: Highlight text in source and click Clip</span>
            <button
              type="button"
              onClick={handleClipSelection}
              className="px-3 py-1.5 bg-natural-bg hover:bg-natural-sage hover:text-white border border-natural-border text-natural-text text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Clip Selected to Notes</span>
            </button>
          </div>
        </div>

        {/* Right Pane: Student Working Notes */}
        <div className={cn(
          "bg-white rounded-3xl border border-natural-border p-6 shadow-sm flex flex-col space-y-4",
          splitRatio === '50-50' ? 'col-span-12 lg:col-span-6' : splitRatio === '60-40' ? 'col-span-12 lg:col-span-5' : 'col-span-12 lg:col-span-7'
        )}>
          {/* Working Notes Header Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-natural-border pb-3">
            <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-natural-sage" />
              Right Pane: Working Notes & Synthesis
            </span>

            {/* AI Synthesizer Buttons */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => handleSynthesize('synthesize')}
                disabled={isSynthesizing}
                className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-[11px] font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                {isSynthesizing ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3 text-amber-600" />}
                <span>Distill</span>
              </button>
              <button
                type="button"
                onClick={() => handleSynthesize('compare')}
                disabled={isSynthesizing}
                className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-900 text-[11px] font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <span>Cross-Check</span>
              </button>
            </div>
          </div>

          {synthesisError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
              {synthesisError}
            </div>
          )}

          {/* Editable Working Notes Canvas */}
          <textarea
            value={workingNotes}
            onChange={(e) => handleSaveNotes(e.target.value)}
            placeholder="Type your notes, paste excerpts, or use AI Distill to generate structured summaries..."
            className="w-full flex-1 min-h-[460px] p-4 bg-natural-bg/20 border border-natural-border rounded-2xl text-xs leading-relaxed focus:outline-none focus:border-natural-sage text-natural-text font-sans resize-none"
          />

          <div className="flex items-center justify-between text-[10px] text-natural-tan pt-1">
            <span>Auto-saved to local workspace</span>
            <span>{workingNotes.trim().split(/\s+/).filter(Boolean).length} words</span>
          </div>
        </div>
      </div>
    </div>
  );
}
