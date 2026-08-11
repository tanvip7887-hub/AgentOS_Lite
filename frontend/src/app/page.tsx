import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import ResearchJourney from "@/components/sections/ResearchJourney";
import AgentEcosystem from "@/components/sections/AgentEcosystem";
import InteractiveResearchCanvas from "@/components/sections/InteractiveResearchCanvas";
import DocumentIntelligence from "@/components/sections/DocumentIntelligence";
import ResearchDiscovery from "@/components/sections/ResearchDiscovery";
import LearningTransformation from "@/components/sections/LearningTransformation";
import PremiumSocialProof from "@/components/sections/PremiumSocialProof";
import FinalCTA from "@/components/sections/FinalCTA";
import MinimalFooter from "@/components/sections/MinimalFooter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-brand-purple/20">
      <Navbar />
      
      <main className="flex-1 overflow-x-hidden bg-white">
        <Hero />
        <ResearchJourney />
        <AgentEcosystem />
        <InteractiveResearchCanvas />
        <DocumentIntelligence />
        <ResearchDiscovery />
        <LearningTransformation />
        <PremiumSocialProof />
        <FinalCTA />
      </main>

      <MinimalFooter />
    </div>
  );
}

