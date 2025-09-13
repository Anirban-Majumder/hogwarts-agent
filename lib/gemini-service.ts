import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

export class GeminiService {
  private chatModel
  private imageModel

  constructor() {
    this.chatModel = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    })

    this.imageModel = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-exp",
    })
  }

  async generateChatResponse(
    message: string,
    history: Array<{ role: string; content: string }> = [],
    systemPrompt?: string,
  ) {
    try {
      const conversationHistory = history.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      }))

      const fullPrompt = systemPrompt ? `${systemPrompt}\n\nUser: ${message}` : message

      const chat = this.chatModel.startChat({
        history: conversationHistory,
      })

      const result = await chat.sendMessage(fullPrompt)
      return result.response.text()
    } catch (error) {
      console.error("Gemini chat error:", error)
      throw new Error("Failed to generate chat response")
    }
  }

  async generateImagePrompt(userPrompt: string) {
    try {
      const enhancementPrompt = `Transform this into a detailed, magical image prompt suitable for AI image generation. Make it whimsical and fitting for the Harry Potter universe: "${userPrompt}"`

      const result = await this.chatModel.generateContent(enhancementPrompt)
      return result.response.text()
    } catch (error) {
      console.error("Image prompt generation error:", error)
      return userPrompt // Fallback to original prompt
    }
  }

  async performResearch(query: string) {
    try {
      const researchPrompt = `Provide comprehensive, accurate information about: "${query}". Include key facts, recent developments if relevant, and helpful context. Be informative but concise.`

      const result = await this.chatModel.generateContent(researchPrompt)
      return result.response.text()
    } catch (error) {
      console.error("Research error:", error)
      throw new Error("Failed to perform research")
    }
  }

  detectIntent(message: string) {
    const needsImage = /generate|create|make|draw|image|picture|photo|visual|illustration|show me/i.test(message)
    const needsResearch =
      /research|search|find|information|data|facts|news|current|latest|tell me about|what is|who is|how does|explain|define/i.test(
        message,
      )

    return {
      needsImage,
      needsResearch,
      isQuestion: message.includes("?"),
      isGreeting: /hello|hi|hey|good morning|good afternoon|good evening/i.test(message),
    }
  }
}

export const geminiService = new GeminiService()
