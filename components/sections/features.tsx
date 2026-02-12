"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Sparkles,
    Library,
    Users,
    Zap,
    Blocks,
    BarChart3
} from "lucide-react";

const features = [
    {
        icon: Sparkles,
        title: "Refract",
        description: "Transform one idea into dozens of platform-specific content pieces. Blog posts, social media, emails, scripts—all generated in seconds.",
    },
    {
        icon: Library,
        title: "Library",
        description: "Centralized content hub with version control, tagging, and smart search. Never lose a great idea again.",
    },
    {
        icon: Users,
        title: "Persona Engine",
        description: "Define audience segments once. Prism automatically adapts tone, complexity, and messaging for each persona.",
    },
    {
        icon: Zap,
        title: "Autopilot",
        description: "Schedule recurring content generation. Set it and forget it—your content calendar fills itself.",
    },
    {
        icon: Blocks,
        title: "Experience Builder",
        description: "Create interactive content: quizzes, calculators, choose-your-own-adventure stories. No code required.",
    },
    {
        icon: BarChart3,
        title: "Insights",
        description: "Real-time analytics on what resonates. AI recommendations to optimize future content based on performance.",
    },
];

export function Features() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-32 px-4 relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="gradient-text">Powerful Features</span>
                    </h2>
                    <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
                        Everything you need to create, manage, and optimize personalized content at scale
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="glass rounded-2xl p-8 group hover:scale-105 hover:border-prism-cyan-500/50 transition-all duration-300 hover:glow-cyan"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-prism-cyan-500/20 to-prism-magenta-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <feature.icon className="w-7 h-7 text-prism-cyan-400 group-hover:text-prism-magenta-400 transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                            <p className="text-foreground-muted leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
