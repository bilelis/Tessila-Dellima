'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { clsx } from 'clsx';

interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

export const AIChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showThinking, setShowThinking] = useState(true);

    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isLoading]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content })),
                }),
            });

            const data = await response.json();
            if (data.error) throw new Error(data.error);

            setMessages((prev) => [...prev, { role: 'assistant', content: data.content }]);
        } catch (error) {
            console.error('Chat failed:', error);
            setMessages((prev) => [...prev, { role: 'assistant', content: "SYSTEM ERROR: Connection to Ollama failed. Please ensure the local LLM server is active." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const renderContent = (content: string) => {
        // Check if there is a thinking section
        const thinkingMatch = content.match(/<thinking>([\s\S]*?)<\/thinking>/);
        const thinking = thinkingMatch ? thinkingMatch[1] : null;
        const mainContent = content.replace(/<thinking>[\s\S]*?<\/thinking>/, '').trim();

        return (
            <div className="space-y-3">
                {thinking && (
                    <div className="border-l-2 border-amber-500/30 pl-3 py-1 mb-2 bg-amber-500/5 rounded-r-lg">
                        <button
                            onClick={() => setShowThinking(!showThinking)}
                            className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-amber-500 font-bold mb-1 hover:text-amber-400 transition-colors"
                        >
                            {showThinking ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                            AI Thinking Process
                        </button>
                        {showThinking && (
                            <p className="text-xs text-slate-400 italic leading-relaxed">
                                {thinking}
                            </p>
                        )}
                    </div>
                )}
                <div className="text-sm leading-relaxed text-slate-200 whitespace-pre-wrap">
                    {mainContent}
                </div>
            </div>
        );
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                    "fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 z-50 shadow-2xl group",
                    isOpen ? "bg-rose-500 rotate-90" : "bg-cyan-500 hover:scale-110"
                )}
            >
                {isOpen ? <X className="text-white" /> : <Bot className="text-white group-hover:animate-pulse" />}
                {!isOpen && (
                    <div className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-500 text-[8px] items-center justify-center text-white font-bold">AI</span>
                    </div>
                )}
            </button>

            {/* Chat Panel */}
            <div
                className={clsx(
                    "fixed bottom-24 right-6 w-[400px] h-[600px] max-h-[80vh] flex flex-col transition-all duration-500 z-50 hud-border rounded-2xl overflow-hidden backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)]",
                    isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
                )}
            >
                {/* Header */}
                <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                            <Sparkles size={18} className="text-cyan-400" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm tracking-tight text-white">TESSILA OPERATIONAL AI</h3>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,1)]"></span>
                                <span className="text-[10px] text-emerald-500 font-bold tracking-widest uppercase">Live Pulse Analysis</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Messages */}
                <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-4 space-y-4 bg-grid-hud custom-scrollbar"
                >
                    {messages.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 mb-2">
                                <Bot size={32} className="text-cyan-500 opacity-50" />
                            </div>
                            <p className="text-slate-400 text-sm">
                                Awaiting your command. I can analyze station efficiency, defect outliers, and operational risks.
                            </p>
                            <div className="grid grid-cols-1 gap-2 w-full">
                                {["Optimize Station 5", "Weekly alert summary", "Identify bottlenecks"].map(q => (
                                    <button
                                        key={q}
                                        onClick={() => setInput(q)}
                                        className="text-[10px] uppercase font-bold tracking-widest p-2 border border-slate-800 rounded-lg hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all text-slate-500 hover:text-cyan-400"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {messages.map((m, i) => (
                        <div
                            key={i}
                            className={clsx(
                                "flex flex-col max-w-[85%]",
                                m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                            )}
                        >
                            <div
                                className={clsx(
                                    "p-3 rounded-2xl text-sm shadow-lg",
                                    m.role === 'user'
                                        ? "bg-cyan-600/20 border border-cyan-500/30 text-cyan-50"
                                        : "bg-slate-800/80 border border-slate-700 text-slate-200"
                                )}
                            >
                                {m.role === 'assistant' ? renderContent(m.content) : m.content}
                            </div>
                            <span className="text-[10px] mt-1 text-slate-600 font-mono uppercase">
                                {m.role === 'user' ? "Operator" : "Operational AI"}
                            </span>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex gap-2 items-center text-cyan-500 animate-pulse">
                            <Sparkles size={14} className="animate-spin-slow" />
                            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Processing Data Stream...</span>
                        </div>
                    )}
                </div>

                {/* Input */}
                <form onSubmit={handleSubmit} className="p-4 bg-slate-900/80 border-t border-slate-800">
                    <div className="relative">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Query production metrics..."
                            className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all text-white placeholder:text-slate-600 uppercase tracking-tight font-medium"
                        />
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-cyan-500 hover:text-cyan-400 disabled:opacity-50 transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-mono uppercase tracking-widest">
                            <AlertTriangle size={10} className="text-amber-500" />
                            Context: Station-Live-Delta
                        </div>
                        <div className="text-[9px] text-slate-600 font-mono italic">
                            Local-Inference V1.2.0
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
};
