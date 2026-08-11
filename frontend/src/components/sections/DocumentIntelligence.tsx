"use client";

import { motion } from "framer-motion";
import FadeIn from "../ui/FadeIn";
import { MessageSquare, Sparkles } from "lucide-react";

export default function DocumentIntelligence() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <FadeIn>
            <h2 className="text-[48px] md:text-[60px] font-extrabold text-brand-navy mb-6 tracking-tight">
              Chat with any document.
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-[700px] mx-auto font-medium leading-relaxed">
              See exactly where the AI gets its answers with precise visual citations.
            </p>
          </FadeIn>
        </div>

        <div className="bg-[#FAFAFF] rounded-[32px] border border-gray-100 shadow-card p-6 md:p-10 flex flex-col md:flex-row gap-8 h-[700px]">
          
          {/* Left: Document View */}
          <div className="w-full md:w-[45%] bg-white rounded-2xl border border-gray-200/60 shadow-sm overflow-hidden flex flex-col relative">
            <div className="h-14 border-b border-gray-100 flex items-center px-6 shrink-0 bg-gray-50/50">
              <span className="text-[13px] font-bold text-gray-500 uppercase tracking-widest">Attention_Is_All_You_Need.pdf</span>
            </div>
            
            <div className="flex-1 p-10 overflow-hidden relative">
              {/* Fake PDF Content */}
              <div className="space-y-6">
                <div className="h-5 w-3/4 bg-gray-100 rounded" />
                <div className="h-5 w-full bg-gray-100 rounded" />
                <div className="h-5 w-5/6 bg-gray-100 rounded" />
                <div className="h-5 w-4/5 bg-gray-100 rounded" />
                
                {/* RAG Highlight Paragraph */}
                <motion.div 
                  initial={{ backgroundColor: "rgba(139, 92, 246, 0)" }}
                  whileInView={{ backgroundColor: "rgba(139, 92, 246, 0.15)" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                  className="p-4 rounded-lg border border-transparent -mx-4 my-8 relative group"
                >
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 1.5 }}
                    className="absolute -left-1 top-0 bottom-0 w-1.5 bg-brand-purple rounded-full"
                  />
                  <div className="space-y-4">
                    <div className="h-5 w-full bg-gray-200 rounded" />
                    <div className="h-5 w-full bg-gray-200 rounded" />
                    <div className="h-5 w-2/3 bg-gray-200 rounded" />
                  </div>
                </motion.div>
                
                <div className="h-5 w-full bg-gray-100 rounded mt-8" />
                <div className="h-5 w-3/4 bg-gray-100 rounded" />
              </div>
            </div>
          </div>

          {/* Right: Chat View */}
          <div className="flex-1 flex flex-col bg-white rounded-2xl border border-gray-200/60 shadow-sm overflow-hidden">
            <div className="h-14 border-b border-gray-100 flex items-center px-6 shrink-0 bg-gray-50/50">
              <MessageSquare className="w-5 h-5 text-gray-400 mr-3" />
              <span className="text-[13px] font-bold text-gray-500 uppercase tracking-widest">Document Agent</span>
            </div>
            
            <div className="flex-1 p-8 flex flex-col gap-8 relative">
              <div className="flex justify-end">
                <div className="bg-gray-50 text-brand-navy px-6 py-4 rounded-2xl rounded-tr-sm text-[16px] font-medium border border-gray-200 shadow-sm max-w-[85%] leading-relaxed">
                  What does this section mean for the model's speed?
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-indigo to-brand-violet flex items-center justify-center text-white shrink-0 shadow-sm">
                  <Sparkles className="w-5 h-5" />
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="bg-brand-lavender/50 text-gray-800 px-6 py-5 rounded-2xl rounded-tl-sm text-[16px] leading-relaxed border border-brand-purple/10 max-w-[90%]"
                >
                  It indicates that because the self-attention mechanism connects all positions with a constant number of sequentially executed operations, it is significantly faster than recurrent layers when the sequence length is smaller than the representation dimensionality.
                  
                  <div className="mt-4 pt-4 border-t border-brand-purple/10 flex items-center gap-3">
                    <span className="text-[13px] text-gray-500 font-medium">Source:</span>
                    <span className="text-[12px] font-bold text-brand-purple bg-brand-purple/10 px-3 py-1.5 rounded-md cursor-pointer hover:bg-brand-purple/20 transition-colors">
                      Page 12, Paragraph 2
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

