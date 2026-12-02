import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lightbulb, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  RefreshCw, 
  Copy, 
  Check, 
  BookOpen, 
  HelpCircle,
  FileText,
  Compass,
  Zap,
  RotateCcw
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

interface JargonItem {
  jargonTerm: string;
  simplerAlternative: string;
  reason: string;
}

interface KnowledgeGap {
  gap: string;
  howToFix: string;
}

interface FeynmanAnalysis {
  clarityScore: number;
  criticalFeedback: string;
  jargonUsed: JargonItem[];
  knowledgeGaps: KnowledgeGap[];
  intuitiveAnalogy: string;
  refinedExplanation: string;
}

const PRESET_CONCEPTS = [
  { name: "Quantum Superposition", domain: "Quantum Physics", hint: "State of existing in multiple possibilities simultaneously until measured." },
  { name: "Photosynthesis (Light Reactions)", domain: "Biology", hint: "How plants convert photon energy into chemical ATP and NADPH." },
  { name: "Central Limit Theorem", domain: "Statistics", hint: "Why sample means approximate a normal distribution regardless of population shape." },
  { name: "Enzyme Kinetics & Allosteric Regulation", domain: "Biochemistry", hint: "How biological catalysts speed up reactions and get toggled by inhibitors." },
  { name: "Time Complexity & Big-O Notation", domain: "Computer Science", hint: "How algorithm run-time scales asymptotically relative to input size." },
  { name: "Comparative Advantage", domain: "Economics", hint: "Why nations trade based on opportunity cost rather than absolute productivity." },
];

