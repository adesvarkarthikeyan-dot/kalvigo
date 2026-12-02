import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Plus, 
  Clock, 
  CheckCircle2, 
  Star, 
  Calendar, 
  Search, 
  Trash2, 
  Edit3, 
  X, 
  Sparkles, 
  BarChart3, 
  BookOpen, 
  Target, 
  Award,
  Filter
} from 'lucide-react';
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
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';

export interface StudyLog {
  id: string;
  userId?: string;
  subject: string;
  durationMinutes: number;
  directivesCompleted: number;
  summary: string;
  focusRating: number; // 1 to 5
  date: string;
  createdAt?: any;
}

const DEFAULT_SAMPLE_LOGS: StudyLog[] = [];

export default function LogsView() {
  const { user, isGuest } = useAuth();
  const { t } = useLanguage();

  const [logs, setLogs] = useState<StudyLog[]>([]);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [editingLog, setEditingLog] = useState<StudyLog | null>(null);

  // Form states
  const [subject, setSubject] = useState('');
  const [duration, setDuration] = useState<number>(45);
  const [directives, setDirectives] = useState<number>(2);
  const [summary, setSummary] = useState('');
  const [focusRating, setFocusRating] = useState<number>(5);
  const [logDate, setLogDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');

  // Load logs
  useEffect(() => {
    if (isGuest) {
      const saved = localStorage.getItem('nexus_study_logs');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const cleanLogs = Array.isArray(parsed) 
            ? parsed.filter((l: any) => !['log_1', 'log_2', 'log_3', 'log_4'].includes(l.id))
            : [];
          setLogs(cleanLogs);
          localStorage.setItem('nexus_study_logs', JSON.stringify(cleanLogs));
        } catch (e) {
          console.error(e);
          setLogs([]);
        }
      } else {
        setLogs([]);
        localStorage.setItem('nexus_study_logs', JSON.stringify([]));
      }
      return;
    }

    if (!user) {
      setLogs([]);
      return;
    }

    const q = query(
      collection(db, 'study_logs'), 
      where('userId', '==', user.uid),
      orderBy('date', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loaded: StudyLog[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as StudyLog[];

      setLogs(loaded);
    });

    return () => unsubscribe();
  }, [user, isGuest]);

  const saveLogsLocal = (updatedLogs: StudyLog[]) => {
    setLogs(updatedLogs);
    if (isGuest) {
      localStorage.setItem('nexus_study_logs', JSON.stringify(updatedLogs));
    }
  };

  // Synchronize focus metrics with dashboard telemetry
  const syncFocusTelemetry = (addedMinutes: number, dateStr: string) => {
    try {
      // Update total focus minutes
      const currentMinutes = parseInt(localStorage.getItem('nexus_focus_minutes') || '0', 10);
      localStorage.setItem('nexus_focus_minutes', (currentMinutes + addedMinutes).toString());

      // Update focus history log array
      let history: { date: string; minutes: number }[] = [];
      const savedHist = localStorage.getItem('nexus_focus_history');
      if (savedHist) {
        try { history = JSON.parse(savedHist); } catch (e) { console.error(e); }
      }
      history.push({ date: new Date(dateStr).toISOString(), minutes: addedMinutes });
      localStorage.setItem('nexus_focus_history', JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  };

  // Submit new or edited log
  const handleSaveLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;

    const newLogObj: StudyLog = {
      id: editingLog ? editingLog.id : `log_${Date.now()}`,
      userId: user?.uid,
      subject: subject.trim(),
      durationMinutes: Number(duration) || 30,
      directivesCompleted: Number(directives) || 0,
      summary: summary.trim(),
      focusRating: Number(focusRating) || 5,
      date: logDate || new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };

    if (isGuest) {
      let updated: StudyLog[];
      if (editingLog) {
        updated = logs.map(l => l.id === editingLog.id ? newLogObj : l);
      } else {
        updated = [newLogObj, ...logs];
        syncFocusTelemetry(newLogObj.durationMinutes, newLogObj.date);
      }
      saveLogsLocal(updated);
    } else if (user) {
      try {
        if (editingLog) {
          await updateDoc(doc(db, 'study_logs', editingLog.id), {
            subject: newLogObj.subject,
            durationMinutes: newLogObj.durationMinutes,
            directivesCompleted: newLogObj.directivesCompleted,
            summary: newLogObj.summary,
            focusRating: newLogObj.focusRating,
            date: newLogObj.date,
            updatedAt: serverTimestamp()
          });
        } else {
          await addDoc(collection(db, 'study_logs'), {
            ...newLogObj,
            createdAt: serverTimestamp()
          });
          syncFocusTelemetry(newLogObj.durationMinutes, newLogObj.date);
        }
      } catch (err) {
        console.error("Firestore save log error:", err);
      }
    }

    // Reset Form
    setIsLogModalOpen(false);
    setEditingLog(null);
    setSubject('');
    setDuration(45);
    setDirectives(2);
    setSummary('');
    setFocusRating(5);
  };

  const handleDeleteLog = async (logId: string) => {
    if (!confirm("Are you sure you want to delete this study log entry?")) return;

    if (isGuest) {
      saveLogsLocal(logs.filter(l => l.id !== logId));
    } else if (user) {
      try {
        await deleteDoc(doc(db, 'study_logs', logId));
      } catch (err) {
        console.error("Firestore delete log error:", err);
      }
    }
  };

  const openEditModal = (log: StudyLog) => {
    setEditingLog(log);
    setSubject(log.subject);
    setDuration(log.durationMinutes);
    setDirectives(log.directivesCompleted);
    setSummary(log.summary);
    setFocusRating(log.focusRating);
    setLogDate(log.date);
    setIsLogModalOpen(true);
  };

  const openNewModal = () => {
    setEditingLog(null);
    setSubject('');
    setDuration(45);
    setDirectives(2);
    setSummary('');
    setFocusRating(5);
    setLogDate(new Date().toISOString().split('T')[0]);
    setIsLogModalOpen(true);
  };

  // Compute total statistics
  const totalMinutes = logs.reduce((acc, curr) => acc + (curr.durationMinutes || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const totalDirectives = logs.reduce((acc, curr) => acc + (curr.directivesCompleted || 0), 0);
  const avgRating = logs.length > 0 ? (logs.reduce((acc, curr) => acc + (curr.focusRating || 5), 0) / logs.length).toFixed(1) : '5.0';

  // Unique subjects
  const subjects = ['All', ...Array.from(new Set(logs.map(l => l.subject || 'General')))];

  // Filtered Logs
  const filteredLogs = logs.filter(l => {
    const matchesSearch = l.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          l.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || l.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="h-full flex flex-col max-w-6xl mx-auto space-y-8 pb-12">
      
      {/* HEADER */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="serif text-5xl font-medium italic">Study Logs</h2>
            <span className="px-3 py-1 bg-natural-sage/10 text-natural-sage border border-natural-sage/20 rounded-full text-xs font-bold uppercase tracking-wider">
              Telemetry & Journal
            </span>
          </div>
          <p className="text-natural-tan font-semibold mt-2">
            Record study sessions, key insights, completed objectives, and productivity metrics.
          </p>
        </div>

        <button
          onClick={openNewModal}
          className="px-6 py-3.5 bg-natural-sage hover:bg-natural-text text-white font-bold rounded-2xl shadow-lg shadow-natural-sage/20 transition-all flex items-center gap-2 text-xs uppercase tracking-wider shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Make Log</span>
        </button>
      </header>

      {/* STATS SUMMARY BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-natural-border rounded-3xl shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-natural-bg text-natural-sage rounded-2xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-natural-tan font-black">Total Time Logged</p>
            <p className="serif text-2xl font-bold text-natural-text mt-0.5">{totalHours} Hours</p>
          </div>
        </div>

        <div className="p-6 bg-white border border-natural-border rounded-3xl shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-natural-bg text-emerald-600 rounded-2xl">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-natural-tan font-black">Directives Accomplished</p>
            <p className="serif text-2xl font-bold text-emerald-700 mt-0.5">{totalDirectives} Directives</p>
          </div>
        </div>

        <div className="p-6 bg-white border border-natural-border rounded-3xl shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-natural-bg text-amber-500 rounded-2xl">
            <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-natural-tan font-black">Average Focus Rating</p>
            <p className="serif text-2xl font-bold text-natural-text mt-0.5">{avgRating} / 5.0</p>
          </div>
        </div>
      </div>

      {/* SEARCH & SUBJECT FILTERS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 border border-natural-border rounded-3xl shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-natural-tan" />
          <input
            type="text"
            placeholder="Search study logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-natural-bg/50 border border-natural-border rounded-2xl pl-10 pr-4 py-2 text-xs font-semibold outline-none focus:border-natural-sage transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 custom-scrollbar">
          {subjects.map(subj => (
            <button
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all whitespace-nowrap",
                selectedSubject === subj
                  ? "bg-natural-sage text-white shadow-md shadow-natural-sage/20"
                  : "bg-natural-bg text-natural-tan hover:text-natural-text border border-natural-border"
              )}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {/* LOGS TIMELINE LIST */}
      <div className="space-y-4">
        {filteredLogs.map(log => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-natural-border hover:border-natural-sage/60 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group"
          >
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 bg-natural-sage/10 text-natural-sage border border-natural-sage/20 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {log.subject}
                </span>

                <div className="flex items-center gap-1.5 text-xs font-bold text-natural-tan">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{log.date}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{log.durationMinutes} mins</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-natural-tan bg-natural-bg px-2.5 py-0.5 rounded-full border border-natural-border">
                  <Target className="w-3.5 h-3.5 text-natural-sage" />
                  <span>{log.directivesCompleted} Directives</span>
                </div>
              </div>

              <p className="text-sm font-medium text-natural-text leading-relaxed">
                {log.summary || 'No detailed log summary written.'}
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-natural-border/60 pt-3 md:pt-0 shrink-0">
              {/* Focus Rating Stars */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={cn(
                      "w-4 h-4",
                      star <= log.focusRating ? "fill-amber-400 text-amber-500" : "text-natural-border"
                    )}
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(log)}
                  className="p-2 hover:bg-natural-bg rounded-xl text-natural-tan hover:text-natural-text transition-colors"
                  title="Edit Log"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteLog(log.id)}
                  className="p-2 hover:bg-red-50 rounded-xl text-natural-tan hover:text-red-600 transition-colors"
                  title="Delete Log"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {filteredLogs.length === 0 && (
          <div className="py-16 text-center bg-white border border-natural-border rounded-3xl space-y-4">
            <FileText className="w-12 h-12 text-natural-tan/40 mx-auto" />
            <div className="space-y-1">
              <p className="serif text-xl font-medium italic">No study logs found</p>
              <p className="text-xs text-natural-tan font-semibold">
                Click "Make Log" to record your study session, duration, and directives!
              </p>
            </div>
            <button
              onClick={openNewModal}
              className="px-5 py-2.5 bg-natural-sage text-white font-bold rounded-2xl text-xs inline-flex items-center gap-2 shadow-md hover:bg-natural-text transition-all"
            >
              <Plus className="w-4 h-4" /> Make Log
            </button>
          </div>
        )}
      </div>

      {/* MAKE LOG / EDIT LOG MODAL */}
      <AnimatePresence>
        {isLogModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-natural-border rounded-3xl max-w-lg w-full p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar my-8"
            >
              <div className="flex justify-between items-center border-b border-natural-border pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-natural-sage/10 text-natural-sage rounded-2xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="serif text-2xl font-bold italic">
                      {editingLog ? 'Edit Study Log' : 'Make Study Log'}
                    </h3>
                    <p className="text-xs text-natural-tan font-semibold mt-0.5">
                      Log your study focus time and directives.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsLogModalOpen(false)}
                  className="p-2 hover:bg-natural-bg rounded-full text-natural-tan hover:text-natural-text transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveLog} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Subject / Course Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Quantum Physics, Calculus, Organic Chemistry"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Duration (Minutes)</label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={720}
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Directives Completed</label>
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={directives}
                      onChange={(e) => setDirectives(Number(e.target.value))}
                      className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Log Date</label>
                    <input
                      type="date"
                      required
                      value={logDate}
                      onChange={(e) => setLogDate(e.target.value)}
                      className="w-full bg-natural-bg/50 border border-natural-border rounded-xl px-4 py-2.5 text-xs font-semibold outline-none focus:border-natural-sage"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Focus Rating</label>
                    <div className="flex items-center gap-1 py-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFocusRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={cn(
                              "w-5 h-5",
                              star <= focusRating ? "fill-amber-400 text-amber-500" : "text-natural-border"
                            )}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-natural-tan">Summary / Key Insights</label>
                  <textarea
                    rows={4}
                    placeholder="Describe what you accomplished during this session, key concepts mastered, and takeaway points..."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="w-full bg-natural-bg/50 border border-natural-border rounded-xl p-3 text-xs font-semibold outline-none focus:border-natural-sage leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-natural-border">
                  <button
                    type="button"
                    onClick={() => setIsLogModalOpen(false)}
                    className="px-5 py-2.5 border border-natural-border rounded-xl text-xs font-bold hover:bg-natural-bg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-xl shadow-md transition-all"
                  >
                    {editingLog ? 'Update Log' : 'Save Log'}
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
