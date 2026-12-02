import React from 'react';
import { motion } from 'motion/react';
import { 
  Lightbulb, 
  BookOpen, 
  Binary, 
  Target, 
  Columns2, 
  ShieldCheck, 
  GraduationCap, 
  Globe, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Download,
  KeyRound,
  FileText,
  Lock
} from 'lucide-react';
import kalvigoLogo from '../assets/images/kalvigo_logo_1785235367655.jpg';
import sanctuaryPreview from '../assets/images/kalvigo_sanctuary_preview_1787723737716.jpg';
import { useLanguage } from '../lib/LanguageContext';

interface WelcomeOverviewScreenProps {
  onProceedToLogin: (presetClass?: string) => void;
  onOpenLanguage: () => void;
  onInstallApp: () => void;
}

export default function WelcomeOverviewScreen({
  onProceedToLogin,
  onOpenLanguage,
  onInstallApp
}: WelcomeOverviewScreenProps) {
  const { language, t } = useLanguage();

  const coreFeatures = [
    {
      icon: Lightbulb,
      color: 'text-amber-700 bg-amber-500/10 border-amber-200',
      title: 'Feynman Technique Deconstructor',
      subtitle: 'Identify Mental Blindspots',
      desc: 'Teach concepts in simple language without jargon. AI detects comprehension gaps and formulates counter-questions for true first-principles mastery.'
    },
    {
      icon: Binary,
      color: 'text-blue-700 bg-blue-500/10 border-blue-200',
      title: 'STEM & LaTeX Formula Lab',
      subtitle: 'Equations & Derivations',
      desc: 'Interactive equation sandbox with physics & calculus quick-insert palettes, SI unit converter, and step-by-step mathematical proof explainer.'
    },
    {
      icon: BookOpen,
      color: 'text-emerald-700 bg-emerald-500/10 border-emerald-200',
      title: 'Cornell Notes & Active Recall',
      subtitle: 'Cover & Test Grid',
      desc: '3-zone recall structure with instant Cover & Test mode. Export your structured notes directly to Anki TSV flashcard decks with 1 click.'
    },
    {
      icon: Target,
      color: 'text-purple-700 bg-purple-500/10 border-purple-200',
      title: 'Exam Readiness & Syllabus Audit',
      subtitle: 'Weighted Mastery Matrix',
      desc: 'Calculate an objective syllabus coverage score. Set target exam dates to get a daily study pace budget and AI syllabus breakdown.'
    },
    {
      icon: Columns2,
      color: 'text-natural-sage bg-natural-sage/10 border-natural-sage/30',
      title: 'Dual-Pane Source Reader',
      subtitle: 'Cross-Referencing Workbench',
      desc: 'Split-screen document inspector allowing you to examine source chapters while clipping key excerpts and synthesizing notes.'
    },
    {
      icon: GraduationCap,
      color: 'text-indigo-700 bg-indigo-500/10 border-indigo-200',
      title: 'Higher Classes Academic Suite',
      subtitle: 'Grade 11, 12 & University',
      desc: 'Dedicated academic workstations specifically configured for Senior Secondary board exams, advanced STEM, and collegiate research.'
    }
  ];

  const valuePillars = [
    {
      title: 'Zero Gamification & No Distractions',
      desc: 'No artificial XP, leaderboards, streaks, or social notifications designed to fragment your deep attention.'
    },
    {
      title: 'Universal Student Key Authentication',
      desc: 'Connect with a simple private key and password with end-to-end PBKDF2 salted hash encryption on any device.'
    },
    {
      title: 'Offline-Ready PWA & Multi-Language',
      desc: 'Complete Tamil, English, and multi-language support designed for reliable local caching and fast mobile access.'
    }
  ];

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text flex flex-col justify-between selection:bg-natural-sage selection:text-white">
      {/* Navigation Header */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img 
            src={kalvigoLogo} 
            alt="KalviGo Logo" 
            className="w-11 h-11 rounded-2xl shadow-md border border-natural-border/60 object-cover"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="serif text-2xl font-bold italic tracking-tight text-natural-text">KalviGo</span>
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 text-[9px] font-black uppercase tracking-wider rounded-full">
                Sanctuary
              </span>
            </div>
            <p className="text-[11px] text-natural-tan font-medium">{t('appSubtitle')}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={onOpenLanguage}
            className="flex items-center gap-2 px-3.5 py-2 bg-white border border-natural-border hover:border-natural-sage rounded-full text-xs font-bold shadow-xs hover:shadow transition-all text-natural-text cursor-pointer"
          >
            <span className="text-sm">{language.flag}</span>
            <span className="hidden sm:inline font-bold">{language.nativeName}</span>
            <Globe className="w-3.5 h-3.5 text-natural-sage" />
          </button>

          {/* Direct Login CTA */}
          <button
            onClick={() => onProceedToLogin()}
            className="px-5 py-2.5 bg-natural-sage hover:bg-natural-text text-white text-xs font-bold rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Login to Sanctuary</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Hero Copy & Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-natural-sage/10 border border-natural-sage/30 rounded-full text-natural-sage text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cognitive Mastery & Academic Workstations</span>
            </div>

            <h1 className="serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight italic text-natural-text leading-[1.15]">
              Why Use <span className="text-natural-sage">KalviGo</span> for Higher Studies?
            </h1>

            <p className="text-sm sm:text-base text-natural-tan font-normal leading-relaxed max-w-2xl">
              KalviGo is a distraction-free academic workspace built specifically for serious high school, higher secondary (Classes 11–12), and university scholars. Unify active recall, Feynman deconstruction, LaTeX STEM labs, and Cornell note-taking under one clean sanctuary.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onProceedToLogin()}
                className="px-8 py-4 bg-natural-sage hover:bg-natural-text text-white font-bold text-sm rounded-full shadow-xl shadow-natural-sage/20 transition-all flex items-center gap-3 cursor-pointer group"
              >
                <KeyRound className="w-4 h-4 text-emerald-200 group-hover:scale-110 transition-transform" />
                <span>Enter Workspace (Login)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onProceedToLogin('Higher Classes (Grade 11-12 & College)')}
                className="px-6 py-4 bg-white border border-indigo-300 hover:border-indigo-500 text-indigo-900 font-bold text-xs rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-indigo-600" />
                <span>Higher Classes (11-12 & College)</span>
              </button>

              <button
                onClick={onInstallApp}
                className="px-5 py-4 bg-white border border-natural-border hover:border-natural-sage text-natural-text font-bold text-xs rounded-full shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-natural-sage" />
                <span>Install PWA</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-natural-border/60">
              <div>
                <span className="text-xs font-bold text-natural-text block">100% Focused</span>
                <span className="text-[11px] text-natural-tan">No ads or social feeds</span>
              </div>
              <div>
                <span className="text-xs font-bold text-natural-text block">Active Recall</span>
                <span className="text-[11px] text-natural-tan">Cover & test mode + Anki</span>
              </div>
              <div>
                <span className="text-xs font-bold text-natural-text block">STEM Ready</span>
                <span className="text-[11px] text-natural-tan">Full LaTeX & proof engine</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Sanctuary Preview Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-natural-border/80 shadow-2xl bg-white p-2">
              <img 
                src={sanctuaryPreview} 
                alt="KalviGo Study Sanctuary Preview" 
                className="w-full h-auto rounded-2xl object-cover aspect-[16/10] shadow-inner"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 bg-white/95 backdrop-blur-md rounded-2xl mt-2 border border-natural-border/50 text-left space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-natural-sage flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-natural-sage" />
                    Cognitive Sanctuary Engine
                  </span>
                  <span className="text-[9px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">
                    Higher Classes Active
                  </span>
                </div>
                <p className="text-xs font-semibold text-natural-text">
                  A serene, distraction-free environment calibrated for deep concentration and syllabus mastery.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Grid Section */}
        <section className="space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-natural-border/60 pb-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-natural-sage block mb-1">
                Advanced Academic Workstations
              </span>
              <h2 className="serif text-3xl font-bold italic text-natural-text">
                Tools Built for Serious Scholars
              </h2>
            </div>
            <button
              onClick={() => onProceedToLogin()}
              className="text-xs font-bold text-natural-sage hover:text-natural-text underline decoration-2 flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <span>Access All Features</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreFeatures.map((feat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-6 bg-white border border-natural-border hover:border-natural-sage rounded-3xl transition-all shadow-xs hover:shadow-md space-y-3 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${feat.color} group-hover:scale-105 transition-transform`}>
                    <feat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-natural-tan block">
                      {feat.subtitle}
                    </span>
                    <h3 className="text-base font-bold text-natural-text group-hover:text-natural-sage transition-colors">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-xs text-natural-tan font-normal leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-natural-border/40 flex items-center justify-between text-[11px] font-bold text-natural-sage">
                  <span>Available in Higher Classes</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why KalviGo vs Traditional Apps */}
        <section className="p-8 sm:p-10 bg-white border border-natural-border rounded-3xl shadow-sm text-left space-y-6">
          <div className="max-w-3xl space-y-2">
            <h3 className="serif text-2xl font-bold italic text-natural-text">
              The Philosophy Behind KalviGo
            </h3>
            <p className="text-xs sm:text-sm text-natural-tan font-normal leading-relaxed">
              Traditional study apps use flashing notifications, daily streaks, and gamification badges that create anxiety rather than deep comprehension. KalviGo is designed as a calm, minimalist sanctuary with empirical cognitive science frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {valuePillars.map((pillar, idx) => (
              <div key={idx} className="p-5 bg-natural-bg/50 rounded-2xl border border-natural-border/70 space-y-2">
                <div className="flex items-center gap-2 text-natural-sage font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{pillar.title}</span>
                </div>
                <p className="text-[11px] text-natural-tan font-normal leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-natural-border/60">
            <div className="text-xs text-natural-tan">
              Ready to start your study session? Choose your class level or key to log in.
            </div>
            <button
              onClick={() => onProceedToLogin()}
              className="w-full sm:w-auto px-8 py-3.5 bg-natural-sage hover:bg-natural-text text-white font-bold text-xs rounded-full shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Login</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 border-t border-natural-border/60 text-xs text-natural-tan flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span>© {new Date().getFullYear()} KalviGo Academic Sanctuary.</span>
          <span className="ml-2 font-medium">Support: <a href="mailto:thekalvi.go@gmail.com" className="underline hover:text-natural-text">thekalvi.go@gmail.com</a></span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenLanguage}
            className="hover:text-natural-text underline"
          >
            {language.nativeName} ({language.name})
          </button>
          <button
            onClick={() => onProceedToLogin()}
            className="font-bold text-natural-sage hover:text-natural-text"
          >
            Enter Sanctuary →
          </button>
        </div>
      </footer>
    </div>
  );
}
