import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Target, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Calendar, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Sparkles, 
  RefreshCw, 
  Printer, 
  Filter,
  Check,
  RotateCcw,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { cn, safeFetchJSON } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

export type MasteryLevel = 'mastered' | 'proficient' | 'review' | 'unvisited';

export interface AuditTopic {
  id: string;
  module: string;
  topic: string;
  estimatedHours: number;
  weightPercentage: number;
  confidence: MasteryLevel;
  coreConcepts: string[];
  recommendedReviewFrequency: string;
}

const DEFAULT_AUDIT_TOPICS: AuditTopic[] = [
  {
    id: 't1',
    module: 'Calculus & Optimization',
    topic: 'Lagrange Multipliers with Multivariable Constraints',
    estimatedHours: 4,
    weightPercentage: 15,
    confidence: 'review',
    coreConcepts: ['Gradient alignment: grad(f) = lambda * grad(g)', 'Bordered Hessian test', 'Critical points on boundary'],
    recommendedReviewFrequency: 'Every 3 days'
  },
  {
    id: 't2',
    module: 'Calculus & Optimization',
    topic: 'Surface Integrals & Divergence Theorem',
    estimatedHours: 5,
    weightPercentage: 20,
    confidence: 'unvisited',
    coreConcepts: ['Flux integrals over closed boundaries', 'Volume divergence triple integral', 'Normal vector orientation'],
    recommendedReviewFrequency: 'Every 2 days'
  },
  {
    id: 't3',
    module: 'Linear Algebra',
    topic: 'Singular Value Decomposition (SVD)',
    estimatedHours: 3,
    weightPercentage: 15,
    confidence: 'proficient',
    coreConcepts: ['A = U Sigma V^T factorization', 'Left/Right singular vectors', 'Low-rank matrix approximation'],
    recommendedReviewFrequency: 'Weekly'
  },
  {
    id: 't4',
    module: 'Thermodynamics',
    topic: 'Maxwell Relations & Thermodynamic Potentials',
    estimatedHours: 3,
    weightPercentage: 15,
    confidence: 'mastered',
    coreConcepts: ['Helmholtz (F) & Gibbs (G) Free Energy', 'Mixed second partial derivatives', 'Enthalpy differentials'],
    recommendedReviewFrequency: 'Bi-weekly'
  },
  {
    id: 't5',
    module: 'Classical Mechanics',
    topic: 'Lagrangian Mechanics & Euler-Lagrange Equations',
    estimatedHours: 4,
    weightPercentage: 20,
    confidence: 'proficient',
    coreConcepts: ['L = T - V', 'd/dt(dL/dqdot) - dL/dq = 0', 'Generalized coordinates and cyclic momenta'],
    recommendedReviewFrequency: 'Weekly'
  },
  {
    id: 't6',
    module: 'Classical Mechanics',
    topic: 'Central Force Motion & Kepler Orbits',
    estimatedHours: 3,
    weightPercentage: 15,
    confidence: 'mastered',
    coreConcepts: ['Effective potential', 'Angular momentum conservation', 'Conic section trajectories'],
    recommendedReviewFrequency: 'Bi-weekly'
  }
];

