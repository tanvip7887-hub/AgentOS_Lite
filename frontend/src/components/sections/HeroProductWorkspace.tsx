"use client";

import { motion } from "framer-motion";
import { Search, MessageSquare, FileText, Bookmark, LayoutDashboard, BrainCircuit, Sparkles, ChevronRight, CornerDownLeft } from "lucide-react";
import Logo from "../ui/Logo";

export default function HeroProductWorkspace() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative mt-24 w-full max-w-[1240px] mx-auto perspective-[2000px] px-4"
    >
      {/* Floating Animation Wrapper */}
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="rounded-[24px] bg-white border border-gray-200/60 shadow-[0_40px_100px_-20px_rgba(79,70,229,0.15),0_10px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden flex h-[620px] text-left"
      >
        
        {/* Left Sidebar */}
        <div className="hidden md:flex flex-col w-[280px] bg-[#FAFAFF] border-r border-gray-200/60 p-5 shrink-0">
          <div className="flex items-center gap-3 mb-10 px-2 mt-2">
            <Logo className="w-8 h-8" animate={true} />
            <span className="font-bold text-brand-navy tracking-tight text-[18px]">AgentOS</span>
          </div>
          
          <div className="text-[13px] font-bold text-gray-400 mb-5 px-2 uppercase tracking-widest">Workspace</div>
          <nav className="flex-1 space-y-2">
            {[
              { icon: LayoutDashboard, label: "Overview", active: false },
              { icon: Search, label: "Research", active: false },
              { icon: FileText, label: "Documents", active: false },
              { icon: MessageSquare, label: "AI Chat", active: true },
              { icon: BrainCircuit, label: "Quizzes", active: false },
              { icon: Bookmark, label: "Saved Papers", active: false },
            ].map((item, i) => (
              <a
                key={i}
                href="#"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-all ${
                  item.active 
                    ? "bg-white text-brand-purple shadow-sm border border-gray-100" 
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 border border-transparent"
                }`}
              >
                <item.icon className={`w-5 h-5 ${item.active ? "text-brand-purple" : "text-gray-400"}`} />
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Center Canvas */}
        <div className="flex-1 flex flex-col bg-white min-w-0 relative">
          {/* Header */}
          <div className="h-20 border-b border-gray-100 flex items-center px-8 shrink-0 justify-between">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-900 text-[16px]">Research Assistant</span>
              <ChevronRight className="w-5 h-5 text-gray-300" />
              <span className="text-[15px] font-medium text-gray-500">Attention Mechanisms</span>
            </div>
          </div>
          
          {/* Chat History */}
          <div className="flex-1 p-8 flex flex-col gap-10 overflow-hidden relative">
            
            {/* User Message */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="self-end max-w-[85%]"
            >
              <div className="bg-gray-50 text-brand-navy px-6 py-5 rounded-2xl rounded-tr-sm text-[15px] border border-gray-200/50 shadow-sm leading-relaxed">
                What are the key findings from these papers regarding training stability?
              </div>
            </motion.div>
            
            {/* AI Response */}
            <div className="self-start w-full max-w-[95%] flex gap-5">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 2 }}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-indigo to-brand-violet flex-shrink-0 flex items-center justify-center text-white shadow-md mt-1"
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>
              
              <div className="flex flex-col gap-4 w-full">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 2.2 }}
                  className="text-gray-800 text-[15px] leading-relaxed"
                >
                  Based on the analyzed documents, the studies identify three major findings regarding training stability:
                  <br/><br/>
                  1. Multi-head attention improves training stability by 24% compared to single-head approaches. <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-brand-lavender text-brand-purple text-[11px] font-bold ml-1 cursor-pointer border border-brand-purple/20 transition-colors hover:bg-brand-purple/20">[Paper 01]</span>
                  <br/><br/>
                  2. Parameter efficiency is significantly increased when applying sparse routing. <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-brand-lavender text-brand-purple text-[11px] font-bold ml-1 cursor-pointer border border-brand-purple/20 transition-colors hover:bg-brand-purple/20">[Paper 02]</span>
                  <br/><br/>
                  3. Layer normalization placed before the attention blocks (Pre-LN) leads to more robust gradients during the initial warmup phase. <span className="inline-flex items-center justify-center px-2 py-1 rounded bg-brand-lavender text-brand-purple text-[11px] font-bold ml-1 cursor-pointer border border-brand-purple/20 transition-colors hover:bg-brand-purple/20">[Page 14]</span>
                  
                  <motion.span 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-2 h-5 bg-brand-purple align-middle ml-2"
                  />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-gray-100 shrink-0">
            <div className="relative flex items-center">
              <div className="absolute left-5 text-gray-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <input 
                type="text" 
                placeholder="Ask anything about your research..." 
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 pl-14 pr-16 text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple transition-all shadow-inner"
                disabled
              />
              <div className="absolute right-3">
                <div className="w-10 h-10 rounded-xl bg-brand-navy flex items-center justify-center text-white cursor-pointer hover:bg-gray-800 transition-colors">
                  <CornerDownLeft className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel (Insights) */}
        <div className="hidden lg:flex flex-col w-[320px] bg-[#FAFAFF] border-l border-gray-200/60 shrink-0 p-6">
          <div className="flex items-center gap-3 mb-8">
            <BrainCircuit className="w-5 h-5 text-brand-purple" />
            <h3 className="font-semibold text-[16px] text-gray-900">Research Intelligence</h3>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 2.6 }}
            className="bg-white p-5 rounded-2xl border border-gray-200/60 shadow-sm mb-5"
          >
            <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Key Concepts</span>
            <div className="flex flex-wrap gap-2">
              {["Attention", "Transformers", "Sparsity", "Pre-LN", "Routing"].map((tag, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-brand-lavender text-brand-purple text-[13px] font-semibold border border-brand-purple/10">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 2.8 }}
            className="bg-white p-5 rounded-2xl border border-gray-200/60 shadow-sm mb-5"
          >
            <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Confidence Score</span>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "95%" }}
                  transition={{ duration: 1, delay: 3, ease: "easeOut" }}
                  className="h-full bg-emerald-400 rounded-full" 
                />
              </div>
              <span className="text-[15px] font-bold text-emerald-600">95%</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 3.0 }}
            className="bg-white p-5 rounded-2xl border border-gray-200/60 shadow-sm flex-1"
          >
            <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Related Papers</span>
            <div className="space-y-4">
              {[
                { title: "Linformer: Self-Attention with Linear Complexity", authors: "Wang et al." },
                { title: "Longformer: The Long-Document Transformer", authors: "Beltagy et al." }
              ].map((paper, i) => (
                <div key={i} className="group cursor-pointer">
                  <h4 className="text-[14px] font-semibold text-gray-900 group-hover:text-brand-purple transition-colors leading-tight mb-1.5">{paper.title}</h4>
                  <p className="text-[12px] text-gray-500 font-medium">{paper.authors}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </motion.div>
  );
}

