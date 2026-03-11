'use client';

import { useRef, useEffect, useState } from 'react';
import { BentoCard } from '@/components/ui/BentoCard';
import { Globe, Send, Loader2 } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { useCentaureStore } from '@/store/centaureStore';

export function Pulse() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, isLoading, error } = useAI('pulse');
  const { addChatMessage, clearChatHistory } = useCentaureStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!initialized.current && messages.length === 0) {
      initialized.current = true;
      addChatMessage('pulse', {
        id: 'init',
        role: 'assistant',
        content: "Welcome to Pulse. I'm your English immersion coach. Today, let's practice expressing complex ideas clearly in English. \n\nTo get started: pick a topic you've been thinking about recently — anything related to your goals, training, or learning — and tell me about it in English. I'll ask follow-up questions and help you improve your expression.",
        timestamp: new Date(),
        module: 'pulse',
      });
    }
  }, []);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="p-6 flex flex-col gap-4" style={{ height: 'calc(100vh - 73px)' }}>
      <BentoCard className="shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe size={16} className="text-purple-400" />
            <span className="text-xs text-purple-400 font-mono uppercase tracking-wider">Immersion Anglais</span>
          </div>
          <button
            onClick={() => { clearChatHistory('pulse'); initialized.current = false; }}
            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
          >
            Nouvelle session
          </button>
        </div>
      </BentoCard>

      <BentoCard className="flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-1">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-purple-500/20 border border-purple-500/30 text-white'
                  : 'bg-slate-800/60 border border-slate-700/50 text-slate-300'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-800/60 border border-slate-700/50 px-4 py-3 rounded-2xl">
                <Loader2 size={16} className="text-purple-400 animate-spin" />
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
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Answer in English..."
            disabled={isLoading}
            className="flex-1 bg-slate-800/60 border border-slate-700/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="px-4 py-2.5 bg-purple-500 text-white rounded-xl hover:bg-purple-600 disabled:opacity-50 transition-all"
          >
            {isLoading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
          </button>
        </div>
      </BentoCard>
    </div>
  );
}
