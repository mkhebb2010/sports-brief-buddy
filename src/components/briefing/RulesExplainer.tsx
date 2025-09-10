import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Target, Users, Clock, Flag } from "lucide-react";

interface Rule {
  term: string;
  explanation: string;
  category: 'scoring' | 'plays' | 'players' | 'time';
}

const footballRules: Rule[] = [
  { term: "Touchdown", explanation: "Worth 6 points. Player crosses the goal line with the ball or catches the ball in the end zone.", category: 'scoring' },
  { term: "Field Goal", explanation: "Worth 3 points. Kicker kicks the ball through the uprights from anywhere on the field.", category: 'scoring' },
  { term: "Safety", explanation: "Worth 2 points. Opposing team is tackled in their own end zone.", category: 'scoring' },
  { term: "First Down", explanation: "Team gets 4 attempts (downs) to advance the ball 10 yards. Success = new first down.", category: 'plays' },
  { term: "Scramble", explanation: "When the quarterback runs with the ball instead of passing, usually to avoid a sack.", category: 'plays' },
  { term: "Punt", explanation: "Kicking the ball to the other team on 4th down when you can't get a first down.", category: 'plays' },
  { term: "Sack", explanation: "Tackling the quarterback behind the line of scrimmage before he can throw.", category: 'plays' },
  { term: "Interception", explanation: "Defensive player catches a pass intended for the offense.", category: 'plays' },
  { term: "Quarterback (QB)", explanation: "The player who throws passes and leads the offense. #1 position on the team.", category: 'players' },
  { term: "Running Back (RB)", explanation: "Player who carries the ball and catches short passes out of the backfield.", category: 'players' },
  { term: "Wide Receiver (WR)", explanation: "Player who runs routes and catches passes downfield.", category: 'players' },
  { term: "Linebacker", explanation: "Defensive player who covers the middle of the field, can rush or cover.", category: 'players' },
];

const basketballRules: Rule[] = [
  { term: "3-Pointer", explanation: "Shot worth 3 points when made from behind the 3-point line.", category: 'scoring' },
  { term: "Free Throw", explanation: "Worth 1 point. Uncontested shot from the free throw line after a foul.", category: 'scoring' },
  { term: "Slam Dunk", explanation: "Worth 2 points. Player forcefully throws the ball down through the basket.", category: 'scoring' },
  { term: "Pick and Roll", explanation: "Offensive play where one player sets a screen and then rolls to the basket.", category: 'plays' },
  { term: "Fast Break", explanation: "Quick offensive play after getting the ball, trying to score before defense sets up.", category: 'plays' },
  { term: "Alley-oop", explanation: "One player throws the ball near the rim for a teammate to catch and score in mid-air.", category: 'plays' },
  { term: "Point Guard (PG)", explanation: "Usually the shortest player, brings the ball up court and runs the offense.", category: 'players' },
  { term: "Center (C)", explanation: "Usually the tallest player, plays close to the basket on both ends.", category: 'players' },
  { term: "Shot Clock", explanation: "24 seconds to attempt a shot, or the ball goes to the other team.", category: 'time' },
  { term: "Technical Foul", explanation: "Foul for unsportsmanlike conduct, arguing with refs, or breaking rules.", category: 'plays' },
];

interface RulesExplainerProps {
  sport: string;
}

export function RulesExplainer({ sport }: RulesExplainerProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  
  const rules = sport === 'football' ? footballRules : basketballRules;
  
  const categories = [
    { id: 'scoring', label: 'How to Score', icon: Target, color: 'bg-success/20 text-success-foreground' },
    { id: 'plays', label: 'Key Plays', icon: Flag, color: 'bg-professional-teal/20 text-professional-teal' },
    { id: 'players', label: 'Player Positions', icon: Users, color: 'bg-sports-orange/20 text-sports-orange' },
    { id: 'time', label: 'Time Rules', icon: Clock, color: 'bg-accent/20 text-accent-foreground' },
  ];

  const getRulesByCategory = (categoryId: string) => rules.filter(rule => rule.category === categoryId);

  return (
    <div className="space-y-4">
      {categories.map((category) => {
        const categoryRules = getRulesByCategory(category.id);
        if (categoryRules.length === 0) return null;
        
        const Icon = category.icon;
        
        return (
          <Collapsible 
            key={category.id}
            open={expandedCategory === category.id}
            onOpenChange={(open) => setExpandedCategory(open ? category.id : null)}
          >
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                className="w-full justify-between p-3 h-auto text-left hover:bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${category.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-medium">{category.label}</span>
                  <Badge variant="secondary" className="text-xs">
                    {categoryRules.length}
                  </Badge>
                </div>
                <ChevronDown className="h-4 w-4 transition-transform data-[state=open]:rotate-180" />
              </Button>
            </CollapsibleTrigger>
            
            <CollapsibleContent className="space-y-2 mt-2">
              <div className="grid gap-2 pl-4">
                {categoryRules.map((rule) => (
                  <Card 
                    key={rule.term} 
                    className={`cursor-pointer transition-all hover:shadow-sm ${
                      selectedTerm === rule.term ? 'ring-2 ring-primary/20 bg-primary/5' : ''
                    }`}
                    onClick={() => setSelectedTerm(selectedTerm === rule.term ? null : rule.term)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm">{rule.term}</h4>
                        <ChevronDown className={`h-3 w-3 transition-transform ${
                          selectedTerm === rule.term ? 'rotate-180' : ''
                        }`} />
                      </div>
                      
                      {selectedTerm === rule.term && (
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                          {rule.explanation}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}
    </div>
  );
}