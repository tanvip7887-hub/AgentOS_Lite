"use client";

import { motion } from "framer-motion";
import FadeIn from "../ui/FadeIn";

export default function ResearchJourney() {
  const steps = ["QUESTION", "DISCOVER", "READ", "UNDERSTAND", "CONNECT", "LEARN"];

  return (
    <section className="py-24 bg-brand-navy overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/10 to-cyan-500/10 mix-blend-overlay" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <FadeIn>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-16 tracking-tight">
            One workspace for the entire research lifecycle.
          </h2>
        </FadeIn>

        <div className="relative flex justify-between items-center max-w-5xl mx-auto">
          {/* Connecting Line Track */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 hidden md:block" />
          
          {/* Animated Glow Line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            viewport={{ once: true, margin: "-100px" }}
            style={{ originX: 0 }}
            className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-brand-purple via-cyan-400 to-brand-purple -translate-y-1/2 hidden md:block" 
          />

          <div className="flex flex-col md:flex-row justify-between w-full gap-8 md:gap-0">
            {steps.map((step, index) => (
              <FadeIn key={index} delay={index * 0.2} className="relative z-10 flex flex-col items-center">
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.2 + 0.5 }}
                  viewport={{ once: true }}
                  className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] mb-4 hidden md:block"
                />
                <span className="text-sm font-bold tracking-widest text-white/90 bg-brand-navy px-2">{step}</span>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

