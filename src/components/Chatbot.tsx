import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Heart, Calendar, HelpCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize with greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "seq-init",
          role: "bot",
          content: "Namaste! 🙏 I'm the AI Assistant of Dr. Tanushri Talekar, Physiotherapist at Samarpan Health Counselling Center Mumbai. How can I help you recover or restore your mobility today?",
          timestamp: new Date()
        }
      ]);
    }
  }, []);

  // Scroll to bottom when messages list changes
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText ? customText.trim() : inputValue.trim();
    if (!textToSend) return;

    if (!customText) {
      setInputValue("");
    }

    // Add user message
    const userMsgId = `usr-${Date.now()}`;
    const newMsg: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, newMsg]);
    setIsTyping(true);

    try {
      // Map history for API context
      const chatHistory = messages.map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, history: chatHistory })
      });

      if (!res.ok) {
        throw new Error("Failed response");
      }

      const data = await res.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "bot",
          content: data.text || "I apologize, I am experiencing temporary system fluctuations. Please type again or send us a quick WhatsApp at 98330 77399.",
          timestamp: new Date()
        }
      ]);
    } catch (err) {
      console.error("Chat error:", err);
      // Fallback response:
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          role: "bot",
          content: "I am having trouble connecting to the medical server. Rest assured, you can book an appointment instantly via our Form or WhatsApp at 98330 77399!",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickReplies = [
    "How to book an appointment?",
    "Where is the clinic?",
    "Is physiotherapy painful?",
    "Do I need a doctor's referral?",
    "What conditions do you treat?"
  ];

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
        
        {/* Subtle tooltip trigger helper for visitors */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.4 }}
            className="bg-white text-slate-800 border border-blue-150 text-[11px] font-bold py-1.5 px-3 rounded-full flex items-center gap-1.5 shadow-md max-w-xs whitespace-nowrap"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
            <span>Chat with Doctor's AI Assistant</span>
          </motion.div>
        )}

        {/* The Action Circle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`h-14 w-14 rounded-full flex items-center justify-center shadow-lg cursor-pointer transform hover:scale-105 transition-all text-white ${
            isOpen ? "bg-slate-900 shadow-slate-950/20" : "bg-med-blue shadow-blue-500/20 hover:bg-med-teal"
          }`}
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        </button>
      </div>

      {/* Floating Chat Draw Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed bottom-24 right-6 z-50 w-[350px] sm:w-[380px] h-[520px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden font-sans"
          >
            {/* Header */}
            <div className="medical-gradient px-5 py-4 text-white flex items-center justify-between shadow-sm shrink-0">
              <div className="flex items-center gap-2.5 font-display">
                <div className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Heart className="h-5 w-5 text-white fill-white/10 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-wide">Dr. Tanushri Talekar's AI</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[10px] text-blue-100 font-bold uppercase tracking-wider">Online Assistant</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Body messages area */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
              
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-sm ${
                      msg.role === "user"
                        ? "bg-med-blue text-white rounded-tr-none font-sans"
                        : "bg-white text-slate-800 rounded-tl-none border border-slate-200"
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.content}</p>
                    <span className="block text-[9px] text-right mt-1 opacity-50 font-mono">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Bot typing state indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-xl rounded-tl-none border border-slate-200 p-3 flex items-center gap-1">
                    <div className="h-2 w-2 rounded-full bg-med-blue animate-bounce [animation-delay:-0.3s]" />
                    <div className="h-2 w-2 rounded-full bg-med-blue animate-bounce [animation-delay:-0.15s]" />
                    <div className="h-2 w-2 rounded-full bg-med-blue animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions reply buttons */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 py-2 bg-slate-50 shrink-0 border-t border-slate-100 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
                {quickReplies.slice(0, 3).map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(reply)}
                    className="inline-flex items-center gap-1 bg-white hover:bg-blue-50 hover:text-med-blue text-slate-650 border border-slate-200 hover:border-blue-200 rounded-full py-1.5 px-3 text-[10px] sm:text-xs font-semibold cursor-pointer transition-all"
                  >
                    <span>{reply}</span>
                    <ArrowRight className="h-2.5 w-2.5 shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {/* Quick-reply FAQ answers inside conversational system */}
            <div className="border-t border-slate-150 p-3 bg-white shrink-0">
              
              {/* Quick booking link inside messenger list */}
              <div className="mb-2 text-center">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-med-blue hover:text-med-teal"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Go to 30-Second Booking Form</span>
                </button>
              </div>

              {/* Input container */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Ask a physiotherapy question..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSendMessage();
                  }}
                  className="flex-1 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs focus:border-med-blue transition-all bg-slate-50 font-medium text-slate-900 font-sans"
                />
                <button
                  onClick={() => handleSendMessage()}
                  className="h-8 w-8 rounded-xl bg-med-blue hover:bg-med-teal text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-sm shadow-blue-600/10"
                >
                  <Send className="h-3.5 w-3.5 fill-white text-med-blue" />
                </button>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
