import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExternalLink, TrendingUp, Award } from "lucide-react";

interface PlayerCardProps {
  player: {
    name: string;
    position: string;
    number: string;
    stats: string;
    highlights: string[];
    careerUpdates: string[];
    headshot?: string;
  };
}

export function PlayerCard({ player }: PlayerCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={player.headshot} alt={player.name} />
            <AvatarFallback>{player.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-sm truncate">{player.name}</h4>
              <Badge variant="outline" className="text-xs">#{player.number}</Badge>
            </div>
            <p className="text-xs text-muted-foreground mb-2">{player.position}</p>
            
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className="h-3 w-3 text-professional-teal" />
                <span className="font-medium">{player.stats}</span>
              </div>
              
              {player.highlights.length > 0 && (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-sports-orange">Recent Highlights:</p>
                  {player.highlights.slice(0, 2).map((highlight, idx) => (
                    <p key={idx} className="text-xs text-muted-foreground leading-tight">
                      • {highlight}
                    </p>
                  ))}
                </div>
              )}
            </div>
            
            <div className="hidden group-hover:block mt-2 pt-2 border-t border-border/50">
              <Button size="sm" variant="ghost" className="h-6 text-xs p-1">
                <Award className="h-3 w-3 mr-1" />
                View Full Stats
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}