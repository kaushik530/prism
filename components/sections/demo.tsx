"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
    role: "user" | "assistant";
    content: string;
}

const exampleResponses: Record<string, string[]> = {
    default: [
        "I'll help you create personalized content! Here are some examples:",
        "📱 **TikTok Script** (30s)\n'POV: You just discovered the content hack that saves 10 hours/week...' [Hook + 3 quick tips + CTA]",
        "📧 **Email - Segment A** (Busy Executives)\nSubject: '3-Minute Read: Automate Your Content Pipeline'\nHey [Name], I know you're swamped. Here's the TL;DR...",
        "📝 **LinkedIn Post** (Thought Leadership)\n'After managing 50+ content teams, I've learned one thing: The best content strategy is the one you'll actually execute. Here's how...'",
    ],
};

export function DemoChat({ onClose }: { onClose: () => void }) {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content: "👋 Hi! I'm Prism AI. Describe an idea or paste content, and I'll show you how it refracts into personalized experiences.",
        },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = input;
        setInput("");
        setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setIsTyping(true);

        // Simulate AI response
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const responses = exampleResponses.default;
        for (let i = 0; i < responses.length; i++) {
            await new Promise((resolve) => setTimeout(resolve, 800));
            setMessages((prev) => [...prev, { role: "assistant", content: responses[i] }]);
        }

        setIsTyping(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backdropFilter: "blur(8px)", backgroundColor: "rgba(2, 6, 23, 0.8)" }}
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-strong rounded-3xl w-full max-w-3xl max-h-[80vh] flex flex-col overflow-hidden border-2 border-prism-cyan-500/30"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-prism-cyan-500 to-prism-magenta-500 flex items-center justify-center">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-foreground">Prism AI Demo</h3>
                            <p className="text-xs text-foreground-muted">Try the refraction engine</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"
                    >
                        <X className="w-5 h-5 text-foreground-muted" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.map((message, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`max-w-[80%] rounded-2xl px-4 py-3 ${message.role === "user"
                                        ? "bg-gradient-to-r from-prism-cyan-500 to-prism-magenta-500 text-white"
                                        : "glass border border-white/10 text-foreground"
                                    }`}
                            >
                                <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                            </div>
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start"
                        >
                            <div className="glass border border-white/10 rounded-2xl px-4 py-3">
                                <div className="flex gap-1">
                                    <motion.div
                                        className="w-2 h-2 rounded-full bg-prism-cyan-400"
                                        animate={{ opacity: [0.3, 1, 0.3] }}
                                        transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                                    />
                                    <motion.div
                                        className="w-2 h-2 rounded-full bg-prism-magenta-400"
                                        animate={{ opacity: [0.3, 1, 0.3] }}
                                        transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                                    />
                                    <motion.div
                                        className="w-2 h-2 rounded-full bg-prism-gold-400"
                                        animate={{ opacity: [0.3, 1, 0.3] }}
                                        transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Input */}
                <div className="p-6 border-t border-white/10">
                    <div className="flex gap-3">
                        <Input
                            placeholder="Try: 'Create a product launch announcement for our new app'"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                            className="flex-1"
                        />
                        <Button onClick={handleSend} size="md" disabled={!input.trim() || isTyping}>
                            <Send className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export function DemoSection() {
    const [showDemo, setShowDemo] = useState(false);

    return (
        <>
            <section className="py-32 px-4 relative">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            <span className="gradient-text">See It in Action</span>
                        </h2>
                        <p className="text-xl text-foreground-muted mb-10">
                            Try our AI demo and watch one idea refract into multiple personalized experiences
                        </p>
                        <Button
                            size="lg"
                            onClick={() => setShowDemo(true)}
                            className="px-12 glow-prism"
                        >
                            <Sparkles className="w-5 h-5 mr-2" />
                            Try Interactive Demo
                        </Button>
                    </motion.div>
                </div>
            </section>

            <AnimatePresence>
                {showDemo && <DemoChat onClose={() => setShowDemo(false)} />}
            </AnimatePresence>
        </>
    );
}
