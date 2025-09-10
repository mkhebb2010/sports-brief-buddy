import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExternalLink, TrendingUp, Award, MousePointer2 } from "lucide-react";

interface PlayerCardProps {
  player: {
    name: string;
    position: string;
    number: string;
    stats: string;
    highlights: string[];
    careerUpdates: string[];
    espnId?: string;
    headshot?: string;
  };
}

export function PlayerCard({ player }: PlayerCardProps) {
  const handleEspnClick = () => {
    let espnUrl = 'https://www.espn.com/';
    
    if (player.espnId) {
      // Determine sport from ESPN ID format or other indicators
      if (player.espnId.includes('/')) {
        // Handle full ESPN player URLs
        espnUrl = `https://www.espn.com/nfl/player/_/id/${player.espnId.split('/').pop()}`;
      } else {
        // Assume NFL for now, can be enhanced based on sport
        espnUrl = `https://www.espn.com/nfl/player/_/id/${player.espnId}`;
      }
    } else {
      // Generic ESPN search for the player
      const playerName = encodeURIComponent(player.name);
      espnUrl = `https://www.espn.com/search/_/q/${playerName}`;
    }
    
    window.open(espnUrl, "_blank");
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    handleEspnClick();
  };

  return (
    <Card 
      className="hover:shadow-md transition-all cursor-pointer group border-l-4 border-l-primary/20 hover:border-l-primary"
      onClick={handleEspnClick}
      onDoubleClick={handleDoubleClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12 ring-2 ring-background shadow-sm">
            <AvatarImage src={player.headshot} alt={player.name} />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {player.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                  {player.name}
                </h4>
                <Badge variant="outline" className="text-xs font-bold">#{player.number}</Badge>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <MousePointer2 className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">ESPN Stats</span>
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground font-medium mb-2">{player.position}</p>
            
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-xs bg-muted/30 rounded px-2 py-1">
                <TrendingUp className="h-3 w-3 text-professional-teal" />
                <span className="font-medium">{player.stats}</span>
              </div>
              
              {player.highlights.length > 0 && (
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-sports-orange flex items-center gap-1">
                    <Award className="h-3 w-3" />
                    Key Highlights:
                  </p>
                  {player.highlights.slice(0, 2).map((highlight, idx) => (
                    <p key={idx} className="text-xs text-muted-foreground leading-tight pl-4">
                      • {highlight}
                    </p>
                  ))}
                </div>
              )}

              {player.careerUpdates.length > 0 && (
                <div className="pt-1 border-t border-border/30">
                  <p className="text-xs font-medium text-primary mb-1">Latest Updates:</p>
                  {player.careerUpdates.slice(0, 1).map((update, idx) => (
                    <p key={idx} className="text-xs text-muted-foreground italic">
                      {update}
                    </p>
                  ))}
                </div>
              )}
            </div>
            
            <div className="hidden group-hover:block mt-3 pt-2 border-t border-border/50">
              <Button size="sm" variant="secondary" className="h-7 text-xs px-3 w-full">
                <ExternalLink className="h-3 w-3 mr-1" />
                View Full ESPN Profile
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}