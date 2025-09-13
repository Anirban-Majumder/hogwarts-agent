import { type NextRequest, NextResponse } from "next/server"
import { geminiService } from "@/lib/gemini-service"

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json()

    if (!query?.trim()) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 })
    }

    const researchResults = await geminiService.performResearch(query)

    return NextResponse.json({
      results: researchResults,
      query,
    })
  } catch (error) {
    console.error("Research API error:", error)
    return NextResponse.json({ error: "Failed to perform research" }, { status: 500 })
  }
}
