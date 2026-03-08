import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { EduPathResponse } from "../api/types";
import { sendChatMessage } from "../api/edupath";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  type?: "greeting" | "analysis" | "question" | "recommendation";
}

interface AIChatProps {
  analysis: EduPathResponse | null;
  onAnalyze?: (payload: any) => void;
  loading?: boolean;
}

export function AIChat({ analysis, onAnalyze, loading }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "🤖 Bonjour ! Je suis votre assistant IA EduPath alimenté par l'intelligence artificielle avancée. Je peux répondre à toutes vos questions sur l'orientation carrière, les technologies, les parcours professionnels, et bien plus encore. Posez-moi n'importe quelle question !",
      sender: "ai",
      timestamp: new Date(),
      type: "greeting"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Generate AI responses using the backend API with conversation history
  const generateResponse = async (userMessage: string): Promise<string> => {
    try {
      // Build conversation history (exclude the current user message and initial greeting)
      const history = messages
        .filter(m => m.id !== "1") // Filter out initial greeting
        .slice(-10) // Keep last 10 messages for context
        .map(msg => ({
          role: msg.sender === "user" ? "user" : "assistant",
          content: msg.content
        }));

      const response = await sendChatMessage(userMessage, history);

      if (response.error) {
        return `Désolé, je rencontre un problème : ${response.error}`;
      }

      return response.response;
    } catch (error) {
      console.error('Chat API error:', error);
      return "Désolé, je ne peux pas me connecter au service IA pour le moment.";
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const aiResponse = await generateResponse(inputValue);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: "ai",
        timestamp: new Date(),
        type: "analysis"
      };

      setTimeout(() => {
        setMessages(prev => [...prev, aiMessage]);
        setIsTyping(false);
      }, 1000 + Math.random() * 1000); // Simulate typing delay

    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Désolé, je rencontre un problème technique. Veuillez réessayer.",
        sender: "ai",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const messageAnimation = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
  };

  const typingAnimation = {
    initial: { opacity: 0 },
    animate: { opacity: 1 }
  };

  const bounceDelays = {
    delay1: { animationDelay: '0.1s' },
    delay2: { animationDelay: '0.2s' }
  };

  return (
    <div className="glass-panel h-full flex flex-col">
      <div className="panel-header">
        <div>
          <p className="panel-title">AI Career Assistant</p>
          <h2 className="font-display text-xl text-slate-50">
            Conseiller IA Personnalisé
          </h2>
        </div>
        <span className="badge-pill">Chat IA</span>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              {...messageAnimation}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === "user"
                    ? "bg-cyan-500 text-white ml-4"
                    : "bg-slate-800/80 text-slate-200 mr-4"
                }`}
              >
                <div className="whitespace-pre-line text-sm leading-relaxed">
                  {message.content}
                </div>
                <div className={`text-xs mt-2 opacity-70 ${
                  message.sender === "user" ? "text-cyan-100" : "text-slate-400"
                }`}>
                  {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            {...typingAnimation}
            className="flex justify-start"
          >
            <div className="bg-slate-800/80 rounded-2xl px-4 py-3 mr-4">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={bounceDelays.delay1}></div>
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={bounceDelays.delay2}></div>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-slate-700/50 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Posez votre question sur votre carrière..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            disabled={isTyping}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isTyping ? "..." : "Envoyer"}
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "Explique-moi mes résultats",
            "Que faire pour l'IA ?",
            "Conseils pour ma carrière",
            "Quelles certifications ?"
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setInputValue(suggestion)}
              className="rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400 hover:bg-cyan-500/10 transition-colors"
              disabled={isTyping}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}