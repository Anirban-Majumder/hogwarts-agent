import { ChatInterface } from "@/components/chat-interface"
import { MagicalBackground } from "@/components/magical-background"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Wand2 } from "lucide-react"
import Link from "next/link"

export default function ChatPage() {
  return (
    <div className="min-h-screen relative">
      <MagicalBackground />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <Wand2 className="h-6 w-6 text-primary" />
                <h1 className="text-xl font-bold text-foreground">Hogwarts AI Chat</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Interface */}
      <main className="relative z-10 h-[calc(100vh-80px)]">
        <ChatInterface />
      </main>
    </div>
  )
}
