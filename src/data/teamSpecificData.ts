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
  // NFL TEAMS - NFC EAST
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
      { name: 'Jimmy Johnson', years: '1989-1993', achievements: '2 Super Bowl wins in 4 years' }
    ],
    currentRoster: [
      {
        name: 'Dak Prescott',
        position: 'Quarterback',
        number: '4',
        stats: '32.8 comp%, 105.9 passer rating',
        highlights: ['• Team captain & franchise QB', '• $240M extension through 2028', '• 2x Pro Bowler, playoff concerns'],
        careerUpdates: ['Leading NFC East race', 'Under playoff pressure'],
        espnId: '2577417',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/2577417.png'
      },
      {
        name: 'Micah Parsons',
        position: 'Linebacker',
        number: '11',
        stats: '14.0 sacks, 64 tackles, DPOY candidate',
        highlights: ['• 2021 DROY, elite pass rusher', '• Extension talks creating drama', '• Defensive anchor, versatile weapon'],
        careerUpdates: ['Contract negotiations ongoing', 'All-Pro level performance'],
        espnId: '4240069',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4240069.png'
      },
      {
        name: 'CeeDee Lamb',
        position: 'Wide Receiver',
        number: '88',
        stats: '135 targets, 1,749 yards, 12 TDs',
        highlights: ['• All-Pro receiver, elite route runner', '• $136M extension, WR1 status', '• Dak\'s favorite target, clutch performer'],
        careerUpdates: ['Breakout superstar season', 'Carrying offensive load'],
        espnId: '4035687',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4035687.png'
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
      "Dak's $240M extension: worth it if they don't win a Super Bowl this year?",
      "Micah Parsons holdout leverage: should Dallas pay him now or risk losing him?", 
      "Jerry Jones at 82: is his stubbornness still the biggest obstacle to success?",
      "CeeDee's emergence as alpha WR1: can he be the difference in January?"
    ],
    avoidTopics: [
      "Don't ask 'was it a catch' about Dez Bryant (2014) - it's tired",
      "Avoid Dak injury jokes - fans are sensitive about durability",
      "Don't rehash Tony Romo comparisons - that ship sailed",
      "Skip Jerry Jones GM criticism unless it's about current moves"
    ],
    conversationStarters: [
      "Cowboys-Eagles Week 18 implications: who really owns NFC East?",
      "Dak in Wild Card round: is this the year he breaks playoff curse?", 
      "Micah Parsons contract drama: distraction or motivation for playoffs?",
      "Jerry's latest soundbite: 'We're all-in' - but are they really?"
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
        stats: '3,858 passing yards, 692 rushing yards',
        highlights: ['• Dual-threat QB, Super Bowl experience', '• $255M extension, franchise cornerstone', '• MVP candidate 2022, playoff proven'],
        careerUpdates: ['Leading NFC East race', 'Matured as pocket passer'],
        espnId: '4046653',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4046653.png'
      },
      {
        name: 'A.J. Brown',
        position: 'Wide Receiver', 
        number: '11',
        stats: '1,456 receiving yards, 11 TDs',
        highlights: ['• All-Pro receiver, Titans trade steal', '• Elite route runner, YAC monster', '• Perfect chemistry with Hurts developing'],
        careerUpdates: ['Contract extension secured', 'Becoming alpha WR1'],
        espnId: '4035004',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/4035004.png'
      },
      {
        name: 'Jason Kelce',
        position: 'Center',
        number: '62',
        stats: '16 seasons, 7x Pro Bowl, All-Pro center',
        highlights: ['• Future Hall of Famer, emotional leader', '• Super Bowl champion, iconic speech', '• Anchor of championship offensive line'],
        careerUpdates: ['Retirement decision looming', 'Still elite at 37'],
        espnId: '14881'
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
      "Jalen Hurts' pocket passing development: elite QB or system player?",
      "Eagles defense vs Cowboys offense: who has playoff edge in NFC East?",
      "Jason Kelce retirement: how much does losing him hurt Super Bowl chances?",
      "A.J. Brown's impact since Titans trade: was he the missing championship piece?"
    ],
    avoidTopics: [
      "Don't bring up 'Dream Team' disaster - ancient history now",
      "Avoid Carson Wentz comparisons - Hurts proved himself",
      "Skip battery throwing jokes - tired Philly stereotypes",
      "Don't assume Cowboys hatred defines all Eagles fans"
    ],
    conversationStarters: [
      "Eagles-Cowboys Week 18: is this preview of NFC East playoff future?",
      "Hurts vs Dak: who's built for deeper playoff run this January?", 
      "Kelce retirement decision: does he go out on top or run it back?",
      "NFC East arms race: can Eagles sustain this level with salary cap?"
    ],
    divisionRivals: ['Cowboys', 'Giants', 'Commanders']
  },

  'giants': {
    teamId: 'giants',
    owner: 'John Mara & Steve Tisch',
    commissioner: 'Roger Goodell',
    historicalFacts: {
      championships: { count: 4, years: [1986, 1990, 2007, 2011] },
      playoffAppearances: 33,
      divisionTitles: 16,
      retiredNumbers: ['1', '4', '14', '16', '40', '42', '50', '56']
    },
    legendaryPlayers: [
      { name: 'Lawrence Taylor', position: 'LB', years: '1981-1993' },
      { name: 'Eli Manning', position: 'QB', years: '2004-2019' },
      { name: 'Michael Strahan', position: 'DE', years: '1993-2007' },
      { name: 'Phil Simms', position: 'QB', years: '1979-1993' }
    ],
    legendaryCoaches: [
      { name: 'Bill Parcells', years: '1983-1990', achievements: '2 Super Bowl wins' },
      { name: 'Tom Coughlin', years: '2004-2015', achievements: '2 Super Bowl wins' }
    ],
    currentRoster: [
      {
        name: 'Daniel Jones',
        position: 'Quarterback',
        number: '8',
        stats: '2,070 yards, 8 TDs, 7 INTs',
        highlights: ['6th overall pick 2019', 'Mobility threat', 'Inconsistent performance'],
        careerUpdates: ['Benched mid-season', 'Future uncertain'],
        espnId: '3918298'
      },
      {
        name: 'Saquon Barkley',
        position: 'Running Back',
        number: '26',
        stats: 'Signed with Eagles - former Giant',
        highlights: ['2018 OROY', 'Elite talent', 'Left for division rival'],
        careerUpdates: ['Shocking Eagles signing', 'Giants fan heartbreak'],
        espnId: '3929630'
      },
      {
        name: 'Dexter Lawrence',
        position: 'Defensive Tackle',
        number: '97',
        stats: '9.0 sacks, 45 tackles',
        highlights: ['Pro Bowl DT', 'Interior pass rush', 'Team captain'],
        careerUpdates: ['Extension signed', 'Defensive cornerstone'],
        espnId: '4038961'
      }
    ],
    currentRecord: {
      wins: 3,
      losses: 14,
      divisionRank: 4,
      lastGame: {
        opponent: 'Indianapolis Colts',
        score: '45-33',
        result: 'L',
        location: 'away',
        highlights: ['Young players getting experience', 'Season long over', 'Looking toward draft']
      },
      nextGame: {
        opponent: 'Philadelphia Eagles',
        date: 'Week 18',
        location: 'home',
        concerns: ['Pride game only', 'Injury management', 'Divisional rival motivated'],
        leverage: ['Spoiler role', 'Young talent evaluation', 'Fan appreciation']
      }
    },
    positions: {
      offense: ['QB - Quarterback', 'RB - Running Back', 'FB - Fullback', 'WR - Wide Receiver', 'TE - Tight End', 'LT - Left Tackle', 'LG - Left Guard', 'C - Center', 'RG - Right Guard', 'RT - Right Tackle'],
      defense: ['DE - Defensive End', 'DT - Defensive Tackle', 'NT - Nose Tackle', 'LB - Linebacker', 'MLB - Middle Linebacker', 'OLB - Outside Linebacker', 'CB - Cornerback', 'S - Safety', 'FS - Free Safety', 'SS - Strong Safety'],
      specialTeams: ['K - Kicker', 'P - Punter', 'LS - Long Snapper', 'KR - Kick Returner', 'PR - Punt Returner', 'ST - Special Teams']
    },
    smartQuestions: [
      "Is Daniel Jones the answer at QB or time to move on?",
      "How do Giants fans feel about Saquon going to Eagles?",
      "What's the timeline for this rebuild under Brian Daboll?",
      "Can the Giants compete in NFC East with current roster construction?"
    ],
    avoidTopics: [
      "Don't constantly reference the Eli Manning glory days",
      "Avoid dwelling on recent draft failures unless relevant",
      "Skip ownership criticism unless specifically asked",
      "Don't assume all fans wanted Daniel Jones benched"
    ],
    conversationStarters: [
      "Giants rebuild: how long until they're competitive again?",
      "Saquon Barkley to Eagles - biggest betrayal in recent memory?",
      "Brian Daboll's future after disappointing season",
      "What position should Giants prioritize in upcoming draft?"
    ],
    divisionRivals: ['Cowboys', 'Eagles', 'Commanders']
  },

  // AFC WEST
  'chiefs': {
    teamId: 'chiefs',
    owner: 'Clark Hunt',
    commissioner: 'Roger Goodell',
    historicalFacts: {
      championships: { count: 4, years: [1969, 2019, 2022, 2023] },
      playoffAppearances: 24,
      divisionTitles: 16,
      retiredNumbers: ['3', '16', '18', '28', '33', '36', '58', '63', '78', '86']
    },
    legendaryPlayers: [
      { name: 'Len Dawson', position: 'QB', years: '1963-1975' },
      { name: 'Tony Gonzalez', position: 'TE', years: '1997-2008' },
      { name: 'Derrick Thomas', position: 'LB', years: '1989-1999' },
      { name: 'Willie Lanier', position: 'LB', years: '1967-1977' }
    ],
    legendaryCoaches: [
      { name: 'Hank Stram', years: '1960-1974', achievements: 'Super Bowl IV champion' },
      { name: 'Andy Reid', years: '2013-present', achievements: '3 Super Bowl wins, transformed franchise' }
    ],
    currentRoster: [
      {
        name: 'Patrick Mahomes',
        position: 'Quarterback',
        number: '15',
        stats: '4,183 yards, 27 TDs, 14 INTs',
        highlights: ['• 3x Super Bowl MVP, generational talent', '• $503M contract, face of NFL', '• Magic arm, no-look passes, playoff clutch'],
        careerUpdates: ['Chasing three-peat history', 'GOAT conversation at 29'],
        espnId: '3139477',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/3139477.png'
      },
      {
        name: 'Travis Kelce',
        position: 'Tight End',
        number: '87',
        stats: '93 catches, 984 yards, 5 TDs',
        highlights: ['• 9x Pro Bowler, all-time great TE', '• Mahomes connection, playoff legend', '• Taylor Swift relationship, global icon'],
        careerUpdates: ['Retirement timeline unclear', 'Still elite at 35'],
        espnId: '15847',
        headshot: 'https://a.espncdn.com/i/headshots/nfl/players/full/15847.png'
      },
      {
        name: 'Chris Jones',
        position: 'Defensive Tackle',
        number: '95',
        stats: '10.5 sacks, 29 tackles',
        highlights: ['• 5x Pro Bowler, interior pass rush master', '• $158M extension, defensive anchor', '• Championship experience, clutch performer'],
        careerUpdates: ['Massive payday secured', 'Leading elite defense'],
        espnId: '2976499'
      }
    ],
    currentRecord: {
      wins: 15,
      losses: 2,
      divisionRank: 1,
      lastGame: {
        opponent: 'Cincinnati Bengals',
        score: '25-17',
        result: 'W',
        location: 'home',
        highlights: ['Mahomes 2 TDs', 'Defense forced 3 turnovers', 'Clinched #1 seed']
      },
      nextGame: {
        opponent: 'Denver Broncos',
        date: 'Week 18',
        location: 'away',
        concerns: ['Resting starters', 'Avoiding injuries', 'Staying sharp'],
        leverage: ['#1 seed locked up', 'Playoff bye week', 'Home field throughout']
      }
    },
    positions: {
      offense: ['QB - Quarterback', 'RB - Running Back', 'FB - Fullback', 'WR - Wide Receiver', 'TE - Tight End', 'LT - Left Tackle', 'LG - Left Guard', 'C - Center', 'RG - Right Guard', 'RT - Right Tackle'],
      defense: ['DE - Defensive End', 'DT - Defensive Tackle', 'NT - Nose Tackle', 'LB - Linebacker', 'MLB - Middle Linebacker', 'OLB - Outside Linebacker', 'CB - Cornerback', 'S - Safety', 'FS - Free Safety', 'SS - Strong Safety'],
      specialTeams: ['K - Kicker', 'P - Punter', 'LS - Long Snapper', 'KR - Kick Returner', 'PR - Punt Returner', 'ST - Special Teams']
    },
    smartQuestions: [
      "Mahomes three-peat: can he do what Brady never did consecutively?",
      "Travis Kelce at 35: retirement after this season or one more with Swift watching?", 
      "Chiefs dynasty sustainability: is Andy Reid the key or just Mahomes?",
      "AFC Championship path: who's the biggest threat to KC in January?"
    ],
    avoidTopics: [
      "Don't bring up pre-Mahomes playoff collapses - different team now",
      "Avoid Taylor Swift drama unless Kelce-specific",
      "Skip comparing every young QB to Mahomes immediately", 
      "Don't assume Super Bowl is automatic - disrespects competition"
    ],
    conversationStarters: [
      "Three-peat pressure: is this the most scrutinized Chiefs season ever?",
      "Mahomes at 29: already in GOAT conversation or needs more rings?", 
      "Kelce-Swift effect: distraction or motivation for championship run?",
      "AFC gauntlet: Ravens, Bills, Bengals - who's Chiefs' biggest threat?"
    ],
    divisionRivals: ['Broncos', 'Raiders', 'Chargers']
  },

  // NBA TEAMS
  'lakers': {
    teamId: 'lakers',
    owner: 'Jeanie Buss',
    commissioner: 'Adam Silver',
    historicalFacts: {
      championships: { count: 17, years: [1949, 1950, 1952, 1953, 1954, 1972, 1980, 1982, 1985, 1987, 1988, 2000, 2001, 2002, 2009, 2010, 2020] },
      playoffAppearances: 62,
      divisionTitles: 24,
      retiredNumbers: ['8', '24', '25', '32', '33', '34', '42', '44', '52']
    },
    legendaryPlayers: [
      { name: 'Kobe Bryant', position: 'SG', years: '1996-2016' },
      { name: 'Magic Johnson', position: 'PG', years: '1979-1991, 1996' },
      { name: 'Kareem Abdul-Jabbar', position: 'C', years: '1975-1989' },
      { name: 'Shaquille O\'Neal', position: 'C', years: '1996-2004' }
    ],
    legendaryCoaches: [
      { name: 'Phil Jackson', years: '1999-2004, 2005-2011', achievements: '5 NBA championships with Lakers' },
      { name: 'Pat Riley', years: '1981-1990', achievements: '4 NBA championships' }
    ],
    currentRoster: [
      {
        name: 'LeBron James',
        position: 'Small Forward',
        number: '23',
        stats: '25.8 PPG, 8.0 RPG, 6.2 APG',
        highlights: ['• 4x NBA champion, all-time scoring leader', '• Year 22 at 40, playing with son Bronny', '• GOAT debate participant, chase for 5th ring'],
        careerUpdates: ['Historic father-son moment', 'Defying age expectations'],
        espnId: '1966',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/1966.png'
      },
      {
        name: 'Anthony Davis',
        position: 'Power Forward',
        number: '3',
        stats: '24.3 PPG, 11.4 RPG, 2.1 BPG',
        highlights: ['• 2020 champion, elite two-way player', '• Injury-prone but dominant when healthy', '• Perfect complement to LeBron\'s skillset'],
        careerUpdates: ['Healthiest season in years', 'Championship window closing'],
        espnId: '6583',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/6583.png'
      },
      {
        name: 'Austin Reaves',
        position: 'Shooting Guard',
        number: '15',
        stats: '17.2 PPG, 4.4 RPG, 5.8 APG',
        highlights: ['• Undrafted gem, clutch performer', '• $56M extension, fan favorite', '• Third star emergence, playoff proven'],
        careerUpdates: ['Breakout season continuing', 'Key playoff performer'],
        espnId: '4278073'
      }
    ],
    currentRecord: {
      wins: 22,
      losses: 16,
      divisionRank: 4,
      lastGame: {
        opponent: 'Memphis Grizzlies',
        score: '116-110',
        result: 'W',
        location: 'away',
        highlights: ['LeBron triple-double', 'AD dominated paint', 'Fourth quarter surge']
      },
      nextGame: {
        opponent: 'Portland Trail Blazers',
        date: 'Sunday 9pm ET',
        location: 'home',
        concerns: ['Back-to-back games', 'Depth issues', 'Maintaining intensity'],
        leverage: ['Home court', 'LeBron/AD health', 'Bench stepping up']
      }
    },
    positions: {
      offense: ['PG - Point Guard', 'SG - Shooting Guard', 'SF - Small Forward', 'PF - Power Forward', 'C - Center'],
      defense: ['Perimeter D - Guards/Wings', 'Paint D - Forwards/Centers', 'Help D - Team concept', 'Switch D - Versatility'],
      specialTeams: ['Not applicable for basketball']
    },
    smartQuestions: [
      "Can LeBron realistically chase another championship at 40?",
      "Is Anthony Davis finally staying healthy for a full season?",
      "What moves do the Lakers need to make before trade deadline?",
      "How much longer can this LeBron/AD core contend?"
    ],
    avoidTopics: [
      "Don't constantly compare everything to Kobe era",
      "Avoid LeBron vs Jordan debates unless relevant",
      "Skip Russell Westbrook disaster unless comparing trades",
      "Don't assume they're automatic contenders anymore"
    ],
    conversationStarters: [
      "LeBron and Bronny historic father-son NBA moment",
      "Lakers championship window: realistic timeline",
      "Western Conference playoff race positioning",
      "Trade deadline moves that could elevate the team"
    ],
    divisionRivals: ['Clippers', 'Warriors', 'Kings', 'Suns']
  },

  'celtics': {
    teamId: 'celtics',
    owner: 'Wyc Grousbeck',
    commissioner: 'Adam Silver',
    historicalFacts: {
      championships: { count: 18, years: [1957, 1959, 1960, 1961, 1962, 1963, 1964, 1965, 1966, 1968, 1969, 1974, 1976, 1981, 1984, 1986, 2008, 2024] },
      playoffAppearances: 59,
      divisionTitles: 23,
      retiredNumbers: ['1', '2', '3', '6', '10', '14', '15', '16', '17', '18', '19', '21', '22', '23', '24', '25', '31', '32', '33', '34', '35']
    },
    legendaryPlayers: [
      { name: 'Bill Russell', position: 'C', years: '1956-1969' },
      { name: 'Larry Bird', position: 'SF', years: '1979-1992' },
      { name: 'John Havlicek', position: 'SF/SG', years: '1962-1978' },
      { name: 'Paul Pierce', position: 'SF', years: '1998-2013' }
    ],
    legendaryCoaches: [
      { name: 'Red Auerbach', years: '1950-1966', achievements: '9 NBA championships' },
      { name: 'Bill Russell', years: '1966-1969', achievements: '2 championships as player-coach' }
    ],
    currentRoster: [
      {
        name: 'Jayson Tatum',
        position: 'Small Forward',
        number: '0',
        stats: '28.8 PPG, 9.3 RPG, 5.7 APG',
        highlights: ['2024 NBA champion', '5x All-Star', 'Franchise cornerstone'],
        careerUpdates: ['Supermax extension', 'Olympic gold medalist'],
        espnId: '4066261',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/4066261.png'
      },
      {
        name: 'Jaylen Brown',
        position: 'Shooting Guard',
        number: '7',
        stats: '24.2 PPG, 6.8 RPG, 4.9 APG',
        highlights: ['2024 Finals MVP', '3x All-Star', 'Elite defender'],
        careerUpdates: ['Massive contract extension', 'Championship leader'],
        espnId: '3917376',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/3917376.png'
      },
      {
        name: 'Kristaps Porzingis',
        position: 'Center',
        number: '8',
        stats: '20.1 PPG, 7.2 RPG, 1.6 BPG',
        highlights: ['Stretch big', '2024 champion', 'Injury recovery'],
        careerUpdates: ['Key acquisition', 'Perfect system fit'],
        espnId: '3102531'
      }
    ],
    currentRecord: {
      wins: 29,
      losses: 12,
      divisionRank: 1,
      lastGame: {
        opponent: 'Philadelphia 76ers',
        score: '125-99',
        result: 'W',
        location: 'home',
        highlights: ['Tatum 35 points', 'Blowout win', 'Defensive dominance']
      },
      nextGame: {
        opponent: 'Orlando Magic',
        date: 'Monday 7pm ET',
        location: 'away',
        concerns: ['Road back-to-back', 'Orlando scrappy team', 'Maintaining focus'],
        leverage: ['Championship experience', 'Depth advantage', 'Elite coaching']
      }
    },
    positions: {
      offense: ['PG - Point Guard', 'SG - Shooting Guard', 'SF - Small Forward', 'PF - Power Forward', 'C - Center'],
      defense: ['Perimeter D - Guards/Wings', 'Paint D - Forwards/Centers', 'Help D - Team concept', 'Switch D - Versatility'],
      specialTeams: ['Not applicable for basketball']
    },
    smartQuestions: [
      "Can the Celtics repeat as NBA champions?",
      "Are Tatum and Brown the best young duo in the league?",
      "How does Joe Mazzulla compare to championship coaches?",
      "What's the biggest threat to Boston's title defense?"
    ],
    avoidTopics: [
      "Don't constantly reference the 1980s Lakers rivalry",
      "Avoid comparing every team to Russell's 11 championships",
      "Skip Kyrie Irving drama unless directly relevant",
      "Don't assume success is guaranteed because of history"
    ],
    conversationStarters: [
      "Celtics repeat chances: how realistic is back-to-back?",
      "Jayson Tatum's MVP candidacy and superstar evolution",
      "Eastern Conference competition for Boston this year",
      "Championship defense: what are the biggest challenges?"
    ],
    divisionRivals: ['76ers', 'Nets', 'Knicks', 'Raptors']
  },

  'warriors': {
    teamId: 'warriors',
    owner: 'Joe Lacob & Peter Guber',
    commissioner: 'Adam Silver',
    historicalFacts: {
      championships: { count: 7, years: [1947, 1956, 1975, 2015, 2017, 2018, 2022] },
      playoffAppearances: 36,
      divisionTitles: 12,
      retiredNumbers: ['13', '14', '16', '17', '24', '42']
    },
    legendaryPlayers: [
      { name: 'Stephen Curry', position: 'PG', years: '2009-present' },
      { name: 'Klay Thompson', position: 'SG', years: '2011-2024' },
      { name: 'Draymond Green', position: 'PF', years: '2012-present' },
      { name: 'Kevin Durant', position: 'SF', years: '2016-2019' }
    ],
    legendaryCoaches: [
      { name: 'Steve Kerr', years: '2014-present', achievements: '4 NBA championships' },
      { name: 'Don Nelson', years: '1988-1995', achievements: 'Revolutionized pace and space' }
    ],
    currentRoster: [
      {
        name: 'Stephen Curry',
        position: 'Point Guard',
        number: '30',
        stats: '22.8 PPG, 4.9 RPG, 6.4 APG',
        highlights: ['4x NBA champion', '2x MVP', 'Greatest shooter ever'],
        careerUpdates: ['Olympic gold 2024', 'Chasing 5th championship'],
        espnId: '3975',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/3975.png'
      },
      {
        name: 'Draymond Green',
        position: 'Power Forward',
        number: '23',
        stats: '8.8 PPG, 6.9 RPG, 5.5 APG',
        highlights: ['4x champion', 'DPOY 2017', 'Heart and soul of team'],
        careerUpdates: ['Extension signed', 'Veteran leadership role'],
        espnId: '6589',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/6589.png'
      },
      {
        name: 'Jonathan Kuminga',
        position: 'Small Forward',
        number: '00',
        stats: '16.1 PPG, 5.1 RPG, 2.2 APG',
        highlights: ['Rising star', 'Athletic freak', 'Future cornerstone'],
        careerUpdates: ['Breakout season', 'Extension candidate'],
        espnId: '4432166'
      }
    ],
    currentRecord: {
      wins: 19,
      losses: 19,
      divisionRank: 3,
      lastGame: {
        opponent: 'Indiana Pacers',
        score: '111-105',
        result: 'W',
        location: 'home',
        highlights: ['Curry 38 points', 'Clutch performance', 'Needed win for playoff push']
      },
      nextGame: {
        opponent: 'Toronto Raptors',
        date: 'Monday 10pm ET',
        location: 'away',
        concerns: ['Road struggles', 'Inconsistent play', 'Playoff positioning'],
        leverage: ['Curry still elite', 'Championship experience', 'Home court energy when home']
      }
    },
    positions: {
      offense: ['PG - Point Guard', 'SG - Shooting Guard', 'SF - Small Forward', 'PF - Power Forward', 'C - Center'],
      defense: ['Perimeter D - Guards/Wings', 'Paint D - Forwards/Centers', 'Help D - Team concept', 'Switch D - Versatility'],
      specialTeams: ['Not applicable for basketball']
    },
    smartQuestions: [
      "Is this Warriors championship window officially closed?",
      "Can Curry carry this team to one more title run?",
      "Should Golden State trade for veteran help or develop youth?",
      "How much longer will this core play together?"
    ],
    avoidTopics: [
      "Don't constantly reference the 73-win season collapse",
      "Avoid Klay Thompson departure drama unless relevant",
      "Skip KD leaving unless comparing team construction",
      "Don't assume dynasty is over without giving them a chance"
    ],
    conversationStarters: [
      "Warriors playoff push: realistic or too late?",
      "Stephen Curry's legacy and final championship window",
      "Young players like Kuminga developing around veterans",
      "Western Conference competition and where Warriors fit"
    ],
    divisionRivals: ['Lakers', 'Clippers', 'Kings', 'Suns']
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
        stats: '28.1 PPG, 8.3 RPG, 8.5 APG',
        highlights: ['6x All-Star', 'Triple-double machine', 'Franchise cornerstone'],
        careerUpdates: ['Supermax through 2028', 'MVP contender annually'],
        espnId: '3945274',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/3945274.png'
      },
      {
        name: 'Kyrie Irving',
        position: 'Point Guard', 
        number: '2',
        stats: '24.3 PPG, 5.1 APG, 4.9 RPG',
        highlights: ['8x All-Star', 'Championship experience', 'Elite finisher'],
        careerUpdates: ['Found stability in Dallas', 'Perfect Luka complement'],
        espnId: '6442',
        headshot: 'https://a.espncdn.com/i/headshots/nba/players/full/6442.png'
      },
      {
        name: 'Klay Thompson',
        position: 'Shooting Guard',
        number: '31',
        stats: '14.0 PPG, 3.5 RPG, 2.3 APG',
        highlights: ['4x NBA champion', '5x All-Star', 'Splash Brother'],
        careerUpdates: ['Signed with Mavs after Warriors', 'Veteran leadership'],
        espnId: '6475'
      }
    ],
    currentRecord: {
      wins: 22,
      losses: 19,
      divisionRank: 4,
      lastGame: {
        opponent: 'Phoenix Suns',
        score: '123-113',
        result: 'W',
        location: 'home',
        highlights: ['Luka 35-point triple-double', 'Kyrie clutch in 4th', 'Defense stepped up late']
      },
      nextGame: {
        opponent: 'Denver Nuggets',
        date: 'Friday 8pm CT',
        location: 'away',
        concerns: ['Altitude in Denver', 'Jokić matchup problems', 'Road record struggles'],
        leverage: ['Luka-Kyrie chemistry peak', 'Thompson shooting', 'Motivated after last meeting']
      }
    },
    positions: {
      offense: ['PG - Point Guard', 'SG - Shooting Guard', 'SF - Small Forward', 'PF - Power Forward', 'C - Center'],
      defense: ['Perimeter D - Guards/Wings', 'Paint D - Forwards/Centers', 'Help D - Team concept', 'Switch D - Versatility'],
      specialTeams: ['Not applicable for basketball']
    },
    smartQuestions: [
      "Can Luka and Kyrie's ball-dominant styles coexist in playoffs?",
      "Is Jason Kidd the right coach to maximize this roster?",
      "How realistic are championship expectations with current roster?",
      "Does Klay Thompson still have championship-level impact?"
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
      "Kyrie Irving trade success vs expectations",
      "Klay Thompson fit with Luka and Kyrie backcourt"
    ],
    divisionRivals: ['Spurs', 'Rockets', 'Pelicans', 'Grizzlies']
  },

  // MLB TEAMS
  'dodgers': {
    teamId: 'dodgers',
    owner: 'Guggenheim Baseball Management',
    commissioner: 'Rob Manfred',
    historicalFacts: {
      championships: { count: 7, years: [1955, 1959, 1963, 1965, 1981, 1988, 2020] },
      playoffAppearances: 36,
      divisionTitles: 25,
      retiredNumbers: ['1', '2', '4', '19', '20', '24', '25', '32', '34', '39', '42', '53']
    },
    legendaryPlayers: [
      { name: 'Jackie Robinson', position: '2B', years: '1947-1956' },
      { name: 'Sandy Koufax', position: 'LHP', years: '1955-1966' },
      { name: 'Duke Snider', position: 'CF', years: '1947-1962' },
      { name: 'Fernando Valenzuela', position: 'LHP', years: '1980-1990' }
    ],
    legendaryCoaches: [
      { name: 'Walter Alston', years: '1954-1976', achievements: '4 World Series championships' },
      { name: 'Tommy Lasorda', years: '1976-1996', achievements: '2 World Series championships' }
    ],
    currentRoster: [
      {
        name: 'Mookie Betts',
        position: 'Right Field',
        number: '50',
        stats: '.289 AVG, 19 HR, 75 RBI, 2024',
        highlights: ['2018 AL MVP', 'Elite defender', '6x All-Star'],
        careerUpdates: ['Superstar extension', 'Leadership role'],
        espnId: '33039'
      },
      {
        name: 'Freddie Freeman',
        position: 'First Base',
        number: '5',
        stats: '.282 AVG, 22 HR, 89 RBI, 2024',
        highlights: ['2020 NL MVP', 'Clutch performer', 'Veteran leader'],
        careerUpdates: ['Signed mega deal', 'World Series hero'],
        espnId: '30948'
      },
      {
        name: 'Shohei Ohtani',
        position: 'Designated Hitter',
        number: '17',
        stats: '.310 AVG, 54 HR, 130 RBI, 2024',
        highlights: ['2-time AL MVP', 'Unicorn talent', '50-50 season'],
        careerUpdates: ['Record $700M contract', 'First 50-50 player'],
        espnId: '39572'
      }
    ],
    currentRecord: {
      wins: 98,
      losses: 64,
      divisionRank: 1,
      lastGame: {
        opponent: 'Colorado Rockies',
        score: '11-4',
        result: 'W',
        location: 'home',
        highlights: ['Ohtani home run', 'Dominant pitching', 'Division clinched']
      },
      nextGame: {
        opponent: 'San Diego Padres',
        date: 'Division Series',
        location: 'home',
        concerns: ['Playoff pressure', 'Starting rotation depth', 'Bullpen usage'],
        leverage: ['Home field advantage', 'Star power', 'Deep roster']
      }
    },
    positions: {
      offense: ['C - Catcher', '1B - First Base', '2B - Second Base', '3B - Third Base', 'SS - Shortstop', 'LF - Left Field', 'CF - Center Field', 'RF - Right Field', 'DH - Designated Hitter'],
      defense: ['P - Pitcher', 'C - Catcher', 'IF - Infield', 'OF - Outfield', 'Utility - Multi-position'],
      specialTeams: ['Closer - Relief Pitcher', 'Setup - Relief Pitcher', 'Long Relief', 'Pinch Hitter', 'Pinch Runner']
    },
    smartQuestions: [
      "Can the Dodgers finally win it all with Ohtani?",
      "Is this the deepest roster Dave Roberts has managed?",
      "How much pressure is on this $1 billion payroll?",
      "What's the biggest threat to LA in the NL playoffs?"
    ],
    avoidTopics: [
      "Don't constantly reference past playoff disappointments",
      "Avoid payroll complaints unless specifically relevant",
      "Skip Astros cheating scandal unless comparing teams",
      "Don't assume World Series is guaranteed"
    ],
    conversationStarters: [
      "Shohei Ohtani's historic 50-50 season impact on playoffs",
      "Dodgers championship expectations with this superteam",
      "NL West dominance and playoff positioning",
      "Dave Roberts' postseason management under pressure"
    ],
    divisionRivals: ['Padres', 'Giants', 'Rockies', 'Diamondbacks']
  },

  'yankees': {
    teamId: 'yankees',
    owner: 'Hal Steinbrenner',
    commissioner: 'Rob Manfred',
    historicalFacts: {
      championships: { count: 27, years: [1923, 1927, 1928, 1932, 1936, 1937, 1938, 1939, 1941, 1943, 1947, 1949, 1950, 1951, 1952, 1953, 1956, 1958, 1961, 1962, 1977, 1978, 1996, 1998, 1999, 2000, 2009] },
      playoffAppearances: 56,
      divisionTitles: 19,
      retiredNumbers: ['1', '3', '4', '5', '7', '8', '9', '10', '15', '16', '20', '21', '23', '32', '37', '42', '44', '46', '49', '51']
    },
    legendaryPlayers: [
      { name: 'Babe Ruth', position: 'OF/P', years: '1920-1934' },
      { name: 'Lou Gehrig', position: '1B', years: '1923-1939' },
      { name: 'Joe DiMaggio', position: 'CF', years: '1936-1951' },
      { name: 'Mickey Mantle', position: 'CF', years: '1951-1968' },
      { name: 'Derek Jeter', position: 'SS', years: '1995-2014' }
    ],
    legendaryCoaches: [
      { name: 'Casey Stengel', years: '1949-1960', achievements: '7 World Series championships' },
      { name: 'Joe Torre', years: '1996-2007', achievements: '4 World Series championships' }
    ],
    currentRoster: [
      {
        name: 'Aaron Judge',
        position: 'Center Field',
        number: '99',
        stats: '.322 AVG, 58 HR, 144 RBI, 2024',
        highlights: ['2022 AL MVP', 'Captain', 'Home run king'],
        careerUpdates: ['Massive extension', 'Franchise cornerstone'],
        espnId: '33192'
      },
      {
        name: 'Juan Soto',
        position: 'Right Field',
        number: '22',
        stats: '.288 AVG, 41 HR, 109 RBI, 2024',
        highlights: ['World Series champion', 'Elite plate discipline', 'Clutch performer'],
        careerUpdates: ['Traded from Padres', 'Contract year performance'],
        espnId: '35705'
      },
      {
        name: 'Gerrit Cole',
        position: 'Starting Pitcher',
        number: '45',
        stats: '8-5, 3.41 ERA, 99 K, 2024',
        highlights: ['Ace pitcher', '2023 Cy Young', 'Playoff experience'],
        careerUpdates: ['Injury recovery', 'Rotation anchor'],
        espnId: '32081'
      }
    ],
    currentRecord: {
      wins: 94,
      losses: 68,
      divisionRank: 1,
      lastGame: {
        opponent: 'Pittsburgh Pirates',
        score: '9-4',
        result: 'W',
        location: 'home',
        highlights: ['Judge 2 HRs', 'Soto clutch hit', 'Division title secured']
      },
      nextGame: {
        opponent: 'Kansas City Royals',
        date: 'Division Series',
        location: 'home',
        concerns: ['Starting rotation health', 'Bullpen depth', 'October pressure'],
        leverage: ['Home field advantage', 'Judge/Soto power', 'Championship experience']
      }
    },
    positions: {
      offense: ['C - Catcher', '1B - First Base', '2B - Second Base', '3B - Third Base', 'SS - Shortstop', 'LF - Left Field', 'CF - Center Field', 'RF - Right Field', 'DH - Designated Hitter'],
      defense: ['P - Pitcher', 'C - Catcher', 'IF - Infield', 'OF - Outfield', 'Utility - Multi-position'],
      specialTeams: ['Closer - Relief Pitcher', 'Setup - Relief Pitcher', 'Long Relief', 'Pinch Hitter', 'Pinch Runner']
    },
    smartQuestions: [
      "Can Aaron Judge carry this team to another championship?",
      "Is Juan Soto the missing piece for a World Series run?",
      "How much pressure is on Aaron Boone in the playoffs?",
      "What's the biggest weakness in this Yankees roster?"
    ],
    avoidTopics: [
      "Don't constantly reference the 1990s dynasty",
      "Avoid payroll complaints unless specifically relevant",
      "Skip comparing every player to past legends immediately",
      "Don't assume World Series is automatic"
    ],
    conversationStarters: [
      "Yankees championship window with Judge and Soto",
      "AL East competition and playoff positioning",
      "Aaron Boone's postseason pressure and expectations",
      "Judge's MVP candidacy and leadership role"
    ],
    divisionRivals: ['Red Sox', 'Blue Jays', 'Orioles', 'Rays']
  }
};

