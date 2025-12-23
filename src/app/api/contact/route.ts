import { NextRequest, NextResponse } from 'next/server'
import { resend } from '@/lib/resend'

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
  honeypot?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()
    const { name, email, subject, message, honeypot } = body

    // Honeypot check - if filled, it's likely a bot
    if (honeypot) {
      return NextResponse.json({ success: true }) // Fake success
    }

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // If Resend is not configured, log and return success (for development)
    if (!resend) {
      console.log('Contact form submission (Resend not configured):')
      console.log({ name, email, subject, message })
      return NextResponse.json({ 
        success: true, 
        message: 'Message received (email sending disabled)' 
      })
    }

    // Send email via Resend
    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL || 'hello@example.com'],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #171717; border-bottom: 2px solid #e5c07b; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Subject:</strong> ${subject}</p>
          </div>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 4px;">
            <h3 style="margin-top: 0; color: #171717;">Message:</h3>
            <p style="white-space: pre-wrap; color: #525252;">${message}</p>
          </div>
          
          <p style="color: #a3a3a3; font-size: 12px; margin-top: 30px;">
            This message was sent from your photography portfolio contact form.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send message' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}

