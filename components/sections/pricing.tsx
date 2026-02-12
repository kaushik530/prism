"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
    {
        name: "Starter",
        price: { monthly: 29, annual: 290 },
        description: "Perfect for solo creators and small projects",
        features: [
            "50 refractions per month",
            "3 persona profiles",
            "Basic analytics",
            "Email support",
            "Content library (100 items)",
        ],
        cta: "Start Free Trial",
        popular: false,
    },
    {
        name: "Pro",
        price: { monthly: 99, annual: 990 },
        description: "For teams scaling personalized content",
        features: [
            "Unlimited refractions",
            "Unlimited personas",
            "Advanced analytics & insights",
            "Priority support",
            "Unlimited content library",
            "Autopilot scheduling",
            "Experience Builder",
            "API access",
        ],
        cta: "Start Free Trial",
        popular: true,
    },
    {
        name: "Enterprise",
        price: { monthly: null, annual: null },
        description: "Custom solutions for large organizations",
        features: [
            "Everything in Pro",
            "Custom integrations",
            "Dedicated account manager",
            "SLA guarantees",
            "Advanced security & compliance",
            "Custom AI training",
            "White-label options",
        ],
        cta: "Contact Sales",
        popular: false,
    },
];

export function Pricing() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [isAnnual, setIsAnnual] = useState(false);

    return (
        <section ref={ref} className="py-32 px-4 relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="gradient-text">Simple, Transparent Pricing</span>
                    </h2>
                    <p className="text-xl text-foreground-muted mb-8">
                        Choose the plan that fits your content ambitions
                    </p>

                    {/* Toggle */}
                    <div className="inline-flex items-center gap-4 glass rounded-full p-2">
                        <button
                            onClick={() => setIsAnnual(false)}
                            className={`px-6 py-2 rounded-full transition-all duration-300 ${!isAnnual
                                    ? "bg-gradient-to-r from-prism-cyan-500 to-prism-magenta-500 text-white"
                                    : "text-foreground-muted hover:text-foreground"
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setIsAnnual(true)}
                            className={`px-6 py-2 rounded-full transition-all duration-300 ${isAnnual
                                    ? "bg-gradient-to-r from-prism-cyan-500 to-prism-magenta-500 text-white"
                                    : "text-foreground-muted hover:text-foreground"
                                }`}
                        >
                            Annual
                            <span className="ml-2 text-xs bg-prism-gold-500/20 text-prism-gold-400 px-2 py-1 rounded-full">
                                Save 17%
                            </span>
                        </button>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className={`glass-strong rounded-3xl p-8 relative ${plan.popular
                                    ? "border-2 border-prism-magenta-500/50 glow-magenta scale-105"
                                    : "border border-white/10"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-prism-magenta-500 to-prism-gold-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                                <p className="text-sm text-foreground-muted">{plan.description}</p>
                            </div>

                            <div className="mb-6">
                                {plan.price.monthly ? (
                                    <>
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-5xl font-bold text-foreground">
                                                ${isAnnual ? Math.floor(plan.price.annual / 12) : plan.price.monthly}
                                            </span>
                                            <span className="text-foreground-muted">/month</span>
                                        </div>
                                        {isAnnual && (
                                            <p className="text-sm text-foreground-muted mt-2">
                                                Billed annually (${plan.price.annual}/year)
                                            </p>
                                        )}
                                    </>
                                ) : (
                                    <div className="text-3xl font-bold text-foreground">Custom</div>
                                )}
                            </div>

                            <Button
                                variant={plan.popular ? "primary" : "secondary"}
                                className="w-full mb-8"
                                size="lg"
                            >
                                {plan.cta}
                            </Button>

                            <div className="space-y-3">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="w-5 h-5 rounded-full bg-prism-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="w-3 h-3 text-prism-cyan-400" />
                                        </div>
                                        <span className="text-sm text-foreground-muted">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
