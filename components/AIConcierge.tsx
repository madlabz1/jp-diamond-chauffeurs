'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, MessageSquare, X, Send, Sparkles, Gem, ArrowRight, User } from 'lucide-react';
import { ConciergeMessage } from '@/lib/types';

export default function AIConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ConciergeMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: "Welcome to JP Diamond Chauffeurs. I am your executive AI Concierge. How may I assist your London travel arrangements today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = textToSend || inputMessage;
    if (!queryText.trim() || loading) return;

    const userMsg: ConciergeMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: queryText }),
      });

      const data = await res.json();

      const assistantMsg: ConciergeMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "Thank you for contacting JP Diamond Chauffeurs.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionPayload: data.actionPayload,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: "I am available 24/7. You can call us directly on 07834 388770 or use our booking form below.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "S-Class Luxury Amenities",
    "Airport Transfer Rates",
    "Moët Champagne Policy",
    "Book Chauffeur Now",
  ];

  return (
    <>
      {/* Floating Concierge Bubble Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-4 rounded-full bg-gold-gradient text-obsidian shadow-gold-glow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center"
          aria-label="Open AI Concierge Chat"
        >
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-obsidian animate-ping" />
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-obsidian" />
          
          {isOpen ? (
            <X className="w-6 h-6 text-obsidian" />
          ) : (
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-obsidian" />
              <span className="hidden md:inline font-bold text-xs uppercase tracking-wider pr-1">
                AI Concierge
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[520px] max-h-[80vh] z-50 rounded-2xl glass-panel flex flex-col shadow-2xl overflow-hidden border border-gold/30"
          >
            {/* Modal Header */}
            <div className="bg-obsidian-200 px-5 py-4 border-b border-gold/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold-gradient p-[1px] flex items-center justify-center shadow-gold-glow">
                  <div className="w-full h-full rounded-full bg-obsidian flex items-center justify-center">
                    <Gem className="w-4 h-4 text-gold" />
                  </div>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white flex items-center gap-1.5">
                    Diamond Concierge <Sparkles className="w-3 h-3 text-gold" />
                  </h4>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest block">
                    Luxury Executive Assistant
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Prompt Chips */}
            <div className="bg-obsidian-300/80 px-4 py-2.5 border-b border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="whitespace-nowrap px-3 py-1 rounded-full bg-white/5 border border-gold/20 hover:border-gold text-[10px] text-gray-300 hover:text-gold transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Log */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gold-gradient text-obsidian font-medium rounded-tr-none shadow-gold-glow'
                        : 'bg-obsidian-200 border border-white/10 text-gray-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-gray-500 mt-1 px-1">{msg.timestamp}</span>

                  {msg.actionPayload?.scrollToBooking && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="mt-2 text-[10px] uppercase font-bold tracking-widest text-gold bg-gold/10 border border-gold/40 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-gold hover:text-obsidian transition-all"
                    >
                      <span>Jump to Booking Engine</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-gray-400 bg-obsidian-200 p-3 rounded-xl border border-white/10 w-max">
                  <Sparkles className="w-3.5 h-3.5 text-gold animate-spin" />
                  <span>Concierge is typing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-obsidian-200 border-t border-gold/20 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask Concierge a question..."
                className="flex-1 bg-obsidian border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                disabled={loading || !inputMessage.trim()}
                className="p-2.5 rounded-xl bg-gold-gradient text-obsidian hover:brightness-110 disabled:opacity-40 transition-all"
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
