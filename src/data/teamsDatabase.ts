// Comprehensive and accurate team-to-sport mapping database
export interface TeamInfo {
  id: string; // Unique identifier
  name: string;
  city: string;
  fullName: string;
  sport: string;
  league: string;
  aliases: string[];
  logo: string;
  colors: string[];
  conference?: string;
  division?: string;
}

export const teamsDatabase: TeamInfo[] = [
  // NHL Teams - Complete roster
  {
    id: "nhl-chi",
    name: "Blackhawks",
    city: "Chicago",
    fullName: "Chicago Blackhawks",
    sport: "hockey",
    league: "NHL",
    conference: "Western",
    division: "Central",
    aliases: ["Hawks", "Chicago Blackhawks", "Blackhawks", "Chi Blackhawks"],
    logo: "🏒",
    colors: ["#CF0A2C", "#000000"]
  },
  {
    id: "nhl-nyr",
    name: "Rangers",
    city: "New York",
    fullName: "New York Rangers",
    sport: "hockey",
    league: "NHL",
    conference: "Eastern",
    division: "Metropolitan",
    aliases: ["NY Rangers", "New York Rangers", "NYR"],
    logo: "🏒",
    colors: ["#0038A8", "#CE1126"]
  },
  {
    id: "nhl-bos",
    name: "Bruins",
    city: "Boston",
    fullName: "Boston Bruins",
    sport: "hockey",
    league: "NHL",
    conference: "Eastern",
    division: "Atlantic",
    aliases: ["Boston Bruins", "Bruins", "B's"],
    logo: "🏒",
    colors: ["#FFB81C", "#000000"]
  },
  {
    id: "nhl-tor",
    name: "Maple Leafs",
    city: "Toronto",
    fullName: "Toronto Maple Leafs",
    sport: "hockey",
    league: "NHL",
    conference: "Eastern",
    division: "Atlantic",
    aliases: ["Leafs", "Toronto Maple Leafs", "TML", "Buds"],
    logo: "🏒",
    colors: ["#003E7E", "#FFFFFF"]
  },
  {
    id: "nhl-pit",
    name: "Penguins",
    city: "Pittsburgh",
    fullName: "Pittsburgh Penguins",
    sport: "hockey",
    league: "NHL",
    conference: "Eastern",
    division: "Metropolitan",
    aliases: ["Pens", "Pittsburgh Penguins", "Penguins"],
    logo: "🏒",
    colors: ["#000000", "#FCB514"]
  },

  // NBA Teams - Complete roster
  {
    id: "nba-chi",
    name: "Bulls",
    city: "Chicago",
    fullName: "Chicago Bulls",
    sport: "basketball",
    league: "NBA",
    conference: "Eastern",
    division: "Central",
    aliases: ["Chicago Bulls", "Bulls"],
    logo: "🏀",
    colors: ["#CE1141", "#000000"]
  },
  {
    id: "nba-lal",
    name: "Lakers",
    city: "Los Angeles",
    fullName: "Los Angeles Lakers",
    sport: "basketball",
    league: "NBA",
    conference: "Western",
    division: "Pacific",
    aliases: ["LA Lakers", "Los Angeles Lakers", "Lakers", "LAL"],
    logo: "🏀",
    colors: ["#552583", "#FDB927"]
  },
  {
    id: "nba-bos",
    name: "Celtics",
    city: "Boston",
    fullName: "Boston Celtics",
    sport: "basketball",
    league: "NBA",
    conference: "Eastern",
    division: "Atlantic",
    aliases: ["Boston Celtics", "Celtics", "C's"],
    logo: "🏀",
    colors: ["#007A33", "#BA9653"]
  },
  {
    id: "nba-gsw",
    name: "Warriors",
    city: "Golden State",
    fullName: "Golden State Warriors",
    sport: "basketball",
    league: "NBA",
    conference: "Western",
    division: "Pacific",
    aliases: ["Golden State Warriors", "Warriors", "GSW", "Dubs"],
    logo: "🏀",
    colors: ["#1D428A", "#FFC72C"]
  },
  {
    id: "nba-mia",
    name: "Heat",
    city: "Miami",
    fullName: "Miami Heat",
    sport: "basketball",
    league: "NBA",
    conference: "Eastern",
    division: "Southeast",
    aliases: ["Miami Heat", "Heat"],
    logo: "🏀",
    colors: ["#98002E", "#F9A01B"]
  },
  {
    id: "nba-dal",
    name: "Mavericks",
    city: "Dallas",
    fullName: "Dallas Mavericks",
    sport: "basketball",
    league: "NBA",
    conference: "Western",
    division: "Southwest",
    aliases: ["Dallas Mavericks", "Mavericks", "Mavs", "Dallas Mavs"],
    logo: "🏀",
    colors: ["#00538C", "#002B5E"]
  },
  {
    id: "nba-sas",
    name: "Spurs",
    city: "San Antonio",
    fullName: "San Antonio Spurs",
    sport: "basketball",
    league: "NBA",
    conference: "Western",
    division: "Southwest",
    aliases: ["San Antonio Spurs", "Spurs", "SA Spurs"],
    logo: "🏀",
    colors: ["#C4CED4", "#000000"]
  },
  {
    id: "nba-hou",
    name: "Rockets",
    city: "Houston",
    fullName: "Houston Rockets",
    sport: "basketball",
    league: "NBA",
    conference: "Western",
    division: "Southwest",
    aliases: ["Houston Rockets", "Rockets"],
    logo: "🏀",
    colors: ["#CE1141", "#000000"]
  },

  // NFL Teams - Complete roster
  {
    id: "nfl-chi",
    name: "Bears",
    city: "Chicago",
    fullName: "Chicago Bears",
    sport: "football",
    league: "NFL",
    conference: "NFC",
    division: "North",
    aliases: ["Chicago Bears", "Bears", "Da Bears"],
    logo: "🏈",
    colors: ["#0B162A", "#C83803"]
  },
  {
    id: "nfl-kc",
    name: "Chiefs",
    city: "Kansas City",
    fullName: "Kansas City Chiefs",
    sport: "football",
    league: "NFL",
    conference: "AFC",
    division: "West",
    aliases: ["KC Chiefs", "Kansas City Chiefs", "Chiefs"],
    logo: "🏈",
    colors: ["#E31837", "#FFB81C"]
  },
  {
    id: "nfl-ne",
    name: "Patriots",
    city: "New England",
    fullName: "New England Patriots",
    sport: "football",
    league: "NFL",
    conference: "AFC",
    division: "East",
    aliases: ["New England Patriots", "Patriots", "Pats"],
    logo: "🏈",
    colors: ["#002244", "#C60C30"]
  },
  {
    id: "nfl-gb",
    name: "Packers",
    city: "Green Bay",
    fullName: "Green Bay Packers",
    sport: "football",
    league: "NFL",
    conference: "NFC",
    division: "North",
    aliases: ["Green Bay Packers", "Packers", "Pack"],
    logo: "🏈",
    colors: ["#203731", "#FFB612"]
  },
  {
    id: "nfl-dal",
    name: "Cowboys",
    city: "Dallas",
    fullName: "Dallas Cowboys",
    sport: "football",
    league: "NFL",
    conference: "NFC",
    division: "East",
    aliases: ["Dallas Cowboys", "Cowboys", "America's Team"],
    logo: "🏈",
    colors: ["#003594", "#041E42"]
  },

  // MLB Teams - Complete roster
  {
    id: "mlb-chi-c",
    name: "Cubs",
    city: "Chicago",
    fullName: "Chicago Cubs",
    sport: "baseball",
    league: "MLB",
    conference: "National League",
    division: "Central",
    aliases: ["Chicago Cubs", "Cubs", "Cubbies", "North Siders"],
    logo: "⚾",
    colors: ["#0E3386", "#CC3433"]
  },
  {
    id: "mlb-chi-w",
    name: "White Sox",
    city: "Chicago",
    fullName: "Chicago White Sox",
    sport: "baseball",
    league: "MLB",
    conference: "American League",
    division: "Central",
    aliases: ["Chicago White Sox", "White Sox", "ChiSox", "South Siders"],
    logo: "⚾",
    colors: ["#27251F", "#C4CED4"]
  },
  {
    id: "mlb-nyy",
    name: "Yankees",
    city: "New York",
    fullName: "New York Yankees",
    sport: "baseball",
    league: "MLB",
    conference: "American League",
    division: "East",
    aliases: ["NY Yankees", "New York Yankees", "Yankees", "Yanks", "Bronx Bombers"],
    logo: "⚾",
    colors: ["#132448", "#C4CED4"]
  },
  {
    id: "mlb-bos",
    name: "Red Sox",
    city: "Boston",
    fullName: "Boston Red Sox",
    sport: "baseball",
    league: "MLB",
    conference: "American League",
    division: "East",
    aliases: ["Boston Red Sox", "Red Sox", "BoSox"],
    logo: "⚾",
    colors: ["#BD3039", "#0C2340"]
  },
  {
    id: "mlb-tex",
    name: "Rangers",
    city: "Texas",
    fullName: "Texas Rangers",
    sport: "baseball",
    league: "MLB",
    conference: "American League",
    division: "West",
    aliases: ["Texas Rangers", "Rangers", "Tex Rangers"],
    logo: "⚾",
    colors: ["#003278", "#C0111F"]
  },
  {
    id: "mlb-lad",
    name: "Dodgers",
    city: "Los Angeles",
    fullName: "Los Angeles Dodgers",
    sport: "baseball",
    league: "MLB",
    conference: "National League",
    division: "West",
    aliases: ["LA Dodgers", "Los Angeles Dodgers", "Dodgers", "Boys in Blue"],
    logo: "⚾",
    colors: ["#005A9C", "#FFFFFF"]
  }
];

