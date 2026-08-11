"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Network, FileText, Search, BookOpen, Layers, AlignLeft, BrainCircuit } from "lucide-react";
import FadeIn from "../ui/FadeIn";

export default function AgentEcosystem() {
  const [hoveredAgent, setHoveredAgent] = useState<number | null>(null);

  const agents = [
    { id: 0, title: "Research Agent", icon: Search, desc: "Searches arXiv & OpenAlex", x: -320, y: -160 },
    { id: 1, title: "Document Agent", icon: FileText, desc: "RAG over your PDFs", x: 320, y: -160 },
    { id: 2, title: "Quiz Agent", icon: BookOpen, desc: "Generates flashcards", x: -320, y: 160 },
    { id: 3, title: "Summary Agent", icon: AlignLeft, desc: "Synthesizes long texts", x: 320, y: 160 },
    { id: 4, title: "Knowledge Agent", icon: Layers, desc: "Connects cross-references", x: 0, y: 260 },
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-gray/[0.03] bg-[bottom_1px_center]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center mb-24">
        <FadeIn>
          <div className="text-center mb-20">
            <span className="text-[14px] font-bold tracking-[0.2em] text-brand-purple uppercase mb-4 block">Agent Orchestration</span>
            <h2 className="text-[48px] md:text-[60px] font-extrabold text-brand-navy mb-6 leading-tight max-w-[900px] mx-auto">
              A team of experts,<br />working in parallel.
            </h2>
            <p className="text-xl text-gray-600 max-w-[700px] mx-auto leading-relaxed">
              While you read, specialized agents are fetching citations, generating flashcards, and mapping concepts in the background.
            </p>
          </div>
        </FadeIn>
      </div>

      <div className="relative h-[800px] w-full max-w-[1200px] mx-auto hidden lg:block">
        
        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6D3DF5" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <g transform="translate(600, 400)">
            {agents.map((agent) => (
              <motion.line 
                key={`line-${agent.id}`}
                x1={0} y1={0} x2={agent.x} y2={agent.y}
                stroke={hoveredAgent === agent.id ? "url(#line-gradient)" : "rgba(109, 61, 245, 0.15)"}
                strokeWidth={hoveredAgent === agent.id ? 4 : 2}
                strokeDasharray={hoveredAgent === agent.id ? "none" : "6 6"}
                className="transition-all duration-300"
              />
            ))}
          </g>
        </svg>

        {/* Central Orchestrator */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <motion.div 
            animate={{ 
              boxShadow: hoveredAgent !== null 
                ? "0 0 80px rgba(109, 61, 245, 0.4)" 
                : "0 20px 60px -15px rgba(109, 61, 245, 0.2)" 
            }}
            className="w-[180px] h-[180px] rounded-full bg-white border-4 border-gray-50 shadow-[0_20px_60px_-15px_rgba(109,61,245,0.2)] flex flex-col items-center justify-center transition-shadow duration-500 relative"
          >
            <div className="absolute inset-2 rounded-full border border-brand-purple/20 border-dashed animate-spin-slow" />
            <div className="w-[80px] h-[80px] rounded-full bg-gradient-to-br from-brand-indigo via-brand-purple to-cyan-500 flex items-center justify-center mb-3">
              <BrainCircuit className="w-8 h-8 text-white" />
            </div>
            <span className="font-bold text-brand-navy tracking-tight text-[16px]">AGENTOS</span>
            <span className="text-[11px] font-bold text-brand-purple uppercase tracking-widest">Orchestrator</span>
          </motion.div>
        </div>

        {/* Agents */}
        {agents.map((agent) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + agent.id * 0.1 }}
            className="absolute z-30"
            style={{ 
              top: `calc(50% + ${agent.y}px)`, 
              left: `calc(50% + ${agent.x}px)`,
              x: "-50%", y: "-50%" 
            }}
          >
            <div 
              onMouseEnter={() => setHoveredAgent(agent.id)}
              onMouseLeave={() => setHoveredAgent(null)}
              className={`w-[220px] p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 cursor-pointer ${
                hoveredAgent === agent.id ? "scale-110 shadow-[0_20px_40px_-15px_rgba(109,61,245,0.3)] border-brand-purple/30 z-40 bg-white" : 
                hoveredAgent !== null ? "opacity-40 grayscale" : "hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
              }`}
            >
              <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center transition-colors ${
                hoveredAgent === agent.id ? "bg-gradient-to-br from-brand-purple to-cyan-400 text-white" : "bg-brand-lavender text-brand-purple"
              }`}>
                <agent.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2 text-[18px]">{agent.title}</h4>
              <p className="text-[14px] text-gray-500 font-medium leading-relaxed">{agent.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile Fallback */}
      <div className="lg:hidden flex flex-col gap-6 px-4">
        {agents.map((agent) => (
          <div key={`mobile-${agent.id}`} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-5">
            <div className="w-14 h-14 rounded-xl bg-brand-lavender flex items-center justify-center text-brand-purple shrink-0">
              <agent.icon className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-[18px] text-gray-900 mb-1">{agent.title}</h4>
              <p className="text-[15px] text-gray-500 leading-relaxed">{agent.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
