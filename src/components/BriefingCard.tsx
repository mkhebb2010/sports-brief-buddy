import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Trophy, 
  Calendar, 
  TrendingUp, 
  MessageCircle, 
  ExternalLink,
  Star,
  Clock,
  Target,
  AlertTriangle
} from "lucide-react";

interface BriefingCardProps {
  sport: string;
  team?: string;
  athlete?: string;
  teamInfo?: any;
}

export function BriefingCard({ sport, team, athlete, teamInfo }: BriefingCardProps) {
  const [activeTab, setActiveTab] = useState("current");

  // Dynamic data based on team and sport
  const getSportRules = (sportType: string) => {
    switch (sportType) {
      case "hockey":
        return [
          "Three 20-minute periods",
          "6 players per team on ice",
          "Offsides and icing rules"
        ];
      case "basketball": 
        return [
          "Four 12-minute quarters",
          "24-second shot clock", 
          "6 fouls and you're out"
        ];
      case "football":
        return [
          "Four 15-minute quarters",
          "Four downs to advance 10 yards",
          "Field goals worth 3 points"
        ];
      case "baseball":
        return [
          "Nine innings (or extra)",
          "Three strikes = out", 
          "Three outs per half-inning"
        ];
      default:
        return ["Professional sport rules apply"];
    }
  };

  const briefingData = {
    title: teamInfo?.fullName || team || athlete || sport,
    subtitle: `${teamInfo?.league || sport.toUpperCase()} • Professional`,
    logo: teamInfo?.logo || "⚽", 
    colors: teamInfo?.colors || ["#1D4ED8", "#FF6B35"],
    
    basics: {
      sport: teamInfo?.sport || sport,
      league: teamInfo?.league || "Professional League",
      founded: teamInfo?.sport === "hockey" ? "1926" : "1966", 
      stadium: teamInfo?.sport === "hockey" ? "Hockey Arena" : "Home Stadium",
      keyRules: getSportRules(teamInfo?.sport || sport)
    },
    
    current: {
      record: "42-40",
      standing: "10th in Eastern Conference",
      streak: "W3",
      nextGame: "vs Lakers • Tomorrow 8PM EST",
      keyPlayers: [
        { name: "DeMar DeRozan", position: "SG", stats: "28.5 PPG" },
        { name: "Zach LaVine", position: "SG", stats: "24.2 PPG" },
        { name: "Nikola Vučević", position: "C", stats: "17.8 PPG, 11.0 RPG" }
      ],
      injuries: [
        { player: "Lonzo Ball", status: "Out", injury: "Knee surgery" }
      ]
    },
    
    conversation: {
      talkingPoints: [
        "DeMar DeRozan having a career year at 34",
        "The Bulls are fighting for a playoff spot",
        "New coach Billy Donovan's impact"
      ],
      recentNews: [
        "DeRozan named Eastern Conference Player of the Week",
        "Trade rumors swirling around Zach LaVine",
        "Bulls looking to make late season push"
      ],
      smartQuestions: [
        "What do you think about DeRozan's clutch performances?",
        "Do you see the Bulls making the playoffs?",
        "How has the new coaching change affected the team?"
      ],
      avoidTopics: [
        "Don't mention the Michael Jordan comparisons",
        "Avoid bringing up the Jerry Krause era"
      ]
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto card-shadow transition-sports hover:sports-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="text-4xl">{briefingData.logo}</div>
            <div>
              <CardTitle className="text-2xl font-bold">{briefingData.title}</CardTitle>
              <p className="text-muted-foreground">{briefingData.subtitle}</p>
            </div>
          </div>
          <Badge variant="secondary" className="font-semibold">
            <Star className="h-3 w-3 mr-1" />
            Premium Brief
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basics" className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Basics
            </TabsTrigger>
            <TabsTrigger value="current" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Current
            </TabsTrigger>
            <TabsTrigger value="conversation" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              Talk Points
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basics" className="mt-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-professional-teal" />
                  Quick Facts
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">League:</span>
                    <span className="font-medium">{briefingData.basics.league}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Founded:</span>
                    <span className="font-medium">{briefingData.basics.founded}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Home:</span>
                    <span className="font-medium">{briefingData.basics.stadium}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Target className="h-5 w-5 text-professional-teal" />
                  Key Rules
                </h3>
                <ul className="space-y-2 text-sm">
                  {briefingData.basics.keyRules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-professional-teal rounded-full mt-2 flex-shrink-0" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="current" className="mt-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-sports-orange" />
                  Season Performance
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>Record</span>
                    <Badge variant="outline" className="font-bold">
                      {briefingData.current.record}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>Standing</span>
                    <span className="text-sm font-medium">{briefingData.current.standing}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-success/20 rounded-lg">
                    <span>Current Streak</span>
                    <Badge className="bg-success text-success-foreground">
                      {briefingData.current.streak}
                    </Badge>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Users className="h-5 w-5 text-sports-orange" />
                  Key Players
                </h3>
                <div className="space-y-2">
                  {briefingData.current.keyPlayers.map((player, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <div className="font-medium">{player.name}</div>
                        <div className="text-xs text-muted-foreground">{player.position}</div>
                      </div>
                      <div className="text-sm font-medium">{player.stats}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <Calendar className="h-5 w-5 text-primary" />
              <span className="font-medium">Next Game:</span>
              <span>{briefingData.current.nextGame}</span>
            </div>
          </TabsContent>

          <TabsContent value="conversation" className="mt-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-sports-orange" />
                  Conversation Starters
                </h3>
                <ul className="space-y-3">
                  {briefingData.conversation.talkingPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="w-2 h-2 bg-sports-orange rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-sports-orange" />
                  Smart Questions
                </h3>
                <ul className="space-y-3">
                  {briefingData.conversation.smartQuestions.map((question, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg border border-accent/20">
                      <div className="text-accent text-lg">?</div>
                      <span className="text-sm italic">"{question}"</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-warning" />
                Topics to Avoid
              </h4>
              <div className="space-y-2">
                {briefingData.conversation.avoidTopics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-warning/10 rounded-lg border border-warning/20">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <span className="text-sm">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <div className="text-center py-8 text-muted-foreground">
              <Trophy className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Historical briefings coming soon...</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}