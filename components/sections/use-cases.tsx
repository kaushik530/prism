"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Store, Megaphone, Heart, Code } from "lucide-react";

const useCases = [
    {
        icon: Briefcase,
        title: "Marketing Teams",
        description: "Launch campaigns faster with personalized content for every channel and audience segment.",
    },
    {
        icon: GraduationCap,
        title: "Educators",
        description: "Create course materials, quizzes, and interactive lessons tailored to different learning styles.",
    },
    {
        icon: Store,
        title: "E-commerce",
        description: "Generate product descriptions, email sequences, and social ads that convert.",
    },
    {
        icon: Megaphone,
        title: "Content Creators",
        description: "Repurpose your best ideas across YouTube, TikTok, newsletters, and podcasts effortlessly.",
    },
    {
        icon: Heart,
        title: "Nonprofits",
        description: "Tell your story to different donor segments with personalized impact narratives.",
    },
    {
        icon: Code,
        title: "SaaS Companies",
        description: "Scale onboarding, documentation, and customer education without scaling headcount.",
    },
];

export function UseCases() {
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
                        <span className="gradient-text">Built for Every Creator</span>
                    </h2>
                    <p className="text-xl text-foreground-muted max-w-3xl mx-auto">
                        From solo creators to enterprise teams, Prism adapts to your workflow
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {useCases.map((useCase, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="glass rounded-2xl p-6 hover:scale-105 hover:border-prism-magenta-500/50 transition-all duration-300 hover:glow-magenta"
                        >
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-prism-magenta-500/20 to-prism-gold-500/20 flex items-center justify-center mb-4">
                                <useCase.icon className="w-6 h-6 text-prism-magenta-400" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2 text-foreground">{useCase.title}</h3>
                            <p className="text-sm text-foreground-muted">{useCase.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