export function getTeamSpecificData(teamId: string): TeamSpecificData | null {
  if (!teamId) return null;
  
  const searchTerm = teamId.toLowerCase();
  
  // Direct match first
  if (teamSpecificDatabase[searchTerm]) {
    return teamSpecificDatabase[searchTerm];
  }
  
  // Try to match by team components - comprehensive matching for all teams
  const teamMappings: Record<string, string[]> = {
    // NFL Teams
    'cowboys': ['dallas', 'cowboys', 'dal'],
    'eagles': ['philadelphia', 'eagles', 'philly', 'phi'],
    'giants': ['new york giants', 'nyg', 'ny giants'],
    'chiefs': ['kansas city', 'chiefs', 'kc'],
    
    // NBA Teams  
    'lakers': ['los angeles lakers', 'lal', 'la lakers'],
    'celtics': ['boston', 'celtics', 'bos'],
    'warriors': ['golden state', 'warriors', 'gsw'],
    'mavericks': ['dallas mavericks', 'mavericks', 'mavs', 'dallas mavs'],
    
    // MLB Teams
    'dodgers': ['los angeles dodgers', 'dodgers', 'lad', 'la dodgers'],
    'yankees': ['new york yankees', 'yankees', 'nyy', 'ny yankees']
  };
  
  // Check all team mappings
  for (const [teamKey, variations] of Object.entries(teamMappings)) {
    for (const variation of variations) {
      if (searchTerm.includes(variation) || variation.includes(searchTerm)) {
        return teamSpecificDatabase[teamKey];
      }
    }
  }
  
  // Fallback: partial key matching
  for (const [key, teamData] of Object.entries(teamSpecificDatabase)) {
    if (searchTerm.includes(key) || key.includes(searchTerm)) {
      return teamData;
    }
  }
  
  return null;
}