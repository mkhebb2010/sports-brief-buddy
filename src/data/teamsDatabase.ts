// Comprehensive team-to-sport mapping database
export interface TeamInfo {
  name: string;
  city: string;
  fullName: string;
  sport: string;
  league: string;
  aliases: string[];
  logo: string;
  colors: string[];
}

export const teamsDatabase: TeamInfo[] = [
  // NHL Teams
  {
    name: "Blackhawks",
    city: "Chicago",
    fullName: "Chicago Blackhawks",
    sport: "hockey",
    league: "NHL", 
    aliases: ["Hawks", "Chicago Blackhawks", "Blackhawks"],
    logo: "🏒",
    colors: ["#CF0A2C", "#000000"]
  },
  {
    name: "Rangers", 
    city: "New York",
    fullName: "New York Rangers",
    sport: "hockey",
    league: "NHL",
    aliases: ["NY Rangers", "New York Rangers", "Rangers"],
    logo: "🏒",
    colors: ["#0038A8", "#CE1126"]
  },
  {
    name: "Bruins",
    city: "Boston", 
    fullName: "Boston Bruins",
    sport: "hockey",
    league: "NHL",
    aliases: ["Boston Bruins", "Bruins"],
    logo: "🏒", 
    colors: ["#FFB81C", "#000000"]
  },

  // NBA Teams
  {
    name: "Bulls",
    city: "Chicago",
    fullName: "Chicago Bulls", 
    sport: "basketball",
    league: "NBA",
    aliases: ["Chicago Bulls", "Bulls"],
    logo: "🏀",
    colors: ["#CE1141", "#000000"]
  },
  {
    name: "Lakers",
    city: "Los Angeles",
    fullName: "Los Angeles Lakers",
    sport: "basketball", 
    league: "NBA",
    aliases: ["LA Lakers", "Los Angeles Lakers", "Lakers"],
    logo: "🏀",
    colors: ["#552583", "#FDB927"]
  },
  {
    name: "Celtics",
    city: "Boston",
    fullName: "Boston Celtics",
    sport: "basketball",
    league: "NBA", 
    aliases: ["Boston Celtics", "Celtics"],
    logo: "🏀",
    colors: ["#007A33", "#BA9653"]
  },

  // NFL Teams
  {
    name: "Bears",
    city: "Chicago", 
    fullName: "Chicago Bears",
    sport: "football",
    league: "NFL",
    aliases: ["Chicago Bears", "Bears"],
    logo: "🏈",
    colors: ["#0B162A", "#C83803"]
  },
  {
    name: "Chiefs",
    city: "Kansas City",
    fullName: "Kansas City Chiefs",
    sport: "football",
    league: "NFL",
    aliases: ["KC Chiefs", "Kansas City Chiefs", "Chiefs"],
    logo: "🏈", 
    colors: ["#E31837", "#FFB81C"]
  },
  {
    name: "Patriots",
    city: "New England",
    fullName: "New England Patriots", 
    sport: "football",
    league: "NFL",
    aliases: ["New England Patriots", "Patriots", "Pats"],
    logo: "🏈",
    colors: ["#002244", "#C60C30"]
  },

  // MLB Teams  
  {
    name: "Cubs",
    city: "Chicago",
    fullName: "Chicago Cubs",
    sport: "baseball",
    league: "MLB",
    aliases: ["Chicago Cubs", "Cubs", "Cubbies"],
    logo: "⚾",
    colors: ["#0E3386", "#CC3433"]
  },
  {
    name: "Yankees", 
    city: "New York",
    fullName: "New York Yankees",
    sport: "baseball",
    league: "MLB",
    aliases: ["NY Yankees", "New York Yankees", "Yankees", "Yanks"],
    logo: "⚾",
    colors: ["#132448", "#C4CED4"]
  },
  {
    name: "Red Sox",
    city: "Boston",
    fullName: "Boston Red Sox",
    sport: "baseball", 
    league: "MLB",
    aliases: ["Boston Red Sox", "Red Sox", "Sox"],
    logo: "⚾",
    colors: ["#BD3039", "#0C2340"]
  }
];

export class TeamMatcher {
  static findTeam(query: string): TeamInfo | null {
    const cleanQuery = query.toLowerCase().trim();
    
    // First, try exact matches on team names and aliases
    for (const team of teamsDatabase) {
      // Check team name
      if (team.name.toLowerCase() === cleanQuery) {
        return team;
      }
      
      // Check full name
      if (team.fullName.toLowerCase() === cleanQuery) {
        return team;
      }
      
      // Check aliases
      for (const alias of team.aliases) {
        if (alias.toLowerCase() === cleanQuery) {
          return team;
        }
      }
    }
    
    // Then try partial matches
    for (const team of teamsDatabase) {
      // Check if query contains team name
      if (cleanQuery.includes(team.name.toLowerCase())) {
        return team;
      }
      
      // Check if query contains city name
      if (cleanQuery.includes(team.city.toLowerCase()) && 
          cleanQuery.includes(team.name.toLowerCase())) {
        return team;
      }
      
      // Check aliases for partial matches
      for (const alias of team.aliases) {
        if (cleanQuery.includes(alias.toLowerCase())) {
          return team;
        }
      }
    }
    
    return null;
  }
  
  static getSportFromQuery(query: string): string {
    const team = this.findTeam(query);
    if (team) {
      return team.sport;
    }
    
    // Fallback to keyword matching
    const cleanQuery = query.toLowerCase();
    if (cleanQuery.includes("hockey") || cleanQuery.includes("nhl")) return "hockey";
    if (cleanQuery.includes("basketball") || cleanQuery.includes("nba")) return "basketball"; 
    if (cleanQuery.includes("football") || cleanQuery.includes("nfl")) return "football";
    if (cleanQuery.includes("baseball") || cleanQuery.includes("mlb")) return "baseball";
    if (cleanQuery.includes("college")) return "college-football";
    
    return "football"; // default
  }
}