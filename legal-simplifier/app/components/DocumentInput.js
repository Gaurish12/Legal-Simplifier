'use client'

import { useState, useRef, useCallback } from 'react'

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
  { code: 'mr', label: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', label: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', label: 'తెలుగు', flag: '🇮🇳' },
  { code: 'bn', label: 'বাংলা', flag: '🇧🇩' },
  { code: 'gu', label: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', label: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
]

const SAMPLE_DOCS = [
  {
    label: 'NDA snippet',
    text: `NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement ("Agreement") is entered into as of the date last signed below between TechCorp Ltd ("Company") and the individual named below ("Recipient").

1. CONFIDENTIAL INFORMATION. Recipient acknowledges that during the course of their engagement, they may be exposed to confidential, proprietary, and trade secret information belonging to the Company.

2. NON-DISCLOSURE. Recipient agrees not to disclose, reveal, report, or use, for any purpose, any Confidential Information without prior written authorization. This obligation shall continue for a period of FIVE (5) years after termination.

3. NON-COMPETE. Recipient shall not, for a period of TWO (2) years following the termination of this Agreement, directly or indirectly engage in any business competitive with the Company within a 50-mile radius or globally on the internet.

4. LIQUIDATED DAMAGES. Recipient agrees that any breach of this Agreement will result in liquidated damages of $500,000 USD per incident, which the parties agree represents a reasonable estimate of the harm that would result.

5. ATTORNEY'S FEES. In any legal action arising under this Agreement, the prevailing party shall be entitled to recover all costs and attorney's fees from the non-prevailing party.

6. JURISDICTION. This Agreement shall be governed by the laws of the State of Delaware, USA, regardless of where the Recipient resides.`,
  },
  {
    label: 'Freelance contract',
    text: `FREELANCE SERVICE AGREEMENT

This Agreement is entered into between StartupXYZ ("Client") and Freelancer ("Service Provider").

SERVICES: Service Provider agrees to design and develop a mobile application as per specifications discussed verbally.

PAYMENT: Client will pay Rs. 50,000 upon completion. No advance payment will be made. Payment will be processed within 90 days of invoice submission, subject to Client's satisfaction.

OWNERSHIP: All work product, including source code, designs, and assets, shall become the exclusive property of Client upon payment. Service Provider waives all moral rights.

REVISIONS: Service Provider shall provide unlimited revisions until Client is satisfied, with no additional charge.

TERMINATION: Client may terminate this agreement at any time with 24 hours notice. In such case, Service Provider shall not be entitled to any compensation for work completed.

EXCLUSIVITY: During the term of this agreement and for 12 months after, Service Provider shall not work with any company in the mobile app development space.

LIABILITY: Service Provider shall be fully liable for any damages, losses, or claims arising from the Services, with no cap on liability.`,
  },
]

