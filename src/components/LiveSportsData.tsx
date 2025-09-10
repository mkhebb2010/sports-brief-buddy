import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSportsData } from "@/components/SportsDataProvider";
import { TwitterIntegration } from "@/components/TwitterIntegration";
import { 
  RefreshCw, 
  TrendingUp, 
  Users, 
  Trophy, 
  Calendar,
  ExternalLink,
  Wifi,
  WifiOff
} from "lucide-react";

interface LiveSportsDataProps {
  onTeamClick?: (teamName: string, teamInfo: any) => void;
}

export function LiveSportsData({ onTeamClick }: LiveSportsDataProps) {
  const { loading, error, fetchLeagueData } = useSportsData();
  const [activeLeague, setActiveLeague] = useState("nfl");
  const [leagueData, setLeagueData] = useState<any>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const leagues = [
    { id: "nfl", name: "NFL", icon: "🏈" },
    { id: "nba", name: "NBA", icon: "🏀" },
    { id: "mlb", name: "MLB", icon: "⚾" },
    { id: "nhl", name: "NHL", icon: "🏒" },
    { id: "college-football", name: "College FB", icon: "🎓" },
  ];

  const loadLeagueData = async (league: string) => {
    const data = await fetchLeagueData(league);
    if (data) {
      setLeagueData(data);
      setLastUpdated(new Date());
    }
  };

  useEffect(() => {
    loadLeagueData(activeLeague);
  }, [activeLeague]);

  const refreshData = () => {
    loadLeagueData(activeLeague);
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Real-Time Stuff
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fresh data from ESPN and what people are actually saying on Twitter
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* ESPN Data Section */}
          <Card className="card-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-professional-teal" />
                  ESPN Sports Data
                </div>
                <div className="flex items-center gap-2">
                  {error ? (
                    <Badge variant="destructive" className="flex items-center gap-1">
                      <WifiOff className="h-3 w-3" />
                      Offline
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-green-100 text-green-700 flex items-center gap-1">
                      <Wifi className="h-3 w-3" />
                      Live
                    </Badge>
                  )}
                  <Button
                    size="sm"
                    onClick={refreshData}
                    disabled={loading}
                    className="p-2"
                  >
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  </Button>
                </div>
              </CardTitle>
              
              <div className="flex gap-2 flex-wrap">
                {leagues.map((league) => (
                  <Button
                    key={league.id}
                    size="sm"
                    variant={activeLeague === league.id ? "default" : "outline"}
                    onClick={() => setActiveLeague(league.id)}
                    className="flex items-center gap-1"
                  >
                    <span>{league.icon}</span>
                    {league.name}
                  </Button>
                ))}
              </div>
            </CardHeader>
            
            <CardContent>
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2 animate-pulse" />
                  <p>Loading {leagues.find(l => l.id === activeLeague)?.name} data...</p>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <div className="bg-muted/50 rounded-lg p-6">
                    <WifiOff className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">{error}</p>
                    <div className="space-y-2">
                      <div className="text-sm text-left">
                        <strong>Demo teams for {leagues.find(l => l.id === activeLeague)?.name}:</strong>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {activeLeague === "nfl" && (
                          <>
                            <div className="flex justify-between p-2 bg-background rounded">
                              <span>Kansas City Chiefs</span>
                              <Badge variant="secondary">14-3</Badge>
                            </div>
                            <div className="flex justify-between p-2 bg-background rounded">
                              <span>Buffalo Bills</span>
                              <Badge variant="secondary">13-4</Badge>
                            </div>
                          </>
                        )}
                        {activeLeague === "nba" && (
                          <>
                            <div className="flex justify-between p-2 bg-background rounded">
                              <span>Boston Celtics</span>
                              <Badge variant="secondary">48-12</Badge>
                            </div>
                            <div className="flex justify-between p-2 bg-background rounded">
                              <span>Denver Nuggets</span>
                              <Badge variant="secondary">46-14</Badge>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : leagueData ? (
                <div className="space-y-4">
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-3 w-3" />
                    Last updated: {lastUpdated?.toLocaleString()}
                  </div>
                  
                  {/* Display actual ESPN API data */}
                  <div className="space-y-4">
                    <div className="text-sm font-medium">
                      {leagueData?.sports?.[0]?.leagues?.[0]?.name || `${leagues.find(l => l.id === activeLeague)?.name} Teams`}
                    </div>
                    
                    {leagueData?.sports?.[0]?.leagues?.[0]?.teams ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                        {leagueData.sports[0].leagues[0].teams.slice(0, 8).map((teamObj: any, index: number) => (
                          <div 
                            key={index} 
                            className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border cursor-pointer hover:bg-muted/50 hover:border-primary/50 transition-all duration-200 group"
                            onClick={() => onTeamClick?.(teamObj.team.displayName, {
                              fullName: teamObj.team.displayName,
                              location: teamObj.team.location,
                              abbreviation: teamObj.team.abbreviation,
                              color: teamObj.team.color,
                              sport: leagues.find(l => l.id === activeLeague)?.name?.toLowerCase(),
                              league: leagueData?.sports?.[0]?.leagues?.[0]?.name
                            })}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white group-hover:scale-110 transition-transform"
                                   style={{ backgroundColor: `#${teamObj.team.color}` }}>
                                {teamObj.team.abbreviation}
                              </div>
                              <div>
                                <div className="font-medium text-sm group-hover:text-primary transition-colors">{teamObj.team.displayName}</div>
                                <div className="text-xs text-muted-foreground">{teamObj.team.location}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {teamObj.team.isActive ? "Active" : "Inactive"}
                              </Badge>
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <Badge variant="default" className="text-xs">
                                  Click for briefing
                                </Badge>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4 text-muted-foreground">
                        <Trophy className="h-8 w-8 mx-auto mb-2" />
                        <p>ESPN data loaded successfully!</p>
                        <p className="text-xs mt-1">Raw data available</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-8 w-8 mx-auto mb-2" />
                  <p>Select a league to load data</p>
                </div>
              )}
              
              <div className="mt-4 pt-4 border-t">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full flex items-center gap-2"
                  onClick={() => window.open("https://site.api.espn.com", "_blank")}
                >
                  <ExternalLink className="h-4 w-4" />
                  View ESPN API Documentation
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Twitter Integration Section */}
          <TwitterIntegration />
        </div>
      </div>
    </section>
  );
}