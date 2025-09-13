import { TeamSpecificData } from "@/data/teamSpecificData";

export interface EnhancedBriefingData {
  playerHighlights: string[];
  smartQuestions: string[];
  conversationStarters: string[];
  currentPerformance: string[];
  keyInsights: string[];
}

export class BriefingDataService {
  // Generate dynamic bullet points from ESPN API data
  static generatePlayerHighlights(player: any, espnData?: any): string[] {
    const highlights: string[] = [];
    
    if (player.stats) {
      highlights.push(`• Current: ${player.stats}`);
    }
    
    if (player.highlights && player.highlights.length > 0) {
      highlights.push(...player.highlights);
    }
    
    if (player.careerUpdates && player.careerUpdates.length > 0) {
      highlights.push(`• Latest: ${player.careerUpdates[0]}`);
    }
    
    return highlights.slice(0, 3); // Keep it concise
  }

  // Generate smart questions based on team performance and current events
  static generateSmartQuestions(teamData: TeamSpecificData, espnData?: any): string[] {
    const questions: string[] = [];
    const team = teamData.teamId;
    const record = teamData.currentRecord;
    
    // Use real ESPN team data if available
    const teamName = espnData?.team?.displayName || teamData.teamId.charAt(0).toUpperCase() + teamData.teamId.slice(1);
    const realRecord = espnData?.team?.record?.items?.[0]?.summary || `${record.wins}-${record.losses}`;
    
    // Performance-based questions with real data
    if (record.wins > record.losses) {
      questions.push(`${teamName} are ${realRecord}: sustainable success or overperforming?`);
    } else {
      questions.push(`At ${realRecord}, what's the biggest issue holding ${teamName} back?`);
    }
    
    // Player-specific questions
    if (teamData.currentRoster.length > 0) {
      const starPlayer = teamData.currentRoster[0];
      questions.push(`${starPlayer.name}'s impact: franchise cornerstone or needs more help?`);
    }
    
    // Division/playoff questions with ESPN context
    if (espnData?.team?.record?.items?.[0]?.stats) {
      const stats = espnData.team.record.items[0].stats;
      const playoffSeed = stats.find((s: any) => s.name === 'playoffSeed');
      if (playoffSeed) {
        questions.push(`Currently ${playoffSeed.value} seed - realistic playoff expectations?`);
      }
    } else {
      questions.push(`How do you see ${teamName} finishing in their division this season?`);
    }
    
    return questions;
  }

  // Generate conversation starters based on recent games and trends
  static generateConversationStarters(teamData: TeamSpecificData, espnData?: any): string[] {
    const starters: string[] = [];
    const teamName = espnData?.team?.displayName || teamData.teamId.charAt(0).toUpperCase() + teamData.teamId.slice(1);
    
    // Use real ESPN data for next event if available
    const nextEvent = espnData?.team?.nextEvent?.[0];
    const upcomingOpponent = nextEvent?.competitions?.[0]?.competitors?.find((c: any) => c.id !== espnData.team.id)?.team?.displayName;
    
    // Recent game analysis with real data
    if (espnData?.team?.record?.items?.[0]?.stats) {
      const stats = espnData.team.record.items[0].stats;
      const streak = stats.find((s: any) => s.name === 'streak')?.value;
      if (streak > 0) {
        starters.push(`${teamName} on a ${streak}-game win streak: momentum building or due for regression?`);
      } else if (streak < 0) {
        starters.push(`${teamName} dropped ${Math.abs(streak)} straight: what's the biggest concern?`);
      }
    } else {
      // Fallback to static data
      const lastGame = teamData.currentRecord.lastGame;
      if (lastGame.result === 'W') {
        starters.push(`${teamName} beat ${lastGame.opponent}: sign of things to come or lucky break?`);
      } else {
        starters.push(`Loss to ${lastGame.opponent}: what went wrong and how do they bounce back?`);
      }
    }
    
    // Upcoming game preview with real ESPN data
    if (upcomingOpponent) {
      starters.push(`Next up vs ${upcomingOpponent}: key matchup to watch?`);
    } else {
      const nextGame = teamData.currentRecord.nextGame;
      starters.push(`Next up vs ${nextGame.opponent}: key matchup to watch?`);
    }
    
    // Seasonal outlook
    starters.push(`${teamName}'s championship window: open or closing?`);
    
    return starters;
  }

