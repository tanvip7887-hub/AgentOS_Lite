"use client";

import { motion } from "framer-motion";
import FadeIn from "../ui/FadeIn";
import { Search, SlidersHorizontal, BookOpen, Quote, Calendar, Star } from "lucide-react";

export default function ResearchDiscovery() {
  const papers = [
    { title: "Attention Is All You Need", authors: "Vaswani et al.", year: 2017, citations: "94,320", tag: "Seminal" },
    { title: "BERT: Pre-training of Deep Bidirectional Transformers", authors: "Devlin et al.", year: 2018, citations: "65,110", tag: "Highly Cited" },
    { title: "Longformer: The Long-Document Transformer", authors: "Beltagy et al.", year: 2020, citations: "4,200", tag: "Relevant" },
  ];

  return (
    <section className="py-32 bg-white border-y border-gray-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn className="text-center mb-16">
          <h2 className="text-[48px] md:text-[60px] font-extrabold text-brand-navy mb-6 tracking-tight">
            Discover <span className="text-brand-purple">100M+</span> concepts.
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-[800px] mx-auto font-medium mb-12">
            Seamlessly search across arXiv, OpenAlex, and Crossref instantly from one unified interface.
          </p>
        </FadeIn>

        <div className="max-w-[1150px] mx-auto min-h-[600px]">
          {/* Huge Search Bar */}
          <FadeIn delay={0.1}>
            <div className="relative mb-12 group">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-brand-purple group-focus-within:text-brand-indigo transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full h-[64px] pl-16 pr-[200px] bg-[#FAFAFF] border border-gray-200/80 rounded-[24px] text-[18px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple transition-all shadow-sm"
                placeholder="Search Transformer architecture neural networks..."
                readOnly
              />
              <div className="absolute inset-y-0 right-3 flex items-center gap-3">
                <button className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-[15px] font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors">
                  <SlidersHorizontal className="w-5 h-5" /> Filters
                </button>
                <button className="bg-brand-navy hover:bg-gray-800 text-white px-8 py-3 rounded-xl text-[16px] font-bold transition-colors shadow-sm">
                  Search
                </button>
              </div>
            </div>
          </FadeIn>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <FadeIn delay={0.2} className="hidden lg:block col-span-1">
              <div className="bg-[#FAFAFF] p-8 rounded-2xl border border-gray-100">
                <h4 className="font-bold text-[18px] text-gray-900 mb-6">Filter Results</h4>
                
                <div className="space-y-8">
                  <div>
                    <span className="text-[13px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Relevance</span>
                    <div className="space-y-3">
                      {["Highly Cited", "Recent Papers", "Seminal Works"].map(f => (
                        <label key={f} className="flex items-center gap-3 text-[15px] font-medium text-gray-700 cursor-pointer">
                          <input type="checkbox" className="rounded text-brand-purple focus:ring-brand-purple w-4 h-4" defaultChecked={f === "Highly Cited"} />
                          {f}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-[13px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Year</span>
                    <div className="h-1.5 bg-gray-200 rounded-full w-full relative mb-4 mt-6">
                      <div className="absolute left-1/4 right-0 h-full bg-brand-purple rounded-full" />
                      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-white border-[3px] border-brand-purple rounded-full shadow-sm" />
                    </div>
                    <div className="flex justify-between text-[13px] font-medium text-gray-500">
                      <span>2015</span>
                      <span>2024</span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Results */}
            <div className="col-span-1 lg:col-span-3 space-y-5">
              <div className="flex justify-between items-end mb-4 px-2">
                <span className="text-[15px] font-medium text-gray-600">Showing top results for "Transformers"</span>
                <span className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">Sort by: Citations</span>
              </div>
              
              {papers.map((paper, i) => (
                <FadeIn key={i} delay={0.3 + i * 0.1}>
                  <div className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-card hover:border-brand-purple/20 transition-all cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-[20px] font-bold text-brand-navy group-hover:text-brand-purple transition-colors leading-tight">
                        {paper.title}
                      </h3>
                      <span className="text-[11px] font-bold px-3 py-1 bg-brand-lavender text-brand-purple rounded-md shrink-0 border border-brand-purple/10">
                        {paper.tag}
                      </span>
                    </div>
                    
                    <p className="text-[15px] text-gray-600 mb-5">{paper.authors}</p>
                    
                    <div className="flex flex-wrap items-center gap-6 text-[14px] font-medium text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> {paper.year}
                      </div>
                      <div className="flex items-center gap-2">
                        <Quote className="w-4 h-4" /> {paper.citations} citations
                      </div>
                      <div className="flex items-center gap-2 text-brand-purple font-semibold">
                        <BookOpen className="w-4 h-4" /> Read abstract
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

