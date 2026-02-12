"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ContentCard } from "@/components/content-card";
import {
    Video,
    FileText,
    Mail,
    BookOpen,
    Mic,
    Share2,
    Sparkles,
    Image as ImageIcon
} from "lucide-react";

const contentTypes = [
    {
        icon: Video,
        title: "TikTok Script",
        preview: "Hook: 'Ever wondered how AI can 10x your content?' 30-sec script with trending audio suggestions...",
        color: "cyan" as const,
    },
    {
        icon: FileText,
        title: "Blog Post",
        preview: "SEO-optimized 1500-word article with H2/H3 structure, meta description, and internal linking strategy...",
        color: "magenta" as const,
    },
    {
        icon: Mail,
        title: "Email Campaign",
        preview: "Subject: 'Transform Your Workflow in 5 Minutes' - Personalized for 3 audience segments with A/B variants...",
        color: "gold" as const,
    },
    {
        icon: BookOpen,
        title: "Interactive Story",
        preview: "Choose-your-own-adventure narrative with 8 branching paths, optimized for mobile engagement...",
        color: "cyan" as const,
    },
    {
        icon: Mic,
        title: "Podcast Outline",
        preview: "45-min episode structure: Intro hook, 3 main segments, guest questions, and sponsor integration points...",
        color: "magenta" as const,
    },
    {
        icon: Share2,
        title: "Social Media Pack",
        preview: "10 platform-optimized posts: 3 LinkedIn thought leadership, 4 Twitter threads, 3 Instagram carousels...",
        color: "gold" as const,
    },
    {
        icon: ImageIcon,
        title: "Visual Assets",
        preview: "AI-generated hero images, infographics, and quote cards matching your brand guidelines...",
        color: "cyan" as const,
    },
    {
        icon: Sparkles,
        title: "Landing Page",
        preview: "Conversion-optimized copy: Hero, benefits, social proof, FAQ, and CTA - ready to deploy...",
        color: "magenta" as const,
    },
];

export function Hero() {
    const [prompt, setPrompt] = useState("");
    const [showCards, setShowCards] = useState(false);

    const handleRefract = () => {
        if (prompt.trim()) {
            setShowCards(true);
        }
    };

    const handleReset = () => {
        setShowCards(false);
        setPrompt("");
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
            <div className="max-w-5xl mx-auto text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <span className="gradient-text">Prism</span>
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-2xl text-foreground-muted mb-12 max-w-3xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        One idea. A spectrum of personalized digital experiences.
                    </motion.p>

                    <AnimatePresence mode="wait">
                        {!showCards ? (
                            <motion.div
                                key="input"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: 0.6, duration: 0.5 }}
                                className="max-w-3xl mx-auto"
                            >
                                <div className="flex flex-col sm:flex-row gap-4 items-center">
                                    <Input
                                        placeholder="Describe your idea or paste content..."
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handleRefract()}
                                        className="text-lg h-16 flex-1"
                                    />
                                    <Button
                                        size="lg"
                                        onClick={handleRefract}
                                        className="w-full sm:w-auto px-12 h-16 text-lg glow-prism"
                                    >
                                        Refract
                                    </Button>
                                </div>

                                <motion.p
                                    className="text-sm text-foreground-muted mt-6"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1, duration: 0.8 }}
                                >
                                    ✨ Try: "Launch announcement for our new AI writing tool" or "Weekly newsletter about productivity"
                                </motion.p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="cards"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="relative h-[700px] flex items-center justify-center"
                            >
                                {/* Center prompt display */}
                                <motion.div
                                    initial={{ scale: 1 }}
                                    animate={{ scale: 0.8, opacity: 0.6 }}
                                    className="glass-strong rounded-2xl p-8 max-w-md"
                                >
                                    <p className="text-foreground-muted mb-4 text-sm">Your idea:</p>
                                    <p className="text-foreground font-medium mb-6">{prompt}</p>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={handleReset}
                                        className="w-full"
                                    >
                                        Try Another Idea
                                    </Button>
                                </motion.div>

                                {/* Exploding content cards */}
                                {contentTypes.map((content, index) => (
                                    <ContentCard
                                        key={index}
                                        {...content}
                                        index={index}
                                        total={contentTypes.length}
                                        delay={index * 0.1}
                                    />
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                    opacity: { delay: 1.5, duration: 0.5 },
                    y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                }}
            >
                <div className="w-6 h-10 rounded-full border-2 border-prism-cyan-500/50 flex items-start justify-center p-2">
                    <motion.div
                        className="w-1.5 h-1.5 rounded-full bg-prism-cyan-400"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </section>
    );
}
