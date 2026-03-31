'use client'

import { useState, useEffect } from 'react'
import DocumentInput from './components/DocumentInput'
import AnalysisResult from './components/AnalysisResult'

// ── History helpers ───────────────────────────────────────────────
const HISTORY_KEY = 'lexplain_history'
const MAX_HISTORY = 10

function loadHistory() {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
  } catch {
    return []
  }
}

function saveToHistory(analysis, meta) {
  try {
    const history = loadHistory()
    const entry = {
      id: Date.now(),
      document_type: analysis.document_type,
      safe_to_sign: analysis.safe_to_sign,
      overall_risk: analysis.overall_risk,
      summary_preview: analysis.summary?.slice(0, 120),
      timestamp: new Date().toISOString(),
      analysis,
      meta,
    }
    const updated = [entry, ...history].slice(0, MAX_HISTORY)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated))
    return updated
  } catch {
    return []
  }
}

// ── Risk badge ────────────────────────────────────────────────────
const RISK_COLORS = {
  low: 'bg-sage-100 text-sage-700',
  medium: 'bg-gold-100 text-gold-700',
  high: 'bg-danger-100 text-danger-700',
}

const VERDICT_COLORS = {
  yes: 'bg-sage-100 text-sage-700',
  no: 'bg-danger-100 text-danger-700',
  review_needed: 'bg-gold-100 text-gold-700',
}

// ── Features list for hero ────────────────────────────────────────
const FEATURES = [
  { icon: '⚖️', text: 'Red flag detection' },
  { icon: '🌐', text: '12 languages' },
  { icon: '📋', text: 'Key obligations' },
  { icon: '❓', text: 'Questions to ask' },
  { icon: '🔒', text: 'Private & secure' },
  { icon: '⚡', text: 'Instant results' },
]

