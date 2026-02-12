"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Prism cut our content production time by 80%. We went from 2 posts per week to 10, all personalized for different segments.",
        author: "Sarah Chen",
        role: "Head of Marketing",
        company: "TechFlow",
        avatar: "SC",
    },
    {
        quote: "The Persona Engine is magic. It understands our audience better than some of our team members. Every output feels hand-crafted.",
        author: "Marcus Rodriguez",
        role: "Content Director",
        company: "GrowthLabs",
        avatar: "MR",
    },
    {
        quote: "I used to dread content repurposing. Now I paste my podcast transcript and get 20 pieces of gold in minutes. Game changer.",
        author: "Emily Park",
        role: "Creator & Educator",
        company: "The Learning Curve",
        avatar: "EP",
    },
];

export function Testimonials() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section ref={ref} className="py-32 px-4 relative">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="gradient-text">Loved by Creators</span>
                    </h2>
                </motion.div>

                <div className="relative min-h-[300px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="glass-strong rounded-3xl p-12 text-center"
                        >
                            <Quote className="w-12 h-12 text-prism-cyan-400 mx-auto mb-6 opacity-50" />

                            <p className="text-xl md:text-2xl text-foreground mb-8 leading-relaxed">
                                "{testimonials[current].quote}"
                            </p>

                            <div className="flex items-center justify-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-prism-cyan-500 to-prism-magenta-500 flex items-center justify-center text-white font-semibold glow-prism">
                                    {testimonials[current].avatar}
                                </div>
                                <div className="text-left">
                                    <div className="font-semibold text-foreground">{testimonials[current].author}</div>
                                    <div className="text-sm text-foreground-muted">
                                        {testimonials[current].role} at {testimonials[current].company}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dots navigation */}
                <div className="flex justify-center gap-2 mt-8">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${index === current
                                    ? "bg-prism-cyan-400 w-8"
                                    : "bg-white/20 hover:bg-white/40"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
