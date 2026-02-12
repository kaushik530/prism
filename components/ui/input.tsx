import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(
                    "flex w-full rounded-lg glass px-6 py-4 text-base text-foreground placeholder:text-foreground-muted",
                    "border border-white/10 focus:border-prism-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-prism-cyan-500/20",
                    "transition-all duration-300",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);

Input.displayName = "Input";

export { Input };
