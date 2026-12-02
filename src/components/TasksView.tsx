import React, { useState, useEffect } from 'react';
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
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Calendar, 
  Flag,
  ChevronDown,
  Filter
} from 'lucide-react';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'done';
  dueDate?: any;
  userId: string;
}

export default function TasksView() {
  const { user, isGuest } = useAuth();
  const { t } = useLanguage();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('all');

  // Firestore sync for all users (including anonymous guest users)
  useEffect(() => {
    if (isGuest) {
      const saved = localStorage.getItem('nexus_guest_tasks') || localStorage.getItem('nova_guest_tasks');
      if (saved) {
        try {
          setTasks(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse guest tasks", e);
          setTasks([]);
        }
      } else {
        setTasks([]);
      }
      return;
    }

    if (!user) return;

    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Task[];
      
      // Auto-migrate local guest tasks to Firestore
      const localStr = localStorage.getItem('nova_guest_tasks') || localStorage.getItem('nexus_guest_tasks');
      if (localStr) {
        try {
          const local = JSON.parse(localStr) as any[];
          if (local && local.length > 0) {
            for (const localTask of local) {
              if (!tasksData.some(t => t.title === localTask.title && t.dueDate === localTask.dueDate)) {
                await addDoc(collection(db, 'tasks'), {
                  title: localTask.title,
                  status: localTask.status || 'todo',
                  userId: user.uid,
                  dueDate: localTask.dueDate || null,
                  createdAt: serverTimestamp(),
                  updatedAt: serverTimestamp()
                });
              }
            }
          }
        } catch (e) {
          console.error("Task migration error:", e);
        } finally {
          localStorage.removeItem('nova_guest_tasks');
          localStorage.removeItem('nexus_guest_tasks');
        }
      } else {
        setTasks(tasksData);
      }
    });

    return unsubscribe;
  }, [user, isGuest]);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    if (!isGuest && !user) return;

    const dueDate = newTaskDueDate ? new Date(newTaskDueDate).toISOString() : null;

    if (isGuest) {
      const newTask: Task = {
        id: Math.random().toString(36).substring(7),
        title: newTaskTitle,
        status: 'todo',
        dueDate: dueDate,
        userId: 'guest'
      };
      const updated = [newTask, ...tasks];
      setTasks(updated);
      localStorage.setItem('nexus_guest_tasks', JSON.stringify(updated));
    } else if (user) {
      await addDoc(collection(db, 'tasks'), {
        title: newTaskTitle,
        status: 'todo',
        userId: user.uid,
        dueDate: dueDate,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }
    
    setNewTaskTitle('');
    setNewTaskDueDate('');
  };

  const toggleTaskStatus = async (task: Task) => {
    if (!isGuest && !user) return;
    const newStatus: 'todo' | 'done' = task.status === 'done' ? 'todo' : 'done';
    const completedAtValue = newStatus === 'done' ? new Date().toISOString() : null;
    
    if (isGuest) {
      const updated = tasks.map(t => t.id === task.id ? { ...t, status: newStatus, completedAt: completedAtValue } : t);
      setTasks(updated);
      localStorage.setItem('nexus_guest_tasks', JSON.stringify(updated));
    } else if (user) {
      await updateDoc(doc(db, 'tasks', task.id), {
        status: newStatus,
        completedAt: completedAtValue,
        updatedAt: serverTimestamp()
      });
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!isGuest && !user) return;

    if (isGuest) {
      const updated = tasks.filter(t => t.id !== id);
      setTasks(updated);
      localStorage.setItem('nexus_guest_tasks', JSON.stringify(updated));
    } else if (user) {
      await deleteDoc(doc(db, 'tasks', id));
    }
  };

  const formatTaskDate = (dueDate: any) => {
    if (!dueDate) return null;
    if (dueDate.toDate) return format(dueDate.toDate(), 'MMMM d');
    return format(new Date(dueDate), 'MMMM d');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'all') return true;
    return t.status === filter;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="serif text-5xl font-medium italic">{t('tasks')}</h2>
          <p className="text-natural-tan font-semibold mt-2">{t('activeTasks')}</p>
        </div>
        <div className="flex gap-2 bg-white p-1.5 rounded-full border border-natural-border shadow-sm">
          {(['all', 'todo', 'done'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                filter === f ? "bg-natural-sage text-white shadow-md" : "text-natural-tan hover:text-natural-text"
              )}
            >
              {f === 'all' ? t('viewAll') : f === 'todo' ? t('activeTasks') : t('completedTasks')}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleAddTask} className="flex flex-col gap-4 group">
        <div className="relative">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
            <Plus className={cn("w-6 h-6 text-natural-tan transition-colors group-focus-within:text-natural-sage")} />
          </div>
          <input 
            type="text" 
            placeholder={t('newTask')}
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="w-full bg-white border border-natural-border rounded-[32px] pl-16 pr-6 py-6 text-lg focus:ring-8 focus:ring-natural-sage/5 focus:border-natural-sage outline-none transition-all placeholder:text-natural-tan/30 shadow-sm"
          />
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Calendar className="w-5 h-5 absolute left-6 top-1/2 -translate-y-1/2 text-natural-tan" />
            <input 
              type="date"
              value={newTaskDueDate}
              onChange={(e) => setNewTaskDueDate(e.target.value)}
              className="w-full bg-white border border-natural-border rounded-2xl pl-16 pr-6 py-4 text-sm focus:ring-4 focus:ring-natural-sage/5 focus:border-natural-sage outline-none transition-all text-natural-text"
            />
          </div>
          
          <button 
            type="submit"
            disabled={!newTaskTitle.trim()}
            className={cn(
              "px-10 py-4 bg-natural-sage text-white text-xs font-bold uppercase tracking-[0.2em] rounded-2xl transition-all hover:bg-natural-text shadow-lg shadow-natural-sage/20 disabled:opacity-50",
            )}
          >
            Initialize Objective
          </button>
        </div>
      </form>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => (
            <motion.div
              layout
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={cn(
                "group flex items-center gap-6 p-6 rounded-[32px] border transition-all",
                task.status === 'done' 
                  ? "bg-natural-bg/50 border-natural-border grayscale opacity-50" 
                  : "bg-white border-natural-border hover:border-natural-sage shadow-sm hover:shadow-md"
              )}
            >
              <button 
                onClick={() => toggleTaskStatus(task)}
                className={cn(
                  "p-1.5 rounded-xl transition-all",
                  task.status === 'done' ? "bg-natural-sage/10 text-natural-sage" : "bg-natural-bg text-natural-tan hover:text-natural-sage"
                )}
              >
                {task.status === 'done' ? <CheckCircle2 className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
              </button>
              
              <div className="flex-1 min-w-0">
                <h4 className={cn("text-lg font-bold transition-all truncate", task.status === 'done' && "line-through opacity-50")}>
                  {task.title}
                </h4>
                <div className="flex items-center gap-6 mt-1.5">
                  <div className="flex items-center gap-2 text-[10px] text-natural-tan uppercase tracking-[0.2em] font-black">
                    <Flag className="w-3.5 h-3.5" />
                    Priority Insight
                  </div>
                  {task.dueDate && (
                    <div className="flex items-center gap-2 text-[10px] text-natural-tan uppercase tracking-[0.2em] font-black">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatTaskDate(task.dueDate)}
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={() => handleDeleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 p-3 text-natural-tan hover:text-red-400 transition-all hover:bg-red-50 rounded-2xl"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <div className="text-center py-24 border border-dashed border-natural-border rounded-[40px] bg-white/30">
            <CheckCircle2 className="w-16 h-16 text-natural-border mx-auto mb-6" />
            <h3 className="serif text-2xl italic text-natural-tan">All objectives cleared for now.</h3>
            <p className="text-sm text-natural-tan/60 mt-2">Your mission log is empty.</p>
          </div>
        )}
      </div>
    </div>
  );
}
