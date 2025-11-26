import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Bot, Sparkles, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { generateConsultantResponse } from '../services/gemini';

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Hello. I am the Stratford & Co. automated consultant. How can I assist with your food business strategy today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Prepare history for context
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      
      const responseText = await generateConsultantResponse(userMsg.text, history);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
       const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I am currently unable to access the knowledge base. Please contact our office directly.",
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[350px] sm:w-[400px] h-[500px] bg-navy-900 border border-slate-700 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-navy-950 p-4 border-b border-navy-800 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-slate-800 rounded-full">
                <Sparkles className="h-4 w-4 text-slate-200" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Stratford AI</h3>
                <p className="text-xs text-slate-400">Virtual Consultant</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-navy-900 scrollbar-thin scrollbar-thumb-navy-700">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex items-start ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <div className="flex-shrink-0 mr-2 mt-1">
                    <div className="p-1 bg-navy-800 rounded-full border border-navy-700">
                      <Bot className="h-4 w-4 text-slate-300" />
                    </div>
                  </div>
                )}
                
                <div 
                  className={`max-w-[80%] rounded-lg p-3 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-slate-700 text-white rounded-br-none' 
                      : 'bg-navy-800 text-slate-200 border border-navy-700 rounded-bl-none'
                  } ${msg.isError ? 'text-red-400 border-red-900/50 bg-red-900/10' : ''}`}
                >
                  {msg.text}
                </div>

                {msg.role === 'user' && (
                  <div className="flex-shrink-0 ml-2 mt-1">
                    <div className="p-1 bg-slate-600 rounded-full">
                      <User className="h-4 w-4 text-slate-200" />
                    </div>
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center space-x-2 text-slate-500 text-xs ml-8">
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>Analysing inquiry...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-navy-950 border-t border-navy-800">
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about regulations, trends..."
                className="w-full bg-navy-900 text-white placeholder-slate-500 border border-navy-700 rounded-md py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-slate-500 transition-colors"
              />
              <button 
                type="submit" 
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-2 p-1.5 bg-slate-700 rounded hover:bg-slate-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="mt-2 text-center">
               <p className="text-[10px] text-slate-600">AI responses are for informational purposes only and do not constitute legal advice.</p>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`group flex items-center justify-center h-14 w-14 rounded-full shadow-xl transition-all duration-300 ${isOpen ? 'bg-slate-700 rotate-90' : 'bg-slate-100 hover:scale-105'}`}
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <MessageSquare className="h-6 w-6 text-navy-950" />
        )}
        
        {/* Tooltip for button when closed */}
        {!isOpen && (
          <span className="absolute right-full mr-4 px-3 py-1 bg-white text-navy-950 text-xs font-bold rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Speak with our AI Consultant
          </span>
        )}
      </button>
    </div>
  );
};

export default AIConsultant;