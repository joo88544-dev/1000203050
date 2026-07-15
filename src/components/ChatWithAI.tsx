import { useState, useCallback, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Sparkles, Heart, Brain, Wind, Moon, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useChat } from '../hooks/useChat';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { sendChatMessage, getQuickActionPrompt } from '../services/aiChat';
import TypingIndicator from './ui/TypingIndicator';

const quickActions = [
  { label: 'Anxiety', icon: Brain, color: 'text-amber-500', bg: 'bg-amber-50' },
  { label: 'Stress', icon: Wind, color: 'text-sky-500', bg: 'bg-sky-50' },
  { label: 'Sleep', icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { label: 'Mood', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-50' },
];

interface ChatWithAIProps {
  fullPage?: boolean;
}

export default function ChatWithAI({ fullPage = false }: ChatWithAIProps) {
  const { messages, isTyping, setIsTyping, addMessage, clearHistory } = useChat();
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();
  const bottomRef = useAutoScroll([messages, isTyping]);

  const handleSend = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || sending) return;

      setInput('');
      addMessage('user', trimmed);
      setSending(true);
      setIsTyping(true);

      try {
        const response = await sendChatMessage(messages, trimmed);
        addMessage('assistant', response);
      } finally {
        setIsTyping(false);
        setSending(false);
      }
    },
    [sending, messages, addMessage, setIsTyping],
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const displayMessages = fullPage ? messages : messages.slice(-2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className={`bg-white rounded-2xl shadow-card border border-safespace-purple-pale/40 ${
        fullPage ? 'flex flex-col h-[calc(100vh-12rem)]' : 'p-5 sm:p-6'
      }`}
    >
      <div className={`flex items-center gap-3 ${fullPage ? 'p-5 sm:p-6 border-b border-gray-100' : 'mb-5'}`}>
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
          <MessageCircle size={22} />
        </div>
        <div className="flex-1">
          <h2 className="font-bold text-gray-800 text-lg">Chat with AI</h2>
          <p className="text-sm text-gray-500">Your empathetic listening companion</p>
        </div>
        {fullPage && (
          <button
            onClick={clearHistory}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Clear chat history"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <div
        className={`space-y-3 ${
          fullPage
            ? 'flex-1 overflow-y-auto custom-scroll p-5 sm:p-6'
            : 'mb-5'
        }`}
      >
        {displayMessages.map((msg) =>
          msg.role === 'assistant' ? (
            <div key={msg.id} className="flex gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                AI
              </div>
              <div className="bg-primary-50 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[80%]">
                <p className="text-sm text-gray-700 leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ) : (
            <div key={msg.id} className="flex gap-2.5 justify-end">
              <div className="bg-gray-100 rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[80%]">
                <p className="text-sm text-gray-700 leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ),
        )}
        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      <div className={fullPage ? 'p-5 sm:p-6 border-t border-gray-100' : ''}>
        <div className="flex flex-wrap gap-2 mb-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                onClick={() => handleSend(getQuickActionPrompt(action.label))}
                disabled={sending}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${action.bg} ${action.color} hover:opacity-80 transition-opacity disabled:opacity-50`}
              >
                <Icon size={13} />
                {action.label}
              </button>
            );
          })}
        </div>

        <form
          onSubmit={onSubmit}
          className="flex items-center gap-2 bg-gray-50 rounded-xl p-2 border border-gray-100 focus-within:border-primary-300 transition-colors"
        >
          <Sparkles size={18} className="text-primary-400 ml-1.5 flex-shrink-0" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Share what's on your mind..."
            disabled={sending}
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none px-1 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center hover:opacity-90 transition-opacity flex-shrink-0 disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </form>

        {!fullPage && (
          <button
            onClick={() => navigate('/ai-therapist')}
            className="w-full mt-3 py-2 text-sm font-medium text-primary-600 hover:text-primary-700 border border-primary-100 rounded-xl hover:bg-primary-50 transition-colors"
          >
            Open full chat
          </button>
        )}
      </div>
    </motion.div>
  );
}
