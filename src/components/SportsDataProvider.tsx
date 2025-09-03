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

  // Search for specific team
  static async searchTeam(teamName: string, sport: string) {
    try {
      let endpoint = "";
      switch (sport.toLowerCase()) {
        case "football":
        case "nfl":
          endpoint = `${ESPN_BASE_URL}/football/nfl/teams`;
          break;
        case "basketball":
        case "nba":
          endpoint = `${ESPN_BASE_URL}/basketball/nba/teams`;
          break;
        case "baseball":
        case "mlb":
          endpoint = `${ESPN_BASE_URL}/baseball/mlb/teams`;
          break;
        case "hockey":
        case "nhl":
          endpoint = `${ESPN_BASE_URL}/hockey/nhl/teams`;
          break;
        default:
          endpoint = `${ESPN_BASE_URL}/football/nfl/teams`;
      }
      
      const response = await fetch(endpoint);
      const data = await response.json();
      
      // Filter teams by name
      if (data.sports && data.sports[0] && data.sports[0].leagues) {
        const teams = data.sports[0].leagues[0].teams;
        return teams.filter((team: any) => 
          team.team.displayName.toLowerCase().includes(teamName.toLowerCase()) ||
          team.team.name.toLowerCase().includes(teamName.toLowerCase())
        );
      }
      
      return [];
    } catch (error) {
      console.error("Error searching team:", error);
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