export default function DocumentInput({ onAnalyze, isLoading }) {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('en')
  const [dragOver, setDragOver] = useState(false)
  const [fileInfo, setFileInfo] = useState(null)
  const [uploadError, setUploadError] = useState('')
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()
  const textareaRef = useRef()

  const charCount = text.length
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const isReady = text.trim().length >= 100

  const handleFile = useCallback(async (file) => {
    if (!file) return
    setUploadError('')

    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      setUploadError('File too large. Max 10MB.')
      return
    }

    const validTypes = ['application/pdf', 'text/plain']
    const validExts = ['.pdf', '.txt']
    const ext = '.' + file.name.split('.').pop().toLowerCase()

    if (!validTypes.includes(file.type) && !validExts.includes(ext)) {
      setUploadError('Only PDF and TXT files are supported.')
      return
    }

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/parse-pdf', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (data.error) {
        setUploadError(data.error)
        return
      }

      setText(data.text)
      setFileInfo({ name: file.name, pages: data.pages, chars: data.text.length })
      textareaRef.current?.focus()
    } catch {
      setUploadError('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }, [])

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setDragOver(false)
      const file = e.dataTransfer.files[0]
      handleFile(file)
    },
    [handleFile]
  )

  const loadSample = (sample) => {
    setText(sample.text)
    setFileInfo(null)
    setUploadError('')
    textareaRef.current?.focus()
  }

  const clear = () => {
    setText('')
    setFileInfo(null)
    setUploadError('')
  }

  return (
    <div className="space-y-4">

      {/* ── Top bar: language + samples ── */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-400 font-medium uppercase tracking-wide">Output language</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-sm border border-ink-200 rounded-xl px-3 py-1.5 bg-white text-ink-700 focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-400 cursor-pointer"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.flag} {l.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-400">Try a sample:</span>
          {SAMPLE_DOCS.map((s) => (
            <button
              key={s.label}
              onClick={() => loadSample(s)}
              className="text-xs border border-ink-200 rounded-xl px-3 py-1.5 text-ink-600 hover:bg-ink-50 hover:border-ink-300 transition-colors"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Main input area ── */}
      <div
        className={`relative rounded-2xl border-2 transition-all duration-200 ${
          dragOver
            ? 'border-gold-400 bg-gold-50'
            : text
            ? 'border-ink-200 bg-white'
            : 'border-dashed border-ink-200 bg-ink-50 hover:border-ink-300 hover:bg-white'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        {/* Placeholder overlay when empty */}
        {!text && !uploading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-ink-100 flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <p className="text-ink-500 text-sm font-medium">Paste your document here</p>
            <p className="text-ink-400 text-xs mt-1">or drag & drop a PDF / TXT file</p>
          </div>
        )}

        {/* Loading overlay */}
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-2xl z-10">
            <div className="flex items-center gap-2 text-ink-600">
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-sm font-medium">Extracting text from PDF…</span>
            </div>
          </div>
        )}

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setFileInfo(null)
          }}
          placeholder=""
          className="w-full h-64 p-5 text-sm text-ink-700 bg-transparent resize-none focus:outline-none font-body leading-relaxed placeholder-transparent rounded-2xl"
        />

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-ink-100">
          <div className="flex items-center gap-3">
            {fileInfo ? (
              <span className="text-xs text-ink-500">
                {fileInfo.name} · {fileInfo.pages} page{fileInfo.pages !== 1 ? 's' : ''} · {fileInfo.chars.toLocaleString()} chars
              </span>
            ) : (
              <span className="text-xs text-ink-400">
                {charCount > 0 ? `${wordCount.toLocaleString()} words · ${charCount.toLocaleString()} chars` : 'Minimum 100 characters'}
              </span>
            )}
            {text && (
              <button onClick={clear} className="text-xs text-ink-400 hover:text-ink-600 transition-colors">
                Clear
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fileRef.current.click()}
              disabled={uploading}
              className="text-xs text-ink-500 border border-ink-200 rounded-xl px-3 py-1.5 hover:bg-ink-50 transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              Upload PDF
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.txt"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>
        </div>
      </div>

      {/* Upload error */}
      {uploadError && (
        <p className="text-sm text-danger-600 bg-danger-50 border border-danger-100 rounded-xl px-4 py-2.5">
          {uploadError}
        </p>
      )}

      {/* Analyze button */}
      <button
        onClick={() => onAnalyze(text, language)}
        disabled={!isReady || isLoading}
        className={`w-full py-4 rounded-2xl font-semibold text-base transition-all duration-200 flex items-center justify-center gap-3 ${
          isReady && !isLoading
            ? 'bg-ink-900 text-gold-300 hover:bg-ink-800 active:scale-[0.99] cursor-pointer shadow-sm'
            : 'bg-ink-100 text-ink-400 cursor-not-allowed'
        }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>Analyzing document…</span>
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
            <span>Analyze document</span>
          </>
        )}
      </button>

      {!isReady && text.length > 0 && (
        <p className="text-xs text-center text-ink-400">
          Need at least 100 characters ({100 - text.trim().length} more)
        </p>
      )}
    </div>
  )
}
