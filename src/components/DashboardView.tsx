import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Zap, 
  BookOpen, 
  CheckCircle2,
  AlertCircle,
  Circle,
  ArrowRight,
  Sparkles,
  BarChart3,
  CalendarDays,
  FileText,
  Plus,
  Lightbulb,
  Binary,
  Columns2,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { db } from '../lib/firebase';
import { cn } from '../lib/utils';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { isJuniorOrSecondaryClass } from '../lib/contentCategories';
import { Tag, HelpCircle } from 'lucide-react';
import StudyAnalytics from './StudyAnalytics';

interface DashboardViewProps {
  onNavigate?: (view: any) => void;
}

export default function DashboardView({ onNavigate }: DashboardViewProps) {
  const { user, isGuest, accountName, studentClass, setStudentClass } = useAuth();
  const { language, t } = useLanguage();
  const [notes, setNotes] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [focusMinutes, setFocusMinutes] = useState<number>(0);

  useEffect(() => {
    // Load focus minutes
    const savedFocus = localStorage.getItem('nexus_focus_minutes');
    if (savedFocus) {
      setFocusMinutes(parseInt(savedFocus, 10) || 0);
    }

    if (isGuest || !user) {
      // Load notes from local storage
      const savedNotes = localStorage.getItem('nexus_guest_notes');
      if (savedNotes) {
        try {
          setNotes(JSON.parse(savedNotes));
        } catch (e) {
          console.error(e);
        }
      }

      // Load tasks
      const savedTasks = localStorage.getItem('nexus_guest_tasks');
      if (savedTasks) {
        try {
          setTasks(JSON.parse(savedTasks));
        } catch (e) {
          console.error(e);
        }
      }
      return;
    }

    if (!user) return;

    // Load notes and tasks from Firestore
    const notesQuery = query(
      collection(db, 'notes'),
      where('userId', '==', user.uid),
      orderBy('updatedAt', 'desc')
    );
    const tasksQuery = query(
      collection(db, 'tasks'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubNotes = onSnapshot(notesQuery, (snapshot) => {
      setNotes(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const unsubTasks = onSnapshot(tasksQuery, (snapshot) => {
      setTasks(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubNotes();
      unsubTasks();
    };
  }, [user, isGuest]);

  const toggleTaskStatus = async (task: any) => {
    const newStatus = task.status === 'done' ? 'todo' : 'done';
    const completedAtValue = newStatus === 'done' ? new Date().toISOString() : null;
    
    if (isGuest) {
      const updatedTasks = tasks.map(t => 
        t.id === task.id ? { ...t, status: newStatus, completedAt: completedAtValue } : t
      );
      setTasks(updatedTasks);
      localStorage.setItem('nexus_guest_tasks', JSON.stringify(updatedTasks));
    } else {
      await updateDoc(doc(db, 'tasks', task.id), {
        status: newStatus,
        completedAt: completedAtValue,
        updatedAt: serverTimestamp()
      });
    }
  };

  const displayTasks = tasks;
  const displayNotes = notes;

  const tasksDoneCount = displayTasks.filter(t => t.status === 'done').length;
  const totalTasksCount = displayTasks.length;
  const activeTasks = displayTasks.filter(t => t.status !== 'done').slice(0, 3);
  const recentNotes = displayNotes.slice(0, 3);

  const focusHours = Math.round((focusMinutes / 60) * 10) / 10;
  const totalAcademicAssets = notes.length + totalTasksCount;

  const stats = [
    { label: 'Weekly Focus', value: focusMinutes >= 60 ? `${focusHours}h` : `${focusMinutes}m`, change: 'Active timer', icon: Clock, color: 'text-natural-sage' },
    { label: 'Tasks Status', value: `${tasksDoneCount}/${totalTasksCount}`, change: `${totalTasksCount - tasksDoneCount} pending`, icon: CheckCircle2, color: 'text-natural-sage' },
    { label: 'Notes Recorded', value: `${notes.length}`, change: 'Saved locally', icon: BookOpen, color: 'text-natural-tan' },
    { label: 'Academic Assets', value: `${totalAcademicAssets}`, change: 'System Total', icon: FileText, color: 'text-natural-sage' },
  ];

  // Get chart data for Recharts
  const getChartData = () => {
    const days = [];
    const now = new Date();

    // Load focus history from local storage
    let focusLog: { date: string; minutes: number }[] = [];
    try {
      const historyStr = localStorage.getItem('nexus_focus_history');
      if (historyStr) {
        focusLog = JSON.parse(historyStr);
      }
    } catch (e) {
      console.error(e);
    }

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      const dayName = d.toLocaleDateString(undefined, { weekday: 'short' });
      
      // Filter focus logs for this day
      const dayStart = new Date(d);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(d);
      dayEnd.setHours(23, 59, 59, 999);

      // Calculate actual logged focus minutes for this day
      const loggedFocus = focusLog
        .filter(item => {
          const itemDate = new Date(item.date);
          return itemDate >= dayStart && itemDate <= dayEnd;
        })
        .reduce((sum, item) => sum + item.minutes, 0);

      // If today, add the current session's live total focus minutes if any
      const todayExtraFocus = i === 0 ? focusMinutes : 0;

      // Calculate actual completed tasks for this day
      const completedTasksCount = tasks.filter(task => {
        if (task.status !== 'done' || !task.completedAt) return false;
        
        let completedDate: Date;
        if (task.completedAt.toDate) {
          completedDate = task.completedAt.toDate();
        } else {
          completedDate = new Date(task.completedAt);
        }
        
        return completedDate >= dayStart && completedDate <= dayEnd;
      }).length;

      const finalFocus = loggedFocus > 0 ? loggedFocus : (i === 0 ? todayExtraFocus : 0);
      const finalTasks = completedTasksCount;

      days.push({
        date: dateStr,
        day: dayName,
        "Focus Minutes": finalFocus,
        "Completed Directives": finalTasks,
      });
    }
    return days;
  };

  const chartData = getChartData();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#3D4034] text-[#F5F5F0] p-4 rounded-2xl border border-natural-border shadow-xl text-xs space-y-1 font-mono">
          <p className="font-bold text-natural-tan uppercase tracking-wider">{label}</p>
          {payload.map((pld: any) => (
            <p key={pld.name} className="flex justify-between items-center gap-4">
              <span className="opacity-70">{pld.name}:</span>
              <span className="font-bold text-white">{pld.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="serif text-4xl sm:text-5xl font-medium italic">
            {t('welcome')}, {user?.displayName || accountName || 'Scholar'}
          </h2>
          <p className="text-natural-tan font-semibold mt-2">
            {language.code === 'ta' 
              ? 'கல்விகோ (KalviGo) கற்றல் களத்திற்கு நல்வரவு.' 
              : `Welcome to KalviGo - ${t('appSubtitle')}`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            type="button"
            onClick={() => onNavigate?.('logs')}
            className="bg-natural-sage text-white px-5 py-3 rounded-full font-bold shadow-lg shadow-natural-sage/20 hover:bg-natural-text transition-all flex items-center gap-2 text-xs uppercase tracking-wider cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Make Log
          </button>
          <button 
            type="button"
            onClick={() => onNavigate?.('notes')}
            className="bg-white border border-natural-border text-natural-text px-5 py-3 rounded-full font-bold shadow-sm hover:border-natural-sage transition-all flex items-center gap-2 text-xs uppercase tracking-wider cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-natural-sage" />
            {t('notes')}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white border border-natural-border rounded-[32px] group hover:border-natural-sage transition-all shadow-sm hover:shadow-md"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-natural-tan font-black mb-6">{stat.label}</p>
            <div className="flex justify-between items-end">
              <span className="text-4xl font-semibold tracking-tight">{stat.value}</span>
              <span className={cn("text-xs font-bold", stat.color)}>{stat.change}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Academic Workstations Quick Launch Grid or Secondary Foundational Hub */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-4"
      >
        {!isJuniorOrSecondaryClass(studentClass) ? (
          /* HIGHER CLASSES (11, 12, COLLEGE): 5 COGNITIVE WORKSTATIONS */
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="serif text-2xl font-bold italic text-natural-text">Academic Workstations & Mastery Tools</h3>
                <p className="text-xs text-natural-tan font-medium">Cognitive learning frameworks built without distractions, gamification, or social feeds.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-900 rounded-full text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Higher Classes Suite: {studentClass || 'Class 12'}</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Feynman Technique */}
              <div
                onClick={() => onNavigate?.('feynman')}
                className="p-5 bg-white border border-natural-border hover:border-amber-400 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-amber-800 transition-colors">Feynman Method</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Teach concepts in simple language to identify mental blindspots & cognitive gaps.</p>
                </div>
              </div>

              {/* Cornell Notes */}
              <div
                onClick={() => onNavigate?.('cornell')}
                className="p-5 bg-white border border-natural-border hover:border-emerald-500 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-emerald-800 transition-colors">Cornell Grid</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">3-zone recall structure with active recall Cover & Test mode and Anki TSV export.</p>
                </div>
              </div>

              {/* STEM & LaTeX */}
              <div
                onClick={() => onNavigate?.('stem')}
                className="p-5 bg-white border border-natural-border hover:border-blue-500 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Binary className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-blue-800 transition-colors">STEM & LaTeX Lab</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Equation sandbox, formula cheat sheet, unit converter & first-principles derivations.</p>
                </div>
              </div>

              {/* Exam Readiness */}
              <div
                onClick={() => onNavigate?.('exam-audit')}
                className="p-5 bg-white border border-natural-border hover:border-purple-500 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-purple-800 transition-colors">Exam Readiness</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Syllabus mastery index, weighted confidence matrix & study hours pacing budget.</p>
                </div>
              </div>

              {/* Dual Reader */}
              <div
                onClick={() => onNavigate?.('dual-reader')}
                className="p-5 bg-white border border-natural-border hover:border-natural-sage rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-natural-sage/10 text-natural-sage flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Columns2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-natural-sage transition-colors">Dual Reader</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Split-screen source document inspector, 1-click text clipper & AI synthesizer.</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* CLASSES 6, 7, 8, 9, 10: FOUNDATIONAL CURRICULUM & CATEGORIZATION HUB */
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="serif text-2xl font-bold italic text-natural-text">Curriculum & Study Foundations</h3>
                <p className="text-xs text-natural-tan font-medium">Core academic resources, categorized knowledge domains, textbooks, and interactive practice tailored for {studentClass || 'Class 10'}.</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1.5 bg-amber-50 border border-amber-200 text-amber-900 rounded-full text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                  <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
                  <span>Foundational Tier: {studentClass}</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Content Categorization Catalogue */}
              <div
                onClick={() => onNavigate?.('library')}
                className="p-5 bg-white border border-natural-border hover:border-indigo-500 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-indigo-700 transition-colors">Categorized Resources</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Browse 6 structured academic categories, search syllabus notes & formula guides.</p>
                </div>
              </div>

              {/* Digital Textbooks & Chapters */}
              <div
                onClick={() => onNavigate?.('library')}
                className="p-5 bg-white border border-natural-border hover:border-amber-500 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-amber-800 transition-colors">NCERT Textbooks</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Complete digital textbook library with chapter breakdowns & summaries.</p>
                </div>
              </div>

              {/* Flashcards & Spaced Repetition */}
              <div
                onClick={() => onNavigate?.('flashcards')}
                className="p-5 bg-white border border-natural-border hover:border-emerald-500 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-emerald-800 transition-colors">Interactive Flashcards</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Quick active recall decks for formulas, definitions, and vocabulary.</p>
                </div>
              </div>

              {/* Chapter Practice Quizzes */}
              <div
                onClick={() => onNavigate?.('quiz')}
                className="p-5 bg-white border border-natural-border hover:border-rose-500 rounded-3xl transition-all cursor-pointer group shadow-xs hover:shadow-md space-y-2.5"
              >
                <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-natural-text group-hover:text-rose-800 transition-colors">Practice Quizzes</h4>
                  <p className="text-[11px] text-natural-tan line-clamp-2 mt-0.5">Test your understanding with instant curriculum-aligned MCQs.</p>
                </div>
              </div>
            </div>
          </>
        )}
      </motion.div>

      {/* Productivity Intelligence Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        <div className="flex justify-between items-end">
          <div>
            <h3 className="serif text-3xl italic">Productivity Intelligence</h3>
            <p className="text-xs text-natural-tan uppercase tracking-[0.2em] font-black mt-1">Symmetrical telemetry of study dynamics</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-natural-sage font-bold">
            <TrendingUp className="w-4 h-4" />
            <span>Optimal trajectory maintained</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Focus Submersion Area Chart */}
          <div className="bg-white rounded-[40px] border border-natural-border p-8 shadow-sm hover:shadow-md transition-all flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-natural-tan font-black mb-1">Focus Distribution</p>
                <h4 className="serif text-xl italic font-medium">Weekly Active Mindminutes</h4>
              </div>
              <div className="p-3 bg-natural-bg rounded-2xl text-natural-sage">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8C9B7E" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#8C9B7E" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E6D9" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    stroke="#A89F82" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    dy={10}
                    style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}
                  />
                  <YAxis 
                    stroke="#A89F82" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    dx={-5}
                    style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="Focus Minutes" 
                    stroke="#8C9B7E" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#focusGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Directives Completion Bar Chart */}
          <div className="bg-white rounded-[40px] border border-natural-border p-8 shadow-sm hover:shadow-md transition-all flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-natural-tan font-black mb-1">Mission Log</p>
                <h4 className="serif text-xl italic font-medium">Completed Directives Daily</h4>
              </div>
              <div className="p-3 bg-natural-bg rounded-2xl text-natural-tan">
                <BarChart3 className="w-5 h-5" />
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8E6D9" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    stroke="#A89F82" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    dy={10}
                    style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}
                  />
                  <YAxis 
                    stroke="#A89F82" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    dx={-5}
                    allowDecimals={false}
                    style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="Completed Directives" 
                    fill="#A89F82" 
                    radius={[6, 6, 0, 0]}
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Study Analytics Donut Chart & Subject Breakdown */}
        <StudyAnalytics 
          tasks={tasks} 
          focusMinutes={focusMinutes} 
          studentClass={studentClass} 
          onNavigate={onNavigate} 
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Mission Directives */}
        <div className="lg:col-span-2 bg-white rounded-[40px] border border-natural-border overflow-hidden flex flex-col shadow-sm">
          <div className="p-8 border-b border-natural-bg flex justify-between items-center">
            <h3 className="serif text-2xl italic">Mission Directives</h3>
            <button 
              onClick={() => onNavigate?.('tasks')}
              className="text-xs font-bold text-natural-sage uppercase tracking-widest hover:underline flex items-center gap-1"
            >
              View Board <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <div className="p-8 flex-1 flex flex-col justify-start min-h-[300px]">
            {activeTasks.length > 0 ? (
              <div className="space-y-4 w-full">
                {activeTasks.map((task) => (
                  <div 
                    key={task.id}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-natural-border/60 hover:border-natural-sage/40 hover:bg-natural-bg/10 transition-all group"
                  >
                    <button 
                      onClick={() => toggleTaskStatus(task)}
                      className="text-natural-tan hover:text-natural-sage transition-all"
                    >
                      {task.status === 'done' ? (
                        <CheckCircle2 className="w-5 h-5 text-natural-sage" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>
                    <span className="font-semibold text-natural-text/90 truncate flex-1">{task.title}</span>
                    <button 
                      onClick={() => onNavigate?.('tasks')}
                      className="opacity-0 group-hover:opacity-100 text-[10px] text-natural-tan uppercase tracking-wider font-bold hover:text-natural-sage transition-all"
                    >
                      Detail
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-10 my-auto">
                <div className="w-16 h-16 bg-natural-bg rounded-2xl flex items-center justify-center mb-4">
                  <Target className="w-8 h-8 text-natural-tan" />
                </div>
                <p className="serif text-xl italic text-natural-tan">No active directives found.</p>
                <p className="text-sm text-natural-tan/60 mt-2 mb-6">Initialize new objectives in the Mission Board or record a study log.</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onNavigate?.('tasks')}
                    className="px-5 py-2.5 bg-natural-sage text-white font-bold rounded-2xl text-xs uppercase tracking-wider hover:bg-natural-text transition-all"
                  >
                    Mission Board
                  </button>
                  <button
                    onClick={() => onNavigate?.('logs')}
                    className="px-5 py-2.5 bg-natural-bg border border-natural-border text-natural-text font-bold rounded-2xl text-xs uppercase tracking-wider hover:border-natural-sage transition-all"
                  >
                    Make Log
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Intelligence Feed */}
        <div className="bg-natural-sidebar text-white p-10 rounded-[40px] flex flex-col shadow-2xl">
          <h3 className="serif text-2xl italic mb-8">Intelligence Feed</h3>
          
          <div className="flex-1 flex flex-col justify-start">
            {recentNotes.length > 0 ? (
              <div className="space-y-6">
                {recentNotes.map((note) => (
                  <div 
                    key={note.id}
                    onClick={() => onNavigate?.('notes')}
                    className="cursor-pointer group border-b border-white/10 pb-4 last:border-0 hover:border-natural-sage/50 transition-colors"
                  >
                    <h4 className="font-bold text-white group-hover:text-natural-sage transition-colors truncate">{note.title}</h4>
                    <p className="text-xs text-white/50 line-clamp-2 mt-1 leading-relaxed">
                      {note.content || 'Awaiting articulation...'}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-8 flex-1 flex flex-col items-center justify-center text-center opacity-60 my-auto">
                <BookOpen className="w-12 h-12 mb-2 text-natural-sage" />
                <p className="serif italic">Feed currently silent.</p>
                <p className="text-[10px] uppercase tracking-widest mt-2">Archive your research to see updates.</p>
              </div>
            )}
          </div>

          <button 
            onClick={() => onNavigate?.('notes')}
            className="w-full mt-10 py-4 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-natural-sidebar transition-all flex items-center justify-center gap-2"
          >
            <span>{t('notes') || 'Access Smart Notes'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
