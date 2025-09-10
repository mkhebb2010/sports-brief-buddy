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
    
    // Performance-based questions
    if (record.wins > record.losses) {
      questions.push(`${teamData.teamId.charAt(0).toUpperCase() + teamData.teamId.slice(1)} are ${record.wins}-${record.losses}: sustainable or overperforming?`);
    } else {
      questions.push(`At ${record.wins}-${record.losses}, what's the biggest issue holding ${teamData.teamId} back?`);
    }
    
    // Player-specific questions
    if (teamData.currentRoster.length > 0) {
      const starPlayer = teamData.currentRoster[0];
      questions.push(`${starPlayer.name}'s impact: franchise cornerstone or needs more help?`);
    }
    
    // Division/playoff questions
    questions.push(`How do you see ${teamData.teamId} finishing in their division this season?`);
    
    // Contract/management questions
    questions.push(`What's the biggest front office decision ${teamData.teamId} needs to make?`);
    
    return questions;
  }

  // Generate conversation starters based on recent games and trends
  static generateConversationStarters(teamData: TeamSpecificData, espnData?: any): string[] {
    const starters: string[] = [];
    const lastGame = teamData.currentRecord.lastGame;
    const nextGame = teamData.currentRecord.nextGame;
    
    // Recent game analysis
    if (lastGame.result === 'W') {
      starters.push(`${teamData.teamId.charAt(0).toUpperCase() + teamData.teamId.slice(1)} beat ${lastGame.opponent}: sign of things to come or lucky break?`);
    } else {
      starters.push(`Loss to ${lastGame.opponent}: what went wrong and how do they bounce back?`);
    }
    
    // Upcoming game preview
    starters.push(`Next up vs ${nextGame.opponent}: key matchup to watch?`);
    
    // Seasonal outlook
    starters.push(`${teamData.teamId.charAt(0).toUpperCase() + teamData.teamId.slice(1)}'s championship window: open or closing?`);
    
    // Player development
    if (teamData.currentRoster.length > 1) {
      const secondPlayer = teamData.currentRoster[1];
      starters.push(`${secondPlayer.name}'s development: exceeding expectations or room for growth?`);
    }
    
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
    const record = teamData.currentRecord;
    
    // Recent form
    if (record.lastGame.result === 'W') {
      performance.push(`• Coming off victory vs ${record.lastGame.opponent}`);
    } else {
      performance.push(`• Looking to bounce back after loss to ${record.lastGame.opponent}`);
    }
    
    // Key stats from last game
    if (record.lastGame.highlights.length > 0) {
      performance.push(`• Last game: ${record.lastGame.highlights[0]}`);
    }
    
    // Next game preparation
    performance.push(`• Preparing for ${record.nextGame.location === 'home' ? 'home' : 'road'} game vs ${record.nextGame.opponent}`);
    
    // Concerns and leverage
    if (record.nextGame.concerns.length > 0) {
      performance.push(`• Key concern: ${record.nextGame.concerns[0]}`);
    }
    
    if (record.nextGame.leverage.length > 0) {
      performance.push(`• Advantage: ${record.nextGame.leverage[0]}`);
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