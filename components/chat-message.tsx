"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bot, User, ImageIcon, Search, Eye } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { ResearchPanel } from "./research-panel"

interface Message {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
  imageUrl?: string
  imagePrompt?: string
  hasResearch?: boolean
  researchResults?: any
}

interface ChatMessageProps {
  message: Message
  onImageClick: (imageUrl: string) => void
  onTopicClick?: (topic: string) => void
}

export function ChatMessage({ message, onImageClick, onTopicClick }: ChatMessageProps) {
  const isUser = message.role === "user"

  return (
    <div className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <Avatar className="w-8 h-8 border-2 border-primary/20">
        <AvatarFallback className={isUser ? "bg-secondary/10" : "bg-primary/10"}>
          {isUser ? <User className="h-4 w-4 text-secondary" /> : <Bot className="h-4 w-4 text-primary" />}
        </AvatarFallback>
      </Avatar>

      <div className={`flex-1 ${isUser ? "text-right" : ""}`}>
        <div className={`inline-block max-w-[80%] ${isUser ? "ml-auto" : ""}`}>
          {/* Message badges */}
          {!isUser && (message.hasResearch || message.imageUrl) && (
            <div className={`flex gap-1 mb-2 ${isUser ? "justify-end" : ""}`}>
              {message.hasResearch && (
                <Badge variant="outline" className="text-xs">
                  <Search className="h-3 w-3 mr-1" />
                  Research
                </Badge>
              )}
              {message.imageUrl && (
                <Badge variant="outline" className="text-xs">
                  <ImageIcon className="h-3 w-3 mr-1" />
                  Image
                </Badge>
              )}
            </div>
          )}

          {/* Message content */}
          <div className={`rounded-lg p-3 ${isUser ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          </div>

          {message.researchResults && onTopicClick && (
            <ResearchPanel research={message.researchResults} onTopicClick={onTopicClick} />
          )}

          {/* Generated image */}
          {message.imageUrl && (
            <div className="mt-3">
              <div className="relative group">
                <img
                  src={message.imageUrl || "/placeholder.svg"}
                  alt={message.imagePrompt || "Generated image"}
                  className="rounded-lg max-w-full h-auto cursor-pointer transition-transform group-hover:scale-[1.02]"
                  onClick={() => onImageClick(message.imageUrl!)}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button size="sm" variant="secondary" className="backdrop-blur-sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View Full Size
                  </Button>
                </div>
              </div>
              {message.imagePrompt && (
                <p className="text-xs text-muted-foreground mt-2 italic">"{message.imagePrompt}"</p>
              )}
            </div>
          )}

          {/* Timestamp */}
          <p className={`text-xs text-muted-foreground mt-2 ${isUser ? "text-right" : ""}`}>
            {formatDistanceToNow(message.timestamp, { addSuffix: true })}
          </p>
        </div>
      </div>
    </div>
  )
}
