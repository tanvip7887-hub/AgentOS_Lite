"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot } from "lucide-react";
import FadeIn from "../ui/FadeIn";

export default function FinalCTA() {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="relative rounded-[40px] overflow-hidden bg-brand-navy px-8 py-28 md:py-40 text-center">
          
          {/* Background Gradients & Particles */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-indigo/80 to-brand-purple" />
          <div className="absolute inset-0 bg-grid-gray/[0.05] bg-[size:30px_30px] mix-blend-overlay" />
          
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/40 blur-[100px] rounded-full pointer-events-none"
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none"
          />

          <div className="relative z-10 max-w-[1000px] mx-auto">
            <FadeIn>
              <h2 className="text-[56px] md:text-[88px] font-extrabold text-white mb-10 tracking-tight leading-[1.05]">
                Your next breakthrough <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-brand-lavender">starts with a question.</span>
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <p className="text-[20px] md:text-[24px] text-indigo-100/80 mb-14 max-w-[800px] mx-auto font-medium leading-relaxed">
                Bring your research, documents, and ideas into one intelligent workspace.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                <button className="w-full sm:w-auto px-10 py-5 rounded-full bg-white text-brand-navy text-[18px] font-bold flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                  Start Exploring <ArrowRight className="w-6 h-6" />
                </button>
                <button className="w-full sm:w-auto px-10 py-5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[18px] font-bold flex items-center justify-center gap-3 transition-colors border border-white/20 backdrop-blur-md">
                  <Bot className="w-6 h-6" /> Explore the architecture
                </button>
              </div>
            </FadeIn>
          </div>
          
        </div>
      </div>
    </section>
  );
}

