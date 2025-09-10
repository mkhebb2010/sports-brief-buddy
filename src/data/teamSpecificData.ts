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
  }[];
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
        stats: '3,105 yards, 23 TDs, 9 INTs',
        highlights: ['Led team to 12-5 record', 'Pro Bowl selection'],
        careerUpdates: ['Signed 4-year extension', 'Recovering from hand injury']
      },
      {
        name: 'Micah Parsons',
        position: 'Linebacker',
        number: '11',
        stats: '13.5 sacks, 64 tackles, 3 forced fumbles',
        highlights: ['DPOY candidate', 'All-Pro selection'],
        careerUpdates: ['Extension negotiations ongoing', 'Leading defense in multiple categories']
      },
      {
        name: 'CeeDee Lamb',
        position: 'Wide Receiver',
        number: '88',
        stats: '107 catches, 1,359 yards, 9 TDs',
        highlights: ['Pro Bowl selection', 'Team leading receiver'],
        careerUpdates: ['Breakout season', 'Emerged as WR1']
      }
    ],
    smartQuestions: [
      "What's your take on Dak choking during playoffs?",
      "What do you think of the Micah Parsons extension talks?", 
      "How do you feel about Jerry Jones as owner?",
      "Can this defense carry them to a Super Bowl?",
      "Is CeeDee Lamb the real deal as WR1?"
    ],
    avoidTopics: [
      "Don't ask whether it was a catch from Dez",
      "Don't mention Dak's injury history being made of glass",
      "Avoid Tony Romo vs Dak comparisons",
      "Don't bring up the salary cap issues"
    ],
    conversationStarters: [
      "Cowboys vs Eagles rivalry heating up with both teams strong",
      "NFC East looking competitive - can Cowboys repeat as division champs?",
      "Playoff expectations after last year's early exit"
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
        stats: '32.4 PPG, 8.6 RPG, 8.0 APG',
        highlights: ['MVP candidate', 'All-NBA First Team'],
        careerUpdates: ['Supermax extension signed', 'Leading team to playoff push']
      },
      {
        name: 'Kyrie Irving',
        position: 'Point Guard', 
        number: '2',
        stats: '25.6 PPG, 5.2 APG, 5.0 RPG',
        highlights: ['All-Star selection', 'Perfect complement to Luka'],
        careerUpdates: ['Traded from Brooklyn', 'Finding chemistry with Dončić']
      }
    ],
    smartQuestions: [
      "Can Luka and Kyrie coexist as ball-dominant guards?",
      "Is this the year the Mavericks make a deep playoff run?",
      "How has Jason Kidd's coaching evolved the team?",
      "What do you think about the Kristaps Porzingis trade?"
    ],
    avoidTopics: [
      "Don't bring up Mark Cuban's controversies",
      "Avoid discussing Kyrie's past drama in detail",
      "Don't mention the 2006 Finals collapse unless relevant"
    ],
    conversationStarters: [
      "Luka's MVP candidacy and what it means for Dallas",
      "Western Conference playoff race heating up",
      "How the Kyrie trade changed the team's trajectory"
    ],
    divisionRivals: ['Spurs', 'Rockets', 'Pelicans', 'Grizzlies']
  }
};

export function getTeamSpecificData(teamId: string): TeamSpecificData | null {
  return teamSpecificDatabase[teamId.toLowerCase()] || null;
}