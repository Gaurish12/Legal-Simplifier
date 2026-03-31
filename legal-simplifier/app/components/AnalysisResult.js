'use client'

import { useState } from 'react'

// ── Icons (inline SVG, no external deps) ─────────────────────────
const Icon = ({ name, className = 'w-4 h-4' }) => {
  const icons = {
    alert: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
    check: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    ),
    info: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
      </svg>
    ),
    question: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    ),
    calendar: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    money: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
    translate: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
      </svg>
    ),
    copy: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
      </svg>
    ),
    chevronDown: (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
      </svg>
    ),
  }
  return icons[name] || null
}

// ── Verdict banner ────────────────────────────────────────────────
const VERDICT_STYLES = {
  yes: {
    bg: 'bg-sage-50 border-sage-200',
    icon: 'text-sage-600',
    badge: 'bg-sage-100 text-sage-800 border-sage-300',
    label: 'Generally safe to sign',
    dot: 'bg-sage-500',
  },
  no: {
    bg: 'bg-danger-50 border-danger-200',
    icon: 'text-danger-600',
    badge: 'bg-danger-100 text-danger-800 border-danger-300',
    label: 'Do not sign yet',
    dot: 'bg-danger-500',
  },
  review_needed: {
    bg: 'bg-gold-50 border-gold-200',
    icon: 'text-gold-600',
    badge: 'bg-gold-100 text-gold-800 border-gold-300',
    label: 'Review before signing',
    dot: 'bg-gold-500',
  },
}

const RISK_COLORS = {
  low: 'text-sage-700 bg-sage-50 border-sage-200',
  medium: 'text-gold-700 bg-gold-50 border-gold-200',
  high: 'text-danger-700 bg-danger-50 border-danger-200',
}

const FLAG_SEVERITY = {
  low: { dot: 'bg-gold-400', text: 'text-gold-700', label: 'Low' },
  medium: { dot: 'bg-gold-500', text: 'text-gold-800', label: 'Medium' },
  high: { dot: 'bg-danger-500', text: 'text-danger-700', label: 'High' },
}

// ── Section wrapper ───────────────────────────────────────────────
function Section({ title, icon, children, delay = 0 }) {
  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-ink-400">{icon}</span>
        <h3 className="font-display text-lg font-semibold text-ink-800">{title}</h3>
      </div>
      {children}
    </div>
  )
}

