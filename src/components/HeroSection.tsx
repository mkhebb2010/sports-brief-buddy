import { useState } from "react";
import { Search, Zap, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSportsData } from "@/components/SportsDataProvider";
import heroImage from "@/assets/sports-hero.jpg";

export function HeroSection() {
  console.log("HeroSection component loaded");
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
            Professional Sports Intelligence
          </div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground leading-tight">
            Elevate Your
            <span className="block bg-gradient-to-r from-professional-teal to-accent bg-clip-text text-transparent">
              Business Conversations
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Comprehensive sports intelligence for business professionals. Navigate any sports conversation with confidence and build stronger workplace relationships.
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
                variant="professional"
                className="px-8 py-4 rounded-xl"
              >
                {loading ? "Analyzing..." : "Get Intelligence"}
              </Button>
            </div>
          </form>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Target className="h-8 w-8 text-professional-teal" />
              <h3 className="text-lg font-semibold text-primary-foreground">Strategic Intelligence</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Curated insights tailored for business professionals
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Users className="h-8 w-8 text-professional-teal" />
              <h3 className="text-lg font-semibold text-primary-foreground">Executive Talking Points</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Professional conversation frameworks for any sports discussion
              </p>
            </div>
            
            <div className="flex flex-col items-center space-y-3 p-6 bg-card/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Zap className="h-8 w-8 text-professional-teal" />
              <h3 className="text-lg font-semibold text-primary-foreground">Real-Time Updates</h3>
              <p className="text-sm text-primary-foreground/70 text-center">
                Current data and trends to keep you ahead of the conversation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}