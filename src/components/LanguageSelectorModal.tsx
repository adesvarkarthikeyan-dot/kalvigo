import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Check, Sparkles, X, Search } from 'lucide-react';
import { useLanguage, LANGUAGES, LanguageOption } from '../lib/LanguageContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function LanguageSelectorModal({ isOpen, onClose }: Props) {
  const { language, setLanguageByCode, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filtered = LANGUAGES.filter(l => 
    l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.nativeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indianLangs = filtered.filter(l => l.region === 'India');
  const globalLangs = filtered.filter(l => l.region === 'Global');

  const handleSelect = (lang: LanguageOption) => {
    setLanguageByCode(lang.code);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white border border-natural-border rounded-[32px] max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
        >
          {/* Modal Header */}
          <div className="p-6 sm:p-8 border-b border-natural-border bg-gradient-to-r from-natural-bg/50 to-white flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-natural-sage/10 text-natural-sage flex items-center justify-center font-bold text-xl">
                  <Globe className="w-6 h-6 text-natural-sage" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="serif text-xl sm:text-2xl font-bold text-natural-text">{t('languageModalTitle')}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-natural-sage/10 text-natural-sage text-[10px] font-black uppercase tracking-wider">
                      70+ Languages
                    </span>
                  </div>
                  <p className="text-xs text-natural-tan font-medium mt-0.5">
                    {t('languageModalDesc')}
                  </p>
                </div>
              </div>
              <button 
                onClick={onClose}
                type="button"
                aria-label="Close language selector modal"
                title="Close language selector"
                className="p-2 text-natural-tan hover:text-natural-text hover:bg-natural-bg rounded-full transition-all"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Language Search Input */}
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-natural-tan" />
              <input
                type="text"
                placeholder="Search languages by name (e.g. Tamil, French, Japanese, Spanish)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-natural-border rounded-2xl pl-10 pr-4 py-2.5 text-xs font-medium text-natural-text placeholder-natural-tan/70 outline-none focus:border-natural-sage focus:ring-2 focus:ring-natural-sage/20 transition-all"
              />
            </div>
          </div>

          {/* Modal Content - Language Grid */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar">
            {/* Indian Languages Section */}
            {indianLangs.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-natural-sage">
                  <Sparkles className="w-4 h-4 text-natural-sage" />
                  <span>Indian Regional Languages ({indianLangs.length})</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {indianLangs.map((lang) => {
                    const isSelected = language.code === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => handleSelect(lang)}
                        className={`p-3.5 rounded-2xl text-left border transition-all flex items-center justify-between group ${
                          isSelected 
                            ? 'bg-natural-sage/10 border-natural-sage text-natural-text ring-2 ring-natural-sage/20 shadow-sm' 
                            : 'bg-white border-natural-border text-natural-text hover:border-natural-sage/50 hover:bg-natural-bg/40'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-base">{lang.flag}</span>
                            <span className="text-sm font-bold text-natural-text truncate">{lang.nativeName}</span>
                          </div>
                          <span className="text-[10px] font-medium text-natural-tan block truncate mt-0.5">
                            {lang.name}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-natural-sage text-white flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Global Languages Section */}
            {globalLangs.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-natural-tan">
                  <Globe className="w-4 h-4" />
                  <span>Global Languages ({globalLangs.length})</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {globalLangs.map((lang) => {
                    const isSelected = language.code === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => handleSelect(lang)}
                        className={`p-3.5 rounded-2xl text-left border transition-all flex items-center justify-between group ${
                          isSelected 
                            ? 'bg-natural-sage/10 border-natural-sage text-natural-text ring-2 ring-natural-sage/20 shadow-sm' 
                            : 'bg-white border-natural-border text-natural-text hover:border-natural-sage/50 hover:bg-natural-bg/40'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-base">{lang.flag}</span>
                            <span className="text-sm font-bold text-natural-text truncate">{lang.nativeName}</span>
                          </div>
                          <span className="text-[10px] font-medium text-natural-tan block truncate mt-0.5">
                            {lang.name}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-natural-sage text-white flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {filtered.length === 0 && (
              <div className="text-center py-12 text-natural-tan">
                <p className="text-sm font-bold">No languages found matching "{searchQuery}"</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-xs text-natural-sage underline font-semibold"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-natural-border bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-natural-tan font-medium">
                Active: <strong className="text-natural-text font-bold">{language.nativeName} ({language.name})</strong>
              </span>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-natural-sage hover:bg-natural-text text-white font-bold rounded-full text-xs shadow-lg shadow-natural-sage/20 transition-all flex items-center gap-2"
            >
              <span>{t('confirmLanguage')}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