export default function FeynmanView() {
  const { language } = useLanguage();
  const [concept, setConcept] = useState('');
  const [targetAudience, setTargetAudience] = useState('A 12-year-old middle school student');
  const [explanation, setExplanation] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<FeynmanAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'feedback' | 'jargon' | 'gaps' | 'analogy' | 'refined'>('feedback');

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!concept.trim() || !explanation.trim()) {
      setError("Please specify both a target concept and your plain-language explanation draft.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const res = await fetch('/api/feynman/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept: concept.trim(),
          targetAudience,
          explanation: explanation.trim(),
          targetLanguage: language.name
        })
      });

      if (!res.ok) {
        throw new Error(`Analysis failed (${res.statusText})`);
      }

      const data = await res.json();
      setAnalysis(data);
      setActiveTab('feedback');
    } catch (err: any) {
      console.error("Feynman analysis error:", err);
      setError(err.message || "Failed to analyze explanation. Please check connection and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const calculateQuickStats = (text: string) => {
    const words = text.trim().split(/\s+/).filter(Boolean);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgSentenceLength = sentences.length > 0 ? (words.length / sentences.length).toFixed(1) : '0';
    return {
      wordCount: words.length,
      sentenceCount: sentences.length,
      avgSentenceLength: Number(avgSentenceLength)
    };
  };

  const stats = calculateQuickStats(explanation);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="p-2 bg-amber-500/10 text-amber-800 rounded-xl">
              <Lightbulb className="w-5 h-5" />
            </span>
            <h2 className="serif text-3xl font-bold tracking-tight text-natural-text">
              Feynman Technique Workspace
            </h2>
          </div>
          <p className="text-xs text-natural-tan font-medium max-w-2xl leading-relaxed">
            The evidence-based first-principles study method: Master any difficult academic concept by explaining it in plain, jargon-free language, pinpointing knowledge gaps, and constructing intuitive mental models.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setConcept('');
              setExplanation('');
              setAnalysis(null);
            }}
            className="px-4 py-2 border border-natural-border hover:bg-natural-bg rounded-xl text-xs font-bold text-natural-tan hover:text-natural-text transition-all flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Canvas
          </button>
        </div>
      </div>

      {/* Main Grid: Input Workspace vs AI Diagnostic Evaluation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Drafting Stage */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-natural-tan flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-natural-text text-white flex items-center justify-center text-[10px]">1</span>
                Target Concept & Audience
              </h3>
            </div>

            {/* Quick Concept Presets */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-natural-text">Select a preset or enter your own topic:</label>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_CONCEPTS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setConcept(preset.name);
                    }}
                    className={cn(
                      "px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all text-left",
                      concept === preset.name
                        ? "bg-amber-100/70 border-amber-300 text-amber-900 font-bold"
                        : "bg-natural-bg/50 border-natural-border text-natural-text hover:border-amber-400"
                    )}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Concept Input */}
            <div>
              <label className="text-xs font-bold text-natural-text block mb-1.5">
                Target Academic Concept to Master
              </label>
              <input
                type="text"
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="e.g., Photosynthesis (Light-Dependent Reactions) or Bayes' Theorem"
                className="w-full bg-natural-bg/40 border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-natural-sage focus:ring-2 focus:ring-natural-sage/10 transition-all text-natural-text"
              />
            </div>

            {/* Target Audience Selector */}
            <div>
              <label className="text-xs font-bold text-natural-text block mb-1.5">
                Target Persona / Audience Frame
              </label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-natural-bg/40 border border-natural-border rounded-xl px-3.5 py-2.5 text-xs font-semibold focus:outline-none focus:border-natural-sage transition-all text-natural-text"
              >
                <option value="A 12-year-old middle school student">A 12-year-old student (Eliminates high-level technical jargon completely)</option>
                <option value="A bright high school freshman">A high school freshman (Clear fundamentals, intuitive analogies)</option>
                <option value="An educated layperson in another field">An educated layperson (Precise logic without insider acronyms)</option>
                <option value="An undergraduate peer studying for exams">An undergraduate peer (Rigorous first-principles validation)</option>
              </select>
            </div>

            {/* Explanation Drafting Scratchpad */}
            <div className="space-y-2 pt-2 border-t border-natural-border/60">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-wider text-natural-tan flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-natural-text text-white flex items-center justify-center text-[10px]">2</span>
                  Plain-Language Explanation
                </h3>
                <span className="text-[10px] text-natural-tan font-mono">
                  {stats.wordCount} words • {stats.sentenceCount} sentences
                </span>
              </div>

              <textarea
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={9}
                placeholder="Explain the concept step-by-step in your own plain words as if teaching someone who has never studied it before. Avoid memorized dictionary definitions. Use simple descriptions of how it starts, what physically happens, and why it matters..."
                className="w-full bg-natural-bg/30 border border-natural-border rounded-2xl p-4 text-xs leading-relaxed focus:outline-none focus:border-natural-sage focus:ring-2 focus:ring-natural-sage/10 transition-all font-sans text-natural-text"
              />

              {/* Real-time Draft Diagnostic Bar */}
              <div className="flex items-center justify-between px-2 py-1.5 bg-natural-bg/60 rounded-xl text-[11px] text-natural-tan">
                <span>Avg Sentence Length: <strong>{stats.avgSentenceLength} words</strong></span>
                <span className={cn(
                  "font-bold",
                  stats.wordCount < 40 ? "text-amber-700" : stats.wordCount > 400 ? "text-blue-700" : "text-emerald-700"
                )}>
                  {stats.wordCount < 40 ? "Draft too short for analysis" : "Optimal draft volume"}
                </span>
              </div>
            </div>

            {error && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => handleAnalyze()}
              disabled={isAnalyzing || !concept.trim() || !explanation.trim()}
              className="w-full py-3.5 bg-natural-sage hover:bg-natural-text text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Auditing Cognitive Model & Jargon...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Audit Explanation & Identify Gaps</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Feynman AI Diagnostic & Gap Pinpointer */}
        <div className="lg:col-span-6 space-y-6">
          {!analysis && !isAnalyzing && (
            <div className="bg-white rounded-3xl border border-dashed border-natural-border p-12 text-center space-y-4">
              <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto text-amber-700">
                <Compass className="w-7 h-7" />
              </div>
              <h4 className="serif text-xl font-medium text-natural-text">Awaiting Explanation Draft</h4>
              <p className="text-xs text-natural-tan max-w-md mx-auto leading-relaxed">
                Enter a concept on the left and write your plain-English explanation. The Feynman engine will audit your draft for:
              </p>
              <div className="grid grid-cols-2 gap-3 text-left max-w-md mx-auto pt-2">
                <div className="p-3 bg-natural-bg/50 rounded-xl border border-natural-border/50 text-[11px] space-y-1">
                  <span className="font-bold text-natural-text flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    Jargon Detection
                  </span>
                  <p className="text-natural-tan">Identifies vocabulary that hides real understanding.</p>
                </div>
                <div className="p-3 bg-natural-bg/50 rounded-xl border border-natural-border/50 text-[11px] space-y-1">
                  <span className="font-bold text-natural-text flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                    Knowledge Gaps
                  </span>
                  <p className="text-natural-tan">Pinpoints logical leaps or unstated physical premises.</p>
                </div>
                <div className="p-3 bg-natural-bg/50 rounded-xl border border-natural-border/50 text-[11px] space-y-1">
                  <span className="font-bold text-natural-text flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    Intuitive Analogies
                  </span>
                  <p className="text-natural-tan">Creates physical metaphors that make the concept click.</p>
                </div>
                <div className="p-3 bg-natural-bg/50 rounded-xl border border-natural-border/50 text-[11px] space-y-1">
                  <span className="font-bold text-natural-text flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                    Refined Model
                  </span>
                  <p className="text-natural-tan">Generates a concise, jargon-free first-principles synthesis.</p>
                </div>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <div className="bg-white rounded-3xl border border-natural-border p-12 text-center space-y-4">
              <RefreshCw className="w-8 h-8 animate-spin text-natural-sage mx-auto" />
              <h4 className="serif text-xl font-medium text-natural-text">Auditing Mental Model...</h4>
              <p className="text-xs text-natural-tan">
                Deconstructing logical premises, testing audience readability, and finding conceptual blind spots.
              </p>
            </div>
          )}

          {analysis && !isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-6"
            >
              {/* Clarity Rating Header */}
              <div className="p-4 bg-natural-bg rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Clarity & Simplicity Index</span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className={cn(
                      "text-3xl font-black font-mono",
                      analysis.clarityScore >= 80 ? "text-emerald-700" : analysis.clarityScore >= 60 ? "text-amber-700" : "text-rose-700"
                    )}>
                      {analysis.clarityScore}
                    </span>
                    <span className="text-xs text-natural-tan font-bold">/ 100</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Readability Assessment</span>
                  <p className="text-xs font-bold text-natural-text mt-0.5">
                    {analysis.clarityScore >= 80 ? "Crystal Clear & Jargon-Free" : analysis.clarityScore >= 60 ? "Moderate Jargon Present" : "Heavy Technical Jargon / Gaps"}
                  </p>
                </div>
              </div>

              {/* Navigation Tabs for Diagnostic Results */}
              <div className="flex border-b border-natural-border gap-2 pb-1 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab('feedback')}
                  className={cn(
                    "px-3 py-2 text-xs font-bold transition-all border-b-2 whitespace-nowrap",
                    activeTab === 'feedback' ? "border-natural-sage text-natural-sage" : "border-transparent text-natural-tan hover:text-natural-text"
                  )}
                >
                  Feedback
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('jargon')}
                  className={cn(
                    "px-3 py-2 text-xs font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-1.5",
                    activeTab === 'jargon' ? "border-amber-600 text-amber-700" : "border-transparent text-natural-tan hover:text-natural-text"
                  )}
                >
                  <span>Jargon Flags</span>
                  <span className="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[10px] rounded-full">
                    {analysis.jargonUsed.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('gaps')}
                  className={cn(
                    "px-3 py-2 text-xs font-bold transition-all border-b-2 whitespace-nowrap flex items-center gap-1.5",
                    activeTab === 'gaps' ? "border-rose-600 text-rose-700" : "border-transparent text-natural-tan hover:text-natural-text"
                  )}
                >
                  <span>Knowledge Gaps</span>
                  <span className="px-1.5 py-0.2 bg-rose-100 text-rose-800 text-[10px] rounded-full">
                    {analysis.knowledgeGaps.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('analogy')}
                  className={cn(
                    "px-3 py-2 text-xs font-bold transition-all border-b-2 whitespace-nowrap",
                    activeTab === 'analogy' ? "border-blue-600 text-blue-700" : "border-transparent text-natural-tan hover:text-natural-text"
                  )}
                >
                  Physical Analogy
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('refined')}
                  className={cn(
                    "px-3 py-2 text-xs font-bold transition-all border-b-2 whitespace-nowrap",
                    activeTab === 'refined' ? "border-emerald-600 text-emerald-700" : "border-transparent text-natural-tan hover:text-natural-text"
                  )}
                >
                  Refined Model
                </button>
              </div>

              {/* Tab Contents */}
              <div className="space-y-4">
                {activeTab === 'feedback' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">Scholarly Diagnostic Feedback</h4>
                    <p className="text-xs text-natural-text leading-relaxed bg-natural-bg/40 p-4 rounded-2xl border border-natural-border">
                      {analysis.criticalFeedback}
                    </p>
                  </div>
                )}

                {activeTab === 'jargon' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">Detected Complex Jargon & Substitutions</h4>
                    {analysis.jargonUsed.length === 0 ? (
                      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Excellent work! No obscure or confusing academic jargon detected in your draft.</span>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {analysis.jargonUsed.map((item, idx) => (
                          <div key={idx} className="p-3.5 bg-amber-50/60 border border-amber-200/80 rounded-2xl text-xs space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-mono font-bold text-amber-900 line-through">"{item.jargonTerm}"</span>
                              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                                Use instead: "{item.simplerAlternative}"
                              </span>
                            </div>
                            <p className="text-[11px] text-amber-800/90 leading-relaxed">{item.reason}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'gaps' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">Logical & Conceptual Blind Spots</h4>
                    {analysis.knowledgeGaps.length === 0 ? (
                      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>No major conceptual leaps detected. Your explanation connects cause and effect smoothly.</span>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {analysis.knowledgeGaps.map((item, idx) => (
                          <div key={idx} className="p-3.5 bg-rose-50/60 border border-rose-200/80 rounded-2xl text-xs space-y-1.5">
                            <div className="flex items-start gap-2 text-rose-900 font-semibold">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 mt-0.5 shrink-0" />
                              <span>{item.gap}</span>
                            </div>
                            <p className="text-[11px] text-rose-800/90 pl-5.5 leading-relaxed">
                              <strong>How to bridge:</strong> {item.howToFix}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'analogy' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">Physical Intuitive Analogy</h4>
                      <button
                        type="button"
                        onClick={() => handleCopy(analysis.intuitiveAnalogy, 'analogy')}
                        className="text-[11px] font-bold text-natural-tan hover:text-natural-text flex items-center gap-1"
                      >
                        {copiedField === 'analogy' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedField === 'analogy' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <div className="p-4 bg-blue-50/60 border border-blue-200 rounded-2xl text-xs text-blue-900 leading-relaxed space-y-2">
                      <p className="italic font-medium">{analysis.intuitiveAnalogy}</p>
                    </div>
                  </div>
                )}

                {activeTab === 'refined' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black uppercase tracking-wider text-natural-tan">First-Principles Refined Model</h4>
                      <button
                        type="button"
                        onClick={() => handleCopy(analysis.refinedExplanation, 'refined')}
                        className="text-[11px] font-bold text-natural-tan hover:text-natural-text flex items-center gap-1"
                      >
                        {copiedField === 'refined' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedField === 'refined' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-2xl text-xs text-emerald-950 leading-relaxed font-sans whitespace-pre-wrap">
                      {analysis.refinedExplanation}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
