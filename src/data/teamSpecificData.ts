// Team-specific data for enhanced briefing cards
export interface TeamSpecificData {
  teamId: string;
  owner: string;
  commissioner?: string;
  historicalFacts: {
    championships: { count: number; years: number[] };
    playoffAppearances: number;
    divisionTitles: number;
    retiredNumbers?: string[];
  };
  legendaryPlayers: { name: string; position: string; years: string }[];
  legendaryCoaches: { name: string; years: string; achievements: string }[];
  currentRoster: {
    name: string;
    position: string;
    number: string;
    stats: string;
    highlights: string[];
    careerUpdates: string[];
    espnId?: string;
    headshot?: string;
  }[];
  currentRecord: {
    wins: number;
    losses: number;
    ties?: number;
    lastGame: {
      opponent: string;
      score: string;
      result: 'W' | 'L' | 'T';
      location: 'home' | 'away';
      highlights: string[];
    };
    nextGame: {
      opponent: string;
      date: string;
      location: 'home' | 'away';
      concerns: string[];
      leverage: string[];
    };
    divisionRank: number;
  };
  positions: {
    offense: string[];
    defense: string[];
    specialTeams: string[];
  };
  smartQuestions: string[];
  avoidTopics: string[];
  conversationStarters: string[];
  divisionRivals: string[];
}

