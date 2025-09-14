import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";

// ESPN API endpoints (many are publicly accessible)
const ESPN_BASE_URL = "https://site.api.espn.com/apis/site/v2/sports";

// Sports API service
export class SportsAPIService {
  // Get NHL teams and standings
  static async getNHLData() {
    try {
      const response = await fetch(`${ESPN_BASE_URL}/hockey/nhl/teams`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching NHL data:", error);
      throw error;
    }
  }
  // Get NFL teams and standings
  static async getNFLData() {
    try {
      const response = await fetch(`${ESPN_BASE_URL}/football/nfl/teams`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching NFL data:", error);
      throw error;
    }
  }

  // Get NBA teams and standings  
  static async getNBAData() {
    try {
      const response = await fetch(`${ESPN_BASE_URL}/basketball/nba/teams`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching NBA data:", error);
      throw error;
    }
  }

  // Get MLB teams and standings
  static async getMLBData() {
    try {
      const response = await fetch(`${ESPN_BASE_URL}/baseball/mlb/teams`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching MLB data:", error);
      throw error;
    }
  }

  // Get college football data
  static async getCollegeFootballData() {
    try {
      const response = await fetch(`${ESPN_BASE_URL}/football/college-football/teams`);
      return await response.json();
    } catch (error) {
      console.error("Error fetching college football data:", error);
      throw error;
    }
  }

  // Enhanced search for specific team with detailed data
  static async searchTeam(teamName: string, sport: string) {
    try {
      // Normalize sport/league slugs
      const s = sport.toLowerCase();
      const sportSlug = ['nfl', 'football'].includes(s)
        ? 'football'
        : ['nba', 'basketball'].includes(s)
        ? 'basketball'
        : ['mlb', 'baseball'].includes(s)
        ? 'baseball'
        : ['nhl', 'hockey'].includes(s)
        ? 'hockey'
        : 'football';
      const leagueSlug = sportSlug === 'football'
        ? 'nfl'
        : sportSlug === 'basketball'
        ? 'nba'
        : sportSlug === 'baseball'
        ? 'mlb'
        : 'nhl';

      const endpoint = `${ESPN_BASE_URL}/${sportSlug}/${leagueSlug}/teams`;

      const response = await fetch(endpoint);
      const data = await response.json();

      if (data.sports && data.sports[0] && data.sports[0].leagues) {
        const teams = data.sports[0].leagues[0].teams;
        const foundTeams = teams.filter((team: any) =>
          team.team.displayName.toLowerCase().includes(teamName.toLowerCase()) ||
          team.team.name.toLowerCase().includes(teamName.toLowerCase()) ||
          team.team.location.toLowerCase().includes(teamName.toLowerCase())
        );

        const enhancedTeams = await Promise.all(
          foundTeams.map(async (teamObj: any) => {
            const teamId = teamObj.team.id;
            try {
              // Core ESPN endpoints for rich data
              const teamDetailUrl = `${endpoint}/${teamId}?enable=roster,record,leaders,coaches`;
              // Prefer the public "common v3" roster endpoint which returns current-season athletes
              const commonRosterUrl = `https://site.api.espn.com/apis/common/v3/sports/${sportSlug}/${leagueSlug}/teams/${teamId}/roster`;
              const coachesUrl = `https://sports.core.api.espn.com/v2/sports/${sportSlug}/leagues/${leagueSlug}/teams/${teamId}/coaches?limit=20`;

              // Fetch in parallel
              const [recordRes, rosterListRes, coachesListRes] = await Promise.all([
                fetch(teamDetailUrl),
                fetch(commonRosterUrl).catch(() => null),
                fetch(coachesUrl).catch(() => null),
              ]);

              const recordData = await recordRes.json();

              // Build roster (prefer direct data from common v3; fallback to $ref lookups)
              let roster: any[] = [];
              try {
                const rosterList = await rosterListRes?.json();

                // Normalize athletes array across possible response shapes
                const grouped = Array.isArray(rosterList?.athletes)
                  ? rosterList.athletes.flatMap((grp: any) =>
                      Array.isArray(grp?.items) ? grp.items : (Array.isArray(grp?.athletes) ? grp.athletes : [])
                    )
                  : [];
                const athletesItems = Array.isArray(rosterList?.athletes?.items)
                  ? rosterList.athletes.items
                  : [];
                const flatItems = Array.isArray(rosterList?.items) ? rosterList.items : [];

                const rawAthletes: any[] = grouped.length ? grouped : (athletesItems.length ? athletesItems : flatItems);

                const hasDirectData = rawAthletes.some((a: any) => a?.fullName || a?.displayName);

                if (hasDirectData) {
                  roster = rawAthletes.slice(0, 25).map((ath: any) => ({
                    id: ath.id,
                    name: ath.fullName || ath.displayName,
                    position: ath.position?.abbreviation || ath.position?.name || ath.position || 'Player',
                    number: ath.jersey || ath.uniform || '',
                    stats: ath.seasonSummary || 'Active Player',
                    highlights: [
                      `Current ${leagueSlug.toUpperCase()} ${ath.position?.name || ath.position?.abbreviation || 'player'}`,
                      ath.experience?.displayValue ? `${ath.experience.displayValue} experience` : 'Rostered this season',
                    ].filter(Boolean),
                    careerUpdates: [],
                    espnId: String(ath.id || ''),
                    headshot: ath.headshot?.href || ath.image?.href || `https://a.espncdn.com/i/headshots/${leagueSlug}/players/full/${ath.id}.png`,
                  }));
                } else {
                  // Fallback: fetch athlete details from provided refs
                  const detailFetches = rawAthletes.slice(0, 25).map((item: any) =>
                    fetch(item.$ref || item.href || item.athlete?.$ref).then(r => r.json()).catch(() => null)
                  );
                  const athleteDetails = await Promise.all(detailFetches);
                  roster = athleteDetails
                    .filter(Boolean)
                    .map((ath: any) => ({
                      id: ath.id,
                      name: ath.fullName || ath.displayName,
                      position: ath.position?.abbreviation || ath.position?.name || 'Player',
                      number: ath.jersey || '',
                      stats: ath.seasonSummary || 'Active Player',
                      highlights: [
                        `Current ${leagueSlug.toUpperCase()} ${ath.position?.name || 'player'}`,
                        ath.experience?.displayValue ? `${ath.experience.displayValue} experience` : 'Rostered this season',
                      ].filter(Boolean),
                      careerUpdates: [],
                      espnId: String(ath.id),
                      headshot: ath.headshot?.href || `https://a.espncdn.com/i/headshots/${leagueSlug}/players/full/${ath.id}.png`,
                    }));
                }

                // If roster is still empty, attempt to extract from team detail (enable=roster)
                if (!roster.length && recordData) {
                  try {
                    const t = recordData?.team || recordData;
                    const detailCandidates: any[] = [];
                    if (Array.isArray(t?.athletes)) detailCandidates.push(...t.athletes);
                    if (Array.isArray(t?.roster?.entries)) detailCandidates.push(...t.roster.entries.map((e: any) => e.player || e.athlete || e));
                    if (Array.isArray(t?.roster?.athletes)) detailCandidates.push(...t.roster.athletes);
                    if (Array.isArray(recordData?.athletes)) detailCandidates.push(...recordData.athletes);

                    if (detailCandidates.length) {
                      roster = detailCandidates.slice(0, 25).map((ath: any) => ({
                        id: ath.id,
                        name: ath.fullName || ath.displayName || ath.name,
                        position: ath.position?.abbreviation || ath.position?.name || ath.position || ath.primaryPosition || 'Player',
                        number: ath.jersey || ath.uniform || '',
                        stats: ath.seasonSummary || 'Active Player',
                        highlights: [
                          `Current ${leagueSlug.toUpperCase()} ${ath.position?.name || ath.position?.abbreviation || 'player'}`,
                          ath.experience?.displayValue ? `${ath.experience.displayValue} experience` : 'Rostered this season',
                        ].filter(Boolean),
                        careerUpdates: [],
                        espnId: String(ath.id || ''),
                        headshot: ath.headshot?.href || ath.image?.href || `https://a.espncdn.com/i/headshots/${leagueSlug}/players/full/${ath.id}.png`,
                      }));
                    }
                  } catch {}
                }

                console.info(`[SportsAPIService] Roster loaded for team ${teamId}: ${roster.length} athletes`);
              } catch {}

              // Build coaches
              let coaches: any[] = [];
              try {
                const coachesList = await coachesListRes?.json();
                const coachItems: any[] = coachesList?.items || [];
                const coachDetailsFetches = coachItems.slice(0, 6).map((item: any) =>
                  fetch(item.$ref || item.href).then(r => r.json()).catch(() => null)
                );
                const coachDetails = await Promise.all(coachDetailsFetches);
                coaches = coachDetails
                  .filter(Boolean)
                  .map((c: any) => ({
                    id: c.id,
                    name: c.fullName || c.displayName,
                    role: c.type?.text || c.job?.title || c.type?.name || 'Coach',
                    isHeadCoach: /head/i.test((c.type?.text || c.job?.title || '').toString()),
                  }));
              } catch {}

              return {
                ...teamObj,
                enhancedData: {
                  record: recordData.team?.record,
                  nextEvent: recordData.team?.nextEvent,
                  standingSummary: recordData.team?.standingSummary,
                  leaders: recordData.team?.leaders,
                  roster,
                  coaches,
                },
              };
            } catch (error) {
              console.log(`Could not enhance data for team ${teamObj.team.displayName}`);
              return teamObj;
            }
          })
        );

        return enhancedTeams;
      }

      return [];
    } catch (error) {
      console.error("Error searching team:", error);
      throw error;
    }
  }

  // Get team statistics and performance data
  static async getTeamStats(sport: string, teamId: string) {
    try {
      let endpoint = "";
      switch (sport.toLowerCase()) {
        case "football":
        case "nfl":
          endpoint = `${ESPN_BASE_URL}/football/nfl/teams/${teamId}`;
          break;
        case "basketball":
        case "nba":
          endpoint = `${ESPN_BASE_URL}/basketball/nba/teams/${teamId}`;
          break;
        case "baseball":
        case "mlb":
          endpoint = `${ESPN_BASE_URL}/baseball/mlb/teams/${teamId}`;
          break;
        case "hockey":
        case "nhl":
          endpoint = `${ESPN_BASE_URL}/hockey/nhl/teams/${teamId}`;
          break;
        default:
          endpoint = `${ESPN_BASE_URL}/football/nfl/teams/${teamId}`;
      }
      
      const response = await fetch(endpoint);
      return await response.json();
    } catch (error) {
      console.error("Error fetching team stats:", error);
      throw error;
    }
  }
}

// Hook for managing sports data
export function useSportsData() {
  console.log("useSportsData hook initialized");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTeamData = async (teamName: string, sport: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const teams = await SportsAPIService.searchTeam(teamName, sport);
      return teams;
    } catch (err) {
      const errorMessage = "Failed to fetch sports data. Using demo data instead.";
      setError(errorMessage);
      toast({
        title: "API Error",
        description: errorMessage,
        variant: "destructive",
      });
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchLeagueData = async (sport: string) => {
    setLoading(true);
    setError(null);
    
    try {
      let data;
      switch (sport.toLowerCase()) {
        case "nfl":
          data = await SportsAPIService.getNFLData();
          break;
        case "nba":
          data = await SportsAPIService.getNBAData();
          break;
        case "mlb":
          data = await SportsAPIService.getMLBData();
          break;
        case "nhl":
        case "hockey":
          data = await SportsAPIService.getNHLData();
          break;
        case "college-football":
          data = await SportsAPIService.getCollegeFootballData();
          break;
        default:
          throw new Error("Unsupported sport");
      }
      return data;
    } catch (err) {
      const errorMessage = "Failed to fetch league data. Using demo data instead.";
      setError(errorMessage);
      toast({
        title: "API Error", 
        description: errorMessage,
        variant: "destructive",
      });
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    fetchTeamData,
    fetchLeagueData,
  };
}