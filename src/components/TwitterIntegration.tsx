import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Twitter, TrendingUp, Clock } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface TwitterFeed {
  apiKey: string;
  bearerToken: string;
}

interface Tweet {
  id: string;
  text: string;
  author: string;
  timestamp: string;
  metrics: {
    likes: number;
    retweets: number;
    replies: number;
  };
}

export function TwitterIntegration() {
  const [apiKey, setApiKey] = useState("");
  const [bearerToken, setBearerToken] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(false);

  const connectToTwitter = async () => {
    if (!apiKey || !bearerToken) {
      toast({
        title: "Missing Credentials",
        description: "Please enter both API Key and Bearer Token",
        variant: "destructive",
      });
      return;
    }

    // Store credentials in localStorage for demo purposes
    localStorage.setItem("twitter_api_key", apiKey);
    localStorage.setItem("twitter_bearer_token", bearerToken);
    setIsConnected(true);
    
    toast({
      title: "Twitter Connected!",
      description: "You can now fetch sports tweets and trending topics",
    });
  };

  const fetchSportsTweets = async (searchTerm: string = "NFL OR NBA OR MLB OR NHL") => {
    setLoading(true);
    
    try {
      // Note: This is a demo implementation
      // In production, you'd make actual Twitter API calls using the stored credentials
      
      // For demo purposes, we'll show sample tweets
      const sampleTweets: Tweet[] = [
        {
          id: "1",
          text: `🏀 BREAKING: ${searchTerm.split(' ')[0]} trade deadline approaching! Several teams looking to make moves. What trades do you want to see? #${searchTerm.split(' ')[0]}`,
          author: "@ESPNTrade",
          timestamp: "2h",
          metrics: { likes: 1250, retweets: 340, replies: 89 }
        },
        {
          id: "2", 
          text: `The ${searchTerm.split(' ')[0]} season has been incredible so far! Who's your pick for MVP? 🏆`,
          author: "@SportsCenter",
          timestamp: "4h",
          metrics: { likes: 890, retweets: 156, replies: 234 }
        },
        {
          id: "3",
          text: `Can we talk about that play last night? Absolutely incredible! The ${searchTerm.split(' ')[0]} never fails to amaze 🔥`,
          author: "@SportsAnalyst",
          timestamp: "6h", 
          metrics: { likes: 445, retweets: 78, replies: 45 }
        }
      ];
      
      setTweets(sampleTweets);
      
      toast({
        title: "Tweets Fetched!",
        description: `Found ${sampleTweets.length} recent sports tweets`,
      });
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch tweets. Please check your API credentials.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Twitter className="h-5 w-5 text-blue-500" />
            Connect to X (Twitter)
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Get real-time sports conversations and trending topics from X
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">API Key</label>
            <Input
              type="password"
              placeholder="Enter your Twitter API Key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>
          
          <div>
            <label className="text-sm font-medium">Bearer Token</label>
            <Input
              type="password"
              placeholder="Enter your Bearer Token"
              value={bearerToken}
              onChange={(e) => setBearerToken(e.target.value)}
            />
          </div>
          
          <Button onClick={connectToTwitter} className="w-full">
            Connect to X
          </Button>
          
          <div className="text-xs text-muted-foreground">
            <p>To get your Twitter API credentials:</p>
            <ol className="list-decimal ml-4 mt-1 space-y-1">
              <li>Visit <a href="https://developer.twitter.com" target="_blank" className="text-primary underline">developer.twitter.com</a></li>
              <li>Create a new app in your developer dashboard</li>
              <li>Generate API keys and Bearer token</li>
              <li>Paste them above to connect</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Twitter className="h-5 w-5 text-blue-500" />
            Sports Twitter Feed
          </div>
          <Badge variant="secondary" className="bg-green-100 text-green-700">
            Connected
          </Badge>
        </CardTitle>
        <div className="flex gap-2">
          <Button 
            onClick={() => fetchSportsTweets("NFL")}
            size="sm"
            disabled={loading}
          >
            NFL Tweets
          </Button>
          <Button 
            onClick={() => fetchSportsTweets("NBA")}
            size="sm" 
            disabled={loading}
          >
            NBA Tweets
          </Button>
          <Button 
            onClick={() => fetchSportsTweets("MLB")}
            size="sm"
            disabled={loading}
          >
            MLB Tweets
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        {loading ? (
          <div className="text-center py-8 text-muted-foreground">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 animate-pulse" />
            <p>Fetching latest sports tweets...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tweets.map((tweet) => (
              <div key={tweet.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm mb-2">{tweet.text}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="font-medium">{tweet.author}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {tweet.timestamp}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-primary" />
                </div>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span>❤️ {tweet.metrics.likes}</span>
                  <span>🔄 {tweet.metrics.retweets}</span>
                  <span>💬 {tweet.metrics.replies}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}