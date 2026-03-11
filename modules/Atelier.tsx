'use client';

import { useState, useRef, useEffect } from 'react';
import { BentoCard } from '@/components/ui/BentoCard';
import { BookOpen, Link, Camera, Send, FileText, HelpCircle, Pencil, Loader2, RefreshCw } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { useCentaureStore } from '@/store/centaureStore';
import type { ContentSummary } from '@/types';

export function Atelier() {
  const [activeTab, setActiveTab] = useState<'import' | 'ocr' | 'mentor'>('import');
  const [urlInput, setUrlInput] = useState('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [summary, setSummary] = useState<ContentSummary | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [mentorInput, setMentorInput] = useState('');

  const { messages, sendMessage, isLoading: isChatLoading, error } = useAI('atelier');
  const { addChatMessage, clearChatHistory } = useCentaureStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mentorInitialized = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (activeTab === 'mentor' && !mentorInitialized.current && messages.length === 0) {
      mentorInitialized.current = true;
      addChatMessage('atelier', {
        id: 'init',
        role: 'assistant',
        content: "Bienvenue dans l'Atelier. Soumets-moi un texte que tu as écrit et je l'analyserai sans complaisance : biais logiques, contradictions, manque de clarté. Colle ton texte ci-dessous.",
        timestamp: new Date(),
        module: 'atelier',
      });
    }
  }, [activeTab]);

  const handleImport = async () => {
    if (!urlInput.trim()) return;
    setIsLoadingSummary(true);
    setSummary(null);
    setQuizAnswers({});
    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlInput }),
      });
      const data = await res.json();
      setSummary(data);
    } catch {
      // fallback handled in API
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const handleMentorSend = () => {
    if (!mentorInput.trim() || isChatLoading) return;
    sendMessage(mentorInput);
    setMentorInput('');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex gap-2 flex-wrap">
        {[
          { key: 'import', label: 'Import Media', icon: <Link size={14} /> },
          { key: 'ocr', label: 'OCR Notes', icon: <Camera size={14} /> },
          { key: 'mentor', label: 'Mentorat IA', icon: <Pencil size={14} /> },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as 'import' | 'ocr' | 'mentor')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.key
                ? 'bg-blue-500/20 border border-blue-500/30 text-blue-400'
                : 'bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'import' && (
        <div className="space-y-4">
          <BentoCard glow="blue">
            <p className="text-xs text-blue-400 font-mono uppercase tracking-wider mb-3">Importer une URL</p>
            <div className="flex gap-2">
              <input
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleImport()}
                placeholder="https://youtube.com/... ou une URL web"
                className="flex-1 bg-slate-800/60 border border-slate-700/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
              />
              <button
                onClick={handleImport}
                disabled={isLoadingSummary || !urlInput.trim()}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 disabled:opacity-50 transition-all flex items-center gap-2"
              >
                {isLoadingSummary ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                Analyser
              </button>
            </div>
          </BentoCard>

          {summary && (
            <div className="space-y-4 animate-fade-in">
              <BentoCard>
                <div className="flex items-center gap-2 mb-3">
                  <FileText size={16} className="text-blue-400" />
                  <p className="text-xs text-blue-400 font-mono uppercase tracking-wider">Résumé</p>
                </div>
                <h3 className="text-white font-bold mb-2">{summary.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{summary.summary}</p>
                <div className="space-y-2">
                  {summary.keyPoints.map((point, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-blue-400 text-xs mt-0.5 font-mono">0{i + 1}</span>
                      <p className="text-slate-300 text-sm">{point}</p>
                    </div>
                  ))}
                </div>
              </BentoCard>

              <BentoCard glow="purple">
                <div className="flex items-center gap-2 mb-4">
                  <HelpCircle size={16} className="text-purple-400" />
                  <p className="text-xs text-purple-400 font-mono uppercase tracking-wider">Active Recall Quiz</p>
                </div>
                <div className="space-y-5">
                  {summary.quiz.map((q, qi) => (
                    <div key={q.id}>
                      <p className="text-white text-sm font-medium mb-2">{qi + 1}. {q.question}</p>
                      <div className="space-y-1.5">
                        {q.options.map((opt, oi) => {
                          const answered = quizAnswers[q.id] !== undefined;
                          const isSelected = quizAnswers[q.id] === oi;
                          const isCorrect = oi === q.correctIndex;
                          return (
                            <button
                              key={oi}
                              disabled={answered}
                              onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: oi })}
                              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                                !answered ? 'bg-slate-800/60 border border-slate-700/50 text-slate-300 hover:border-purple-500/30'
                                : isCorrect ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                                : isSelected ? 'bg-red-500/10 border border-red-500/30 text-red-300'
                                : 'bg-slate-800/30 border border-slate-700/30 text-slate-500'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizAnswers[q.id] !== undefined && (
                        <p className="text-xs text-slate-400 mt-2 italic">{q.explanation}</p>
                      )}
                    </div>
                  ))}
                </div>
              </BentoCard>
            </div>
          )}
        </div>
      )}

      {activeTab === 'ocr' && (
        <BentoCard glow="blue">
          <p className="text-xs text-blue-400 font-mono uppercase tracking-wider mb-3">OCR — Notes Manuscrites</p>
          <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center gap-3 hover:border-blue-500/30 transition-all cursor-pointer">
            <Camera size={32} className="text-slate-500" />
            <p className="text-slate-400 text-sm">Glissez une photo de vos notes</p>
            <p className="text-slate-600 text-xs">ou cliquez pour sélectionner</p>
            <button className="px-4 py-2 bg-blue-500/20 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-all">
              Sélectionner une image
            </button>
          </div>
        </BentoCard>
      )}

      {activeTab === 'mentor' && (
        <div className="flex flex-col gap-4" style={{ height: 'calc(100vh - 220px)' }}>
          <BentoCard className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-blue-400 font-mono uppercase tracking-wider">Analyse de Texte</p>
              <button onClick={() => { clearChatHistory('atelier'); mentorInitialized.current = false; }} className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1">
                <RefreshCw size={12} /> Reset
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-1">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user' ? 'bg-blue-500/10 border border-blue-500/20 text-white'
                    : 'bg-slate-800/60 border border-slate-700/50 text-slate-300'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800/60 border border-slate-700/50 px-4 py-3 rounded-2xl">
                    <Loader2 size={16} className="text-blue-400 animate-spin" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            {error && <p className="text-red-400 text-xs mb-2">{error}</p>}
            <div className="flex gap-2 shrink-0">
              <textarea
                value={mentorInput}
                onChange={(e) => setMentorInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleMentorSend()}
                placeholder="Collez votre texte ou posez une question... (Entrée pour envoyer)"
                rows={2}
                disabled={isChatLoading}
                className="flex-1 bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 resize-none disabled:opacity-50"
              />
              <button
                onClick={handleMentorSend}
                disabled={isChatLoading || !mentorInput.trim()}
                className="px-4 py-2.5 bg-blue-500 text-white rounded-xl hover:bg-blue-600 disabled:opacity-50 transition-all self-end"
              >
                {isChatLoading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              </button>
            </div>
          </BentoCard>
        </div>
      )}
    </div>
  );
}
