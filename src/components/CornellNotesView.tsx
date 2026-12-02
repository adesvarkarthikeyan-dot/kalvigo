import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  FileText, 
  Eye, 
  EyeOff, 
  Download, 
  Printer, 
  Plus, 
  Trash2, 
  Save, 
  RotateCcw, 
  Sparkles, 
  Copy, 
  Check, 
  FileCode,
  FolderOpen,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

interface CornellRow {
  id: string;
  cue: string;
  note: string;
}

interface CornellDocument {
  id: string;
  title: string;
  course: string;
  date: string;
  essentialQuestion: string;
  rows: CornellRow[];
  summary: string;
  updatedAt: string;
}

const TEMPLATE_DOCUMENTS: CornellDocument[] = [
  {
    id: 'cornell-temp-1',
    title: 'Cellular Respiration & ATP Synthesis',
    course: 'Molecular Biology 101',
    date: new Date().toISOString().split('T')[0],
    essentialQuestion: 'How is glucose catabolized to produce cellular energy in the form of ATP?',
    rows: [
      {
        id: 'r1',
        cue: 'What is Glycolysis and where does it occur?',
        note: 'Anaerobic breakdown of 1 glucose (6C) into 2 pyruvate (3C) molecules in the cytoplasm. Yields net 2 ATP and 2 NADH.'
      },
      {
        id: 'r2',
        cue: 'Citric Acid Cycle (Krebs) inputs & outputs?',
        note: 'Occurs in mitochondrial matrix. Acetyl-CoA enters cycle. Generates 6 NADH, 2 FADH2, 2 ATP, and CO2 byproducts per glucose.'
      },
      {
        id: 'r3',
        cue: 'Oxidative Phosphorylation mechanism?',
        note: 'Electrons from NADH/FADH2 pass down inner membrane Electron Transport Chain (ETC), pumping H+ protons into intermembrane space. Proton-motive gradient drives ATP Synthase rotor to generate ~28-32 ATP.'
      },
      {
        id: 'r4',
        cue: 'Why does lack of O2 halt oxidative phosphorylation?',
        note: 'Oxygen acts as the final terminal electron acceptor. Without O2, the ETC backs up, NADH cannot be oxidized back to NAD+, and aerobic ATP production ceases, forcing fermentation.'
      }
    ],
    summary: 'Cellular respiration converts glucose to ATP via three sequential pathways: cytoplasmic glycolysis, the mitochondrial Krebs cycle, and inner-membrane oxidative phosphorylation where oxygen acts as the ultimate electron sink.',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'cornell-temp-2',
    title: 'First & Second Laws of Thermodynamics',
    course: 'Thermal Physics',
    date: new Date().toISOString().split('T')[0],
    essentialQuestion: 'What constraints govern energy conservation and entropy change in closed thermodynamic systems?',
    rows: [
      {
        id: 'r1',
        cue: 'First Law of Thermodynamics (Formula & Meaning)?',
        note: 'Delta U = Q - W. The change in internal energy of a closed system equals heat added minus work done by the system. Energy cannot be created or destroyed.'
      },
      {
        id: 'r2',
        cue: 'Second Law & Entropy Definition?',
        note: 'In any spontaneous isolated process, total entropy (disorder/microstates) must increase: Delta S_universe >= 0. Heat cannot spontaneously flow from cold to hot.'
      },
      {
        id: 'r3',
        cue: 'What is Carnot Efficiency limit?',
        note: 'eta = 1 - (T_cold / T_hot). Maximum theoretical efficiency of a heat engine operating between two temperature reservoirs.'
      }
    ],
    summary: 'The 1st Law governs energy bookkeeping (conservation), while the 2nd Law defines directional irreversibility through entropy growth, fundamentally capping heat engine conversion efficiency.',
    updatedAt: new Date().toISOString()
  }
];

