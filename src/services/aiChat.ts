import type { ChatMessage } from '../types';

const TOPIC_RESPONSES: Record<string, string> = {
  Anxiety:
    "Anxiety can feel overwhelming, but you're not alone. Try the 5-4-3-2-1 grounding technique: name 5 things you see, 4 you hear, 3 you feel, 2 you smell, and 1 you taste. Would you like to explore what might be triggering these feelings?",
  Stress:
    "Stress is your body's signal that something needs attention. Let's break this down — what's the biggest source of stress for you right now? Sometimes naming it is the first step toward managing it.",
  Sleep:
    "Good sleep is foundational to mental wellness. A consistent bedtime routine, limiting screens before bed, and a cool, dark room can help. How has your sleep been lately?",
  Mood:
    "Thank you for checking in with your mood. Every feeling is valid. Can you tell me more about what you're experiencing? I'm here to listen without judgment.",
};

function getContextualResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (lower.includes('anxious') || lower.includes('anxiety') || lower.includes('worried')) {
    return TOPIC_RESPONSES.Anxiety;
  }
  if (lower.includes('stress') || lower.includes('overwhelm') || lower.includes('work')) {
    return TOPIC_RESPONSES.Stress;
  }
  if (lower.includes('sleep') || lower.includes('tired') || lower.includes('insomnia')) {
    return TOPIC_RESPONSES.Sleep;
  }
  if (lower.includes('sad') || lower.includes('depress') || lower.includes('lonely')) {
    return "I hear that you're going through a difficult time, and I want you to know that reaching out takes courage. Your feelings are completely valid. Would it help to talk about what's been weighing on you?";
  }
  if (lower.includes('happy') || lower.includes('good') || lower.includes('great')) {
    return "That's wonderful to hear! Celebrating positive moments is just as important as working through challenges. What's been contributing to these good feelings?";
  }
  if (lower.includes('thank')) {
    return "You're very welcome. Remember, I'm always here whenever you need to talk. Taking care of your mental health is a sign of strength.";
  }

  return "Thank you for sharing that with me. I'm here to listen and support you. Could you tell me more about how this is affecting you day to day? Your feelings matter, and together we can explore ways to help you feel more at ease.";
}

/**
 * Sends a chat message to an AI provider.
 * Set VITE_OPENAI_API_KEY or VITE_GEMINI_API_KEY in .env to enable live API calls.
 */
export async function sendChatMessage(
  messages: ChatMessage[],
  userMessage: string,
): Promise<string> {
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY as string | undefined;
  const geminiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

  if (openaiKey) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content:
                'You are a compassionate mental wellness companion in SafeSpace. Be empathetic, supportive, and non-judgmental. Keep responses concise (2-4 sentences). Never provide medical diagnoses.',
            },
            ...messages
              .filter((m) => m.id !== 'welcome')
              .map((m) => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage },
          ],
          max_tokens: 300,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        return data.choices?.[0]?.message?.content ?? getContextualResponse(userMessage);
      }
    } catch {
      /* fall through to local response */
    }
  }

  if (geminiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are a compassionate mental wellness companion. User says: "${userMessage}". Respond empathetically in 2-4 sentences.`,
                  },
                ],
              },
            ],
          }),
        },
      );
      if (response.ok) {
        const data = await response.json();
        return (
          data.candidates?.[0]?.content?.parts?.[0]?.text ?? getContextualResponse(userMessage)
        );
      }
    } catch {
      /* fall through to local response */
    }
  }

  await new Promise((r) => setTimeout(r, 800 + Math.random() * 700));
  return getContextualResponse(userMessage);
}

export function getQuickActionPrompt(topic: string): string {
  const prompts: Record<string, string> = {
    Anxiety: "I've been feeling anxious lately and could use some support.",
    Stress: "I'm dealing with a lot of stress right now.",
    Sleep: "I've been having trouble sleeping recently.",
    Mood: "I'd like to talk about how I've been feeling.",
  };
  return prompts[topic] ?? `I'd like to talk about ${topic.toLowerCase()}.`;
}
