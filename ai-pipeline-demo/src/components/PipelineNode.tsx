"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import clsx from "clsx";

interface PipelineNodeProps {
    label: string;
    icon: LucideIcon;
    isActive: boolean;
    isError?: boolean;
    count?: number;
}

export function PipelineNode({ label, icon: Icon, isActive, isError, count }: PipelineNodeProps) {
    return (
        <div className="relative flex flex-col items-center">
            <motion.div
                animate={{
                    scale: isActive ? 1.05 : 1,
                    boxShadow: isActive
                        ? "0 0 20px rgba(16, 185, 129, 0.4)"
                        : "0 0 0px rgba(0,0,0,0)",
                    borderColor: isError ? "#ef4444" : isActive ? "#10B981" : "rgba(255,255,255,0.1)"
                }}
                className={clsx(
                    "w-24 h-24 rounded-xl flex flex-col items-center justify-center border-2 bg-slate-900/50 backdrop-blur-md transition-colors duration-300",
                    isError ? "border-red-500" : isActive ? "border-emerald-500" : "border-white/10"
                )}
            >
                <Icon className={clsx("w-8 h-8 mb-2", isActive ? "text-emerald-400" : "text-slate-400")} />
                <span className="text-xs font-medium text-slate-300">{label}</span>
                {count !== undefined && count > 0 && (
                    <div className="absolute -top-2 -right-2 bg-emerald-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {count}
                    </div>
                )}
            </motion.div>

            {/* Activity Indicator Pulse */}
            {isActive && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 1, 0], scale: 1.5 }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 rounded-xl bg-emerald-500/20 -z-10"
                />
            )}
        </div>
    );
}
