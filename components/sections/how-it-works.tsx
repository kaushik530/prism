"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, Zap, Users, Rocket } from "lucide-react";

const steps = [
    {
        icon: Lightbulb,
        title: "Input Your Idea",
        description: "Paste content, describe a concept, or upload a brief. Prism understands context, tone, and intent.",
        color: "cyan" as const,
    },
    {
        icon: Zap,
        title: "AI Refracts It",
        description: "Our Persona Engine analyzes your audience and generates platform-optimized variants in seconds.",
        color: "magenta" as const,
    },
    {
        icon: Users,
        title: "Personalize at Scale",
        description: "Each output is tailored—different hooks, formats, and CTAs for different segments.",
        color: "gold" as const,
    },
    {
        icon: Rocket,
        title: "Publish & Iterate",
        description: "Export, schedule, or deploy directly. Track performance and refine with AI-powered insights.",
        color: "cyan" as const,
    },
];

export function HowItWorks() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-32 px-4 relative">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="gradient-text">How It Works</span>
                    </h2>
                    <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
                        From idea to infinite variations in four simple steps
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Connecting line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-prism-cyan-500/50 via-prism-magenta-500/50 to-prism-gold-500/50" />

                    <div className="space-y-24">
                        {steps.map((step, index) => {
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: index * 0.2, duration: 0.6 }}
                                    className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    {/* Content */}
                                    <div className={`flex-1 ${isEven ? "md:text-right" : "md:text-left"}`}>
                                        <div className="glass rounded-2xl p-8 hover:scale-105 transition-transform duration-300">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-prism-${step.color}-500/20 to-prism-magenta-500/20 flex items-center justify-center ${isEven ? "md:ml-auto" : ""}`}>
                                                    <step.icon className={`w-6 h-6 text-prism-${step.color}-400`} />
                                                </div>
                                                <span className="text-5xl font-bold text-prism-cyan-500/20">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>
                                            </div>
                                            <h3 className="text-2xl font-semibold mb-3 text-foreground">
                                                {step.title}
                                            </h3>
                                            <p className="text-foreground-muted">{step.description}</p>
                                        </div>
                                    </div>

                                    {/* Center dot */}
                                    <div className="hidden md:block relative z-10">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={isInView ? { scale: 1 } : {}}
                                            transition={{ delay: index * 0.2 + 0.3, duration: 0.4 }}
                                            className={`w-4 h-4 rounded-full bg-prism-${step.color}-400 glow-${step.color}`}
                                        />
                                    </div>

                                    {/* Spacer */}
                                    <div className="flex-1 hidden md:block" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
