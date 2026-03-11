'use client';

import { useState, useRef, useEffect } from 'react';
import { BentoCard } from '@/components/ui/BentoCard';
import { Brain, Send, AlertTriangle, Loader2, RefreshCw } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { useCentaureStore } from '@/store/centaureStore';

const SYSTEM_RULES = [
  'Aucune analogie autorisée',
  'Revenir aux lois physiques ou mathématiques',
  'Définir chaque terme utilisé',
  'Identifier les axiomes de départ',
];

const concepts = [
  'L\'énergie',
  'Le temps',
  'La conscience',
  'L\'information',
  'La valeur économique',
  'La complexité',
];

export function Logic() {
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [analogyWarning, setAnalogyWarning] = useState(false);
  const { messages, sendMessage, isLoading, error } = useAI('logic');
  const { clearChatHistory, addChatMessage } = useCentaureStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const analogyPatterns = ["c'est comme", "ça ressemble", "similaire à", "comme un", "comme une", "imagine que", "similar to", "it's like"];

  const startSession = (concept: string) => {
    clearChatHistory('logic');
    setSelectedConcept(concept);
    setTimeout(() => {
      addChatMessage('logic', {
        id: 'init',
        role: 'assistant',
        content: `Très bien. Déconstruis le concept : **"${concept}"**.\n\nRègle absolue : aucune analogie. Pas de "c'est comme...", "ça ressemble à...". Reviens aux définitions mathématiques ou physiques fondamentales.\n\nCommence : qu'est-ce que "${concept}" à son niveau le plus irréductible ?`,
        timestamp: new Date(),
        module: 'logic',
      });
    }, 50);
  };

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    const hasAnalogy = analogyPatterns.some(p => input.toLowerCase().includes(p));
    if (hasAnalogy) {
      setAnalogyWarning(true);
      setTimeout(() => setAnalogyWarning(false), 3000);
    }
    sendMessage(input);
    setInput('');
  };

  if (!selectedConcept) {
    return (
      <div className="p-6 space-y-6">
        <BentoCard glow="red">
          <div className="flex items-center gap-2 mb-2">
            <Brain size={16} className="text-red-400" />
            <span className="text-xs text-red-400 font-mono uppercase tracking-wider">Règles du jeu</span>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {SYSTEM_RULES.map((rule, i) => (
              <div key={i} className="flex items-center gap-2 bg-slate-800/40 rounded-lg px-3 py-2">
                <span className="text-red-400 text-xs font-mono">{i + 1}.</span>
                <span className="text-slate-300 text-xs">{rule}</span>
              </div>
            ))}
          </div>
        </BentoCard>

        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 font-mono">Choisir un concept à déconstruire</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {concepts.map((concept) => (
              <button
                key={concept}
                onClick={() => startSession(concept)}
                className="p-4 bg-slate-900/60 border border-slate-800/50 rounded-xl text-white text-sm font-medium hover:bg-slate-800/60 hover:border-red-500/20 hover:shadow-red-500/10 hover:shadow-lg transition-all text-left"
              >
                <Brain size={16} className="text-red-400 mb-2" />
                {concept}
              </button>
            ))}
            <button className="p-4 bg-slate-900/40 border border-dashed border-slate-700 rounded-xl text-slate-500 text-sm hover:border-slate-500 transition-all text-left">
              + Concept personnalisé
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 h-full flex flex-col gap-4" style={{ height: 'calc(100vh - 73px)' }}>
      <div className="flex items-center justify-between shrink-0">
        <BentoCard className="flex-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain size={16} className="text-red-400" />
              <span className="text-white font-semibold">{selectedConcept}</span>
            </div>
            <button
              onClick={() => { setSelectedConcept(null); clearChatHistory('logic'); }}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              <RefreshCw size={12} />
              Changer
            </button>
          </div>
        </BentoCard>
      </div>

      {analogyWarning && (
        <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-2 animate-fade-in shrink-0">
          <AlertTriangle size={16} className="text-red-400" />
          <p className="text-red-400 text-sm font-medium">Analogie détectée — réponse probablement invalidée</p>
        </div>
      )}

      <BentoCard className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-1">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-red-500/10 border border-red-500/20 text-white'
                    : 'bg-slate-800/60 border border-slate-700/50 text-slate-300'
                }`}
                dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }}
              />
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-800/60 border border-slate-700/50 px-4 py-3 rounded-2xl">
                <Loader2 size={16} className="text-red-400 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {error && <p className="text-red-400 text-xs mb-2">{error}</p>}

        <div className="flex gap-2 shrink-0">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="Déconstruis le concept..."
            disabled={isLoading}
            className="flex-1 bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500/50 disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="px-4 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 disabled:opacity-50 transition-all"
          >
            {isLoading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
          </button>
        </div>
      </BentoCard>
    </div>
  );
}
