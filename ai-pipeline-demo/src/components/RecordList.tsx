"use client";

import { ContentRecord, ProcessingStatus } from "@/lib/types";
import { CheckCircle, XCircle, Loader2, FileText, Repeat } from "lucide-react";

const StatusBadge = ({ status }: { status: ProcessingStatus }) => {
    const styles = {
        pending: "bg-slate-800 text-slate-400",
        deduplicating: "bg-blue-900/40 text-blue-400 border-blue-800",
        duplicate: "bg-amber-900/40 text-amber-500 border-amber-800",
        enriching: "bg-purple-900/40 text-purple-400 border-purple-800 animate-pulse",
        validating: "bg-indigo-900/40 text-indigo-400 border-indigo-800",
        validation_failed: "bg-red-900/40 text-red-400 border-red-800",
        retrying: "bg-orange-900/40 text-orange-400 border-orange-800",
        publishing: "bg-cyan-900/40 text-cyan-400 border-cyan-800",
        published: "bg-emerald-900/40 text-emerald-400 border-emerald-800",
        error: "bg-red-950 text-red-500 border-red-900",
    };

    return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status] || styles.pending} flex items-center gap-1 w-fit`}>
            {['enriching', 'validating', 'publishing', 'deduplicating'].includes(status) && (
                <Loader2 className="w-3 h-3 animate-spin" />
            )}
            {status === 'published' && <CheckCircle className="w-3 h-3" />}
            {status === 'duplicate' && <Repeat className="w-3 h-3" />}
            {status.replace(/_/g, ' ')}
        </span>
    );
};

export function RecordList({ records }: { records: ContentRecord[] }) {
    return (
        <div className="w-full glass-panel rounded-xl overflow-hidden">
            <div className="p-4 border-b border-white/5 bg-white/5">
                <h3 className="font-semibold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    Live Processing Queue
                </h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-400">
                    <thead className="bg-slate-900/50 text-slate-200 uppercase text-xs">
                        <tr>
                            <th className="p-4">Source Title</th>
                            <th className="p-4">Records ID</th>
                            <th className="p-4">Current Stage</th>
                            <th className="p-4">Last Log</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {records.map((record) => (
                            <tr key={record.id} className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-medium text-white">{record.sourceTitle}</td>
                                <td className="p-4 font-mono text-xs">{record.id}</td>
                                <td className="p-4">
                                    <StatusBadge status={record.status} />
                                </td>
                                <td className="p-4 max-w-xs truncate text-xs font-mono text-slate-500">
                                    {record.logs[record.logs.length - 1] || "-"}
                                </td>
                            </tr>
                        ))}
                        {records.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-8 text-center text-slate-600">
                                    No active records in pipeline
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
