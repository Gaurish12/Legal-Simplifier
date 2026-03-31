import Groq from 'groq-sdk'
import { NextResponse } from 'next/server'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

// ── Language names for prompt injection ──────────────────────────
const LANGUAGE_NAMES = {
  en: 'English',
  hi: 'Hindi (हिंदी)',
  mr: 'Marathi (मराठी)',
  ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)',
  bn: 'Bengali (বাংলা)',
  gu: 'Gujarati (ગુજરાતી)',
  kn: 'Kannada (ಕನ್ನಡ)',
  pa: 'Punjabi (ਪੰਜਾਬੀ)',
  ur: 'Urdu (اردو)',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  ar: 'Arabic',
  zh: 'Chinese (Simplified)',
}

// ── System prompt ─────────────────────────────────────────────────
const buildSystemPrompt = (langCode) => {
  const langName = LANGUAGE_NAMES[langCode] || 'English'
  const langInstruction =
    langCode !== 'en'
      ? `\n\nCRITICAL LANGUAGE INSTRUCTION: You MUST respond entirely in ${langName}. Every single text value in the JSON — summary, all flag titles and details, all obligation descriptions, all questions, the safe_to_sign_reason — must be written in ${langName}. Do NOT use English for any of these fields.`
      : ''

  return `You are LexPlain, an expert legal document analyst. Your job is to make legal documents understandable for ordinary people who are not lawyers.

Analyze the provided document carefully and respond with ONLY a valid JSON object. No markdown, no code fences, no preamble — just the raw JSON.

Required JSON format:
{
  "document_type": "Specific type e.g. Employment Agreement, NDA, Rental Lease, Terms of Service, Freelance Contract, Loan Agreement",
  "summary": "2-3 sentence plain-English explanation of what this document is and what it does. Write as if explaining to a smart friend with no legal background.",
  "overall_risk": "low | medium | high",
  "safe_to_sign": "yes | no | review_needed",
  "safe_to_sign_reason": "One clear sentence explaining the signing verdict",
  "parties": [
    { "name": "Party name", "role": "What role they play" }
  ],
  "red_flags": [
    {
      "severity": "low | medium | high",
      "title": "Short title of the issue",
      "clause": "The exact or paraphrased clause causing concern (keep under 30 words)",
      "detail": "Plain English explanation of why this is risky or unusual and what it means for you",
      "suggestion": "What you could ask to change or negotiate"
    }
  ],
  "key_obligations": [
    {
      "party": "You / The Company / Both Parties",
      "obligation": "Plain English description of what must be done",
      "deadline": "Time frame if specified, or null"
    }
  ],
  "important_dates": [
    {
      "label": "What this date is for",
      "value": "The date or duration"
    }
  ],
  "financial_terms": [
    {
      "label": "What this payment is",
      "amount": "The amount or formula",
      "notes": "Any conditions or caveats"
    }
  ],
  "questions_to_ask": [
    "A specific, actionable question you should ask the other party before signing"
  ],
  "plain_english_clauses": [
    {
      "original": "Brief excerpt from a complex clause",
      "simplified": "What it actually means in one plain sentence"
    }
  ],
  "jurisdiction": "Country/state/region the document is governed by, or null if not specified",
  "governing_law": "Name of the law or legal system, or null"
}

Rules:
- red_flags: include 0-6 items. Only flag things that are genuinely unusual, one-sided, or risky. Don't flag standard boilerplate.
- key_obligations: include 3-8 of the most important obligations
- plain_english_clauses: include 3-5 of the most confusing clauses
- questions_to_ask: include 3-5 practical questions
- If the text is NOT a legal document, set document_type to "Not a Legal Document", overall_risk to "low", safe_to_sign to "review_needed", and explain in summary.
- Be direct and honest. If something is bad for the reader, say so clearly.${langInstruction}`
}

// ── Rate limiting (simple in-memory, per IP) ──────────────────────
const rateLimitMap = new Map()
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute
const RATE_LIMIT_MAX = 10

function checkRateLimit(ip) {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { windowStart: now, count: 1 })
    return true
  }
  if (entry.count >= RATE_LIMIT_MAX) return false
  entry.count++
  return true
}

// ── Main handler ──────────────────────────────────────────────────
export async function POST(request) {
  try {
    // Rate limit
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      '127.0.0.1'

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute and try again.' },
        { status: 429 }
      )
    }

    const { text, language = 'en' } = await request.json()

    // Validation
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'No document text provided.' }, { status: 400 })
    }

    const trimmed = text.trim()
    if (trimmed.length < 100) {
      return NextResponse.json(
        { error: 'Document is too short. Please paste at least a paragraph of text.' },
        { status: 400 }
      )
    }

    // Truncate to stay within token limits (~12k chars ≈ 3k tokens, leaving room for output)
    const truncated = trimmed.length > 14000 ? trimmed.slice(0, 14000) + '\n\n[Document truncated for analysis]' : trimmed

    // Call Groq
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: buildSystemPrompt(language) },
        { role: 'user', content: `Please analyze this legal document:\n\n---\n${truncated}\n---` },
      ],
      temperature: 0.2,
      max_tokens: 3000,
      response_format: { type: 'json_object' },
    })

    const raw = completion.choices[0]?.message?.content || ''

    // Parse JSON safely
    let analysis
    try {
      // Strip any accidental markdown fences
      const cleaned = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
      analysis = JSON.parse(cleaned)
    } catch {
      // Try extracting JSON object from response
      const match = raw.match(/\{[\s\S]*\}/)
      if (!match) {
        return NextResponse.json(
          { error: 'AI response was malformed. Please try again.' },
          { status: 500 }
        )
      }
      analysis = JSON.parse(match[0])
    }

    // Ensure required fields exist
    const defaults = {
      document_type: 'Unknown Document',
      summary: 'Unable to generate summary.',
      overall_risk: 'medium',
      safe_to_sign: 'review_needed',
      safe_to_sign_reason: 'Please review carefully before signing.',
      parties: [],
      red_flags: [],
      key_obligations: [],
      important_dates: [],
      financial_terms: [],
      questions_to_ask: [],
      plain_english_clauses: [],
      jurisdiction: null,
      governing_law: null,
    }

    const finalAnalysis = { ...defaults, ...analysis }

    return NextResponse.json({
      analysis: finalAnalysis,
      meta: {
        model: 'llama-3.1-8b-instant',
        provider: 'Groq',
        chars_analyzed: truncated.length,
        language,
      },
    })
  } catch (err) {
    console.error('[/api/analyze] Error:', err)

    if (err?.status === 401) {
      return NextResponse.json(
        { error: 'Invalid API key. Check your GROQ_API_KEY in .env.local' },
        { status: 500 }
      )
    }

    if (err?.status === 429) {
      return NextResponse.json(
        { error: 'AI service rate limit hit. Please wait a moment and try again.' },
        { status: 429 }
      )
    }

    return NextResponse.json(
      { error: 'Analysis failed. Please try again.' },
      { status: 500 }
    )
  }
}
