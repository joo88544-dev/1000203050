import { useCallback, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { ChatMessage, Conversation } from '../types';

const STORAGE_KEY = 'safespace-conversations';
const ACTIVE_KEY = 'safespace-active-conversation';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: "Hi! I'm your AI therapist. I'm here to listen without judgment. How are you feeling today?",
  timestamp: Date.now(),
};

function createConversation(title = 'New Conversation'): Conversation {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title,
    messages: [{ ...WELCOME_MESSAGE, timestamp: Date.now() }],
    updatedAt: Date.now(),
  };
}

export function useChat() {
  const [conversations, setConversations] = useLocalStorage<Conversation[]>(STORAGE_KEY, [
    createConversation('Getting Started'),
  ]);
  const [activeId, setActiveId] = useLocalStorage<string>(
    ACTIVE_KEY,
    conversations[0]?.id ?? '',
  );
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation =
    conversations.find((c) => c.id === activeId) ?? conversations[0];

  const messages = activeConversation?.messages ?? [WELCOME_MESSAGE];

  const setMessages = useCallback(
    (updater: ChatMessage[] | ((prev: ChatMessage[]) => ChatMessage[])) => {
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== activeId) return c;
          const newMessages =
            typeof updater === 'function' ? updater(c.messages) : updater;
          return { ...c, messages: newMessages, updatedAt: Date.now() };
        }),
      );
    },
    [activeId, setConversations],
  );

  const addMessage = useCallback(
    (role: 'user' | 'assistant', content: string, attachment?: string) => {
      const message: ChatMessage = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        role,
        content,
        timestamp: Date.now(),
        attachment,
      };
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== activeId) return c;
          const updated = {
            ...c,
            messages: [...c.messages, message],
            updatedAt: Date.now(),
            title:
              c.messages.length <= 1 && role === 'user'
                ? content.slice(0, 40) + (content.length > 40 ? '...' : '')
                : c.title,
          };
          return updated;
        }),
      );
      return message;
    },
    [activeId, setConversations],
  );

  const newConversation = useCallback(() => {
    const conv = createConversation();
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    return conv;
  }, [setConversations, setActiveId]);

  const selectConversation = useCallback(
    (id: string) => setActiveId(id),
    [setActiveId],
  );

  const deleteConversation = useCallback(
    (id: string) => {
      setConversations((prev) => {
        const filtered = prev.filter((c) => c.id !== id);
        if (filtered.length === 0) {
          const newConv = createConversation();
          setActiveId(newConv.id);
          return [newConv];
        }
        if (activeId === id) setActiveId(filtered[0].id);
        return filtered;
      });
    },
    [activeId, setConversations, setActiveId],
  );

  const clearHistory = useCallback(() => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, messages: [{ ...WELCOME_MESSAGE, timestamp: Date.now() }], updatedAt: Date.now() }
          : c,
      ),
    );
  }, [activeId, setConversations]);

  return {
    messages,
    conversations,
    activeId,
    activeConversation,
    isTyping,
    setIsTyping,
    setMessages,
    addMessage,
    newConversation,
    selectConversation,
    deleteConversation,
    clearHistory,
  };
}
