# Hogwarts AI Chat System

A magical AI-powered chat system built with Next.js, LangGraph, and Google's Gemini AI models. Features intelligent conversations, research capabilities, and image generation with a beautiful Hogwarts-themed interface.

## Features

- **Intelligent Chat**: Natural conversations powered by Gemini 2.0 Flash
- **Research Capabilities**: AI-powered research and information retrieval
- **Image Generation**: Create magical images based on text prompts
- **LangGraph Integration**: Advanced agent workflows for complex tasks
- **Hogwarts Theme**: Beautiful magical UI with animations and effects
- **Responsive Design**: Works perfectly on desktop and mobile

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **AI/ML**: Google Gemini AI, LangGraph
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Icons**: Lucide React
- **Animations**: Custom CSS animations with magical effects

## Getting Started

### Prerequisites

- Node.js 18+ 
- Google AI Studio API key (Gemini)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd hogwarts-ai-chat
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

Add your Gemini API key to `.env.local`:
\`\`\`
GEMINI_API_KEY=your_gemini_api_key_here
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Chat Interface
- Navigate to `/chat` to start chatting with the AI
- Ask questions, request research, or generate images
- The AI will automatically detect your intent and respond accordingly

### Research Capabilities
- Ask questions like "Tell me about quantum physics"
- The AI will provide comprehensive research with related topics
- Click on related topics to explore further

### Image Generation
- Request images with phrases like "Generate an image of a magical castle"
- Images will appear in the chat with options to view full-size
- Click images to open in a modal with download options

## API Endpoints

- `POST /api/chat` - Main chat endpoint
- `POST /api/research` - Research-specific endpoint  
- `POST /api/image` - Image generation endpoint

## Project Structure

\`\`\`
├── app/
│   ├── api/          # API routes
│   ├── chat/         # Chat page
│   └── page.tsx      # Landing page
├── components/
│   ├── ui/           # shadcn/ui components
│   ├── chat-*        # Chat-related components
│   └── magical-*     # Magical theme components
├── lib/
│   ├── gemini-*      # Gemini AI integration
│   ├── langgraph-*   # LangGraph agent system
│   └── research-*    # Research capabilities
└── public/           # Static assets
\`\`\`

## Customization

### Themes
The magical theme can be customized in `app/globals.css` by modifying the CSS custom properties.

### AI Behavior
Modify the system prompts in the API routes to change the AI's personality and behavior.

### Research Sources
Integrate real search APIs (Tavily, SerpAPI) in `lib/research-agent.ts` for live web search.

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

Make sure to add your `GEMINI_API_KEY` environment variable in the Vercel dashboard.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details.
