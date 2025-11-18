import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Bot, User } from 'lucide-react';
import { chatWithGAssist } from '../services/geminiService';
import { Button, Card, Input } from '../components/UIComponents';
import { Message } from '../types';

const GAssist: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'model', 
      text: 'Good evening. I am G-Assist, your personal concierge. How may I assist you with your residence today?', 
      timestamp: new Date() 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    // Prepare history for API
    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const aiResponseText = await chatWithGAssist(history, userMsg.text);

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: aiResponseText || "I'm having trouble processing that request.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-gdev-gold rounded-lg text-black">
            <Sparkles className="w-6 h-6" />
        </div>
        <div>
            <h2 className="text-2xl font-serif text-white">G-Assist Concierge</h2>
            <p className="text-neutral-400 text-sm">AI-Powered Resident Support</p>
        </div>
      </div>

      <Card className="flex-1 flex flex-col min-h-0 bg-neutral-900/50 border-gdev-gold/20">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-neutral-700' : 'bg-gdev-gold text-black'}`}>
                  {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-neutral-800 text-white rounded-tr-none' 
                    : 'bg-gdev-charcoal border border-neutral-700 text-gray-100 rounded-tl-none shadow-lg'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-gdev-gold text-black flex items-center justify-center flex-shrink-0">
                   <Sparkles className="w-4 h-4 animate-pulse" />
                </div>
                <div className="bg-gdev-charcoal border border-neutral-700 p-3 rounded-2xl rounded-tl-none text-sm text-neutral-400 italic">
                   Thinking...
                </div>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-neutral-800 bg-neutral-900">
          <div className="flex gap-2">
            <Input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about services, visitors, or community events..."
              className="flex-1"
            />
            <Button onClick={handleSend} disabled={isLoading} className="w-12 h-12 rounded-lg p-0 flex items-center justify-center">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default GAssist;