export const teamSpecificDatabase: Record<string, TeamSpecificData> = {
  'cowboys': {
    teamId: 'cowboys',
    owner: 'Jerry Jones',
    commissioner: 'Roger Goodell',
    historicalFacts: {
      championships: { count: 5, years: [1971, 1977, 1992, 1993, 1995] },
      playoffAppearances: 34,
      divisionTitles: 23,
      retiredNumbers: ['8', '12', '22', '74']
    },
    legendaryPlayers: [
      { name: 'Emmitt Smith', position: 'RB', years: '1990-2002' },
      { name: 'Troy Aikman', position: 'QB', years: '1989-2000' },
      { name: 'Michael Irvin', position: 'WR', years: '1988-1999' },
      { name: 'Tony Dorsett', position: 'RB', years: '1977-1987' },
      { name: 'Roger Staubach', position: 'QB', years: '1969-1979' }
    ],
    legendaryCoaches: [
      { name: 'Tom Landry', years: '1960-1988', achievements: '2 Super Bowl wins, 20 playoff appearances' },
      { name: 'Jimmy Johnson', years: '1989-1993', achievements: '2 Super Bowl wins in 4 years' },
      { name: 'Barry Switzer', years: '1994-1997', achievements: '1 Super Bowl win' }
    ],
    currentRoster: [
      {
        name: 'Dak Prescott',
        position: 'Quarterback',
        number: '4',
        stats: '32.8 comp%, 105.9 passer rating, 2024 season',
        highlights: ['Team captain', 'Franchise QB since 2016', '2x Pro Bowler'],
        careerUpdates: ['Signed $240M extension', 'Leading NFC East contenders'],
        espnId: '2577417',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/2577417.png'
      },
      {
        name: 'Micah Parsons',
        position: 'Linebacker',
        number: '11',
        stats: '14.0 sacks, 64 tackles, 2024 DPOY candidate',
        highlights: ['2021 DROY', 'Pass rush specialist', '3x Pro Bowler'],
        careerUpdates: ['Extension talks ongoing', 'Defensive anchor'],
        espnId: '4240069',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4240069.png'
      },
      {
        name: 'CeeDee Lamb',
        position: 'Wide Receiver',
        number: '88',
        stats: '135 targets, 1,749 yards, 12 TDs receiving',
        highlights: ['All-Pro receiver', 'Jerry Rice Award winner', 'Route runner elite'],
        careerUpdates: ['Signed 4-year $136M extension', 'WR1 for Cowboys'],
        espnId: '4035687',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4035687.png'
      },
      {
        name: 'Trevon Diggs',
        position: 'Cornerback',
        number: '7',
        stats: '5 INTs, 11 PD, shutdown coverage 2024',
        highlights: ['2021 INT leader (11)', 'Pro Bowl CB', 'Ball hawk mentality'],
        careerUpdates: ['Recovered from ACL', 'Lockdown corner'],
        espnId: '4036131'
      }
    ],
    currentRecord: {
      wins: 12,
      losses: 5,
      divisionRank: 2,
      lastGame: {
        opponent: 'Philadelphia Eagles',
        score: '26-17',
        result: 'L',
        location: 'away',
        highlights: ['Struggled in divisional matchup', 'Offensive line injuries showed', 'Defense kept game close early']
      },
      nextGame: {
        opponent: 'Green Bay Packers',
        date: 'Wild Card Weekend',
        location: 'away',
        concerns: ['Road playoff struggles', 'Offensive line health', 'Dak playoff performance'],
        leverage: ['Defense playing elite', 'CeeDee Lamb in prime form', 'Coaching experience']
      }
    },
    positions: {
      offense: ['QB - Quarterback', 'RB - Running Back', 'FB - Fullback', 'WR - Wide Receiver', 'TE - Tight End', 'LT - Left Tackle', 'LG - Left Guard', 'C - Center', 'RG - Right Guard', 'RT - Right Tackle'],
      defense: ['DE - Defensive End', 'DT - Defensive Tackle', 'NT - Nose Tackle', 'LB - Linebacker', 'MLB - Middle Linebacker', 'OLB - Outside Linebacker', 'CB - Cornerback', 'S - Safety', 'FS - Free Safety', 'SS - Strong Safety'],
      specialTeams: ['K - Kicker', 'P - Punter', 'LS - Long Snapper', 'KR - Kick Returner', 'PR - Punt Returner', 'ST - Special Teams']
    },
    smartQuestions: [
      "What's your realistic take on Dak's playoff ceiling with this team?",
      "Can Micah Parsons single-handedly carry this defense to a championship?", 
      "Is Jerry Jones the biggest obstacle to Cowboys success?",
      "How worried are you about the offensive line depth in playoffs?",
      "Will CeeDee Lamb's contract prove worth it if they don't win a Super Bowl?"
    ],
    avoidTopics: [
      "Don't ask whether it was a catch (Dez Bryant 2014)",
      "Avoid mentioning Dak's injury history being 'glass bones'",
      "Don't bring up Tony Romo vs Dak debates",
      "Skip salary cap management criticisms unless current",
      "Don't joke about 'same old Cowboys' without context"
    ],
    conversationStarters: [
      "Cowboys-Eagles rivalry implications for NFC East dominance",
      "Can this defense replicate their 2021 turnover success in playoffs?",
      "Jerry Jones' latest comments about team expectations vs reality",
      "Road playoff game concerns - historically tough for Dallas",
      "Micah Parsons extension negotiations impact on team chemistry"
    ],
    divisionRivals: ['Eagles', 'Giants', 'Commanders']
  },
  
  'eagles': {
    teamId: 'eagles',
    owner: 'Jeffrey Lurie',
    commissioner: 'Roger Goodell',
    historicalFacts: {
      championships: { count: 4, years: [1948, 1949, 1960, 2017] },
      playoffAppearances: 27,
      divisionTitles: 14,
      retiredNumbers: ['5', '15', '20', '40', '44', '60', '70', '92', '99']
    },
    legendaryPlayers: [
      { name: 'Brian Dawkins', position: 'S', years: '1996-2008' },
      { name: 'Reggie White', position: 'DE', years: '1985-1992' },
      { name: 'Donovan McNabb', position: 'QB', years: '1999-2009' },
      { name: 'Chuck Bednarik', position: 'LB/C', years: '1949-1962' }
    ],
    legendaryCoaches: [
      { name: 'Andy Reid', years: '1999-2012', achievements: '5 NFC Championship games' },
      { name: 'Doug Pederson', years: '2016-2020', achievements: '2017 Super Bowl win' }
    ],
    currentRoster: [
      {
        name: 'Jalen Hurts',
        position: 'Quarterback',
        number: '1',
        stats: '3,858 passing yards, 692 rushing yards, 2024',
        highlights: ['Dual-threat QB', 'MVP candidate 2022', 'Super Bowl appearance'],
        careerUpdates: ['Signed massive extension', 'Leader of young team'],
        espnId: '4046653'
      },
      {
        name: 'A.J. Brown',
        position: 'Wide Receiver', 
        number: '11',
        stats: '1,456 receiving yards, 11 TDs, 2024',
        highlights: ['All-Pro receiver', 'Traded from Titans', 'Elite route runner'],
        careerUpdates: ['Chemistry with Hurts improving', 'Contract extension'],
        espnId: '4035004'
      }
    ],
    currentRecord: {
      wins: 11,
      losses: 6,
      divisionRank: 1,
      lastGame: {
        opponent: 'New York Giants',
        score: '33-25',
        result: 'W',
        location: 'home',
        highlights: ['Hurts 3 total TDs', 'Defense forced 2 turnovers', 'Division clinching win']
      },
      nextGame: {
        opponent: 'Tampa Bay Buccaneers',
        date: 'Wild Card Weekend',
        location: 'home',
        concerns: ['Playoff inexperience for some', 'Injury concerns on defense'],
        leverage: ['Home field advantage', 'Hurts playoff experience', 'Strong running game']
      }
    },
    positions: {
      offense: ['QB - Quarterback', 'RB - Running Back', 'FB - Fullback', 'WR - Wide Receiver', 'TE - Tight End', 'LT - Left Tackle', 'LG - Left Guard', 'C - Center', 'RG - Right Guard', 'RT - Right Tackle'],
      defense: ['DE - Defensive End', 'DT - Defensive Tackle', 'NT - Nose Tackle', 'LB - Linebacker', 'MLB - Middle Linebacker', 'OLB - Outside Linebacker', 'CB - Cornerback', 'S - Safety', 'FS - Free Safety', 'SS - Strong Safety'],
      specialTeams: ['K - Kicker', 'P - Punter', 'LS - Long Snapper', 'KR - Kick Returner', 'PR - Punt Returner', 'ST - Special Teams']
    },
    smartQuestions: [
      "Can Jalen Hurts take the next step as a pocket passer?",
      "How sustainable is this Eagles defense for a championship run?",
      "Is the NFC East the toughest division in football right now?",
      "What's the ceiling for this Eagles team with current roster construction?"
    ],
    avoidTopics: [
      "Don't bring up the 'Dream Team' disaster unless relevant",
      "Avoid comparing every QB to Carson Wentz",
      "Don't assume fans hate Dallas more than they love Philly",
      "Skip battery throwing jokes - they're old and tired"
    ],
    conversationStarters: [
      "Eagles-Cowboys rivalry: who's built for longer success?",
      "Jalen Hurts' development into elite QB conversation",
      "Philadelphia's championship window with this core",
      "NFC playoff seeding implications for home field advantage"
    ],
    divisionRivals: ['Cowboys', 'Giants', 'Commanders']
  },
  
  'mavericks': {
    teamId: 'mavericks',
    owner: 'Mark Cuban',
    commissioner: 'Adam Silver',
    historicalFacts: {
      championships: { count: 1, years: [2011] },
      playoffAppearances: 16,
      divisionTitles: 3,
      retiredNumbers: ['12', '15', '22', '24']
    },
    legendaryPlayers: [
      { name: 'Dirk Nowitzki', position: 'PF', years: '1998-2019' },
      { name: 'Jason Kidd', position: 'PG', years: '1994-1996, 2008-2012' },
      { name: 'Steve Nash', position: 'PG', years: '1998-2004' },
      { name: 'Rolando Blackman', position: 'SG', years: '1981-1992' }
    ],
    legendaryCoaches: [
      { name: 'Rick Carlisle', years: '2008-2021', achievements: '2011 NBA Championship' },
      { name: 'Don Nelson', years: '1997-2005', achievements: 'Winningest coach in franchise history' }
    ],
    currentRoster: [
      {
        name: 'Luka Dončić',
        position: 'Point Guard',
        number: '77',
        stats: '28.1 PPG, 8.3 RPG, 8.5 APG, 2024-25',
        highlights: ['6x All-Star', 'Triple-double machine', 'Franchise cornerstone'],
        careerUpdates: ['Supermax through 2028', 'MVP contender annually'],
        espnId: 'luka-doncic/3945274'
      },
      {
        name: 'Kyrie Irving',
        position: 'Point Guard', 
        number: '2',
        stats: '24.3 PPG, 5.1 APG, 4.9 RPG clutch specialist',
        highlights: ['8x All-Star', 'Championship experience', 'Elite finisher'],
        careerUpdates: ['Found stability in Dallas', 'Perfect Luka complement'],
        espnId: 'kyrie-irving/6442'
      }
    ],
    currentRecord: {
      wins: 22,
      losses: 19,
      divisionRank: 4,
      lastGame: {
        opponent: 'Phoenix Suns',
        score: 'W 123-113',
        result: 'W',
        location: 'home',
        highlights: ['Luka 35-point triple-double', 'Kyrie clutch in 4th', 'Defense stepped up late']
      },
      nextGame: {
        opponent: 'Denver Nuggets',
        date: 'Friday 8pm CT',
        location: 'away',
        concerns: ['Altitude in Denver', 'Jokić matchup problems', 'Road record struggles'],
        leverage: ['Luka-Kyrie chemistry peak', 'Improved defensive schemes', 'Motivated after last meeting']
      }
    },
    positions: {
      offense: ['PG - Point Guard', 'SG - Shooting Guard', 'SF - Small Forward', 'PF - Power Forward', 'C - Center'],
      defense: ['Perimeter D - Guards', 'Wing D - Forwards', 'Paint D - Centers', 'Help D - Team concept'],
      specialTeams: ['Not applicable for basketball']
    },
    smartQuestions: [
      "Can Luka and Kyrie's ball-dominant styles coexist in playoffs?",
      "Is Jason Kidd the right coach to maximize this roster?",
      "How realistic are championship expectations with current roster construction?",
      "What's the biggest weakness holding Dallas back from title contention?"
    ],
    avoidTopics: [
      "Don't bring up Mark Cuban's past controversies in detail",
      "Avoid Kyrie's previous team drama unless directly relevant",
      "Skip 2006 Finals collapse unless discussing current team",
      "Don't assume Luka wants out without recent reporting"
    ],
    conversationStarters: [
      "Luka's MVP candidacy and what Dallas needs for deep playoff run",
      "Western Conference arms race - where do Mavs fit?",
      "Kyrie Irving trade success vs expectations one year later",
      "Jason Kidd's coaching evolution from player to championship-level coach"
    ],
    divisionRivals: ['Spurs', 'Rockets', 'Pelicans', 'Grizzlies']
  }
};

