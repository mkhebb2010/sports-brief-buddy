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
        espnId: 'dak-prescott/2577417',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/2577417.png'
      },
      {
        name: 'Micah Parsons',
        position: 'Linebacker',
        number: '11',
        stats: '14.0 sacks, 64 tackles, 2024 DPOY candidate',
        highlights: ['2021 DROY', 'Pass rush specialist', '3x Pro Bowler'],
        careerUpdates: ['Extension talks ongoing', 'Defensive anchor'],
        espnId: 'micah-parsons/4240069',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4240069.png'
      },
      {
        name: 'CeeDee Lamb',
        position: 'Wide Receiver',
        number: '88',
        stats: '135 targets, 1,749 yards, 12 TDs receiving',
        highlights: ['All-Pro receiver', 'Jerry Rice Award winner', 'Route runner elite'],
        careerUpdates: ['Signed 4-year $136M extension', 'WR1 for Cowboys'],
        espnId: 'ceedee-lamb/4035687',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4035687.png'
      },
      {
        name: 'Trevon Diggs',
        position: 'Cornerback',
        number: '7',
        stats: '5 INTs, 11 PD, shutdown coverage 2024',
        highlights: ['2021 INT leader (11)', 'Pro Bowl CB', 'Ball hawk mentality'],
        careerUpdates: ['Recovered from ACL', 'Lockdown corner'],
        espnId: 'trevon-diggs/4036131'
      }
    ],
    currentRecord: {
      wins: 12,
      losses: 5,
      divisionRank: 2,
      lastGame: {
        opponent: 'Philadelphia Eagles',
        score: 'L 26-17',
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
  return teamSpecificDatabase[teamId.toLowerCase()] || null;
}