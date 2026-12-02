import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Upload, 
  Sparkles, 
  User as UserIcon, 
  Bot,
  Plus,
  X,
  FileText,
  File,
  Loader2,
  BookOpen,
  Check
} from 'lucide-react';
import { cn, safeFetchJSON } from '../lib/utils';
import ReactMarkdown from 'react-markdown';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function TutorView() {
  const { user, isGuest } = useAuth();
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: language.code === 'ta' 
        ? 'வணக்கம் மாணவரே! நான் உங்கள் KalviGo AI ஆசிரியர். இன்று உங்கள் படிப்பில் நான் எவ்வாறு உதவ முடியும்? நீங்கள் கேள்விகள் கேட்கலாம் அல்லது ஆவணங்களைப் பதிவேற்றலாம்.'
        : `Welcome scholar! I am your KalviGo AI Tutor. How can I assist your learning journey today in ${language.nativeName}? You can ask questions or upload reference materials.`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [selectedLibraryAssets, setSelectedLibraryAssets] = useState<any[]>([]);
  const [libraryModalOpen, setLibraryModalOpen] = useState(false);
  const [libraryItems, setLibraryItems] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync available library assets for the picker modal
  useEffect(() => {
    if (!libraryModalOpen) return;

    if (isGuest) {
      const saved = localStorage.getItem('nexus_library');
      if (saved) {
        setLibraryItems(JSON.parse(saved));
      } else {
        setLibraryItems([]);
      }
    } else if (user) {
      const q = query(
        collection(db, 'library'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setLibraryItems(data);
      });
      return () => unsubscribe();
    }
  }, [libraryModalOpen, user, isGuest]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() && attachedFiles.length === 0 && selectedLibraryAssets.length === 0) return;
    if (isLoading) return;

    setIsLoading(true);
    let fileContext = '';

    // 1. Parse and extract text content from local file attachments
    if (attachedFiles.length > 0) {
      const readPromises = attachedFiles.map(file => {
        return new Promise<string>((resolve) => {
          const isText = file.type.startsWith('text/') || 
                         /\.(txt|md|json|js|ts|py|csv|html|css|xml)$/i.test(file.name);
          if (isText) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const text = event.target?.result as string || '';
              resolve(`[Attached Local Document: ${file.name}]\n${text}\n[End of ${file.name}]\n`);
            };
            reader.onerror = () => resolve(`[Attached Local Document: ${file.name} - Read failure]\n`);
            reader.readAsText(file);
          } else {
            resolve(`[Attached Local Document: ${file.name} - Non-text Binary Asset]\n`);
          }
        });
      });
      const localContents = await Promise.all(readPromises);
      fileContext += localContents.join('\n');
    }

    // 2. Append text content of selected Library assets
    if (selectedLibraryAssets.length > 0) {
      selectedLibraryAssets.forEach(asset => {
        if (asset.content) {
          fileContext += `[Library Document: ${asset.name}]\n${asset.content}\n[End of ${asset.name}]\n`;
        } else {
          fileContext += `[Library Document: ${asset.name} - Metadata: Type=${asset.type}, Category=${asset.category}]\n`;
        }
      });
    }

    const userMessage = input.trim();
    let displayMessage = userMessage;

    // Default message when user only sends attachments with no text question
    if (!displayMessage) {
      const listNames = [
        ...attachedFiles.map(f => f.name),
        ...selectedLibraryAssets.map(a => a.name)
      ];
      displayMessage = `Analyzed the scholar documents: ${listNames.join(', ')}`;
    }

    const langInstruction = `\n\n[System Instruction: You are KalviGo AI Tutor. Always respond in the user's preferred language: ${language.nativeName} (${language.name}). Write natural, clear, and encouraging explanations.]`;

    const fullPrompt = fileContext 
      ? `You are a private AI tutor analyzing the following context document(s) directly uploaded by the student:\n\n${fileContext}\n\nStudent Inquiry: ${userMessage || "Please study these materials and give me a high-level summary, highlighting critical conceptual notes."}${langInstruction}`
      : `${userMessage}${langInstruction}`;

    const newMessages: Message[] = [...messages, { role: 'user', content: displayMessage }];
    setMessages(newMessages);
    setInput('');

    try {
      const data = await safeFetchJSON('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [
            ...messages.map(m => ({ 
              role: m.role === 'assistant' ? 'model' : m.role, 
              parts: [{ text: m.content }] 
            })),
            {
              role: 'user',
              parts: [{ text: fullPrompt }]
            }
          ] 
        }),
      });
      
      setMessages([...newMessages, { role: 'assistant', content: data.reply || data.error || 'No response returned from AI Tutor.' }]);
    } catch (error: any) {
      console.error("Tutor chat error:", error);
      setMessages([...newMessages, { role: 'assistant', content: `AI Tutor Notice: ${error.message || 'Connection to the AI Core was interrupted. Please try again.'}` }]);
    } finally {
      setIsLoading(false);
      setAttachedFiles([]);
      setSelectedLibraryAssets([]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachedFiles([...attachedFiles, ...Array.from(e.target.files)]);
    }
  };

  const removeFile = (index: number) => {
    setAttachedFiles(attachedFiles.filter((_, i) => i !== index));
  };

  const toggleLibraryAssetSelection = (asset: any) => {
    const isSelected = selectedLibraryAssets.some(a => a.id === asset.id);
    if (isSelected) {
      setSelectedLibraryAssets(selectedLibraryAssets.filter(a => a.id !== asset.id));
    } else {
      setSelectedLibraryAssets([...selectedLibraryAssets, asset]);
    }
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto relative">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="serif text-5xl font-medium italic">AI Tutor</h2>
          <p className="text-natural-tan font-semibold mt-2">Personalized academic guidance at your command.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-natural-border shadow-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black uppercase tracking-widest text-natural-tan">AI Core: Online</span>
        </div>
      </header>

      <div className="flex-1 overflow-auto space-y-6 mb-8 pr-4 custom-scrollbar">
        {messages.map((message, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex gap-4",
              message.role === 'user' ? "flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border border-natural-border shadow-sm",
              message.role === 'user' ? "bg-natural-sage text-white" : "bg-white text-natural-sage"
            )}>
              {message.role === 'user' ? <UserIcon className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className={cn(
              "px-6 py-4 rounded-[28px] max-w-[80%] shadow-sm",
              message.role === 'user' 
                ? "bg-natural-sage text-white rounded-tr-none" 
                : "bg-white border border-natural-border text-natural-text rounded-tl-none"
            )}>
              <div className="markdown-body text-inherit">
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-2xl bg-white border border-natural-border flex items-center justify-center text-natural-sage shadow-sm">
              <Bot className="w-5 h-5" />
            </div>
            <div className="px-6 py-4 rounded-[28px] bg-white border border-natural-border text-natural-tan rounded-tl-none italic flex items-center gap-3">
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing intellectual stream...
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border border-natural-border rounded-[40px] p-2 shadow-xl shadow-natural-sage/5 relative">
        <AnimatePresence>
          {(attachedFiles.length > 0 || selectedLibraryAssets.length > 0) && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="px-6 py-4 border-b border-natural-bg flex flex-wrap gap-3"
            >
              {attachedFiles.map((file, i) => (
                <div key={`local-${i}`} className="flex items-center gap-2 bg-natural-bg px-3 py-1.5 rounded-xl border border-natural-border">
                  <FileText className="w-4 h-4 text-natural-sage" />
                  <span className="text-xs font-semibold truncate max-w-[120px]">{file.name}</span>
                  <button onClick={() => removeFile(i)} className="p-0.5 hover:bg-natural-border rounded-full transition-colors">
                    <X className="w-3 h-3 text-red-500" />
                  </button>
                </div>
              ))}
              {selectedLibraryAssets.map((asset, i) => (
                <div key={`lib-${i}`} className="flex items-center gap-2 bg-natural-sage/5 px-3 py-1.5 rounded-xl border border-natural-sage/20">
                  <BookOpen className="w-4 h-4 text-natural-sage" />
                  <span className="text-xs font-semibold text-natural-sage truncate max-w-[120px]">{asset.name}</span>
                  <button 
                    onClick={() => setSelectedLibraryAssets(selectedLibraryAssets.filter((_, idx) => idx !== i))} 
                    className="p-0.5 hover:bg-natural-sage/10 rounded-full transition-colors"
                  >
                    <X className="w-3 h-3 text-natural-sage" />
                  </button>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSendMessage} className="flex items-center gap-2 p-2">
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            className="hidden"
          />
          <button 
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-4 bg-natural-bg text-natural-tan hover:text-natural-sage rounded-[32px] transition-all hover:bg-white border border-transparent hover:border-natural-sage shadow-sm group"
            title="Attach local file"
          >
            <Upload className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          
          {/* Library Link Button */}
          <button 
            type="button"
            onClick={() => setLibraryModalOpen(true)}
            className="p-4 bg-natural-bg text-natural-tan hover:text-natural-sage rounded-[32px] transition-all hover:bg-white border border-transparent hover:border-natural-sage shadow-sm group"
            title="Link asset from library"
          >
            <BookOpen className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>

          <input 
            type="text" 
            placeholder={selectedLibraryAssets.length > 0 || attachedFiles.length > 0 ? "Ask about attached documents..." : "Inquire the AI Tutor..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-transparent border-none focus:ring-0 text-lg px-4 outline-none placeholder:text-natural-tan/30 font-medium"
          />
          <button 
            type="submit"
            disabled={(!input.trim() && attachedFiles.length === 0 && selectedLibraryAssets.length === 0) || isLoading}
            className="w-16 h-16 bg-natural-sage text-white rounded-[32px] flex items-center justify-center hover:bg-natural-text transition-all shadow-lg shadow-natural-sage/20 disabled:opacity-50 group"
          >
            <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </form>
      </div>

      {/* Library Asset Picker Modal */}
      <AnimatePresence>
        {libraryModalOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[40px] border border-natural-border p-10 max-w-lg w-full max-h-[80vh] flex flex-col shadow-2xl relative"
            >
              <button 
                onClick={() => setLibraryModalOpen(false)}
                className="absolute top-8 right-8 p-2 hover:bg-natural-bg rounded-full text-natural-tan transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="serif text-3xl italic mb-2">Scholar's Library</h3>
              <p className="text-natural-tan text-sm mb-6">Incorporate archived items to guide your tutor's wisdom.</p>

              <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar my-4">
                {libraryItems.length > 0 ? (
                  libraryItems.map((item) => {
                    const isSelected = selectedLibraryAssets.some(a => a.id === item.id);
                    return (
                      <div 
                        key={item.id}
                        onClick={() => toggleLibraryAssetSelection(item)}
                        className={cn(
                          "p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all group",
                          isSelected 
                            ? "bg-natural-sage/10 border-natural-sage" 
                            : "bg-natural-bg/30 border-natural-border hover:border-natural-sage/40 hover:bg-white"
                        )}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg",
                            isSelected ? "bg-natural-sage text-white" : "bg-white border border-natural-border text-natural-tan"
                          )}>
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-sm text-natural-text truncate">{item.name}</h4>
                            <p className="text-[10px] uppercase font-black tracking-widest text-natural-tan mt-0.5">{item.category}</p>
                          </div>
                        </div>
                        <div className={cn(
                          "w-6 h-6 rounded-full border flex items-center justify-center transition-all",
                          isSelected ? "bg-natural-sage border-natural-sage text-white" : "border-natural-border bg-white"
                        )}>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-10">
                    <BookOpen className="w-12 h-12 text-natural-border mx-auto mb-4" />
                    <p className="text-sm font-semibold text-natural-tan">No archived assets found.</p>
                    <p className="text-xs text-natural-tan/60 mt-1">Populate your repository in the Library tab first.</p>
                  </div>
                )}
              </div>

              <button 
                onClick={() => setLibraryModalOpen(false)}
                className="w-full py-4 bg-natural-sage hover:bg-natural-text text-white font-bold rounded-full shadow-lg shadow-natural-sage/20 transition-all mt-4"
              >
                Integrate {selectedLibraryAssets.length} Selection(s)
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
