"use client";

import { motion } from "framer-motion";
import FadeIn from "../ui/FadeIn";
import { Sparkles, FileText, ArrowRight, Search } from "lucide-react";

export default function InteractiveResearchCanvas() {
  const nodes = [
    { id: 1, label: "Question: Neural Nets", x: 20, y: 10, main: true },
    { id: 2, label: "Paper: Attention", x: 60, y: -20, main: false },
    { id: 3, label: "Concept: Transformers", x: 85, y: 10, main: false },
    { id: 4, label: "Paper: BERT", x: 70, y: 40, main: false },
    { id: 5, label: "Concept: Masked LM", x: 95, y: 35, main: false },
  ];

  const edges = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 1, to: 4 },
    { from: 4, to: 5 },
    { from: 3, to: 5 },
  ];

  return (
    <section className="py-32 bg-[#FAFAFF] border-y border-gray-100 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1">
            <FadeIn>
              <h2 className="text-[48px] md:text-[60px] font-extrabold text-brand-navy mb-6 tracking-tight leading-tight">
                Turn a question into a<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-cyan-500">research map.</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed font-medium">
                Don't just search for keywords. AgentOS builds semantic networks of papers, concepts, and authors to reveal connections you would otherwise miss.
              </p>
              
              <ul className="space-y-5 mb-10">
                {["Discover hidden conceptual links", "Trace citation trees instantly", "Find seminal papers automatically"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-800 text-[18px] font-medium">
                    <div className="w-8 h-8 rounded-full bg-brand-lavender flex items-center justify-center text-brand-purple shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <button className="text-brand-purple font-bold text-[18px] flex items-center gap-2 hover:gap-3 transition-all">
                Try the Research Canvas <ArrowRight className="w-5 h-5" />
              </button>
            </FadeIn>
          </div>

          <div className="order-1 lg:order-2 relative h-[500px] bg-white rounded-[32px] border border-gray-100 shadow-[0_20px_40px_-15px_rgba(109,61,245,0.1)] flex items-center justify-center p-8 overflow-hidden">
            <div className="absolute inset-0 bg-grid-gray/[0.04] bg-[size:24px_24px]" />
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              {edges.map((edge, i) => {
                const fromNode = nodes.find(n => n.id === edge.from)!;
                const toNode = nodes.find(n => n.id === edge.to)!;
                
                return (
                  <motion.line 
                    key={i}
                    x1={`${fromNode.x}%`} y1={`${50 + fromNode.y}%`}
                    x2={`${toNode.x}%`} y2={`${50 + toNode.y}%`}
                    stroke="url(#purple-gradient)" strokeWidth="0.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 1.5, delay: 0.5 + i * 0.2, ease: "easeInOut" }}
                  />
                )
              })}
              <defs>
                <linearGradient id="purple-gradient">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
              </defs>
            </svg>

            {nodes.map((node, i) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", delay: i * 0.3 }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
                style={{ left: `${node.x}%`, top: `${50 + node.y}%` }}
              >
                <div className={`p-4 rounded-2xl shadow-sm border ${
                  node.main 
                    ? "bg-brand-navy border-gray-800 text-white" 
                    : "bg-white border-gray-200 text-brand-purple"
                }`}>
                  {node.main ? <Search className="w-6 h-6" /> : <FileText className="w-5 h-5" />}
                </div>
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-[13px] font-bold text-gray-800 shadow-sm border border-gray-100 whitespace-nowrap">
                  {node.label}
                </span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

