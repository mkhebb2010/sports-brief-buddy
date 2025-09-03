import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { CategoryNavigation } from "@/components/CategoryNavigation";
import { BriefingCard } from "@/components/BriefingCard";
import { LiveSportsData } from "@/components/LiveSportsData";

const Index = () => {
  console.log("Index page component loaded");
  const [currentBriefing, setCurrentBriefing] = useState<{
    sport: string;
    team?: string;
    athlete?: string;
  } | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <CategoryNavigation />
      <LiveSportsData />
      
      {/* Sample Briefing Card - In real app this would be conditionally rendered based on search */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Sample Sports Brief
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here's what a comprehensive sports briefing looks like
            </p>
          </div>
          
          <BriefingCard 
            sport="Basketball"
            team="Chicago Bulls"
          />
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">SportsBrief</h3>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Professional sports intelligence platform. Elevate your business conversations with comprehensive, real-time sports insights and strategic talking points.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span>Professional Sports</span>
            <span>•</span>
            <span>College Athletics</span>
            <span>•</span>
            <span>Olympic Sports</span>
            <span>•</span>
            <span>International Leagues</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;