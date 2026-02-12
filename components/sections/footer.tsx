"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Github, Mail } from "lucide-react";

const footerLinks = {
    Product: ["Features", "Pricing", "Demo", "Changelog", "Roadmap"],
    Company: ["About", "Blog", "Careers", "Press Kit", "Contact"],
    Resources: ["Documentation", "API Reference", "Tutorials", "Community", "Support"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"],
};

const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Mail, href: "#", label: "Email" },
];

export function Footer() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            setTimeout(() => {
                setEmail("");
                setSubmitted(false);
            }, 3000);
        }
    };

    return (
        <footer className="relative py-20 px-4 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                {/* Waitlist section */}
                <div className="glass-strong rounded-3xl p-12 mb-16 text-center">
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">
                        <span className="gradient-text">Join the Waitlist</span>
                    </h3>
                    <p className="text-foreground-muted mb-8 max-w-2xl mx-auto">
                        Be the first to experience the future of personalized content creation. Early access coming soon.
                    </p>

                    {submitted ? (
                        <div className="text-prism-cyan-400 font-medium">
                            ✨ Thanks! We'll be in touch soon.
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="flex-1"
                            />
                            <Button type="submit" size="lg" className="w-full sm:w-auto">
                                Get Early Access
                            </Button>
                        </form>
                    )}
                </div>

                {/* Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="font-semibold text-foreground mb-4">{category}</h4>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-foreground-muted hover:text-prism-cyan-400 transition-colors duration-200"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-prism-cyan-500 to-prism-magenta-500 flex items-center justify-center">
                            <span className="text-white font-bold text-sm">P</span>
                        </div>
                        <span className="text-foreground-muted text-sm">
                            © 2026 Prism. All rights reserved.
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                aria-label={social.label}
                                className="w-10 h-10 rounded-lg glass flex items-center justify-center hover:border-prism-cyan-500/50 hover:glow-cyan transition-all duration-300"
                            >
                                <social.icon className="w-5 h-5 text-foreground-muted hover:text-prism-cyan-400 transition-colors" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
