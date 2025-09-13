import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { CategoryNavigation } from "@/components/CategoryNavigation";
import { BriefingCard } from "@/components/BriefingCard";
import { LiveSportsData } from "@/components/LiveSportsData";
import { useSportsData } from "@/components/SportsDataProvider";

const Index = () => {
  console.log("Index page component loaded");
  const { fetchTeamData } = useSportsData(); // Move hook to component level
  
  const [currentBriefing, setCurrentBriefing] = useState<{
    sport: string;
    team?: string;
    athlete?: string;
  } | null>(null);

  const [searchResults, setSearchResults] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [teamInfo, setTeamInfo] = useState<any>(null);

  const handleSearchResults = (results: any, query: string, detectedTeamInfo?: any) => {
    console.log("Received search results:", results);
    console.log("Received team info:", detectedTeamInfo);
    setSearchResults(results);
    setSearchQuery(query);
    setTeamInfo(detectedTeamInfo);
    
    // Scroll to results section
    setTimeout(() => {
      document.getElementById('search-results')?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  const handleTeamClick = async (teamName: string, teamInfo: any) => {
    console.log("Team clicked:", teamName, teamInfo);
    
    // Fetch detailed team data from ESPN API
    const detailedTeamData = await fetchTeamData(teamName, teamInfo.sport || 'football');
    
    // Create enhanced results with actual ESPN data
    const enhancedResults = {
      teamName: teamInfo.fullName,
      location: teamInfo.location,
      sport: teamInfo.sport,
      league: teamInfo.league,
      clickedFromLiveData: true,
      espnData: detailedTeamData
    };
    
    handleSearchResults(enhancedResults, teamName, {
      ...teamInfo,
      espnApiData: detailedTeamData?.[0] // Pass the first detailed team result
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <HeroSection onSearchResults={handleSearchResults} />
      <CategoryNavigation />
      <LiveSportsData onTeamClick={handleTeamClick} />
      
      {/* Search Results Section */}
      {searchResults && (
        <section id="search-results" className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Here's What You Need to Know
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Your quick briefing on "{searchQuery}"
              </p>
            </div>
            
            <BriefingCard 
              sport={teamInfo?.sport || 'football'}
              team={teamInfo?.fullName || searchQuery}
              teamInfo={teamInfo}
              apiResults={searchResults}
            />
          </div>
        </section>
      )}
      
      {/* Sample Briefing Card - Show only if no search results */}
      {!searchResults && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Here's How It Works
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Try searching above, or check out this sample briefing
              </p>
            </div>
            
            <BriefingCard 
              sport="Basketball"
              team="Chicago Bulls"
            />
          </div>
        </section>
      )}
      
      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">SportsBrief</h3>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Never look clueless when your boss brings up last night's game. Get the intel you need to sound like you actually watched it.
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