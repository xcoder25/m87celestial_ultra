'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bot, 
  Globe, 
  Smartphone, 
  Cpu, 
  Terminal, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Copy, 
  Check, 
  Server, 
  ShieldCheck, 
  Zap,
  Code2
} from 'lucide-react';

interface Blueprint {
  id: string;
  name: string;
  category: 'AI Apps' | 'Web Platforms' | 'Mobile Apps' | 'IoT & Cloud';
  icon: any;
  tagline: string;
  description: string;
  stack: string[];
  latency: string;
  throughput: string;
  securityGrade: string;
  architectureNodes: {
    layer: string;
    tech: string;
    details: string;
  }[];
  codeSnippet: string;
}

const BLUEPRINTS: Blueprint[] = [
  {
    id: 'ai-copilot',
    name: 'Enterprise AI Copilot & Agent System',
    category: 'AI Apps',
    icon: Bot,
    tagline: 'Autonomous Multi-Agent Workflow Engine',
    description: 'Custom fine-tuned LLM orchestration with retrieval-augmented generation (RAG), vectorized knowledge memory, and sub-second reasoning response.',
    stack: ['PyTorch', 'Gemini / Claude APIs', 'LangGraph', 'Qdrant Vector DB', 'FastAPI', 'Next.js 15'],
    latency: '82ms p95',
    throughput: '14,200 req/min',
    securityGrade: 'SOC-2 / Air-Gapped Ready',
    architectureNodes: [
      { layer: 'Agent Gateway', tech: 'Streaming REST & WebSocket API', details: 'Token-by-token low-latency streaming pipeline' },
      { layer: 'Reasoning Engine', tech: 'Multi-Agent LangGraph Orchestrator', details: 'Task decomposition, parallel tool calling, semantic validation' },
      { layer: 'Memory & Context', tech: 'Hybrid Dense-Sparse Vector Search', details: 'Sub-millisecond semantic retrieval across 10M+ documents' },
      { layer: 'Inference Backend', tech: 'Quantized vLLM / TensorRT-LLM', details: 'High-throughput GPU inference with dynamic batching' }
    ],
    codeSnippet: `// M87 Autonomous Agent Execution Pipeline
import { M87AgentEngine, VectorStore } from '@m87/ai-core';

export async function executeAgentWorkflow(query: string, orgId: string) {
  const context = await VectorStore.hybridSearch({
    collection: \`tenant_\${orgId}_knowledge\`,
    vectorQuery: query,
    topK: 8,
    minSimilarity: 0.88
  });

  const agent = new M87AgentEngine({
    model: 'm87-celestial-v4-reasoning',
    temperature: 0.1,
    tools: ['database_query', 'document_analyzer', 'security_audit'],
    guardrails: { privacyFilter: true, airGapped: false }
  });

  const stream = await agent.streamWorkflow({ prompt: query, memory: context });
  return stream;
}`
  },
  {
    id: 'high-velocity-web',
    name: 'Ultra-Fast Enterprise Web SaaS',
    category: 'Web Platforms',
    icon: Globe,
    tagline: 'Global Distributed Microservices Architecture',
    description: 'High-velocity Next.js 15 & React 19 web application engineered for instant page loads, sub-50ms edge rendering, real-time collaboration, and 99.999% availability.',
    stack: ['Next.js 15 (App Router)', 'React 19', 'Tailwind CSS', 'PostgreSQL / Prisma', 'Redis Edge Cache', 'Cloudflare Workers'],
    latency: '24ms Edge TTFB',
    throughput: '500,000+ Concurrent',
    securityGrade: 'End-to-End Encrypted',
    architectureNodes: [
      { layer: 'Global Edge Network', tech: 'Cloudflare / Vercel Edge', details: 'Sub-30ms static & SSR asset delivery in 300+ cities' },
      { layer: 'Full-Stack Core', tech: 'Next.js 15 Server Components', details: 'Zero client-side JS overhead for instant LCP metrics' },
      { layer: 'Real-Time Sync', tech: 'WebSockets & Live State Sync', details: 'Collaborative multi-user real-time state synchronization' },
      { layer: 'Scalable Data Tier', tech: 'Sharded Postgres + Redis Cache', details: 'Sub-millisecond query caching with automatic failover' }
    ],
    codeSnippet: `// High-Performance Next.js Server Component with Edge Cache
import { cache } from 'react';
import { db } from '@/lib/m87-database';
import { redisEdge } from '@/lib/redis';

export const getEnterpriseAnalytics = cache(async (tenantId: string) => {
  const cached = await redisEdge.get(\`metrics:\${tenantId}\`);
  if (cached) return JSON.parse(cached);

  const freshMetrics = await db.analytics.aggregate({
    where: { tenantId, timestamp: { gte: Date.now() - 86400000 } },
    _sum: { revenue: true, requests: true }
  });

  await redisEdge.set(\`metrics:\${tenantId}\`, JSON.stringify(freshMetrics), { ex: 60 });
  return freshMetrics;
});`
  },
  {
    id: 'mobile-ecosystem',
    name: 'Native & Cross-Platform Mobile App',
    category: 'Mobile Apps',
    icon: Smartphone,
    tagline: 'iOS Swift & Android Native with On-Device AI',
    description: 'Bespoke mobile application suite featuring 120fps fluid UI animations, local offline-first SQLite synchronization, biometric security, and on-device CoreML/NNAPI neural processing.',
    stack: ['React Native / Expo', 'Swift (iOS)', 'Kotlin (Android)', 'CoreML / TensorFlow Lite', 'WatermelonDB', 'WebRTC'],
    latency: '120fps Smooth',
    throughput: 'Offline-First Synced',
    securityGrade: 'Biometric Secure Enclave',
    architectureNodes: [
      { layer: 'Client Presentation', tech: 'Native UI Engine & Metal/Vulkan', details: 'Zero jank 120Hz rendering with native gesture controls' },
      { layer: 'On-Device AI Core', tech: 'CoreML / NNAPI Quantized Models', details: 'Real-time local computer vision & natural voice processing' },
      { layer: 'Local Data Sync', tech: 'Offline-First SQLite Engine', details: 'Conflict-free replicated data types (CRDT) background syncing' },
      { layer: 'Security Layer', tech: 'Hardware Secure Enclave / KeyStore', details: 'Zero-knowledge cryptographic token storage & biometric auth' }
    ],
    codeSnippet: `// On-Device Edge AI Inference for Mobile
import { LocalNeuralEngine, SecureEnclave } from '@m87/mobile-sdk';

export async function processMobileVisionStream(cameraFrame: ArrayBuffer) {
  const isAuthorized = await SecureEnclave.verifyBiometric('Access Neural Scanner');
  if (!isAuthorized) throw new Error('Biometric verification failed');

  const neuralEngine = await LocalNeuralEngine.loadModel('m87-edge-vision-v2.tflite');
  const detectionResults = await neuralEngine.infer(cameraFrame, {
    confidenceThreshold: 0.92,
    maxDetections: 10
  });

  return { status: 'success', detections: detectionResults };
}`
  },
  {
    id: 'iot-smart-city',
    name: 'Smart Infrastructure & Digital Twins',
    category: 'IoT & Cloud',
    icon: Cpu,
    tagline: 'Real-Time Sensor Mesh & 3D Spatial Virtualization',
    description: 'Industrial IoT mesh network integrated with 3D geospatial digital twins, flood/safety predictive algorithms, and sub-15ms edge telemetry transmission.',
    stack: ['C++ / Rust Embedded', 'MQTT / gRPC', 'Three.js / WebGL', 'TimescaleDB', 'Kubernetes Edge', 'LoRaWAN / 5G'],
    latency: '< 14ms Telemetry',
    throughput: '2,500,000 events/sec',
    securityGrade: 'Industrial Military Grade',
    architectureNodes: [
      { layer: 'Edge Hardware Mesh', tech: 'LoRaWAN / 5G Micro-Sensors', details: 'Low-power solar sensors with encrypted mesh relay' },
      { layer: 'Ingestion Pipeline', tech: 'gRPC & Kafka Event Stream', details: 'High-throughput stream processing with zero packet loss' },
      { layer: 'Spatial Digital Twin', tech: '3D WebGL / Cesium City Engine', details: 'Real-time 3D interactive holographic map visualization' },
      { layer: 'Predictive Defense', tech: 'Temporal Neural Forecasting', details: '45-minute advance warning for floods, hazards & failures' }
    ],
    codeSnippet: `// Industrial Sensor Telemetry Ingest & Prediction Stream
import { TelemetryStream, DigitalTwinEngine } from '@m87/iot-mesh';

export async function handleSensorTelemetryStream(packet: SensorPacket) {
  const decryptedData = await SecurityMesh.decryptIndustrial(packet.payload);
  
  // Real-time update to 3D Digital Twin map
  await DigitalTwinEngine.updateNodeState({
    nodeId: packet.sensorId,
    coordinates: packet.gps,
    waterLevelMm: decryptedData.waterLevel,
    flowRate: decryptedData.flowRate
  });

  if (decryptedData.waterLevel > THRESHOLD_WARNING) {
    await AlertService.dispatchCommandAlert({
      level: 'CRITICAL',
      etaMinutes: 42,
      zone: decryptedData.zoneId
    });
  }
}`
  }
];