  // Generate key insights from team data and performance
  static generateKeyInsights(teamData: TeamSpecificData, espnData?: any): string[] {
    const insights: string[] = [];
    const record = teamData.currentRecord;
    
    // Record analysis
    const winPercentage = record.wins / (record.wins + record.losses);
    if (winPercentage > 0.6) {
      insights.push(`• Strong ${record.wins}-${record.losses} record puts them in playoff contention`);
    } else if (winPercentage < 0.4) {
      insights.push(`• Struggling ${record.wins}-${record.losses} record raises questions about direction`);
    } else {
      insights.push(`• Mediocre ${record.wins}-${record.losses} record makes them wildcard in division`);
    }
    
    // Division standing
    if (record.divisionRank === 1) {
      insights.push(`• Leading division with strong positioning for playoffs`);
    } else if (record.divisionRank <= 2) {
      insights.push(`• In playoff hunt but need consistency to maintain position`);
    } else {
      insights.push(`• Outside playoff picture, likely focusing on future`);
    }
    
    // Player impact
    if (teamData.currentRoster.length > 0) {
      const topPlayer = teamData.currentRoster[0];
      insights.push(`• ${topPlayer.name} carrying heavy load as franchise centerpiece`);
    }
    
    // Next game implications
    const nextGame = record.nextGame;
    if (nextGame.location === 'home') {
      insights.push(`• Home vs ${nextGame.opponent} crucial for momentum`);
    } else {
      insights.push(`• Road test vs ${nextGame.opponent} will reveal true character`);
    }
    
    return insights;
  }

  // Generate current performance bullets
  static generateCurrentPerformance(teamData: TeamSpecificData, espnData?: any): string[] {
    const performance: string[] = [];
    const teamName = espnData?.team?.displayName || teamData.teamId.charAt(0).toUpperCase() + teamData.teamId.slice(1);
    
    // Use real ESPN data if available
    if (espnData?.team?.record?.items?.[0]?.stats) {
      const stats = espnData.team.record.items[0].stats;
      const record = espnData.team.record.items[0].summary;
      const streak = stats.find((s: any) => s.name === 'streak')?.value;
      const pointsFor = stats.find((s: any) => s.name === 'pointsFor')?.value;
      const pointsAgainst = stats.find((s: any) => s.name === 'pointsAgainst')?.value;
      
      performance.push(`• Currently ${record} with ${streak > 0 ? `${streak}-game win streak` : streak < 0 ? `${Math.abs(streak)}-game losing streak` : 'even recent form'}`);
      
      if (pointsFor && pointsAgainst) {
        performance.push(`• Averaging ${pointsFor} points for, ${pointsAgainst} against`);
      }
      
      // Next event info
      const nextEvent = espnData.team.nextEvent?.[0];
      if (nextEvent) {
        const opponent = nextEvent.competitions?.[0]?.competitors?.find((c: any) => c.id !== espnData.team.id)?.team?.displayName;
        const isHome = nextEvent.competitions?.[0]?.competitors?.find((c: any) => c.id === espnData.team.id)?.homeAway === 'home';
        if (opponent) {
          performance.push(`• Next: ${isHome ? 'vs' : 'at'} ${opponent}`);
        }
      }
    } else {
      // Fallback to static data
      const record = teamData.currentRecord;
      if (record.lastGame.result === 'W') {
        performance.push(`• Coming off victory vs ${record.lastGame.opponent}`);
      } else {
        performance.push(`• Looking to bounce back after loss to ${record.lastGame.opponent}`);
      }
      
      performance.push(`• Preparing for ${record.nextGame.location === 'home' ? 'home' : 'road'} game vs ${record.nextGame.opponent}`);
    }
    
    return performance.slice(0, 4);
  }

  // Main function to generate all enhanced briefing data
  static generateEnhancedBriefing(teamData: TeamSpecificData, espnData?: any): EnhancedBriefingData {
    return {
      playerHighlights: teamData.currentRoster.map(player => 
        this.generatePlayerHighlights(player, espnData)
      ).flat(),
      smartQuestions: this.generateSmartQuestions(teamData, espnData),
      conversationStarters: this.generateConversationStarters(teamData, espnData),
      currentPerformance: this.generateCurrentPerformance(teamData, espnData),
      keyInsights: this.generateKeyInsights(teamData, espnData)
    };
  }
}