import { type NextRequest, NextResponse } from "next/server"
import { researchAgent } from "@/lib/research-agent"
import { genAI } from "@/lib/genAI" // Declare the genAI variable

interface ChatMessage {
  id: string
  content: string
  role: "user" | "assistant"
  timestamp: Date
}

interface ChatRequest {
  message: string
  history: ChatMessage[]
}

export async function POST(request: NextRequest) {
  try {
    const { message, history }: ChatRequest = await request.json()

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const needsImage = /generate|create|make|draw|image|picture|photo|visual|illustration/i.test(message)
    const needsResearch = researchAgent.isResearchQuery(message)

    let response = ""
    let imageUrl = null
    let imagePrompt = null
    let researchResults = null

    // Generate chat response
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" })

    if (needsResearch) {
      try {
        researchResults = await researchAgent.performResearch(message)
        // Include research results in the response context
      } catch (error) {
        console.error("Research failed:", error)
      }
    }

    // Build conversation history for context
    const conversationHistory = history.slice(-6).map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }))

    let systemPrompt = `You are a magical AI assistant from Hogwarts School of Witchcraft and Wizardry. You have a warm, helpful personality with a touch of whimsy and magic in your responses. You can:

1. Have natural conversations about any topic
2. Help with research and provide information
3. Generate images when requested
4. Maintain the magical theme while being genuinely helpful

Guidelines:
- Use a slightly whimsical but professional tone
- Occasionally reference magical concepts naturally (not forced)
- Be helpful and informative
- Keep responses concise but engaging
- If asked to generate an image, acknowledge it and describe what you're creating

Current user message: "${message}"`

    if (researchResults) {
      systemPrompt += `\n\nResearch Information Available:
Summary: ${researchResults.summary}
Related Topics: ${researchResults.relatedTopics.join(", ")}

Use this research information to provide a comprehensive and accurate response.`
    }

    if (needsImage) {
      systemPrompt += "\nThe user wants an image generated. Acknowledge this and describe what you're creating."
    }

    const chat = model.startChat({
      history: conversationHistory,
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      },
    })

    const result = await chat.sendMessage(systemPrompt + "\n\nUser: " + message)
    response = result.response.text()

    // Handle image generation if requested
    if (needsImage) {
      const imageKeywords = message.match(
        /(?:generate|create|make|draw|image of|picture of|photo of)\s+(.+?)(?:\.|$|,)/i,
      )
      imagePrompt = imageKeywords ? imageKeywords[1].trim() : message
      imageUrl = `/placeholder.svg?height=512&width=512&query=${encodeURIComponent(imagePrompt)}`
    }

    return NextResponse.json({
      response,
      imageUrl,
      imagePrompt,
      hasResearch: needsResearch,
      researchResults,
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      {
        error: "I'm having trouble with my magical powers right now. Please try again!",
        response:
          "I apologize, but I'm experiencing some magical interference. Could you please try your request again?",
      },
      { status: 500 },
    )
  }
}
