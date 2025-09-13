import { StateGraph, END } from "@langchain/langgraph"
import { type BaseMessage, HumanMessage, AIMessage } from "@langchain/core/messages"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"

// Agent state interface
interface AgentState {
  messages: BaseMessage[]
  userQuery: string
  needsResearch: boolean
  needsImage: boolean
  researchResults?: string
  imagePrompt?: string
  finalResponse: string
}

// Initialize Gemini model
const model = new ChatGoogleGenerativeAI({
  modelName: "gemini-2.0-flash-exp",
  temperature: 0.7,
})

// Research function (placeholder - would integrate with actual search API)
async function performResearch(query: string): Promise<string> {
  // This would integrate with a real search API like Tavily, SerpAPI, etc.
  return `Research results for: ${query}. This is a placeholder for actual research functionality.`
}

// Image generation function using Gemini
async function generateImage(prompt: string): Promise<string> {
  try {
    // This would use the actual Gemini image generation API
    // For now, returning a placeholder URL
    return `/placeholder.svg?height=400&width=400&query=${encodeURIComponent(prompt)}`
  } catch (error) {
    console.error("Image generation error:", error)
    return `/placeholder.svg?height=400&width=400&query=magical%20image`
  }
}

// Agent nodes
async function analyzeQuery(state: AgentState): Promise<Partial<AgentState>> {
  const lastMessage = state.messages[state.messages.length - 1]
  const userQuery = lastMessage.content as string

  // Simple keyword detection for research and image needs
  const needsResearch = /research|search|find|information|data|facts|news|current|latest/i.test(userQuery)
  const needsImage = /image|picture|photo|generate|create|draw|visual|illustration/i.test(userQuery)

  return {
    userQuery,
    needsResearch,
    needsImage,
  }
}

async function researchNode(state: AgentState): Promise<Partial<AgentState>> {
  if (!state.needsResearch) {
    return {}
  }

  const researchResults = await performResearch(state.userQuery)
  return { researchResults }
}

async function imageGenerationNode(state: AgentState): Promise<Partial<AgentState>> {
  if (!state.needsImage) {
    return {}
  }

  // Extract image prompt from user query or generate one
  const imagePrompt =
    state.userQuery.includes("image") || state.userQuery.includes("generate")
      ? state.userQuery
      : `Create an image related to: ${state.userQuery}`

  return { imagePrompt }
}

async function responseNode(state: AgentState): Promise<Partial<AgentState>> {
  let systemPrompt = `You are a magical AI assistant from Hogwarts. Respond in a helpful, slightly whimsical tone that fits the magical theme. `

  if (state.researchResults) {
    systemPrompt += `Use this research information: ${state.researchResults}. `
  }

  if (state.imagePrompt) {
    systemPrompt += `The user requested an image with prompt: ${state.imagePrompt}. Acknowledge that you're generating this image. `
  }

  const response = await model.invoke([{ role: "system", content: systemPrompt }, ...state.messages])

  return {
    finalResponse: response.content as string,
    messages: [...state.messages, new AIMessage(response.content as string)],
  }
}

// Create the graph
const workflow = new StateGraph<AgentState>({
  channels: {
    messages: [],
    userQuery: "",
    needsResearch: false,
    needsImage: false,
    researchResults: "",
    imagePrompt: "",
    finalResponse: "",
  },
})

// Add nodes
workflow.addNode("analyze", analyzeQuery)
workflow.addNode("research", researchNode)
workflow.addNode("imageGen", imageGenerationNode)
workflow.addNode("respond", responseNode)

// Add edges
workflow.addEdge("analyze", "research")
workflow.addEdge("analyze", "imageGen")
workflow.addEdge("research", "respond")
workflow.addEdge("imageGen", "respond")
workflow.addEdge("respond", END)

// Set entry point
workflow.setEntryPoint("analyze")

// Compile the graph
export const agent = workflow.compile()

// Helper function to run the agent
export async function runAgent(userMessage: string, previousMessages: BaseMessage[] = []) {
  const initialState: AgentState = {
    messages: [...previousMessages, new HumanMessage(userMessage)],
    userQuery: userMessage,
    needsResearch: false,
    needsImage: false,
    finalResponse: "",
  }

  const result = await agent.invoke(initialState)

  return {
    response: result.finalResponse,
    needsImage: result.needsImage,
    imagePrompt: result.imagePrompt,
    imageUrl: result.needsImage ? await generateImage(result.imagePrompt || userMessage) : null,
  }
}
