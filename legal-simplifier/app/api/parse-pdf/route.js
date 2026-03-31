import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file')

    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
    }

    // File size limit: 10MB
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400 }
      )
    }

    const contentType = file.type
    const fileName = file.name?.toLowerCase() || ''

    // Handle plain text files
    if (contentType === 'text/plain' || fileName.endsWith('.txt')) {
      const text = await file.text()
      return NextResponse.json({
        text,
        pages: 1,
        method: 'text',
        filename: file.name,
      })
    }

    // Handle PDF files
    if (contentType === 'application/pdf' || fileName.endsWith('.pdf')) {
      const buffer = Buffer.from(await file.arrayBuffer())

      // Dynamically import pdf-parse (avoids issues with Next.js edge runtime)
      const pdfParse = (await import('pdf-parse')).default
      const data = await pdfParse(buffer)

      if (!data.text || data.text.trim().length < 50) {
        return NextResponse.json(
          {
            error:
              'Could not extract text from this PDF. It may be a scanned image PDF. Please copy-paste the text manually.',
          },
          { status: 422 }
        )
      }

      return NextResponse.json({
        text: data.text,
        pages: data.numpages,
        method: 'pdf-parse',
        filename: file.name,
      })
    }

    return NextResponse.json(
      { error: 'Unsupported file type. Please upload a PDF or TXT file.' },
      { status: 400 }
    )
  } catch (err) {
    console.error('[/api/parse-pdf] Error:', err)
    return NextResponse.json(
      { error: 'File parsing failed. Please try copying and pasting the text instead.' },
      { status: 500 }
    )
  }
}

// Required for binary file handling in Next.js App Router
export const config = {
  api: {
    bodyParser: false,
  },
}
