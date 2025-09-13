import { GoogleGenerativeAI } from "@google/generative-ai"

// Initialize and export the Gemini AI instance
export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")
