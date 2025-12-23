"use client";

import { useEffect, useRef } from "react";
import { Terminal } from "lucide-react";

export function LogViewer({ logs }: { logs: string[] }) {
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    return (
        <div className="glass-panel rounded-xl flex flex-col h-[300px] md:h-auto">
            <div className="p-3 border-b border-white/5 bg-black/40 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-mono font-bold text-slate-300 uppercase">System Logs</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-2 bg-black/20">
                {logs.map((log, i) => (
                    <div key={i} className="flex gap-2">
                        <span className="text-slate-600">[{new Date().toLocaleTimeString()}]</span>
                        <span className={
                            log.includes("ERROR") ? "text-red-400" :
                                log.includes("SUCCESS") ? "text-emerald-400" :
                                    log.includes("Start") ? "text-blue-400" :
                                        "text-slate-300"
                        }>
                            {log}
                        </span>
                    </div>
                ))}
                {logs.length === 0 && <span className="text-slate-700 italic">Waiting for events...</span>}
                <div ref={endRef} />
            </div>
        </div>
    );
}
