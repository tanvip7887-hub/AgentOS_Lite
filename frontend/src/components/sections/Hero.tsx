"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import HeroProductWorkspace from "./HeroProductWorkspace";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden min-h-[85vh] flex flex-col items-center">
      {/* Cinematic Background */}
      <div className="absolute inset-0 bg-white -z-20" />
      
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8B5CF60A_1px,transparent_1px),linear-gradient(to_bottom,#8B5CF60A_1px,transparent_1px)] bg-[size:4rem_4rem] -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Atmospheric Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.05, 1],
          opacity: [0.4, 0.6, 0.4] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-gradient-to-b from-brand-violet/20 via-brand-indigo/5 to-transparent blur-[120px] rounded-[100%] pointer-events-none -z-10" 
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 w-full flex flex-col items-center">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="text-[13px] md:text-[14px] font-bold tracking-[0.2em] text-brand-purple uppercase">The AI Research Workspace</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-[50px] md:text-7xl lg:text-[88px] font-extrabold tracking-tight text-brand-navy mb-8 leading-[1.05] max-w-[900px]"
        >
          Research at the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-purple to-cyan-500 animate-gradient-x">
            speed of thought.
          </span>
        </motion.h1>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="max-w-[760px] text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed font-medium"
        >
          AgentOS Lite brings research, documents, knowledge, and learning into one intelligent workspace.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col items-center w-full"
        >
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-8 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-10 h-[52px] rounded-2xl bg-brand-navy text-white text-[16px] font-semibold flex items-center justify-center gap-2 transition-all hover:bg-gray-800 shadow-[0_0_40px_rgba(17,24,39,0.2)] hover:-translate-y-0.5 group">
              Start Exploring <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 h-[52px] rounded-2xl bg-white text-brand-navy text-[16px] font-semibold flex items-center justify-center gap-2 transition-all border border-gray-200 hover:border-gray-300 shadow-sm hover:-translate-y-0.5">
              <Play className="w-5 h-5 fill-brand-navy" /> See how AgentOS works
            </button>
          </div>
          
          <p className="text-[14px] text-gray-500 font-medium">
            Built for researchers, students, developers, and knowledge workers.
          </p>
        </motion.div>

        {/* Huge Product Workspace */}
        <HeroProductWorkspace />

      </div>
    </section>
  );
}

