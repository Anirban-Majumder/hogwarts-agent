"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, BookOpen, Lightbulb } from "lucide-react"

interface ResearchResult {
  query: string
  summary: string
  sources: Array<{
    title: string
    url: string
    snippet: string
  }>
  relatedTopics: string[]
}

interface ResearchPanelProps {
  research: ResearchResult
  onTopicClick: (topic: string) => void
}

export function ResearchPanel({ research, onTopicClick }: ResearchPanelProps) {
  return (
    <Card className="mt-3 border-accent/20">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-accent" />
          <CardTitle className="text-sm">Research Results</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary */}
        <div>
          <h4 className="text-sm font-medium mb-2">Summary</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{research.summary}</p>
        </div>

        {/* Sources */}
        {research.sources.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2">Sources</h4>
            <div className="space-y-2">
              {research.sources.map((source, index) => (
                <div key={index} className="p-2 bg-muted/50 rounded-md">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h5 className="text-xs font-medium">{source.title}</h5>
                      <p className="text-xs text-muted-foreground mt-1">{source.snippet}</p>
                    </div>
                    {source.url !== "#" && (
                      <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Topics */}
        {research.relatedTopics.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="h-3 w-3 text-accent" />
              <h4 className="text-sm font-medium">Related Topics</h4>
            </div>
            <div className="flex flex-wrap gap-1">
              {research.relatedTopics.map((topic, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-xs cursor-pointer hover:bg-accent/20"
                  onClick={() => onTopicClick(topic)}
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
