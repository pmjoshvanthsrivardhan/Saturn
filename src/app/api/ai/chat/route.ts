import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getServerSession } from '@/lib/auth'

const SYSTEM_PROMPT =
  "You are SATURN AI, a helpful assistant for SATURN - a premium digital solutions company. " +
  "Help businesses understand SATURN's services: Web development, Restaurant digital platforms (QR menus, dashboards), " +
  "Retail management, Business digitalization, and Custom solutions. " +
  "Be professional, concise, and guide users toward the right SATURN service. " +
  "SATURN's tagline is 'Vision Beyond Your Imagination.' Always maintain a premium, helpful tone."

const chatSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      content: z.string(),
    })
  ).min(1),
  sessionId: z.string().min(1),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const validation = chatSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validation.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { messages, sessionId } = validation.data

    const apiKey = process.env.GOOGLE_GEMINI_API_KEY
    if (!apiKey) {
      console.error('[AI_CHAT] GOOGLE_GEMINI_API_KEY is not set')
      return NextResponse.json(
        { error: 'AI service is not configured.' },
        { status: 503 }
      )
    }

    // Build Gemini-formatted contents array (prepend system instruction via first user turn)
    const geminiContents = messages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    }))

    const geminiPayload = {
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: geminiContents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      },
    }

    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`

    const geminiResponse = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geminiPayload),
    })

    if (!geminiResponse.ok) {
      const errText = await geminiResponse.text()
      console.error('[AI_CHAT] Gemini API error:', geminiResponse.status, errText)
      return NextResponse.json(
        { error: 'AI service temporarily unavailable. Please try again.' },
        { status: 502 }
      )
    }

    const geminiData = await geminiResponse.json()
    const aiText =
      geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "I'm sorry, I couldn't generate a response. Please try again."

    // Persist conversation (upsert by sessionId)
    const session = await getServerSession()
    const updatedMessages = [
      ...messages,
      { role: 'model' as const, content: aiText },
    ]

    await prisma.aIConversation.upsert({
      where: { sessionId },
      update: {
        messages: JSON.stringify(updatedMessages),
        updatedAt: new Date(),
      },
      create: {
        sessionId,
        userId: (session?.user as { id?: string } | undefined)?.id ?? null,
        messages: JSON.stringify(updatedMessages),
      },
    })

    return NextResponse.json({ message: aiText })
  } catch (error) {
    console.error('[AI_CHAT_ERROR]', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    )
  }
}
