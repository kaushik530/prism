"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ContentCardProps {
    icon: LucideIcon;
    title: string;
    preview: string;
    color: "cyan" | "magenta" | "gold";
    delay: number;
    index: number;
    total: number;
}

export function ContentCard({ icon: Icon, title, preview, color, delay, index, total }: ContentCardProps) {
    // Calculate radial position
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    const radius = 300;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    const colorClasses = {
        cyan: "border-prism-cyan-500/50 glow-cyan",
        magenta: "border-prism-magenta-500/50 glow-magenta",
        gold: "border-prism-gold-500/50 glow-gold",
    };

    const iconColorClasses = {
        cyan: "text-prism-cyan-400",
        magenta: "text-prism-magenta-400",
        gold: "text-prism-gold-400",
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{
                opacity: 1,
                scale: 1,
                x,
                y,
            }}
            transition={{
                delay,
                duration: 0.6,
                type: "spring",
                stiffness: 100,
            }}
            whileHover={{ scale: 1.1, zIndex: 10 }}
            className={cn(
                "absolute glass-strong rounded-xl p-6 w-64 cursor-pointer",
                "border-2 transition-all duration-300",
                colorClasses[color]
            )}
        >
            <div className="flex items-start gap-4">
                <div className={cn("p-3 rounded-lg glass", iconColorClasses[color])}>
                    <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                    <p className="text-sm text-foreground-muted line-clamp-3">{preview}</p>
                </div>
            </div>
        </motion.div>
    );
}