export default function Home() {
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)

  useEffect(() => {
    setHistory(loadHistory())
  }, [])

  async function handleAnalyze(text, language) {
    setIsLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language }),
      })

      const data = await res.json()

      if (!res.ok || data.error) {
        throw new Error(data.error || 'Analysis failed.')
      }

      setResult(data)
      const updated = saveToHistory(data.analysis, data.meta)
      setHistory(updated)

      // Smooth scroll to result
      setTimeout(() => {
        document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  function handleReset() {
    setResult(null)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function loadFromHistory(entry) {
    setResult({ analysis: entry.analysis, meta: entry.meta })
    setShowHistory(false)
    setTimeout(() => {
      document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--paper)' }}>

      {/* ── Header ── */}
      <header className="border-b border-ink-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-ink-900 flex items-center justify-center">
              <span className="text-gold-300 font-display font-bold text-xs">L</span>
            </div>
            <span className="font-display font-semibold text-ink-900 text-lg">LexPlain</span>
            <span className="tag bg-gold-100 text-gold-700 border border-gold-200 hidden sm:inline-flex">
              Beta
            </span>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="text-sm text-ink-500 hover:text-ink-700 border border-ink-200 rounded-xl px-3 py-1.5 transition-colors flex items-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                History ({history.length})
              </button>
            )}
            <a
              href="https://console.groq.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-ink-400 hover:text-ink-600 transition-colors hidden sm:block"
            >
              Powered by Groq
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10 pb-20">

        {/* ── Hero ── */}
        {!result && (
          <div className="text-center mb-12 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink-900 leading-tight mb-4">
              Understand any
              <br />
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #d4960f, #8f550d)' }}>
                legal document
              </span>
            </h1>
            <p className="text-ink-500 text-lg max-w-xl mx-auto leading-relaxed mb-8">
              Paste any contract, NDA, rental agreement, or terms of service.
              Get a plain-English breakdown in seconds — free, private, no login.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {FEATURES.map((f, i) => (
                <span
                  key={f.text}
                  className="inline-flex items-center gap-1.5 text-sm text-ink-600 bg-white border border-ink-100 rounded-full px-3 py-1.5 animate-fade-up"
                  style={{ animationDelay: `${100 + i * 40}ms`, animationFillMode: 'forwards', opacity: 0 }}
                >
                  <span style={{ fontSize: '14px' }}>{f.icon}</span>
                  {f.text}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ── History panel ── */}
        {showHistory && history.length > 0 && (
          <div className="mb-6 bg-white rounded-2xl border border-ink-100 overflow-hidden animate-fade-in" style={{ animationFillMode: 'forwards' }}>
            <div className="px-5 py-3.5 border-b border-ink-100 flex items-center justify-between">
              <h3 className="font-semibold text-ink-800 text-sm">Recent analyses</h3>
              <button
                onClick={() => {
                  if (confirm('Clear all history?')) {
                    localStorage.removeItem(HISTORY_KEY)
                    setHistory([])
                    setShowHistory(false)
                  }
                }}
                className="text-xs text-ink-400 hover:text-danger-600 transition-colors"
              >
                Clear all
              </button>
            </div>
            <div className="divide-y divide-ink-50">
              {history.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => loadFromHistory(entry)}
                  className="w-full text-left px-5 py-3.5 hover:bg-ink-50 transition-colors flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-ink-800 truncate">{entry.document_type}</span>
                      <span className={`tag text-xs flex-shrink-0 ${RISK_COLORS[entry.overall_risk]}`}>
                        {entry.overall_risk}
                      </span>
                    </div>
                    <p className="text-xs text-ink-400 line-clamp-1">{entry.summary_preview}</p>
                  </div>
                  <span className="text-xs text-ink-300 flex-shrink-0 mt-0.5">
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Input ── */}
        {!result && (
          <div
            className="bg-white rounded-2xl border border-ink-100 p-6 shadow-sm animate-fade-up"
            style={{ animationDelay: '80ms', animationFillMode: 'forwards', opacity: 0 }}
          >
            <DocumentInput onAnalyze={handleAnalyze} isLoading={isLoading} />
          </div>
        )}

        {/* ── Loading skeleton ── */}
        {isLoading && (
          <div className="mt-8 space-y-4 animate-fade-in" style={{ animationFillMode: 'forwards' }}>
            <div className="bg-white rounded-2xl border border-ink-100 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-ink-100 animate-shimmer" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-ink-100 rounded-lg animate-shimmer w-48" />
                  <div className="h-3 bg-ink-50 rounded-lg animate-shimmer w-32" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-ink-100 rounded-lg animate-shimmer" />
                <div className="h-3 bg-ink-100 rounded-lg animate-shimmer w-5/6" />
                <div className="h-3 bg-ink-100 rounded-lg animate-shimmer w-4/6" />
              </div>
            </div>
            <div className="text-center text-sm text-ink-400 animate-pulse-slow">
              Analyzing your document with AI…
            </div>
          </div>
        )}

        {/* ── Error ── */}
        {error && !isLoading && (
          <div className="mt-6 bg-danger-50 border border-danger-100 rounded-2xl p-5 animate-fade-in" style={{ animationFillMode: 'forwards' }}>
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-danger-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <div>
                <p className="font-semibold text-danger-800 text-sm">Analysis failed</p>
                <p className="text-danger-700 text-sm mt-0.5">{error}</p>
                {error.includes('API key') && (
                  <p className="text-danger-600 text-xs mt-2">
                    Get a free key at{' '}
                    <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="underline">
                      console.groq.com
                    </a>{' '}
                    and add it to your <code className="font-mono">.env.local</code> file.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── Result ── */}
        {result && !isLoading && (
          <div id="result">
            <AnalysisResult
              analysis={result.analysis}
              meta={result.meta}
              onReset={handleReset}
            />
          </div>
        )}

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-ink-100 py-8 text-center">
        <p className="text-xs text-ink-300">
          LexPlain · Built with{' '}
          <a href="https://groq.com" className="hover:text-ink-500 transition-colors" target="_blank" rel="noopener noreferrer">
            Groq
          </a>{' '}
          +{' '}
          <a href="https://nextjs.org" className="hover:text-ink-500 transition-colors" target="_blank" rel="noopener noreferrer">
            Next.js
          </a>
          {' '}· Not legal advice
        </p>
      </footer>
    </div>
  )
}
