'use client';

import { useState, useCallback } from 'react';
import { useCentaureStore } from '@/store/centaureStore';
import type { ChatMessage, ModuleKey } from '@/types';

export function useAI(module: ModuleKey) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { chatHistories, addChatMessage } = useCentaureStore();

  const messages = chatHistories[module] ?? [];

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;
    setError(null);

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
      module,
    };
    addChatMessage(module, userMsg);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          module,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error ?? 'Erreur IA');

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.content,
        timestamp: new Date(),
        module,
      };
      addChatMessage(module, aiMsg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur inconnue');
    } finally {
      setIsLoading(false);
    }
  }, [module, messages, isLoading, addChatMessage]);

  return { messages, sendMessage, isLoading, error };
}
