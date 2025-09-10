import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Play, MessageSquare, Tv, Newspaper } from "lucide-react";

interface ResourceLinksProps {
  teamName: string;
  sport: string;
}

export function ResourceLinks({ teamName, sport }: ResourceLinksProps) {
  const resources = [
    {
      category: "Video Content",
      icon: Play,
      color: "text-red-600",
      links: [
        { name: "YouTube Highlights", url: `https://youtube.com/results?search_query=${teamName}+highlights` },
        { name: "Red Zone Clips", url: `https://youtube.com/results?search_query=${teamName}+red+zone` },
      ]
    },
    {
      category: "News & Analysis", 
      icon: Newspaper,
      color: "text-blue-600",
      links: [
        { name: "ESPN Team Page", url: `https://espn.com/${sport}/team/_/name/${teamName.toLowerCase().replace(' ', '')}` },
        { name: "CBS Sports", url: `https://cbssports.com/${sport}/teams` },
      ]
    },
    {
      category: "Social & Community",
      icon: MessageSquare, 
      color: "text-orange-600",
      links: [
        { name: `r/${teamName.replace(' ', '')} Subreddit`, url: `https://reddit.com/r/${teamName.replace(' ', '')}` },
        { name: "Team Twitter/X", url: `https://twitter.com/search?q=${teamName}` },
      ]
    },
    {
      category: "Insider Updates",
      icon: Tv,
      color: "text-professional-teal",
      links: [
        { name: "Adam Schefter", url: "https://twitter.com/AdamSchefter" },
        { name: "Ian Rapoport", url: "https://twitter.com/RapSheet" },
        { name: "Woj (NBA)", url: "https://twitter.com/wojespn" },
      ]
    }
  ];

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-sm flex items-center gap-2">
        <ExternalLink className="h-4 w-4 text-professional-teal" />
        Team Resources & Updates
      </h4>
      
      <div className="grid md:grid-cols-2 gap-4">
        {resources.map((category) => {
          const Icon = category.icon;
          return (
            <Card key={category.category} className="hover:shadow-sm transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${category.color}`} />
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 space-y-2">
                {category.links.map((link) => (
                  <Button
                    key={link.name}
                    size="sm"
                    variant="ghost"
                    className="w-full justify-start h-8 text-xs"
                    onClick={() => window.open(link.url, "_blank")}
                  >
                    <ExternalLink className="h-3 w-3 mr-2" />
                    {link.name}
                  </Button>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}