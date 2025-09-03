import { useState } from "react";
import { Search, Zap, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSportsData } from "@/components/SportsDataProvider";
import heroImage from "@/assets/sports-hero.jpg";

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const { loading, fetchTeamData } = useSportsData();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Extract sport and team from search query
    const query = searchQuery.toLowerCase();
    let sport = "nfl"; // default
    
    if (query.includes("basketball") || query.includes("nba")) sport = "nba";
    else if (query.includes("baseball") || query.includes("mlb")) sport = "mlb";
    else if (query.includes("football") || query.includes("nfl")) sport = "nfl";
    else if (query.includes("college")) sport = "college-football";
    
    try {
      const results = await fetchTeamData(searchQuery, sport);
      console.log("Search results:", results);
      // TODO: Display results in BriefingCard
    } catch (error) {
      console.error("Search error:", error);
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
            Master Every
            <span className="block bg-gradient-to-r from-sports-orange to-accent bg-clip-text text-transparent">
              Sports Conversation
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Get instant briefings on any sport, team, or athlete. Build confidence in workplace conversations with colleagues, bosses, and clients.
          </p>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-card/95 backdrop-blur-md rounded-2xl border border-white/20 card-shadow">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search teams, sports, or athletes... (e.g., 'Chicago Bulls', 'Tennis', 'March Madness')"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 py-4 text-lg bg-transparent border-none focus:ring-0 focus:outline-none"
                />
              </div>
              <Button 
                type="submit" 
                size="lg" 
                disabled={loading}
                className="px-8 py-4 bg-sports-orange hover:bg-sports-orange/90 text-sports-orange-foreground font-semibold rounded-xl transition-sports"
              >
                {loading ? "Searching..." : "Get Brief"}
              </Button>
            </div>
          </form>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Target className="h-8 w-8 text-sports-orange" />
              <h3 className="text-lg font-semibold text-primary-foreground">Smart Briefings</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Get exactly what you need to know - no overwhelming details
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Users className="h-8 w-8 text-sports-orange" />
              <h3 className="text-lg font-semibold text-primary-foreground">Conversation Starters</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Talking points that make you sound knowledgeable and engaged
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Zap className="h-8 w-8 text-sports-orange" />
              <h3 className="text-lg font-semibold text-primary-foreground">Always Current</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Latest stats, news, and storylines to keep you in the loop
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}