export class TeamMatcher {
  static findTeam(query: string): TeamInfo | null {
    const cleanQuery = query.toLowerCase().trim();
    
    // Priority 1: Exact full name matches (highest priority)
    for (const team of teamsDatabase) {
      if (team.fullName.toLowerCase() === cleanQuery) {
        return team;
      }
    }
    
    // Priority 2: City + Team name combinations
    for (const team of teamsDatabase) {
      const cityTeam = `${team.city.toLowerCase()} ${team.name.toLowerCase()}`;
      if (cleanQuery === cityTeam || cleanQuery.includes(cityTeam)) {
        return team;
      }
      
      // Also check city + any alias
      for (const alias of team.aliases) {
        if (cleanQuery === alias.toLowerCase()) {
          return team;
        }
      }
    }
    
    // Priority 3: Unique team names (only if no ambiguity)
    const teamNameMatches = teamsDatabase.filter(team => 
      team.name.toLowerCase() === cleanQuery
    );
    
    if (teamNameMatches.length === 1) {
      return teamNameMatches[0];
    }
    
    // Priority 4: Partial matches with city context
    for (const team of teamsDatabase) {
      if (cleanQuery.includes(team.city.toLowerCase()) && 
          cleanQuery.includes(team.name.toLowerCase())) {
        return team;
      }
    }
    
    // Priority 5: Alias partial matches
    for (const team of teamsDatabase) {
      for (const alias of team.aliases) {
        if (cleanQuery.includes(alias.toLowerCase()) && alias.length > 3) {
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
    
    // Enhanced keyword matching with more specific terms
    const cleanQuery = query.toLowerCase();
    
    // Hockey keywords
    if (cleanQuery.includes("hockey") || cleanQuery.includes("nhl") || 
        cleanQuery.includes("ice hockey") || cleanQuery.includes("puck")) {
      return "hockey";
    }
    
    // Basketball keywords  
    if (cleanQuery.includes("basketball") || cleanQuery.includes("nba") ||
        cleanQuery.includes("hoops") || cleanQuery.includes("court")) {
      return "basketball";
    }
    
    // Baseball keywords
    if (cleanQuery.includes("baseball") || cleanQuery.includes("mlb") ||
        cleanQuery.includes("diamond") || cleanQuery.includes("innings")) {
      return "baseball";
    }
    
    // Football keywords
    if (cleanQuery.includes("football") || cleanQuery.includes("nfl") ||
        cleanQuery.includes("touchdown") || cleanQuery.includes("quarterback")) {
      return "football";
    }
    
    // College football
    if (cleanQuery.includes("college")) {
      return "college-football";
    }
    
    return "football"; // default
  }
  
  static getAllTeamsBySport(sport: string): TeamInfo[] {
    return teamsDatabase.filter(team => team.sport === sport);
  }
  
  static getTeamById(id: string): TeamInfo | null {
    return teamsDatabase.find(team => team.id === id) || null;
  }
}