// ── Expandable clause card ────────────────────────────────────────
function ClauseCard({ original, simplified }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-ink-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-ink-50 transition-colors"
      >
        <span className="font-mono text-xs text-ink-500 leading-relaxed line-clamp-2">
          "{original}"
        </span>
        <span className={`text-ink-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <Icon name="chevronDown" className="w-4 h-4" />
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4 border-t border-ink-100 pt-3 bg-white">
          <p className="text-sm text-ink-700 leading-relaxed">
            <span className="font-semibold text-gold-600 text-xs uppercase tracking-wide mr-2">Means:</span>
            {simplified}
          </p>
        </div>
      )}
    </div>
  )
}

// ── Copy to clipboard button ──────────────────────────────────────
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={copy}
      className="flex items-center gap-1.5 text-xs text-ink-400 hover:text-ink-600 transition-colors px-2 py-1 rounded-lg hover:bg-ink-50"
    >
      <Icon name="copy" className="w-3.5 h-3.5" />
      {copied ? 'Copied!' : 'Copy report'}
    </button>
  )
}

// ── Main export ───────────────────────────────────────────────────
export default function AnalysisResult({ analysis, meta, onReset }) {
  if (!analysis) return null

  const verdict = VERDICT_STYLES[analysis.safe_to_sign] || VERDICT_STYLES.review_needed

  const reportText = `LEGAL DOCUMENT ANALYSIS — ${analysis.document_type}
Generated by LexPlain

VERDICT: ${verdict.label}
${analysis.safe_to_sign_reason}

SUMMARY
${analysis.summary}

RISK LEVEL: ${analysis.overall_risk?.toUpperCase()}
${analysis.jurisdiction ? `JURISDICTION: ${analysis.jurisdiction}` : ''}

RED FLAGS (${analysis.red_flags?.length || 0})
${(analysis.red_flags || []).map((f, i) => `${i + 1}. [${f.severity?.toUpperCase()}] ${f.title}\n   ${f.detail}\n   Suggestion: ${f.suggestion}`).join('\n\n')}

KEY OBLIGATIONS
${(analysis.key_obligations || []).map((o) => `• ${o.party}: ${o.obligation}${o.deadline ? ` (by ${o.deadline})` : ''}`).join('\n')}

QUESTIONS TO ASK BEFORE SIGNING
${(analysis.questions_to_ask || []).map((q, i) => `${i + 1}. ${q}`).join('\n')}
`

  return (
    <div className="space-y-6">

      {/* ── Verdict banner ── */}
      <div
        className={`rounded-2xl border-2 p-5 ${verdict.bg} animate-fade-in`}
        style={{ animationFillMode: 'forwards' }}
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${verdict.bg} border ${verdict.badge.split(' ')[2]}`}>
              <span className={verdict.icon}>
                {analysis.safe_to_sign === 'yes' ? (
                  <Icon name="check" className="w-5 h-5" />
                ) : analysis.safe_to_sign === 'no' ? (
                  <Icon name="alert" className="w-5 h-5" />
                ) : (
                  <Icon name="info" className="w-5 h-5" />
                )}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display font-semibold text-ink-900">{analysis.document_type}</span>
                <span className={`tag border ${RISK_COLORS[analysis.overall_risk]}`}>
                  {analysis.overall_risk} risk
                </span>
              </div>
              <p className="text-sm text-ink-600 mt-0.5">{verdict.label}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CopyButton text={reportText} />
            <button
              onClick={onReset}
              className="text-xs text-ink-500 hover:text-ink-700 transition-colors border border-ink-200 rounded-lg px-3 py-1.5 hover:bg-white"
            >
              New document
            </button>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-current border-opacity-10">
          <p className="text-sm text-ink-700 leading-relaxed">{analysis.safe_to_sign_reason}</p>
        </div>
      </div>

      {/* ── Summary ── */}
      <div
        className="bg-white rounded-2xl border border-ink-100 p-6 animate-fade-up"
        style={{ animationDelay: '60ms', animationFillMode: 'forwards' }}
      >
        <p className="text-ink-700 leading-relaxed">{analysis.summary}</p>

        {/* Parties + metadata row */}
        <div className="mt-4 pt-4 border-t border-ink-100 flex flex-wrap gap-4 text-xs text-ink-500">
          {analysis.parties?.length > 0 && (
            <span>
              <strong className="text-ink-700">Parties:</strong>{' '}
              {analysis.parties.map((p) => p.name).join(' · ')}
            </span>
          )}
          {analysis.jurisdiction && (
            <span>
              <strong className="text-ink-700">Jurisdiction:</strong> {analysis.jurisdiction}
            </span>
          )}
          {analysis.governing_law && (
            <span>
              <strong className="text-ink-700">Law:</strong> {analysis.governing_law}
            </span>
          )}
          {meta && (
            <span className="ml-auto text-ink-300">
              {meta.chars_analyzed.toLocaleString()} chars · {meta.model}
            </span>
          )}
        </div>
      </div>

      {/* ── Red flags ── */}
      {analysis.red_flags?.length > 0 && (
        <Section
          title={`Red flags (${analysis.red_flags.length})`}
          icon={<Icon name="alert" className="w-5 h-5" />}
          delay={120}
        >
          <div className="space-y-3">
            {analysis.red_flags.map((flag, i) => {
              const sev = FLAG_SEVERITY[flag.severity] || FLAG_SEVERITY.medium
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-ink-100 p-5 hover:border-ink-200 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${sev.dot}`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-semibold text-ink-800 text-sm">{flag.title}</span>
                        <span className={`tag ${sev.text} bg-transparent border border-current`} style={{ fontSize: '10px' }}>
                          {sev.label}
                        </span>
                      </div>
                      {flag.clause && (
                        <p className="font-mono text-xs text-ink-400 italic mb-2 leading-relaxed">
                          "{flag.clause}"
                        </p>
                      )}
                      <p className="text-sm text-ink-600 leading-relaxed mb-2">{flag.detail}</p>
                      {flag.suggestion && (
                        <div className="flex items-start gap-2 bg-gold-50 border border-gold-100 rounded-lg px-3 py-2">
                          <span className="text-gold-500 flex-shrink-0 mt-0.5">
                            <Icon name="info" className="w-3.5 h-3.5" />
                          </span>
                          <p className="text-xs text-gold-800 leading-relaxed">{flag.suggestion}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Section>
      )}

      {/* ── Key obligations ── */}
      {analysis.key_obligations?.length > 0 && (
        <Section
          title="Key obligations"
          icon={<Icon name="check" className="w-5 h-5" />}
          delay={180}
        >
          <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
            {analysis.key_obligations.map((ob, i) => (
              <div
                key={i}
                className={`flex gap-4 px-5 py-3.5 ${i < analysis.key_obligations.length - 1 ? 'border-b border-ink-50' : ''} hover:bg-ink-50 transition-colors`}
              >
                <span className="text-xs font-semibold text-ink-400 uppercase tracking-wide w-24 flex-shrink-0 pt-0.5">
                  {ob.party}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-ink-700 leading-relaxed">{ob.obligation}</p>
                  {ob.deadline && (
                    <p className="text-xs text-ink-400 mt-0.5 flex items-center gap-1">
                      <Icon name="calendar" className="w-3 h-3" />
                      {ob.deadline}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ── Financial terms + Dates ── */}
      {(analysis.financial_terms?.length > 0 || analysis.important_dates?.length > 0) && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-up"
          style={{ animationDelay: '240ms', animationFillMode: 'forwards' }}
        >
          {analysis.financial_terms?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-ink-400">
                  <Icon name="money" className="w-4 h-4" />
                </span>
                <h3 className="font-display text-base font-semibold text-ink-800">Financial terms</h3>
              </div>
              <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
                {analysis.financial_terms.map((ft, i) => (
                  <div
                    key={i}
                    className={`px-4 py-3 ${i < analysis.financial_terms.length - 1 ? 'border-b border-ink-50' : ''}`}
                  >
                    <p className="text-xs text-ink-400 uppercase tracking-wide">{ft.label}</p>
                    <p className="font-semibold text-ink-800 text-sm mt-0.5">{ft.amount}</p>
                    {ft.notes && <p className="text-xs text-ink-500 mt-0.5">{ft.notes}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {analysis.important_dates?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-ink-400">
                  <Icon name="calendar" className="w-4 h-4" />
                </span>
                <h3 className="font-display text-base font-semibold text-ink-800">Important dates</h3>
              </div>
              <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
                {analysis.important_dates.map((d, i) => (
                  <div
                    key={i}
                    className={`px-4 py-3 ${i < analysis.important_dates.length - 1 ? 'border-b border-ink-50' : ''}`}
                  >
                    <p className="text-xs text-ink-400 uppercase tracking-wide">{d.label}</p>
                    <p className="font-semibold text-ink-800 text-sm mt-0.5">{d.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Plain-English clause decoder ── */}
      {analysis.plain_english_clauses?.length > 0 && (
        <Section
          title="Clause decoder"
          icon={<Icon name="translate" className="w-5 h-5" />}
          delay={300}
        >
          <div className="space-y-2">
            {analysis.plain_english_clauses.map((c, i) => (
              <ClauseCard key={i} original={c.original} simplified={c.simplified} />
            ))}
          </div>
        </Section>
      )}

      {/* ── Questions to ask ── */}
      {analysis.questions_to_ask?.length > 0 && (
        <Section
          title="Ask before signing"
          icon={<Icon name="question" className="w-5 h-5" />}
          delay={360}
        >
          <div className="bg-white rounded-xl border border-ink-100 p-5">
            <ul className="space-y-3">
              {analysis.questions_to_ask.map((q, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-gold-100 text-gold-700 text-xs flex items-center justify-center flex-shrink-0 font-semibold mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-ink-700 leading-relaxed">{q}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* ── Disclaimer ── */}
      <div
        className="text-center py-4 animate-fade-in"
        style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}
      >
        <p className="text-xs text-ink-300 max-w-md mx-auto leading-relaxed">
          LexPlain provides AI-generated summaries for informational purposes only. This is not legal advice.
          For important documents, consult a qualified lawyer in your jurisdiction.
        </p>
      </div>

    </div>
  )
}
