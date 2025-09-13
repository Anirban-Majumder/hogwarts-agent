import { GoogleGenerativeAI } from "@google/generative-ai"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

export const chatModel = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-exp",
})

export const imageModel = genAI.getGenerativeModel({
  model: "gemini-2.0-flash-exp",
})

export async function generateChatResponse(prompt: string, history: any[] = []) {
  try {
    const chat = chatModel.startChat({
      history: history,
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      },
    })

    const result = await chat.sendMessage(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error("Chat generation error:", error)
    return "I apologize, but I'm having trouble connecting to my magical powers right now. Please try again!"
  }
}

export async function generateImagePrompt(userPrompt: string) {
  try {
    const enhancedPrompt = `Create a detailed, magical image prompt based on: "${userPrompt}". Make it whimsical and fitting for the Harry Potter universe.`

    const result = await chatModel.generateContent(enhancedPrompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error("Image prompt generation error:", error)
    return userPrompt
  }
}