export default function CornellNotesView() {
  const { language } = useLanguage();
  const [docs, setDocs] = useState<CornellDocument[]>(() => {
    const saved = localStorage.getItem('kalvigo_cornell_docs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return TEMPLATE_DOCUMENTS;
  });

  const [activeDocId, setActiveDocId] = useState<string>(docs[0]?.id || 'cornell-temp-1');
  const [isCoverMode, setIsCoverMode] = useState(false);
  const [revealedRowIds, setRevealedRowIds] = useState<Record<string, boolean>>({});
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  const activeDoc = docs.find(d => d.id === activeDocId) || docs[0];

  useEffect(() => {
    localStorage.setItem('kalvigo_cornell_docs', JSON.stringify(docs));
  }, [docs]);

  const updateActiveDoc = (updater: (prev: CornellDocument) => CornellDocument) => {
    setDocs(prev => prev.map(d => d.id === activeDoc.id ? { ...updater(d), updatedAt: new Date().toISOString() } : d));
  };

  const handleAddRow = () => {
    const newRow: CornellRow = {
      id: 'row_' + Date.now(),
      cue: '',
      note: ''
    };
    updateActiveDoc(d => ({ ...d, rows: [...d.rows, newRow] }));
  };

  const handleRemoveRow = (rowId: string) => {
    updateActiveDoc(d => ({ ...d, rows: d.rows.filter(r => r.id !== rowId) }));
  };

  const handleUpdateRow = (rowId: string, field: 'cue' | 'note', value: string) => {
    updateActiveDoc(d => ({
      ...d,
      rows: d.rows.map(r => r.id === rowId ? { ...r, [field]: value } : r)
    }));
  };

  const handleCreateNewDoc = () => {
    const newDoc: CornellDocument = {
      id: 'cornell_' + Date.now(),
      title: 'Untitled Cornell Note',
      course: 'Course / Subject',
      date: new Date().toISOString().split('T')[0],
      essentialQuestion: 'What core inquiry does this lecture or chapter address?',
      rows: [
        { id: 'r1', cue: 'Core Question / Keyword', note: 'Main detailed explanation, equations, and supporting facts.' }
      ],
      summary: '',
      updatedAt: new Date().toISOString()
    };
    setDocs(prev => [newDoc, ...prev]);
    setActiveDocId(newDoc.id);
  };

  const handleDeleteDoc = (docId: string) => {
    if (docs.length <= 1) return;
    setDocs(prev => prev.filter(d => d.id !== docId));
    if (activeDocId === docId) {
      setActiveDocId(docs.find(d => d.id !== docId)?.id || '');
    }
  };

  const toggleRevealRow = (rowId: string) => {
    setRevealedRowIds(prev => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  const exportMarkdown = () => {
    let md = `# ${activeDoc.title}\n\n`;
    md += `**Course**: ${activeDoc.course}  \n`;
    md += `**Date**: ${activeDoc.date}  \n`;
    md += `**Essential Question**: ${activeDoc.essentialQuestion}\n\n`;
    md += `## Cornell Notes Grid\n\n`;
    md += `| Cues & Questions (Recall) | Notes & Details |\n`;
    md += `| :--- | :--- |\n`;
    activeDoc.rows.forEach(r => {
      const cleanCue = r.cue.replace(/\|/g, '\\|').replace(/\n/g, ' ');
      const cleanNote = r.note.replace(/\|/g, '\\|').replace(/\n/g, ' ');
      md += `| **${cleanCue}** | ${cleanNote} |\n`;
    });
    md += `\n## Summary & Synthesis\n\n${activeDoc.summary || '_No summary written yet._'}\n`;

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeDoc.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_cornell.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportAnkiTSV = () => {
    let tsv = `#separator:tab\n#html:false\n#tags:kalvigo cornell_notes ${activeDoc.course.replace(/\s+/g, '_')}\n`;
    activeDoc.rows.forEach(r => {
      if (r.cue.trim() && r.note.trim()) {
        const cleanCue = r.cue.replace(/\t/g, ' ').replace(/\n/g, '<br>');
        const cleanNote = r.note.replace(/\t/g, ' ').replace(/\n/g, '<br>');
        tsv += `${cleanCue}\t${cleanNote}\n`;
      }
    });

    const blob = new Blob([tsv], { type: 'text/tab-separated-values;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeDoc.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_anki.tsv`;
    link.click();
    URL.revokeObjectURL(url);

    setCopiedNotification("Exported Anki TSV file ready to import!");
    setTimeout(() => setCopiedNotification(null), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* Printable Area Styles */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #cornell-printable-sheet, #cornell-printable-sheet * { visibility: visible; }
          #cornell-printable-sheet { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 20px; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6 no-print">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="p-2 bg-emerald-500/10 text-emerald-800 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </span>
            <h2 className="serif text-3xl font-bold tracking-tight text-natural-text">
              Cornell Note-Taking Grid
            </h2>
          </div>
          <p className="text-xs text-natural-tan font-medium max-w-2xl leading-relaxed">
            The world's standard academic note-taking architecture: Synthesize lecture material into Cue questions for active recall, comprehensive main notes, and a bottom summary block.
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Active Recall Cover & Test Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              setIsCoverMode(!isCoverMode);
              setRevealedRowIds({});
            }}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer",
              isCoverMode
                ? "bg-amber-600 border-amber-600 text-white shadow-sm"
                : "bg-white border-natural-border text-natural-text hover:border-amber-400"
            )}
            title="Cover Notes Mode: Hide the right notes column to test yourself using only the Cue questions"
          >
            {isCoverMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{isCoverMode ? "Active Recall: ON" : "Cover & Test Mode"}</span>
          </button>

          {/* Export Anki TSV */}
          <button
            type="button"
            onClick={exportAnkiTSV}
            className="px-3.5 py-2 bg-white border border-natural-border hover:border-natural-sage text-natural-text rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            title="Export Cue & Note pairs as Anki Spaced Repetition flashcards"
          >
            <FileCode className="w-4 h-4 text-purple-700" />
            <span>Anki TSV</span>
          </button>

          {/* Export Markdown */}
          <button
            type="button"
            onClick={exportMarkdown}
            className="px-3.5 py-2 bg-white border border-natural-border hover:border-natural-sage text-natural-text rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            title="Download formatted Markdown study file"
          >
            <Download className="w-4 h-4 text-natural-sage" />
            <span>Markdown</span>
          </button>

          {/* Print / PDF Export */}
          <button
            type="button"
            onClick={handlePrint}
            className="px-3.5 py-2 bg-natural-sage text-white hover:bg-natural-text rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            title="Print or Save as PDF"
          >
            <Printer className="w-4 h-4" />
            <span>Print Sheet</span>
          </button>
        </div>
      </div>

      {copiedNotification && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-bold text-emerald-800 flex items-center gap-2 no-print">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{copiedNotification}</span>
        </div>
      )}

      {/* Document Selector & Manager Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-print">
        <button
          type="button"
          onClick={handleCreateNewDoc}
          className="px-3.5 py-2 bg-natural-text text-white hover:bg-black text-xs font-bold rounded-xl flex items-center gap-1.5 shrink-0 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>

        {docs.map(doc => (
          <div
            key={doc.id}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0",
              activeDoc.id === doc.id
                ? "bg-white border-natural-sage text-natural-text shadow-xs"
                : "bg-natural-bg/60 border-natural-border text-natural-tan hover:text-natural-text"
            )}
            onClick={() => setActiveDocId(doc.id)}
          >
            <span className="truncate max-w-[160px]">{doc.title}</span>
            {docs.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteDoc(doc.id);
                }}
                className="text-natural-tan hover:text-rose-600 p-0.5 rounded transition-all"
                title="Delete note"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* The Cornell Sheet Canvas */}
      <div id="cornell-printable-sheet" className="bg-white rounded-3xl border border-natural-border p-6 sm:p-8 shadow-sm space-y-6">
        
        {/* Top Metadata Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b-2 border-natural-text">
          <div className="md:col-span-6 space-y-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
              Topic / Note Title
            </label>
            <input
              type="text"
              value={activeDoc.title}
              onChange={(e) => updateActiveDoc(d => ({ ...d, title: e.target.value }))}
              className="w-full serif text-2xl font-bold text-natural-text bg-transparent border-b border-transparent hover:border-natural-border focus:border-natural-sage focus:outline-none transition-all"
              placeholder="e.g. Cellular Respiration & ATP"
            />
          </div>

          <div className="md:col-span-3 space-y-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
              Course / Subject
            </label>
            <input
              type="text"
              value={activeDoc.course}
              onChange={(e) => updateActiveDoc(d => ({ ...d, course: e.target.value }))}
              className="w-full text-xs font-bold text-natural-text bg-transparent border-b border-transparent hover:border-natural-border focus:border-natural-sage focus:outline-none transition-all py-1"
              placeholder="e.g. Biology 101"
            />
          </div>

          <div className="md:col-span-3 space-y-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
              Date
            </label>
            <input
              type="date"
              value={activeDoc.date}
              onChange={(e) => updateActiveDoc(d => ({ ...d, date: e.target.value }))}
              className="w-full text-xs font-bold text-natural-text bg-transparent border-b border-transparent hover:border-natural-border focus:border-natural-sage focus:outline-none transition-all py-1"
            />
          </div>

          <div className="md:col-span-12 space-y-1 pt-2">
            <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-natural-sage" />
              Essential Guiding Question / Objective
            </label>
            <input
              type="text"
              value={activeDoc.essentialQuestion}
              onChange={(e) => updateActiveDoc(d => ({ ...d, essentialQuestion: e.target.value }))}
              className="w-full text-xs font-semibold text-natural-text/90 italic bg-natural-bg/30 border border-natural-border rounded-xl px-3.5 py-2 focus:outline-none focus:border-natural-sage transition-all"
              placeholder="What core concept or physical mechanism does this lesson explain?"
            />
          </div>
        </div>

        {/* 2-Column Cornell Grid (Cues / Questions vs. Notes / Details) */}
        <div className="grid grid-cols-12 border-b-2 border-natural-text divide-x divide-natural-border min-h-[400px]">
          
          {/* Left Column: CUE COLUMN (Recall Prompts, 30% Width) */}
          <div className="col-span-12 sm:col-span-4 p-4 bg-natural-bg/20 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-natural-border/60">
              <span className="text-[11px] font-black uppercase tracking-wider text-natural-text">
                Cues & Recall Prompts (30%)
              </span>
              <span className="text-[10px] text-natural-tan font-medium">Test questions & terms</span>
            </div>

            <div className="space-y-4">
              {activeDoc.rows.map((row, idx) => (
                <div key={row.id} className="p-2.5 bg-white border border-natural-border rounded-xl shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-natural-tan uppercase">Cue #{idx + 1}</span>
                    {isCoverMode && (
                      <button
                        type="button"
                        onClick={() => toggleRevealRow(row.id)}
                        className="text-[10px] font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-2 py-0.5 rounded transition-all cursor-pointer"
                      >
                        {revealedRowIds[row.id] ? "Hide Note" : "Reveal Note"}
                      </button>
                    )}
                  </div>
                  <textarea
                    value={row.cue}
                    onChange={(e) => handleUpdateRow(row.id, 'cue', e.target.value)}
                    rows={3}
                    placeholder="Formulate an active recall question, keyword, or flashcard prompt here..."
                    className="w-full text-xs font-bold text-natural-text bg-transparent border-0 focus:ring-0 focus:outline-none resize-none"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddRow}
              className="w-full py-2 border border-dashed border-natural-border hover:border-natural-sage text-natural-tan hover:text-natural-text text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all no-print cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Cue / Note Block</span>
            </button>
          </div>

          {/* Right Column: MAIN NOTES COLUMN (70% Width) */}
          <div className="col-span-12 sm:col-span-8 p-4 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-natural-border/60">
              <span className="text-[11px] font-black uppercase tracking-wider text-natural-text">
                Main Lecture & Reading Notes (70%)
              </span>
              <span className="text-[10px] text-natural-tan font-medium">Mechanics, proofs, facts</span>
            </div>

            <div className="space-y-4">
              {activeDoc.rows.map((row, idx) => {
                const isHidden = isCoverMode && !revealedRowIds[row.id];

                return (
                  <div key={row.id} className="p-3 bg-natural-bg/20 border border-natural-border/60 rounded-xl relative group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-natural-tan uppercase">Note Block #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(row.id)}
                        className="text-natural-tan hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-all p-1 no-print"
                        title="Delete this row"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {isHidden ? (
                      <div 
                        onClick={() => toggleRevealRow(row.id)}
                        className="py-6 px-4 bg-amber-50/80 border border-amber-200 rounded-lg text-center cursor-pointer hover:bg-amber-100/80 transition-all"
                      >
                        <EyeOff className="w-5 h-5 text-amber-700 mx-auto mb-1" />
                        <span className="text-xs font-bold text-amber-900">Covered for Active Recall</span>
                        <p className="text-[10px] text-amber-800">Click to reveal note</p>
                      </div>
                    ) : (
                      <textarea
                        value={row.note}
                        onChange={(e) => handleUpdateRow(row.id, 'note', e.target.value)}
                        rows={4}
                        placeholder="Write detailed class notes, formulas, step-by-step logic, bullet points, and definitions corresponding to the cue on the left..."
                        className="w-full text-xs text-natural-text leading-relaxed bg-transparent border-0 focus:ring-0 focus:outline-none resize-none font-sans"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section: SUMMARY & SYNTHESIS */}
        <div className="pt-2 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-natural-text flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Summary & Synthesis (Bottom 2-3 Sentences)
            </span>
            <span className="text-[10px] text-natural-tan font-medium">Condense the big picture takeaway</span>
          </div>

          <textarea
            value={activeDoc.summary}
            onChange={(e) => updateActiveDoc(d => ({ ...d, summary: e.target.value }))}
            rows={3}
            placeholder="Synthesize the whole lesson in your own words. What is the fundamental takeaway connecting all the cues above?"
            className="w-full bg-natural-bg/30 border border-natural-border rounded-2xl p-4 text-xs leading-relaxed focus:outline-none focus:border-natural-sage transition-all font-sans text-natural-text"
          />
        </div>
      </div>
    </div>
  );
}
