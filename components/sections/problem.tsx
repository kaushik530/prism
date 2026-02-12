"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertCircle, Clock, Target } from "lucide-react";

const problems = [
    {
        icon: Clock,
        title: "Content Creation Takes Forever",
        description: "You spend hours adapting one idea across platforms, losing momentum and missing opportunities.",
    },
    {
        icon: Target,
        title: "Inconsistent Messaging",
        description: "Each platform needs different formats, tones, and lengths—leading to fragmented brand voice.",
    },
    {
        icon: AlertCircle,
        title: "Personalization is Manual",
        description: "Tailoring content for different audiences means creating everything from scratch, over and over.",
    },
];

export function Problem() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-32 px-4 relative">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="gradient-text">The Content Bottleneck</span>
                    </h2>
                    <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
                        Great ideas deserve to reach every audience, on every platform. But traditional content creation makes that impossible.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {problems.map((problem, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="glass rounded-2xl p-8 hover:scale-105 transition-transform duration-300"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-prism-cyan-500/20 to-prism-magenta-500/20 flex items-center justify-center mb-6">
                                <problem.icon className="w-7 h-7 text-prism-cyan-400" />
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-foreground">{problem.title}</h3>
                            <p className="text-foreground-muted">{problem.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
