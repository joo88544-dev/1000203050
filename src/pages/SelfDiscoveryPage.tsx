import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Zap, Clock, ChevronLeft, CheckCircle, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { discoveryCards } from '../data';
import type { DiscoveryCard } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const iconMap: Record<string, LucideIcon> = {
  brain: Brain,
  heart: Heart,
  zap: Zap,
};

export default function SelfDiscoveryPage() {
  const [activeQuiz, setActiveQuiz] = useState<DiscoveryCard | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [completed, setCompleted] = useLocalStorage<string[]>('safespace-completed-quizzes', []);

  const startQuiz = (card: DiscoveryCard) => {
    setActiveQuiz(card);
    setCurrentQ(0);
    setAnswers([]);
  };

  const selectAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (activeQuiz && currentQ < activeQuiz.questions.length - 1) {
      setCurrentQ((q) => q + 1);
    } else if (activeQuiz) {
      setCompleted((prev) =>
        prev.includes(activeQuiz.id) ? prev : [...prev, activeQuiz.id],
      );
    }
  };

  const resetQuiz = () => {
    setActiveQuiz(null);
    setCurrentQ(0);
    setAnswers([]);
  };

  const isFinished =
    activeQuiz && answers.length === activeQuiz.questions.length;

  if (activeQuiz && isFinished) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-8 shadow-card border border-safespace-purple-pale/40 text-center"
      >
        <CheckCircle size={48} className="text-primary-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-800 mb-2">{activeQuiz.title} Complete!</h2>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          Thank you for taking the time to explore yourself. Your responses have been saved
          locally. Remember, self-discovery is an ongoing journey.
        </p>
        <div className="space-y-2 mb-6 text-left max-w-sm mx-auto">
          {activeQuiz.questions.map((q, i) => (
            <div key={q.id} className="p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-400 mb-1">{q.question}</p>
              <p className="text-sm font-medium text-gray-700">{answers[i]}</p>
            </div>
          ))}
        </div>
        <button
          onClick={resetQuiz}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl hover:opacity-90 transition-opacity"
        >
          Back to Quizzes
        </button>
      </motion.div>
    );
  }

  if (activeQuiz) {
    const question = activeQuiz.questions[currentQ];
    const Icon = iconMap[activeQuiz.icon] ?? Sparkles;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <button
          onClick={resetQuiz}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-4 transition-colors"
        >
          <ChevronLeft size={16} /> Back
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${activeQuiz.gradient} flex items-center justify-center text-white shadow-sm`}>
            <Icon size={20} />
          </div>
          <div>
            <h2 className="font-bold text-gray-800">{activeQuiz.title}</h2>
            <p className="text-xs text-gray-400">
              Question {currentQ + 1} of {activeQuiz.questions.length}
            </p>
          </div>
        </div>

        <div className="w-full h-1.5 bg-gray-100 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-300"
            style={{ width: `${((currentQ + 1) / activeQuiz.questions.length) * 100}%` }}
          />
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-4">{question.question}</h3>
        <div className="space-y-2">
          {question.options.map((option) => (
            <button
              key={option}
              onClick={() => selectAnswer(option)}
              className="w-full text-left px-4 py-3 rounded-xl bg-gray-50 hover:bg-primary-50 border border-transparent hover:border-primary-200 text-sm text-gray-700 transition-all"
            >
              {option}
            </button>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <h2 className="font-bold text-gray-800 text-lg mb-1">Self Discovery</h2>
        <p className="text-sm text-gray-500 mb-5">
          Explore quizzes and assessments to better understand yourself
        </p>

        <div className="space-y-3">
          {discoveryCards.map((card, i) => {
            const Icon = iconMap[card.icon] ?? Sparkles;
            const done = completed.includes(card.id);
            return (
              <motion.button
                key={card.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                onClick={() => startQuiz(card)}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-gray-50/70 hover:bg-primary-50/60 border border-transparent hover:border-primary-100 transition-all text-left"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-sm flex-shrink-0`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-800">{card.title}</p>
                    {done && <CheckCircle size={14} className="text-primary-500" />}
                  </div>
                  <p className="text-xs text-gray-500">{card.description}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
                  <Clock size={12} />
                  <span>{card.duration}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