export function getTeamSpecificData(teamId: string): TeamSpecificData | null {
  if (!teamId) return null;
  
  const searchTerm = teamId.toLowerCase();
  
  // Direct match first
  if (teamSpecificDatabase[searchTerm]) {
    return teamSpecificDatabase[searchTerm];
  }
  
  // Try to match by team components (city, nickname, full name)
  for (const [key, teamData] of Object.entries(teamSpecificDatabase)) {
    // Match by team nickname
    if (searchTerm.includes(key)) {
      return teamData;
    }
    
    // Match by variations for NFL teams
    if (key === 'cowboys' && (
      searchTerm.includes('dallas') || 
      searchTerm.includes('cowboys') ||
      searchTerm === 'dal'
    )) {
      return teamData;
    }
    
    if (key === 'eagles' && (
      searchTerm.includes('philadelphia') || 
      searchTerm.includes('eagles') ||
      searchTerm.includes('philly') ||
      searchTerm === 'phi'
    )) {
      return teamData;
    }
    
    // Match by variations for NBA teams
    if (key === 'mavericks' && (
      searchTerm.includes('dallas') || 
      searchTerm.includes('mavericks') ||
      searchTerm.includes('mavs') ||
      searchTerm === 'dal'
    )) {
      return teamData;
    }
  }
  
  return null;
}