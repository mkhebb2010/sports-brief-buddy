import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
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
  AlertTriangle,
  Crown,
  MapPin,
  Award,
  ChevronDown,
  ChevronUp,
  Home,
  Plane,
  PlayCircle,
  Shield,
  Zap
} from "lucide-react";
import { PlayerCard } from "./briefing/PlayerCard";
import { RulesExplainer } from "./briefing/RulesExplainer";
import { ResourceLinks } from "./briefing/ResourceLinks";
import { getTeamSpecificData } from "@/data/teamSpecificData";
import { BriefingDataService } from "@/services/BriefingDataService";

interface BriefingCardProps {
  sport: string;
  team?: string;
  athlete?: string;
  teamInfo?: any;
  apiResults?: any[];
}

export function BriefingCard({ sport, team, athlete, teamInfo, apiResults }: BriefingCardProps) {
  const [activeTab, setActiveTab] = useState("current");
  const [positionsOpen, setPositionsOpen] = useState(false);
  const [lastGameOpen, setLastGameOpen] = useState(false);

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

  // Extract actual ESPN API data from teamInfo (passed from LiveSportsData) or apiResults (from searches)
  const espnTeam = teamInfo?.espnApiData || apiResults?.[0] || apiResults?.[0]?.team || teamInfo;
  
  // ESPN team objects often nest details under `team`; normalize it
  const teamCore = espnTeam?.team || espnTeam;
  
  const teamName = teamCore?.displayName || teamCore?.fullName || team || athlete || sport;
  const teamLeague = (teamInfo?.league as string) || (teamInfo?.sport ? String(teamInfo.sport).toUpperCase() : sport.toUpperCase());

  // Map ESPN team names to internal team database
  const mapEspnTeamToInternal = (espnTeamName: string): string => {
    const mappings: Record<string, string> = {
      'Dallas Cowboys': 'cowboys',
      'Dallas Mavericks': 'mavericks', 
      'Chicago Bulls': 'bulls',
      'Los Angeles Lakers': 'lakers',
      'Boston Celtics': 'celtics',
      'Kansas City Chiefs': 'chiefs',
      'New England Patriots': 'patriots',
      'Green Bay Packers': 'packers'
    };
    return mappings[espnTeamName] || espnTeamName.toLowerCase().replace(/\s+/g, '');
  };
  
  // Get team-specific enhanced data using mapped team name
  const internalTeamId = mapEspnTeamToInternal(teamName);
  const teamSpecific = getTeamSpecificData(internalTeamId);

  // Helper function to get appropriate sport logo
  const getTeamLogo = (teamId?: string, sport?: string) => {
    // Match by sport type, not individual teams
    const sportLogos: Record<string, string> = {
      'football': '🏈',
      'basketball': '🏀', 
      'baseball': '⚾',
      'hockey': '🏒',
      'soccer': '⚽'
    };
    
    // Check sport from team data first
    if (teamSpecific?.teamId) {
      // NFL teams
      if (['cowboys', 'eagles', 'giants', 'chiefs'].includes(teamSpecific.teamId)) {
        return '🏈';
      }
      // NBA teams
      if (['lakers', 'celtics', 'warriors', 'mavericks'].includes(teamSpecific.teamId)) {
        return '🏀';
      }
      // MLB teams
      if (['dodgers', 'yankees'].includes(teamSpecific.teamId)) {
        return '⚾';
      }
    }
    
    // Fallback to sport parameter
    return sportLogos[sport?.toLowerCase() || ''] || '🏆';
  };
  
  // Generate enhanced briefing data using ESPN API and AI-crafted content
  const enhancedBriefing = teamSpecific ? 
    BriefingDataService.generateEnhancedBriefing(teamSpecific, {
      team: espnTeam,
      sport: teamInfo?.sport || sport,
      league: teamLeague
    }) : null;

  const briefingData = {
    title: teamName,
    subtitle: `${teamLeague} • Professional`,
    logo: getTeamLogo(teamSpecific?.teamId, teamInfo?.sport || sport), 
    colors: teamCore ? [`#${teamCore.color}`, `#${teamCore.alternateColor}`] : (teamInfo?.colors || ["#1D4ED8", "#FF6B35"]),
    
    basics: {
      sport: teamInfo?.sport || sport,
      league: teamLeague,
      founded: teamInfo?.sport === "hockey" ? "1926" : "1966", 
      stadium: `${espnTeam?.location || teamInfo?.city || "Home"} ${teamInfo?.sport === "hockey" ? "Arena" : "Stadium"}`,
      keyRules: getSportRules(teamInfo?.sport || sport),
      abbreviation: teamCore?.abbreviation,
      location: teamCore?.location || teamInfo?.city,
      commissioner: teamSpecific?.commissioner || (sport === 'football' ? 'Roger Goodell' : sport === 'basketball' ? 'Adam Silver' : 'League Commissioner'),
      owner: teamSpecific?.owner || 'Team Owner',
      historicalFacts: teamSpecific?.historicalFacts || {
        championships: { count: 0, years: [] },
        playoffAppearances: 0,
        divisionTitles: 0
      },
      legendaryPlayers: teamSpecific?.legendaryPlayers || [],
      legendaryCoaches: teamSpecific?.legendaryCoaches || [],
      positions: teamSpecific?.positions || {
        offense: ['QB - Quarterback', 'RB - Running Back', 'WR - Wide Receiver'],
        defense: ['LB - Linebacker', 'CB - Cornerback', 'S - Safety'],
        specialTeams: ['K - Kicker', 'P - Punter']
      }
    },
    
    current: {
      // Use ESPN API data when available, fall back to team-specific data
      record: espnTeam?.enhancedData?.record?.displayValue || 
              (teamSpecific?.currentRecord ? 
                `${teamSpecific.currentRecord.wins}-${teamSpecific.currentRecord.losses}${teamSpecific.currentRecord.ties ? `-${teamSpecific.currentRecord.ties}` : ''}` :
                "Season in Progress"),
      standing: espnTeam?.enhancedData?.standingSummary || 
               `${teamInfo?.conference || "Conference"} ${teamInfo?.division ? `• ${teamInfo.division} Division` : ""}`,
      divisionRank: teamSpecific?.currentRecord?.divisionRank || "TBD",
      
      // Enhanced with ESPN API data
      lastGame: teamSpecific?.currentRecord?.lastGame || {
        opponent: "Recent Opponent",
        score: "Check ESPN",
        result: 'L' as const,
        location: 'home' as const,
        highlights: ["Game details available on ESPN"]
      },
      nextGame: espnTeam?.enhancedData?.nextEvent?.[0] ? {
        opponent: espnTeam.enhancedData.nextEvent[0].name || "Next Opponent",
        date: espnTeam.enhancedData.nextEvent[0].date || "TBD",
        location: 'home' as const,
        concerns: enhancedBriefing?.currentPerformance?.slice(0, 2) || ["Monitor team health"],
        leverage: enhancedBriefing?.keyInsights?.slice(0, 2) || ["Preparation key"]
      } : (teamSpecific?.currentRecord?.nextGame || {
        opponent: "Next Opponent", 
        date: "TBD",
        location: 'home' as const,
        concerns: ["Monitor team health"],
        leverage: ["Home field advantage"]
      }),
      
      // Enhanced player data with ESPN integration
      keyPlayers: espnTeam?.enhancedData
        ? ((espnTeam.enhancedData.roster?.length ?? 0) > 0
            ? espnTeam.enhancedData.roster.map((player: any) => ({
                name: player.name,
                position: player.position,
                number: player.number,
                stats: player.stats || 'Active Player',
                highlights: BriefingDataService.generatePlayerHighlights(player, espnTeam),
                careerUpdates: player.careerUpdates || [],
                espnId: player.espnId,
                headshot: player.headshot,
              }))
            : [
                {
                  name: "Roster unavailable",
                  position: "—",
                  number: "",
                  stats: "Check ESPN roster",
                  highlights: ["Live roster temporarily unavailable"],
                  careerUpdates: []
                }
              ])
        : (teamSpecific?.currentRoster?.map(player => ({
              ...player,
              highlights: enhancedBriefing
                ? BriefingDataService.generatePlayerHighlights(player, espnTeam)
                : player.highlights
            })) || [
              { 
                name: "Active Roster", 
                position: "Players", 
                number: "00",
                stats: "Season Stats",
                highlights: ["Check ESPN for latest"],
                careerUpdates: ["Season in progress"]
              }
            ]),
      injuries: [],
      espnLinks: teamCore?.links || [],
      divisionRivals: teamSpecific?.divisionRivals || [],
      coaches: espnTeam?.enhancedData?.coaches || []
    },
    
    conversation: {
      // Use AI-generated content based on ESPN data
      talkingPoints: enhancedBriefing?.conversationStarters || 
                    teamSpecific?.conversationStarters || [
                      `Current ${teamName} season performance`,
                      `Key players and standout performances`,
                      `${teamLeague} standings and playoff outlook`
                    ],
      recentNews: [
        "Latest team updates from ESPN",
        "Recent game highlights and analysis", 
        "Upcoming matchups and schedule"
      ],
      smartQuestions: enhancedBriefing?.smartQuestions || 
                     teamSpecific?.smartQuestions || [
                       `What's your take on ${teamName}'s season so far?`,
                       `Who do you think is their most valuable player?`,
                       `How do you see them performing in upcoming games?`
                     ],
      avoidTopics: teamSpecific?.avoidTopics || [
        "Avoid controversial trade rumors without facts",
        "Don't speculate about injuries or personal issues"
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
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commissioner:</span>
                    <span className="font-medium">{briefingData.basics.commissioner}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Crown className="h-5 w-5 text-professional-teal" />
                  Team Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Owner:</span>
                    <span className="font-medium">{briefingData.basics.owner}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium">{briefingData.basics.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Championships:</span>
                    <Badge variant="secondary" className="font-bold">
                      {briefingData.basics.historicalFacts.championships.count}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Historical Facts Section */}
            {briefingData.basics.historicalFacts.championships.count > 0 && (
              <Card className="bg-success/10 border-success/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Award className="h-5 w-5 text-success" />
                    Championship History
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-medium">Championship Years:</span>
                    {briefingData.basics.historicalFacts.championships.years.map((year) => (
                      <Badge key={year} variant="outline" className="text-xs border-success text-success">
                        {year}
                      </Badge>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Playoff Appearances:</span>
                      <span className="font-medium ml-2">{briefingData.basics.historicalFacts.playoffAppearances}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Division Titles:</span>
                      <span className="font-medium ml-2">{briefingData.basics.historicalFacts.divisionTitles}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Legendary Players & Coaches */}
            {briefingData.basics.legendaryPlayers.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Users className="h-4 w-4 text-sports-orange" />
                    Legendary Players
                  </h4>
                  <div className="space-y-2">
                    {briefingData.basics.legendaryPlayers.slice(0, 5).map((player, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                        <div>
                          <span className="font-medium text-sm">{player.name}</span>
                          <p className="text-xs text-muted-foreground">{player.position}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">{player.years}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {briefingData.basics.legendaryCoaches.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Target className="h-4 w-4 text-sports-orange" />
                      Legendary Coaches
                    </h4>
                    <div className="space-y-2">
                      {briefingData.basics.legendaryCoaches.map((coach, idx) => (
                        <div key={idx} className="p-2 bg-muted/30 rounded">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">{coach.name}</span>
                            <span className="text-xs text-muted-foreground">{coach.years}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{coach.achievements}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Enhanced Rules Explainer */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Target className="h-5 w-5 text-professional-teal" />
                How to Follow {briefingData.basics.sport.charAt(0).toUpperCase() + briefingData.basics.sport.slice(1)}
              </h3>
              <RulesExplainer sport={briefingData.basics.sport} />
            </div>

            {/* Player Positions */}
            {briefingData.basics.positions && (
              <div className="space-y-4">
                <Collapsible open={positionsOpen} onOpenChange={setPositionsOpen}>
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" className="w-full justify-between">
                      <span className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        All Player Positions & Roles
                      </span>
                      {positionsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-4 mt-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm flex items-center gap-2">
                          <Zap className="h-4 w-4 text-sports-orange" />
                          Offense
                        </h4>
                        <div className="space-y-1">
                          {briefingData.basics.positions.offense.map((pos, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs mr-1 mb-1 block w-full text-left">
                              {pos}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm flex items-center gap-2">
                          <Shield className="h-4 w-4 text-professional-teal" />
                          Defense
                        </h4>
                        <div className="space-y-1">
                          {briefingData.basics.positions.defense.map((pos, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs mr-1 mb-1 block w-full text-left">
                              {pos}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm flex items-center gap-2">
                          <Star className="h-4 w-4 text-warning" />
                          Special Teams
                        </h4>
                        <div className="space-y-1">
                          {briefingData.basics.positions.specialTeams.map((pos, idx) => (
                            <Badge key={idx} variant="destructive" className="text-xs mr-1 mb-1 block w-full text-left opacity-80">
                              {pos}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            )}
          </TabsContent>

          <TabsContent value="current" className="mt-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-sports-orange" />
                  Season Performance
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted/70 transition-colors"
                       onClick={() => window.open(`https://espn.com/${sport}/schedule`, "_blank")}>
                    <span>Current Record</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-bold">
                        {briefingData.current.record}
                      </Badge>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>Division Rank</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-auto p-0 text-sm font-medium hover:text-primary"
                      onClick={() => window.open(`https://espn.com/${sport}/standings`, "_blank")}
                    >
                      #{briefingData.current.divisionRank}
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                  
                  {/* Last Game Card */}
                  <Collapsible open={lastGameOpen} onOpenChange={setLastGameOpen}>
                    <CollapsibleTrigger asChild>
                      <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted/70 transition-colors">
                        <span className="flex items-center gap-2">
                          Last Game
                          {briefingData.current.lastGame.location === 'home' ? 
                            <Home className="h-4 w-4 text-professional-teal" /> : 
                            <Plane className="h-4 w-4 text-sports-orange" />
                          }
                        </span>
                        <div className="flex items-center gap-2">
                          <Badge variant={briefingData.current.lastGame.result === 'W' ? 'default' : 'destructive'} className="text-xs">
                            {briefingData.current.lastGame.result} {briefingData.current.lastGame.score}
                          </Badge>
                          {lastGameOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </div>
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-2 p-3 bg-muted/20 rounded-lg border border-muted">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">vs {briefingData.current.lastGame.opponent}</span>
                          <Badge variant="outline" className="text-xs">
                            {briefingData.current.lastGame.location === 'home' ? 'Home' : 'Away'}
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-professional-teal">Game Highlights:</p>
                          {briefingData.current.lastGame.highlights.map((highlight, idx) => (
                            <p key={idx} className="text-xs text-muted-foreground">• {highlight}</p>
                          ))}
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {/* Next Game Card */}
                  <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="flex items-center gap-2 font-medium">
                        Next Game
                        {briefingData.current.nextGame.location === 'home' ? 
                          <Home className="h-4 w-4 text-professional-teal" /> : 
                          <Plane className="h-4 w-4 text-sports-orange" />
                        }
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {briefingData.current.nextGame.date}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">vs {briefingData.current.nextGame.opponent}</span>
                        <Badge variant="outline" className="text-xs">
                          {briefingData.current.nextGame.location === 'home' ? 'Home' : 'Away'}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-warning flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3" />
                            Concerns:
                          </p>
                          {briefingData.current.nextGame.concerns.map((concern, idx) => (
                            <p key={idx} className="text-xs text-muted-foreground">• {concern}</p>
                          ))}
                        </div>
                        
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-success flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            Leverage:
                          </p>
                          {briefingData.current.nextGame.leverage.map((lev, idx) => (
                            <p key={idx} className="text-xs text-muted-foreground">• {lev}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Division Rivals */}
                {briefingData.current.divisionRivals.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Division Rivals</h4>
                    <div className="flex gap-2 flex-wrap">
                      {briefingData.current.divisionRivals.map((rival) => (
                        <Badge key={rival} variant="outline" className="text-xs">
                          {rival}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Users className="h-5 w-5 text-sports-orange" />
                  Key Players & Coaching
                </h3>
                <div className="space-y-2">
                  {briefingData.current.keyPlayers.slice(0, 3).map((player, index) => (
                    <PlayerCard key={index} player={player} />
                  ))}
                </div>
                
                {briefingData.current.keyPlayers.length > 3 && (
                  <Button variant="outline" size="sm" className="w-full">
                    View Full Roster ({briefingData.current.keyPlayers.length - 3} more)
                  </Button>
                )}

                {(briefingData.current as any).coaches && (briefingData.current as any).coaches.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Coaching Staff</h4>
                    <div className="space-y-2">
                      {(briefingData.current as any).coaches
                        .slice()
                        .sort((a: any, b: any) => (b.isHeadCoach ? 1 : 0) - (a.isHeadCoach ? 1 : 0))
                        .slice(0, 3)
                        .map((coach: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                            <span className="text-sm font-medium">{coach.name}</span>
                            <Badge variant="outline" className="text-xs">{coach.role}</Badge>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Resources Section */}
            <ResourceLinks teamName={briefingData.title} sport={briefingData.basics.sport} />

            {/* ESPN Links */}
            {briefingData.current.espnLinks.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <ExternalLink className="h-4 w-4 text-professional-teal" />
                    Official ESPN Resources
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-2">
                  {briefingData.current.espnLinks.slice(0, 4).map((link: any, index: number) => (
                    <Button
                      key={index}
                      size="sm"
                      variant="ghost"
                      className="h-8 text-xs justify-start"
                      onClick={() => window.open(link.href, "_blank")}
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      {link.shortText}
                    </Button>
                  ))}
                </CardContent>
              </Card>
            )}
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