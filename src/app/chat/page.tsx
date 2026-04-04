'use client';

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const suggestedQuestions = [
  "What are your skills?",
  "Tell me about your projects",
  "How can I contact you?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm the AI version of the portfolio owner. Ask me anything about their work, skills, or projects!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages.concat(userMessage),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col bg-background overflow-hidden overscroll-none">
      {/* Dynamic background glow (changes on loading) */}
      <div className={`absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[160px] -z-10 transition-opacity duration-1000 ${isLoading ? 'opacity-100' : 'opacity-40'}`} />
      <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] bg-tertiary/5 rounded-full blur-[140px] -z-10 transition-opacity duration-1000 ${isLoading ? 'opacity-100' : 'opacity-30'}`} />

      <div className="container mx-auto px-4 md:px-6 py-6 md:py-12 flex-1 flex flex-col max-w-4xl z-10 w-full">
        
        {/* Header Section */}
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            AI Assistant
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gradient">
            Digital Mind
          </h1>
          <p className="text-muted-foreground mt-3 text-sm md:text-base max-w-md">
            Ask me anything about my experience, technical stack, or project architectural decisions.
          </p>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 flex flex-col glass-morphism rounded-3xl overflow-hidden border border-primary/10 shadow-2xl min-h-[500px]">
          
          {/* Scrollable Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 scroll-smooth custom-scrollbar">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex w-full ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[75%] px-5 py-3 md:px-6 md:py-4 rounded-2xl md:rounded-3xl leading-relaxed text-sm md:text-base font-medium transition-all duration-300 ${
                    message.role === "user"
                      ? "bg-gradient-to-br from-primary to-primary-container text-primary-foreground shadow-lg glow-primary rounded-tr-none"
                      : "bg-surface-highest text-foreground shadow-sm rounded-tl-none ring-1 ring-primary/5"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-surface-highest/50 text-tertiary px-6 py-4 rounded-3xl rounded-tl-none ring-1 ring-tertiary/20 flex items-center gap-3 animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-tertiary animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-tertiary animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-tertiary animate-bounce" style={{ animationDelay: '300ms' }} />
                  <span className="text-xs font-bold tracking-widest uppercase ml-1">Architect is thinking...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="flex justify-center">
                <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs px-4 py-2 rounded-full font-bold uppercase tracking-widest">
                  {error}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions Layer */}
          {messages.length === 1 && (
            <div className="px-6 py-4 bg-background/30 backdrop-blur-md flex flex-wrap gap-2 justify-center border-t border-primary/5">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  disabled={isLoading}
                  className="px-4 py-2 text-xs font-bold bg-surface-low hover:bg-surface-highest text-muted-foreground hover:text-primary rounded-full transition-all duration-300 border border-primary/10 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Layer */}
          <div className="p-4 md:p-6 bg-background/50 backdrop-blur-xl border-t border-primary/10">
            <form onSubmit={handleSubmit} className="flex gap-4 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me about system architecture..."
                className="flex-1 bg-surface-low/80 focus:bg-surface-low text-foreground border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none text-sm md:text-base placeholder:text-muted-foreground/50"
                disabled={isLoading}
              />
              <Button 
                type="submit" 
                disabled={isLoading || !input.trim()}
                className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 w-14 md:w-auto md:px-8 rounded-2xl shadow-lg shadow-primary/20 transition-all duration-300 active:scale-95 flex items-center justify-center font-bold border-none"
              >
                <span className="hidden md:inline mr-2">Submit</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-45">
                  <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Button>
            </form>
            <div className="mt-4 text-[10px] text-center text-muted-foreground/40 uppercase tracking-[0.2em] font-medium">
              Powered by Advanced AI Architect
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}