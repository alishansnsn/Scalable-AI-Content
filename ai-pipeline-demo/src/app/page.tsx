"use client";

import { useEffect, useState, useCallback } from "react";
import { INITIAL_RECORDS } from "@/lib/mockData";
import { ContentRecord, PipelineStats, ProcessingStatus } from "@/lib/types";
import { checkDuplicate, generateEnrichedContent, valiateContent, SIMULATION_DELAYS, validateContent } from "@/lib/simulation";
import { PipelineNode } from "@/components/PipelineNode";
import { RecordList } from "@/components/RecordList";
import { DashboardStats } from "@/components/DashboardStats";
import { LogViewer } from "@/components/LogViewer";
import { Database, BrainCircuit, ShieldCheck, Globe, Play } from "lucide-react";

export default function Home() {
  const [records, setRecords] = useState<ContentRecord[]>(INITIAL_RECORDS);
  const [logs, setLogs] = useState<string[]>(["System initialized. Waiting for trigger..."]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Pipeline Stats
  const stats: PipelineStats = {
    totalDocs: records.length,
    published: records.filter(r => r.status === 'published').length,
    duplicates: records.filter(r => r.status === 'duplicate').length,
    errors: records.filter(r => ['error', 'validation_failed'].includes(r.status)).length,
    avgTime: "1.2s",
  };

  const addLog = (msg: string) => setLogs(prev => [...prev.slice(-49), msg]);

  const processRecord = async (recordId: string) => {
    const updateStatus = (id: string, status: ProcessingStatus, logMsg: string) => {
      setRecords(prev => prev.map(r =>
        r.id === id ? { ...r, status, logs: [...r.logs, logMsg], lastUpdated: Date.now() } : r
      ));
      addLog(`[${id}] ${logMsg}`);
    };

    // 1. Deduplication (Ingestion)
    updateStatus(recordId, 'deduplicating', 'Checking for duplicates...');
    await new Promise(r => setTimeout(r, SIMULATION_DELAYS.deduplication));

    // We need to fetch the fresh record state to check logic
    // But since we are in a loop, we can just grab it from closure or simulating logic via 'find'
    // For simplicity in this demo, strict state access isn't critical if we just follow the happy path logic here
    const currentRecord = records.find(r => r.id === recordId) || INITIAL_RECORDS.find(r => r.id === recordId)!;

    if (checkDuplicate(currentRecord)) {
      updateStatus(recordId, 'duplicate', 'ERROR: Duplicate detected. Halting.');
      return;
    }

    // 2. Enrichment (LLM)
    updateStatus(recordId, 'enriching', 'Generative AI enriching content...');
    await new Promise(r => setTimeout(r, SIMULATION_DELAYS.enrichment));
    const enriched = generateEnrichedContent(currentRecord);

    setRecords(prev => prev.map(r =>
      r.id === recordId ? { ...r, enrichedData: enriched } : r
    ));

    // 3. Validation Loop
    let isValid = false;
    let attempts = 0;

    while (!isValid && attempts < 2) {
      updateStatus(recordId, 'validating', `Validating against JSON Schema (Attempt ${attempts + 1})...`);
      await new Promise(r => setTimeout(r, SIMULATION_DELAYS.validation));

      const validation = validateContent(enriched);

      if (validation.valid) {
        isValid = true;
        updateStatus(recordId, 'publishing', 'Validation PASSED. Committing to Webflow...');
      } else {
        attempts++;
        if (attempts < 2) {
          updateStatus(recordId, 'retrying', `Validation FAILED: ${validation.error}. Self-healing triggered...`);
          // Simulate regeneration delay
          await new Promise(r => setTimeout(r, 1500));
        } else {
          updateStatus(recordId, 'validation_failed', `CRITICAL: Validation failed after retries. ${validation.error}`);
          return;
        }
      }
    }

    // 4. Publishing
    if (isValid) {
      await new Promise(r => setTimeout(r, SIMULATION_DELAYS.publishing));
      updateStatus(recordId, 'published', 'SUCCESS: Live on Webflow.');
    }
  };

  const startPipeline = useCallback(async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    addLog("--> Pipeline Triggered: Scheduled Cron Job");

    // Reset statuses (for demo replayability)
    setRecords(prev => prev.map(r => ({
      ...r,
      status: 'pending' as ProcessingStatus,
      logs: [],
      enrichedData: undefined
    })));

    // Process all pending sequentially or batches
    // Let's do a slight stagger for visual effect
    const pendingRecords = records; // In a real app we'd filter, but here we reset above

    const promises = pendingRecords.map(async (rec, index) => {
      await new Promise(r => setTimeout(r, index * 1500)); // Stagger start
      await processRecord(rec.id);
    });

    await Promise.all(promises);
    setIsProcessing(false);
    addLog("--> Batch Complete.");
  }, [records, isProcessing]);

  // Count active nodes for visualization
  const getCountByStatus = (statuses: ProcessingStatus[]) =>
    records.filter(r => statuses.includes(r.status)).length;

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 neon-text">
            Scalable AI Content Pipeline
          </h1>
          <p className="text-slate-400 mt-2">Autonomous ingestion, enrichment, and publishing workflow.</p>
        </div>
        <button
          onClick={startPipeline}
          disabled={isProcessing}
          className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all ${isProcessing
              ? "bg-slate-700 text-slate-500 cursor-not-allowed"
              : "bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20"
            }`}
        >
          <Play className="w-4 h-4" />
          {isProcessing ? "Processing Batch..." : "Run Scheduled Trigger"}
        </button>
      </div>

      <DashboardStats stats={stats} />

      {/* Visual Pipeline Graph */}
      <div className="relative py-12">
        {/* Connecting Lines (CSS only for simplicity or SVG) */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 -z-10 rounded-full" />

        <div className="flex justify-between items-center px-12">
          <PipelineNode
            label="Airtable Ingestion"
            icon={Database}
            isActive={getCountByStatus(['deduplicating']) > 0}
            count={getCountByStatus(['pending', 'deduplicating'])}
          />
          <PipelineNode
            label="AI Agent (LLM)"
            icon={BrainCircuit}
            isActive={getCountByStatus(['enriching', 'retrying']) > 0}
            count={getCountByStatus(['enriching', 'retrying'])}
          />
          <PipelineNode
            label="Schema Guard"
            icon={ShieldCheck}
            isActive={getCountByStatus(['validating']) > 0}
            isError={getCountByStatus(['validation_failed', 'error', 'duplicate']) > 0}
            count={getCountByStatus(['validating'])}
          />
          <PipelineNode
            label="Webflow CMS"
            icon={Globe}
            isActive={getCountByStatus(['publishing']) > 0}
            count={getCountByStatus(['published'])}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
        <div className="lg:col-span-2 h-full">
          <RecordList records={records} />
        </div>
        <div className="lg:col-span-1 h-full">
          <LogViewer logs={logs} />
        </div>
      </div>
    </main>
  );
}
