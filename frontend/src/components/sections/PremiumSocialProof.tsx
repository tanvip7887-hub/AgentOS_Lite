"use client";

import FadeIn from "../ui/FadeIn";
import CountUp from "../ui/CountUp";

export default function PremiumSocialProof() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-brand-lavender/50 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-[1000px] mx-auto text-center mb-24">
          <FadeIn>
            <h2 className="text-[36px] md:text-[44px] font-bold text-brand-navy mb-12 leading-[1.3]">
              "AgentOS changed the way I approach literature reviews. The ability to instantly chat with 50+ papers and get exact citations is nothing short of magic."
            </h2>
            
            <div className="flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-purple to-cyan-400 p-[2px] mb-4">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-xl text-brand-navy">
                  SJ
                </div>
              </div>
              <h4 className="font-bold text-brand-navy text-[20px] mb-1">Dr. Sarah Jenkins</h4>
              <p className="text-[16px] text-gray-500">AI Researcher, Stanford University</p>
            </div>
          </FadeIn>
        </div>

        {/* Metrics Bar */}
        <div className="max-w-[1200px] mx-auto border-t border-gray-100 pt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            
            <FadeIn delay={0.1}>
              <div className="text-[56px] md:text-[64px] font-extrabold text-brand-navy mb-4">
                <CountUp to={7} suffix="K+" />
              </div>
              <p className="text-[14px] font-bold text-gray-400 uppercase tracking-[0.15em]">Documents Analyzed</p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="text-[56px] md:text-[64px] font-extrabold text-brand-navy mb-4">
                <CountUp to={5} suffix="+" />
              </div>
              <p className="text-[14px] font-bold text-gray-400 uppercase tracking-[0.15em]">Specialized Agents</p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="text-[56px] md:text-[64px] font-extrabold text-brand-navy mb-4 flex justify-center items-center">
                24<span className="text-brand-purple">/</span>7
              </div>
              <p className="text-[14px] font-bold text-gray-400 uppercase tracking-[0.15em]">Research Assistance</p>
            </FadeIn>

          </div>
        </div>

      </div>
    </section>
  );
}

