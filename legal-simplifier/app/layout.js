import './globals.css'

export const metadata = {
  title: 'LexPlain — Legal Document Simplifier',
  description: 'Paste any contract, NDA, or agreement and get a plain-English breakdown in seconds. Free, instant, multilingual.',
  keywords: 'legal document simplifier, contract analyzer, NDA plain english, legal AI tool',
  openGraph: {
    title: 'LexPlain — Legal Document Simplifier',
    description: 'Understand any legal document in plain English. Instant AI-powered analysis.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
