import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  GraduationCap, 
  User, 
  Medal, 
  Globe,
  TrendingUp
} from "lucide-react";

const categories = [
  {
    id: "professional",
    name: "Professional Sports",
    icon: Trophy,
    description: "NFL, NBA, MLB, NHL, MLS",
    leagues: ["NFL", "NBA", "MLB", "NHL", "MLS", "WNBA"],
    color: "bg-primary"
  },
  {
    id: "college",
    name: "College Sports", 
    icon: GraduationCap,
    description: "NCAA Football & Basketball",
    leagues: ["College Football", "March Madness", "College Basketball"],
    color: "bg-business-slate"
  },
  {
    id: "individual",
    name: "Individual Sports",
    icon: User,
    description: "Tennis, Golf, NASCAR, F1",
    leagues: ["Tennis", "Golf", "NASCAR", "Formula 1", "Boxing", "MMA"],
    color: "bg-professional-teal"
  },
  {
    id: "olympic",
    name: "Olympic Sports",
    icon: Medal,
    description: "Swimming, Track, Gymnastics",
    leagues: ["Swimming", "Track & Field", "Gymnastics", "Figure Skating"],
    color: "bg-executive-gray"
  },
  {
    id: "international",
    name: "International",
    icon: Globe,
    description: "Soccer, Cricket, Rugby",
    leagues: ["Premier League", "Champions League", "World Cup", "Cricket"],
    color: "bg-accent"
  },
  {
    id: "trending",
    name: "Trending Now",
    icon: TrendingUp,
    description: "What's hot right now",
    leagues: ["Breaking News", "Trade Rumors", "Playoffs"],
    color: "bg-primary"
  }
];

export function CategoryNavigation() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore Sports Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse by sport type to find the perfect briefing for your next conversation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            
            return (
              <div
                key={category.id}
                className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-300 cursor-pointer
                  ${isActive 
                    ? 'border-primary bg-card scale-105 sports-shadow' 
                    : 'border-border bg-card hover:border-primary/50 hover:scale-102 card-shadow'
                  }`}
                onClick={() => setActiveCategory(isActive ? null : category.id)}
              >
                {/* Background Icon */}
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="h-16 w-16" />
                </div>
                
                <div className="p-6 relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${category.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.leagues.slice(0, 3).map((league) => (
                      <Badge 
                        key={league}
                        variant="secondary"
                        className="text-xs font-medium"
                      >
                        {league}
                      </Badge>
                    ))}
                    {category.leagues.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{category.leagues.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
                
                {/* Expand Button */}
                <div className={`absolute bottom-0 left-0 right-0 transform transition-transform duration-300
                  ${isActive ? 'translate-y-0' : 'translate-y-full group-hover:translate-y-0'}`}>
                  <div className="bg-primary text-primary-foreground p-4 text-center">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-primary-foreground hover:bg-primary-foreground/20"
                    >
                      Explore {category.name}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}