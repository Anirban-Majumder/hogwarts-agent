import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MagicalBackground } from "@/components/magical-background"
import { Sparkles, MessageCircle, ImageIcon, Search, Wand2 } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen relative">
      <MagicalBackground />

      {/* Header */}
      <header className="relative z-10 border-b border-border/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wand2 className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Hogwarts AI</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
              <Button asChild>
                <Link href="/chat">Start Chatting</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Sparkles className="h-16 w-16 text-primary float" />
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-full sparkle" />
                <div
                  className="absolute -bottom-1 -left-1 w-3 h-3 bg-secondary rounded-full sparkle"
                  style={{ animationDelay: "1s" }}
                />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              Welcome to <span className="text-primary">Hogwarts AI</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 leading-relaxed">
              Your magical AI companion that can chat, research, and create enchanting images. Powered by advanced AI
              magic and the wisdom of Hogwarts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="text-lg px-8 py-6">
                <Link href="/chat">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Start Your Magical Journey
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent">
                <Link href="#features">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Discover Magic
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Magical Abilities</h2>
            <p className="text-xl text-muted-foreground text-balance">
              Discover what makes our AI assistant truly magical
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Intelligent Conversations</CardTitle>
                <CardDescription>
                  Engage in natural, context-aware conversations with our AI that understands and remembers your magical
                  journey.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Research & Discovery</CardTitle>
                <CardDescription>
                  Uncover knowledge from across the magical and muggle worlds with our advanced research capabilities.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="relative">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <ImageIcon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Image Creation</CardTitle>
                <CardDescription>
                  Bring your imagination to life with AI-generated images that capture the magic of your ideas.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-20 px-4 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">About Hogwarts AI</h2>
            <div className="prose prose-lg mx-auto text-muted-foreground">
              <p className="text-xl leading-relaxed mb-6">
                Hogwarts AI combines the wonder of magic with cutting-edge artificial intelligence. Built with LangGraph
                and powered by Google's Gemini models, our AI assistant can engage in meaningful conversations, conduct
                research, and create beautiful images.
              </p>
              <p className="text-lg leading-relaxed">
                Whether you're seeking knowledge, creative inspiration, or just a friendly chat, our magical AI
                companion is here to help you on your journey of discovery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Begin?</h2>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Step into a world where AI meets magic. Start your conversation today.
            </p>
            <Button size="lg" asChild className="text-lg px-8 py-6">
              <Link href="/chat">
                <Wand2 className="mr-2 h-5 w-5" />
                Enter the Great Hall
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2024 Hogwarts AI. Made with magic and modern technology.</p>
        </div>
      </footer>
    </div>
  )
}
