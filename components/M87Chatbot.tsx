'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, Loader2, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTED_PROMPTS = [
  "What is FloodSense?",
  "Tell me about M87's tech stack",
  "How do you process satellite imagery?",
  "What is sovereign cloud infrastructure?"
];

export default function M87Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Greetings. This is the M87 Sovereign Intelligence node. How may I assist you with our digital infrastructure, FloodSense smart city grids, or computer vision operations today?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // Alert user of new message if chat is closed
  useEffect(() => {
    if (!isOpen && messages.length > 1) {
      const timer = setTimeout(() => {
        setHasNewMessage(true);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [messages, isOpen]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHasNewMessage(false);
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from M87 Sovereign Intelligence.');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: "System transmission interrupted. Please verify connection and re-initiate query."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  // Simple, ultra-clean formatting of markdown bold (**text**), lists (- item), and paragraphs
  const renderMessageContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      // Check if it's a bullet point
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
      const cleanLine = isBullet ? line.trim().substring(2) : line;

      // Parse bold tags **bold text**
      const parts = [];
      let lastIndex = 0;
      const boldRegex = /\*\*(.*?)\*\*/g;
      let match;

      while ((match = boldRegex.exec(cleanLine)) !== null) {
        if (match.index > lastIndex) {
          parts.push(cleanLine.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="text-orange-energy font-bold font-sans">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < cleanLine.length) {
        parts.push(cleanLine.substring(lastIndex));
      }

      if (isBullet) {
        return (
          <li key={idx} className="ml-4 list-disc pl-1 py-0.5 text-cosmic-white/85 text-xs font-sans">
            {parts.length > 0 ? parts : cleanLine}
          </li>
        );
      } else if (line.trim() === '') {
        return <div key={idx} className="h-2" />;
      } else {
        return (
          <p key={idx} className="text-cosmic-white/85 leading-relaxed text-xs font-sans py-0.5">
            {parts.length > 0 ? parts : cleanLine}
          </p>
        );
      }
    });
  };

  return (
    <>
      {/* Floating Action Button (FAB) Trigger */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        <AnimatePresence>
          {hasNewMessage && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="px-3 py-1.5 rounded-lg bg-orange-energy text-space-black font-mono text-[10px] font-bold tracking-wider uppercase shadow-lg shadow-orange-energy/20 border border-orange-energy/30 pointer-events-none mb-1 mr-1"
            >
              Signal Received
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={handleOpenToggle}
          className="relative w-14 h-14 rounded-full bg-space-black border border-white/10 hover:border-orange-energy/40 hover:shadow-lg hover:shadow-orange-energy/15 flex items-center justify-center transition-all duration-300 group cursor-pointer"
          style={{ boxShadow: isOpen ? '0 0 20px rgba(255,122,26,0.15)' : 'none' }}
        >
          {/* Inner ring pulse */}
          <span className="absolute inset-0 rounded-full border border-orange-energy/0 group-hover:border-orange-energy/20 group-hover:scale-110 transition-all duration-500 pointer-events-none" />
          
          {isOpen ? (
            <X className="w-5 h-5 text-cosmic-white group-hover:text-orange-energy transition-colors duration-300" />
          ) : (
            <>
              <MessageSquare className="w-5 h-5 text-cosmic-white group-hover:text-orange-energy transition-colors duration-300" />
              {hasNewMessage && (
                <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-orange-energy border-2 border-space-black animate-ping" />
              )}
            </>
          )}
        </button>
      </div>

      {/* Main Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-24 right-6 w-[400px] h-[550px] max-w-[calc(100vw-2rem)] rounded-2xl glass-premium border border-white/10 z-50 overflow-hidden flex flex-col shadow-2xl shadow-black/80"
          >
            {/* Top Indicator Accent Glow */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-energy to-transparent opacity-80" />

            {/* Chat Header */}
            <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between bg-black/30">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-energy/10 border border-orange-energy/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-orange-energy" />
                </div>
                <div>
                  <h3 className="text-xs font-mono font-bold text-cosmic-white tracking-widest uppercase flex items-center gap-2">
                    M87 SOVEREIGN AI
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-mono text-cosmic-white/40 uppercase tracking-wider">Node Active • Secure Connection</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-md hover:bg-white/5 text-cosmic-white/40 hover:text-cosmic-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Stream */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg, idx) => {
                const isAssistant = msg.role === 'assistant';
                return (
                  <div
                    key={idx}
                    className={`flex gap-3 max-w-[85%] ${isAssistant ? 'self-start mr-auto' : 'self-end ml-auto flex-row-reverse'}`}
                  >
                    {/* Icon */}
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      isAssistant 
                        ? 'bg-orange-energy/10 border-orange-energy/20 text-orange-energy' 
                        : 'bg-white/5 border-white/10 text-cosmic-white/60'
                    }`}>
                      {isAssistant ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>

                    {/* Bubble */}
                    <div className={`p-3.5 rounded-xl text-left ${
                      isAssistant 
                        ? 'bg-white/5 border border-white/5 rounded-tl-none' 
                        : 'bg-orange-energy/10 border border-orange-energy/20 text-cosmic-white rounded-tr-none'
                    }`}>
                      {isAssistant ? (
                        <div className="space-y-1.5">
                          {renderMessageContent(msg.content)}
                        </div>
                      ) : (
                        <p className="text-xs font-sans text-cosmic-white leading-relaxed">{msg.content}</p>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Thinking state */}
              {isLoading && (
                <div className="flex gap-3 max-w-[80%] self-start mr-auto animate-pulse">
                  <div className="w-7 h-7 rounded-lg bg-orange-energy/10 border border-orange-energy/20 text-orange-energy flex items-center justify-center shrink-0">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 rounded-tl-none flex items-center gap-2">
                    <span className="text-[10px] font-mono text-cosmic-white/40 uppercase tracking-widest">Sovereign processing...</span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Action Prompts (Only visible if the latest message is from assistant & loading is false) */}
            {!isLoading && (
              <div className="px-5 py-2 flex flex-wrap gap-1.5 border-t border-white/5 bg-black/10 select-none">
                {SUGGESTED_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(prompt)}
                    className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 hover:border-orange-energy/30 hover:bg-orange-energy/5 text-[10px] font-sans text-cosmic-white/60 hover:text-orange-energy transition-all duration-300 cursor-pointer text-left whitespace-nowrap"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Message Input Panel */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-white/5 bg-black/30 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
                placeholder="Query Sovereign Intelligence Node..."
                className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-cosmic-white placeholder:text-cosmic-white/30 focus:outline-none focus:border-orange-energy/40 transition-colors duration-300 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 rounded-xl bg-orange-energy text-space-black disabled:opacity-50 disabled:bg-white/[0.03] disabled:text-cosmic-white/30 hover:bg-orange-energy/90 transition-all cursor-pointer flex items-center justify-center border border-transparent disabled:border-white/5 shadow-md shadow-orange-energy/10 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