export default function AIArchitectureStudio() {
  const [selectedBlueprint, setSelectedBlueprint] = useState<Blueprint>(BLUEPRINTS[0]);
  const [copied, setCopied] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedLogs, setSimulatedLogs] = useState<string[]>([
    '[INIT] System initialized on M87 Neural Edge',
    '[OK] 4 Nodes active and synced',
    '[STANDBY] Ready for architecture simulation'
  ]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedBlueprint.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimulatedLogs([`[EXEC] Initializing ${selectedBlueprint.name}...`]);

    setTimeout(() => {
      setSimulatedLogs(prev => [
        ...prev,
        `[BENCHMARK] Routing requests across global edge cluster...`,
        `[LATENCY] Measured round-trip: ${selectedBlueprint.latency}`,
        `[THROUGHPUT] Peak capacity verified: ${selectedBlueprint.throughput}`
      ]);
    }, 600);

    setTimeout(() => {
      setSimulatedLogs(prev => [
        ...prev,
        `[SECURITY] Security validation verified: ${selectedBlueprint.securityGrade}`,
        `[DEPLOY] All microservices operational. Status: 100% HEALTHY`
      ]);
      setIsSimulating(false);
    }, 1200);
  };

  return (
    <section id="architecture-studio" className="py-24 relative overflow-hidden bg-slate-900/5 dark:bg-[#06060e] border-y border-slate-200/80 dark:border-white/5 transition-colors">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-energy/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-energy/10 border border-orange-energy/20 text-orange-energy text-xs font-mono tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Technology Lab
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight text-cosmic-white">
              Architecture &amp; System Simulator
            </h2>
            <p className="text-sm md:text-base text-cosmic-white/70">
              Explore how M87 engineers frontier AI systems, modern web platforms, mobile ecosystems, and mission-critical cloud infrastructure.
            </p>
          </div>

          {/* Blueprint Tab Selectors */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 backdrop-blur-md">
            {BLUEPRINTS.map((bp) => {
              const Icon = bp.icon;
              const isSelected = selectedBlueprint.id === bp.id;
              return (
                <button
                  key={bp.id}
                  onClick={() => setSelectedBlueprint(bp)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-orange-energy text-white dark:text-space-black font-bold shadow-md shadow-orange-energy/20'
                      : 'text-cosmic-white/70 hover:text-cosmic-white hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {bp.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Blueprint Overview & Architecture Pipeline (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Overview Card */}
            <div className="p-8 rounded-3xl bg-white/80 dark:bg-space-black/70 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg space-y-6">
              
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-orange-energy uppercase tracking-widest font-bold">
                    [SYSTEM SPECIFICATION // {selectedBlueprint.category}]
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-cosmic-white">
                    {selectedBlueprint.name}
                  </h3>
                  <p className="text-xs font-mono text-cosmic-white/60">
                    {selectedBlueprint.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-mono font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  PRODUCTION READY
                </div>
              </div>

              <p className="text-sm text-cosmic-white/80 leading-relaxed font-sans">
                {selectedBlueprint.description}
              </p>

              {/* Performance & Security Metrics Pill Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-white/5">
                <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/5 space-y-1">
                  <span className="text-[10px] font-mono text-cosmic-white/60 uppercase block">Response Latency</span>
                  <span className="text-base font-bold font-mono text-orange-energy flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500" /> {selectedBlueprint.latency}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/5 space-y-1">
                  <span className="text-[10px] font-mono text-cosmic-white/60 uppercase block">Scale Throughput</span>
                  <span className="text-base font-bold font-mono text-cosmic-white flex items-center gap-1">
                    <Server className="w-3.5 h-3.5 text-blue-500" /> {selectedBlueprint.throughput}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-100/70 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/5 space-y-1">
                  <span className="text-[10px] font-mono text-cosmic-white/60 uppercase block">Security Grade</span>
                  <span className="text-base font-bold font-mono text-emerald-500 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> {selectedBlueprint.securityGrade.split(' ')[0]}
                  </span>
                </div>
              </div>

              {/* Technologies Tag Array */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono text-cosmic-white/50 uppercase tracking-wider block">
                  Core Engineering Stack:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedBlueprint.stack.map((item, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-200/60 dark:bg-white/5 border border-slate-300/60 dark:border-white/10 text-xs font-mono text-cosmic-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Architecture Pipeline Visualizer */}
            <div className="p-6 rounded-3xl bg-white/80 dark:bg-space-black/70 border border-slate-200/90 dark:border-white/10 backdrop-blur-xl shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cosmic-white/70 uppercase tracking-wider font-bold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-energy" /> Distributed Layer Pipeline
                </span>
                <span className="text-[10px] font-mono text-orange-energy uppercase">4 Active Tiers</span>
              </div>

              <div className="space-y-3">
                {selectedBlueprint.architectureNodes.map((node, i) => (
                  <div 
                    key={i} 
                    className="p-3.5 rounded-2xl bg-slate-100/60 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 hover:border-orange-energy/30 transition-all flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-orange-energy/10 text-orange-energy flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold font-mono text-cosmic-white">{node.layer}</span>
                        <span className="text-[10px] font-mono text-orange-energy">{node.tech}</span>
                      </div>
                      <p className="text-xs text-cosmic-white/60 font-sans">{node.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Code Console & Live Simulation (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Terminal Header & Code Snippet Box */}
            <div className="rounded-3xl bg-[#0a0d14] border border-slate-800 text-white shadow-2xl overflow-hidden flex-1 flex flex-col">
              
              {/* Window Controls Bar */}
              <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-orange-energy" /> {selectedBlueprint.id}.ts
                  </span>
                </div>

                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Editor Body */}
              <div className="p-5 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed max-h-[320px] scrollbar-thin bg-black/40">
                <pre>
                  <code>{selectedBlueprint.codeSnippet}</code>
                </pre>
              </div>

              {/* Live Simulated Execution Output */}
              <div className="p-4 bg-[#05070a] border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5 uppercase tracking-wider">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Runtime Console Output
                  </span>

                  <button
                    onClick={handleRunSimulation}
                    disabled={isSimulating}
                    className="px-3 py-1 rounded-lg bg-orange-energy text-slate-950 text-[10px] font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSimulating ? (
                      <>
                        <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                        Simulating...
                      </>
                    ) : (
                      <>
                        <Zap className="w-3 h-3" />
                        Test Blueprint
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-1 text-[11px] font-mono">
                  {simulatedLogs.map((log, index) => (
                    <div 
                      key={index}
                      className={
                        log.includes('[CRITICAL]') ? 'text-red-400' :
                        log.includes('[BENCHMARK]') ? 'text-amber-300' :
                        log.includes('[DEPLOY]') ? 'text-emerald-400 font-bold' :
                        log.includes('[OK]') ? 'text-cyan-400' : 'text-slate-400'
                      }
                    >
                      {log}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Quick Action Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-orange-energy/15 via-purple-500/10 to-transparent border border-orange-energy/30 backdrop-blur-md flex items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-sm font-bold font-display text-cosmic-white">
                  Need this architecture engineered for your organization?
                </h4>
                <p className="text-xs text-cosmic-white/70">
                  Our engineering team can deploy custom AI models, web platforms, and mobile apps in weeks.
                </p>
              </div>

              <a
                href="/contact"
                className="px-4 py-2.5 rounded-full bg-orange-energy text-white dark:text-space-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-orange-energy/90 transition-all shadow-md shadow-orange-energy/20 flex items-center gap-1.5 shrink-0"
              >
                Deploy Architecture <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
