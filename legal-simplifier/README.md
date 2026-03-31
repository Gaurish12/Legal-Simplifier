# LexPlain — AI Legal Document Simplifier

> Paste any contract, NDA, rental agreement, or Terms of Service.
> Get a plain-English breakdown instantly — powered by Groq's free LLaMA 3 API.

![LexPlain Screenshot](https://via.placeholder.com/800x400?text=LexPlain+Screenshot)

## Features

- **Red flag detection** — Spots one-sided clauses, unusual obligations, and risky terms
- **Plain-English summaries** — Explains what the document actually means
- **Key obligations** — Lists what each party must do
- **Clause decoder** — Translates legalese into simple language
- **Ask before signing** — AI-generated questions to negotiate
- **12 languages** — Hindi, Tamil, Telugu, Marathi, Bengali, Gujarati, Kannada, Spanish, French, Arabic, Chinese
- **PDF upload** — Drag & drop PDFs or TXT files
- **History** — Saves past analyses in your browser (localStorage)
- **Free** — Uses Groq's free tier (no credit card)
- **Private** — Documents are never stored server-side

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| AI Engine | Groq API — LLaMA 3.1 8B Instant (free) |
| PDF Parsing | pdf-parse (npm) |
| Deployment | Vercel (free tier) |

---

## Quick Start

### 1. Get a free Groq API key

Go to [console.groq.com](https://console.groq.com) and create a free account.
No credit card required. Generate an API key.

### 2. Clone and install

```bash
git clone <your-repo-url>
cd legal-simplifier
npm install
```

### 3. Configure environment

```bash
cp .env.example .env.local
```

Open `.env.local` and add your Groq API key:

```
GROQ_API_KEY=gsk_your_key_here
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deployment (Vercel — Free)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts, then add env variable:
# GROQ_API_KEY = your key
# (Vercel Dashboard → Project → Settings → Environment Variables)
```

Or deploy with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## Project Structure

```
legal-simplifier/
├── app/
│   ├── api/
│   │   ├── analyze/
│   │   │   └── route.js          # Main AI analysis endpoint
│   │   └── parse-pdf/
│   │       └── route.js          # PDF text extraction
│   ├── components/
│   │   ├── DocumentInput.js      # Input area + file upload
│   │   └── AnalysisResult.js     # Full results display
│   ├── globals.css               # Global styles
│   ├── layout.js                 # Root layout + fonts
│   └── page.js                   # Main page
├── .env.example                  # Environment variables template
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## API Reference

### `POST /api/analyze`

Analyzes a legal document with AI.

**Request body:**
```json
{
  "text": "Full document text (min 100 chars, max ~14000 chars)",
  "language": "en"
}
```

**Supported language codes:**
`en`, `hi`, `mr`, `ta`, `te`, `bn`, `gu`, `kn`, `es`, `fr`, `ar`, `zh`

**Response:**
```json
{
  "analysis": {
    "document_type": "Employment Agreement",
    "summary": "...",
    "overall_risk": "medium",
    "safe_to_sign": "review_needed",
    "safe_to_sign_reason": "...",
    "parties": [...],
    "red_flags": [...],
    "key_obligations": [...],
    "important_dates": [...],
    "financial_terms": [...],
    "questions_to_ask": [...],
    "plain_english_clauses": [...],
    "jurisdiction": "India",
    "governing_law": "..."
  },
  "meta": {
    "model": "llama-3.1-8b-instant",
    "provider": "Groq",
    "chars_analyzed": 4521,
    "language": "en"
  }
}
```

### `POST /api/parse-pdf`

Extracts text from a PDF or TXT file.

**Request:** `multipart/form-data` with `file` field

**Response:**
```json
{
  "text": "Extracted document text...",
  "pages": 3,
  "method": "pdf-parse",
  "filename": "contract.pdf"
}
```

---

## Customization

### Change the AI model

In `app/api/analyze/route.js`, change the model:

```js
model: 'llama-3.1-70b-versatile',  // More accurate, slower
model: 'llama-3.1-8b-instant',     // Fast, great for most docs (default)
model: 'mixtral-8x7b-32768',       // Longer context window
```

Check available models at [console.groq.com/docs/models](https://console.groq.com/docs/models)

### Add more languages

In `app/api/analyze/route.js`, add to `LANGUAGE_NAMES`:
```js
sw: 'Swahili',
pt: 'Portuguese',
```

Then add to `LANGUAGES` in `app/components/DocumentInput.js`.

---

## Monetization Ideas (when you're ready)

1. **Freemium** — 3 analyses/month free, ₹99/month unlimited
2. **B2B White-label** — HR teams, CA firms, co-working spaces
3. **Lawyer referral** — "Get this reviewed by a real lawyer" upsell
4. **Chrome Extension** — Analyze ToS pages with one click
5. **WhatsApp Bot** — Forward any document via WhatsApp

---

## Legal Disclaimer

LexPlain is an AI-powered tool for informational purposes only. It does not constitute legal advice. Always consult a qualified lawyer before signing important legal documents.

---

## License

MIT
