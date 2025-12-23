"use client";

import { PipelineStats } from "@/lib/types";
import { Clock, FileText, CheckCircle, AlertTriangle, Zap } from "lucide-react";

export function DashboardStats({ stats }: { stats: PipelineStats }) {
    const cards = [
        { label: "Active Pipeline", value: stats.totalDocs, icon: FileText, color: "text-blue-400" },
        { label: "Published", value: stats.published, icon: CheckCircle, color: "text-emerald-400" },
        { label: "Duplicates Caught", value: stats.duplicates, icon: Zap, color: "text-amber-400" },
        { label: "Errors / Retries", value: stats.errors, icon: AlertTriangle, color: "text-red-400" },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {cards.map((card) => (
                <div key={card.label} className="p-4 bg-slate-900/50 border border-white/5 rounded-xl backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{card.label}</span>
                        <card.icon className={`${card.color} w-4 h-4`} />
                    </div>
                    <div className="text-2xl font-bold text-white">{card.value}</div>
                </div>
            ))}
        </div>
    );
}