export default function ExamReadinessView() {
  const { language } = useLanguage();
  const [courseName, setCourseName] = useState('Advanced STEM Final Examination');
  const [examDate, setExamDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [topics, setTopics] = useState<AuditTopic[]>(() => {
    const saved = localStorage.getItem('kalvigo_audit_topics');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return DEFAULT_AUDIT_TOPICS;
  });

  const [syllabusInput, setSyllabusInput] = useState('');
  const [isAuditingSyllabus, setIsAuditingSyllabus] = useState(false);
  const [auditError, setAuditError] = useState<string | null>(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [filterConfidence, setFilterConfidence] = useState<'all' | MasteryLevel>('all');

  useEffect(() => {
    localStorage.setItem('kalvigo_audit_topics', JSON.stringify(topics));
  }, [topics]);

  // Calculate Metrics
  const totalWeight = topics.reduce((acc, t) => acc + (t.weightPercentage || 0), 0) || 100;
  
  // Calculate weighted readiness
  const weightedScore = topics.reduce((acc, t) => {
    const weight = t.weightPercentage || 0;
    if (t.confidence === 'mastered') return acc + weight * 1.0;
    if (t.confidence === 'proficient') return acc + weight * 0.7;
    if (t.confidence === 'review') return acc + weight * 0.3;
    return acc;
  }, 0);

  const readinessIndex = Math.round((weightedScore / totalWeight) * 100);

  // Time to mastery calculation
  const remainingHoursNeeded = topics.reduce((acc, t) => {
    if (t.confidence === 'mastered') return acc;
    if (t.confidence === 'proficient') return acc + (t.estimatedHours * 0.3);
    if (t.confidence === 'review') return acc + (t.estimatedHours * 0.7);
    return acc + t.estimatedHours;
  }, 0);

  // Days remaining until exam
  const today = new Date();
  const targetDate = new Date(examDate);
  const diffDays = Math.max(1, Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
  const dailyHoursRecommended = (remainingHoursNeeded / diffDays).toFixed(1);

  const handleUpdateConfidence = (topicId: string, confidence: MasteryLevel) => {
    setTopics(prev => prev.map(t => t.id === topicId ? { ...t, confidence } : t));
  };

  const handleAddTopic = () => {
    const newT: AuditTopic = {
      id: 'topic_' + Date.now(),
      module: 'General Unit',
      topic: 'New Core Topic',
      estimatedHours: 2,
      weightPercentage: 10,
      confidence: 'unvisited',
      coreConcepts: ['Key Theorem / Definition'],
      recommendedReviewFrequency: 'Weekly'
    };
    setTopics(prev => [...prev, newT]);
  };

  const handleDeleteTopic = (topicId: string) => {
    setTopics(prev => prev.filter(t => t.id !== topicId));
  };

  const handleAuditSyllabus = async () => {
    if (!syllabusInput.trim()) return;
    setIsAuditingSyllabus(true);
    setAuditError(null);

    try {
      const data = await safeFetchJSON('/api/syllabus/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          syllabusText: syllabusInput.trim(),
          courseName,
          targetLanguage: language.name
        })
      });
      if (data.topics && data.topics.length > 0) {
        const mapped: AuditTopic[] = data.topics.map((t: any) => ({
          id: t.id || ('topic_' + Math.random()),
          module: t.module || 'Unit',
          topic: t.topic || 'Topic',
          estimatedHours: t.estimatedHours || 3,
          weightPercentage: t.weightPercentage || 10,
          confidence: 'unvisited',
          coreConcepts: t.coreConcepts || [],
          recommendedReviewFrequency: t.recommendedReviewFrequency || 'Weekly'
        }));
        setTopics(mapped);
        setShowImportModal(false);
        setSyllabusInput('');
      }
    } catch (e: any) {
      console.error(e);
      setAuditError(e?.message || "Failed to audit syllabus. Please check your connection and try again.");
    } finally {
      setIsAuditingSyllabus(false);
    }
  };

  // High-yield priority sorted queue: highest weight + lowest confidence
  const prioritySortedTopics = [...topics].sort((a, b) => {
    const confWeight = { unvisited: 4, review: 3, proficient: 2, mastered: 1 };
    const scoreA = (a.weightPercentage || 10) * confWeight[a.confidence];
    const scoreB = (b.weightPercentage || 10) * confWeight[b.confidence];
    return scoreB - scoreA;
  });

  const filteredTopics = prioritySortedTopics.filter(t => {
    if (filterConfidence === 'all') return true;
    return t.confidence === filterConfidence;
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="p-2 bg-purple-500/10 text-purple-800 rounded-xl">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="serif text-3xl font-bold tracking-tight text-natural-text">
              Exam Readiness & Syllabus Mastery Audit
            </h2>
          </div>
          <p className="text-xs text-natural-tan font-medium max-w-2xl leading-relaxed">
            Objective mathematical telemetry for exam preparation: Audit syllabus coverage, track evidence-based confidence levels, calculate required study hours, and target high-yield weak spots.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowImportModal(true)}
            className="px-3.5 py-2 bg-white border border-natural-border hover:border-natural-sage text-natural-text rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>AI Syllabus Deconstruct</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 bg-natural-sage text-white hover:bg-natural-text rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print Audit Sheet</span>
          </button>
        </div>
      </div>

      {/* Top Metrics Cards (Non-gamified, purely mathematical) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Weighted Readiness Score */}
        <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
            Weighted Syllabus Mastery
          </span>
          <div className="flex items-baseline gap-2">
            <span className={cn(
              "text-4xl font-black font-mono",
              readinessIndex >= 85 ? "text-emerald-700" : readinessIndex >= 60 ? "text-amber-700" : "text-rose-700"
            )}>
              {readinessIndex}%
            </span>
            <span className="text-xs text-natural-tan font-bold">Exam Prepared</span>
          </div>
          <div className="w-full bg-natural-bg h-2 rounded-full overflow-hidden mt-2">
            <div 
              className={cn(
                "h-full transition-all duration-500",
                readinessIndex >= 85 ? "bg-emerald-600" : readinessIndex >= 60 ? "bg-amber-500" : "bg-rose-500"
              )}
              style={{ width: `${Math.min(100, readinessIndex)}%` }}
            />
          </div>
        </div>

        {/* Study Hours Budget */}
        <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
            Active Study Hours Needed
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-mono text-natural-text">
              {remainingHoursNeeded.toFixed(0)}h
            </span>
            <span className="text-xs text-natural-tan font-bold">to attain 100% mastery</span>
          </div>
          <p className="text-[11px] text-natural-tan">
            Based on unvisited and review-needed topics in syllabus.
          </p>
        </div>

        {/* Daily Pacing Target */}
        <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
              Exam Timeline Pacing
            </span>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="text-[11px] font-bold text-natural-text bg-natural-bg/50 border border-natural-border rounded-lg px-2 py-0.5"
            />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-mono text-purple-900">
              {dailyHoursRecommended}h
            </span>
            <span className="text-xs text-natural-tan font-bold">/ day ({diffDays} days left)</span>
          </div>
          <p className="text-[11px] text-natural-tan">
            Recommended focus window to cover all remaining weights.
          </p>
        </div>
      </div>

      {/* Course Title & Filter Controls */}
      <div className="bg-white rounded-3xl border border-natural-border p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1 flex-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Target Assessment / Course</label>
            <input
              type="text"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              className="w-full serif text-xl font-bold text-natural-text bg-transparent border-0 focus:ring-0 focus:outline-none"
            />
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-1.5 bg-natural-bg p-1 rounded-xl">
            {(['all', 'unvisited', 'review', 'proficient', 'mastered'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setFilterConfidence(lvl)}
                className={cn(
                  "px-2.5 py-1 text-xs font-bold rounded-lg capitalize transition-all",
                  filterConfidence === lvl ? "bg-white text-natural-text shadow-2xs" : "text-natural-tan hover:text-natural-text"
                )}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Topics Table / List */}
        <div className="space-y-3 pt-2">
          {filteredTopics.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 bg-natural-bg/30 border border-natural-border rounded-2xl space-y-3 hover:border-natural-sage/70 transition-all"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan">
                    {item.module} • ~{item.weightPercentage}% Exam Weight • {item.estimatedHours}h Study Budget
                  </span>
                  <h4 className="text-sm font-bold text-natural-text">{item.topic}</h4>
                </div>

                {/* 4-State Confidence Matrix Selector */}
                <div className="flex items-center gap-1 bg-white p-1 border border-natural-border rounded-xl">
                  <button
                    type="button"
                    onClick={() => handleUpdateConfidence(item.id, 'unvisited')}
                    className={cn(
                      "px-2 py-1 text-[11px] font-bold rounded-lg transition-all",
                      item.confidence === 'unvisited'
                        ? "bg-rose-100 text-rose-900 font-black border border-rose-200"
                        : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    🔴 Unvisited
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdateConfidence(item.id, 'review')}
                    className={cn(
                      "px-2 py-1 text-[11px] font-bold rounded-lg transition-all",
                      item.confidence === 'review'
                        ? "bg-amber-100 text-amber-900 font-black border border-amber-200"
                        : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    🟠 Review
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdateConfidence(item.id, 'proficient')}
                    className={cn(
                      "px-2 py-1 text-[11px] font-bold rounded-lg transition-all",
                      item.confidence === 'proficient'
                        ? "bg-blue-100 text-blue-900 font-black border border-blue-200"
                        : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    🟡 Proficient
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdateConfidence(item.id, 'mastered')}
                    className={cn(
                      "px-2 py-1 text-[11px] font-bold rounded-lg transition-all",
                      item.confidence === 'mastered'
                        ? "bg-emerald-100 text-emerald-950 font-black border border-emerald-200"
                        : "text-natural-tan hover:text-natural-text"
                    )}
                  >
                    🟢 Mastered
                  </button>
                </div>
              </div>

              {/* Core Concepts Sub-items */}
              {item.coreConcepts.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.coreConcepts.map((concept, cIdx) => (
                    <span key={cIdx} className="px-2 py-0.5 bg-white border border-natural-border/60 text-[10px] font-medium text-natural-text/90 rounded-md">
                      {concept}
                    </span>
                  ))}
                  <span className="text-[10px] text-natural-tan ml-auto italic self-center">
                    Review: {item.recommendedReviewFrequency}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add Topic Row */}
        <button
          type="button"
          onClick={handleAddTopic}
          className="w-full py-3 border border-dashed border-natural-border hover:border-natural-sage text-natural-tan hover:text-natural-text text-xs font-bold rounded-2xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Exam Topic</span>
        </button>
      </div>

      {/* AI Syllabus Deconstruct Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-3xl border border-natural-border max-w-xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-natural-border pb-3">
              <h3 className="serif text-xl font-bold text-natural-text flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-600" />
                AI Syllabus Deconstruct & Audit
              </h3>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="text-natural-tan hover:text-natural-text text-xs font-bold"
              >
                ✕ Close
              </button>
            </div>

            <p className="text-xs text-natural-tan leading-relaxed">
              Paste your course syllabus, lecture outline, or exam topic list below. The curriculum AI will extract chapters, calculate realistic study budgets, and construct an audit matrix.
            </p>

            <textarea
              value={syllabusInput}
              onChange={(e) => setSyllabusInput(e.target.value)}
              rows={6}
              placeholder="Paste course syllabus or topic list here (e.g. Unit 1: Multivariable Calculus, Unit 2: Linear Optimization, Unit 3: Thermodynamics)..."
              className="w-full p-3.5 bg-natural-bg/40 border border-natural-border rounded-2xl text-xs focus:outline-none focus:border-natural-sage text-natural-text"
            />

            {auditError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{auditError}</span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 text-xs font-bold text-natural-tan hover:text-natural-text"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAuditSyllabus}
                disabled={isAuditingSyllabus || !syllabusInput.trim()}
                className="px-5 py-2.5 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-all disabled:opacity-50"
              >
                {isAuditingSyllabus ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Auditing Syllabus...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Mastery Matrix</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
