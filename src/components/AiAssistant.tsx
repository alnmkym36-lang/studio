"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send, X, Bot, Loader2, User } from "lucide-react";
import { bilalPortfolioAssistant } from "@/ai/flows/bilal-portfolio-assistant-flow";

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', text: string }[]>([
    { role: 'assistant', text: "Hello! I'm Bilal's AI Engineering Assistant. Ask me about his technical skills, project impacts, or professional background." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!query.trim() || isLoading) return;

    const userMessage = query;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setQuery("");
    setIsLoading(true);

    try {
      const result = await bilalPortfolioAssistant({ query: userMessage });
      setMessages(prev => [...prev, { role: 'assistant', text: result.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "I'm having trouble connecting to my knowledge base right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[150]">
      {!isOpen ? (
        <Button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-2xl shadow-[0_0_30px_rgba(77,169,245,0.4)] bg-primary hover:scale-110 transition-all flex items-center justify-center p-0 border-2 border-white/20"
        >
          <MessageSquare className="h-8 w-8" />
        </Button>
      ) : (
        <Card className="w-[380px] sm:w-[420px] h-[600px] flex flex-col glass-card border-white/10 shadow-2xl animate-in slide-in-from-bottom-10 duration-500 rounded-3xl overflow-hidden">
          <CardHeader className="p-5 border-b border-white/10 flex flex-row items-center justify-between bg-primary/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-sm font-black uppercase tracking-widest">Engineering Bot</CardTitle>
                <p className="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Online Knowledge Base
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-10 w-10 rounded-xl bg-white/5 hover:bg-white/10">
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          
          <CardContent ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-br-none shadow-lg' 
                    : 'bg-white/5 text-foreground/90 rounded-bl-none border border-white/10 shadow-sm'
                }`}>
                  {msg.text}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent shrink-0 border border-accent/30">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start items-end gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-white/5 p-4 rounded-2xl rounded-bl-none border border-white/10">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                </div>
              </div>
            )}
          </CardContent>
          
          <div className="p-6 border-t border-white/10 flex space-x-3 bg-background/30">
            <Input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about my expertise..."
              className="bg-white/5 border-white/10 h-14 text-sm px-6 rounded-2xl focus:border-primary/50"
            />
            <Button onClick={handleSend} disabled={isLoading} size="icon" className="w-14 h-14 rounded-2xl shrink-0 shadow-lg shadow-primary/20">
              <Send className="h-6 w-6" />
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
