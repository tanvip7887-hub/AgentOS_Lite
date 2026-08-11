"use client";

import { motion } from "framer-motion";
import FadeIn from "../ui/FadeIn";
import { BookOpen, CheckCircle2, ChevronRight, FileText } from "lucide-react";

export default function LearningTransformation() {
  return (
    <section className="py-32 bg-[#FAFAFF] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn className="text-center mb-20">
          <h2 className="text-[48px] md:text-[60px] font-extrabold text-brand-navy mb-6 tracking-tight">
            Research becomes <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-cyan-500">understanding.</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-[800px] mx-auto font-medium mb-12">
            Don't just collect PDFs. AgentOS actively transforms dense literature into interactive study sessions and flashcards.
          </p>
        </FadeIn>

        <div className="max-w-[1000px] mx-auto">
          
          {/* Transformation Pipeline Header */}
          <FadeIn delay={0.1}>
            <div className="flex items-center justify-between mb-8 px-4 hidden md:flex opacity-60">
              {["DOCUMENT", "SUMMARY", "CONCEPTS", "FLASHCARDS", "QUIZ", "KNOWLEDGE"].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-[10px] font-bold tracking-widest text-brand-navy">{step}</span>
                  {i < 5 && <ChevronRight className="w-3 h-3 text-gray-300" />}
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Large Interactive Study UI */}
          <FadeIn delay={0.2}>
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-card overflow-hidden">
              <div className="h-20 bg-gray-50 border-b border-gray-100 flex items-center justify-between px-8">
                <div className="flex items-center gap-4">
                  <BookOpen className="w-6 h-6 text-brand-purple" />
                  <span className="font-bold text-[18px] text-gray-800">Generated Study Session</span>
                </div>
                <div className="flex items-center gap-5 text-[15px] font-medium">
                  <span className="text-gray-400">Attention Mechanisms</span>
                  <div className="w-40 h-2.5 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "60%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 1 }}
                      className="h-full bg-emerald-400"
                    />
                  </div>
                  <span className="text-emerald-500 font-bold">60%</span>
                </div>
              </div>

              <div className="p-8 md:p-16">
                <div className="max-w-[750px] mx-auto">
                  
                  {/* Flashcard Component Mockup */}
                  <div className="relative h-[320px] perspective-[1000px] mb-16 cursor-pointer group">
                    <div className="absolute inset-0 bg-white border border-gray-200 rounded-3xl shadow-sm group-hover:shadow-card transition-all flex flex-col items-center justify-center p-12 text-center relative overflow-hidden">
                      <div className="absolute top-6 left-6 text-[12px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <FileText className="w-4 h-4" /> Flashcard 3 of 15
                      </div>
                      <span className="text-[16px] font-semibold text-brand-purple mb-5">Concept</span>
                      <h3 className="text-[28px] font-bold text-gray-800 leading-tight">What is the primary advantage of Scaled Dot-Product Attention?</h3>
                      
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[12px] font-bold text-gray-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Click to flip
                      </div>
                    </div>
                  </div>

                  {/* Multiple Choice Quiz Mockup */}
                  <div>
                    <h4 className="font-bold text-[20px] text-gray-800 mb-8 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-lavender text-brand-purple flex items-center justify-center text-[14px]">1</div>
                      Knowledge Check
                    </h4>
                    
                    <div className="space-y-4">
                      {[
                        { text: "It completely eliminates the need for feed-forward networks.", correct: false },
                        { text: "It is much faster and more space-efficient in practice.", correct: true },
                        { text: "It allows for infinite context windows.", correct: false }
                      ].map((option, i) => (
                        <div key={i} className={`p-5 rounded-2xl border flex items-center gap-5 transition-colors ${
                          option.correct 
                            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                            : "bg-white border-gray-200 text-gray-600 hover:border-brand-purple/30 cursor-pointer"
                        }`}>
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                            option.correct ? "bg-emerald-500 border-emerald-500 text-white" : "border-gray-300"
                          }`}>
                            {option.correct && <CheckCircle2 className="w-4 h-4" />}
                          </div>
                          <span className="text-[16px] font-medium">{option.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

