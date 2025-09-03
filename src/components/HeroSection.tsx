import { useState } from "react";
import { Search, Zap, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSportsData } from "@/components/SportsDataProvider";
import { TeamMatcher } from "@/data/teamsDatabase";
import heroImage from "@/assets/sports-hero.jpg";

interface HeroSectionProps {
  onSearchResults?: (results: any, query: string, teamInfo?: any) => void;
}

export function HeroSection({ onSearchResults }: HeroSectionProps) {
  console.log("HeroSection component loaded");
  const [searchQuery, setSearchQuery] = useState("");
  const { loading, fetchTeamData } = useSportsData();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    console.log("🔍 Searching for:", searchQuery);
    
    // Use robust team matching to determine sport
    const teamInfo = TeamMatcher.findTeam(searchQuery);
    const sport = TeamMatcher.getSportFromQuery(searchQuery);
    
    console.log("🏆 Found team:", teamInfo);
    console.log("⚽ Detected sport:", sport);
    
    if (teamInfo) {
      console.log(`✅ CORRECT MAPPING: ${teamInfo.fullName} → ${teamInfo.sport}/${teamInfo.league}`);
    } else {
      console.log("❌ NO TEAM FOUND - using fallback sport:", sport);
    }
    
    try {
      const results = await fetchTeamData(searchQuery, sport);
      console.log("📊 API results:", results);
      
      // Call the callback to show results with team info
      if (onSearchResults) {
        onSearchResults(results, searchQuery, teamInfo);
      }
    } catch (error) {
      console.error("Search error:", error);
      // Show results anyway for demo purposes
      if (onSearchResults) {
        onSearchResults({ demo: true }, searchQuery, teamInfo);
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 hero-gradient opacity-90" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-card/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-primary-foreground">
            <Zap className="h-4 w-4" />
            Never get caught off-guard again
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground leading-tight">
            Sound Like You
            <span className="block bg-gradient-to-r from-professional-teal to-accent bg-clip-text text-transparent">
              Actually Watch Sports
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Your coworker's talking about "that crazy game last night" and you have no clue what happened. We've got your back.
          </p>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-card/95 backdrop-blur-md rounded-2xl border border-white/20 card-shadow">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Type anything... 'Lakers', 'March Madness', 'that quarterback everyone's talking about'"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 py-4 text-lg bg-transparent border-none focus:ring-0 focus:outline-none"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                disabled={loading}
                variant="professional"
                className="px-8 py-4 rounded-xl"
              >
                {loading ? "Getting the scoop..." : "Get Me Smart"}
              </Button>
            </div>
          </form>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Target className="h-8 w-8 text-professional-teal" />
              <h3 className="text-lg font-semibold text-primary-foreground">Just the Good Stuff</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                No 50-page Wikipedia articles. Just what you need to not look clueless.
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Users className="h-8 w-8 text-professional-teal" />
              <h3 className="text-lg font-semibold text-primary-foreground">Conversation Starters</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Smart things to say that make you sound like you actually care about sports.
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Zap className="h-8 w-8 text-professional-teal" />
              <h3 className="text-lg font-semibold text-primary-foreground">Always Fresh</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Updated with whatever happened last night so you're never behind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}