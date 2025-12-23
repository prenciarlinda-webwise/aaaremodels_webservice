import { NextRequest, NextResponse } from 'next/server'
import { sendContactEmail } from '@/lib/email'

interface RecaptchaResponse {
  success: boolean
  score?: number
  action?: string
  challenge_ts?: string
  hostname?: string
  'error-codes'?: string[]
}

async function verifyRecaptcha(token: string): Promise<{ success: boolean; score?: number }> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY

  if (!secretKey) {
    console.warn('reCAPTCHA secret key not configured - skipping verification')
    return { success: true }
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `secret=${secretKey}&response=${token}`,
    })

    const data: RecaptchaResponse = await response.json()

    if (!data.success) {
      console.error('reCAPTCHA verification failed:', data['error-codes'])
      return { success: false }
    }

    // reCAPTCHA v3 returns a score from 0.0 to 1.0
    // 1.0 is very likely a good interaction, 0.0 is very likely a bot
    // We'll use 0.5 as the threshold
    const score = data.score ?? 1
    if (score < 0.5) {
      console.warn('reCAPTCHA score too low:', score)
      return { success: false, score }
    }

    return { success: true, score }
  } catch (error) {
    console.error('reCAPTCHA verification error:', error)
    return { success: false }
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, service, message, source, recaptchaToken } = body

    // Validation
    if (!name || !email || !phone || !service) {
      return NextResponse.json(
        { error: 'Missing required fields' },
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

    // Phone validation (basic)
    const phoneDigits = phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: 'Invalid phone number' },
        { status: 400 }
      )
    }

    // Verify reCAPTCHA
    if (recaptchaToken) {
      const recaptchaResult = await verifyRecaptcha(recaptchaToken)
      if (!recaptchaResult.success) {
        return NextResponse.json(
          { error: 'Security verification failed. Please try again.' },
          { status: 400 }
        )
      }
    } else if (process.env.RECAPTCHA_SECRET_KEY) {
      // If reCAPTCHA is configured but no token provided, reject
      return NextResponse.json(
        { error: 'Security verification required' },
        { status: 400 }
      )
    }

    // Basic spam detection
    // Check for common spam patterns
    const spamPatterns = [
      /\b(viagra|cialis|casino|lottery|winner|congratulations|claim your prize)\b/i,
      /\b(buy now|click here|act now|limited time)\b/i,
      /<\s*a\s+href/i, // HTML links
      /\[url=/i, // BBCode links
    ]

    const combinedText = `${name} ${message}`.toLowerCase()
    for (const pattern of spamPatterns) {
      if (pattern.test(combinedText)) {
        console.warn('Spam detected in form submission')
        // Silently reject spam (don't let spammers know their message was rejected)
        return NextResponse.json(
          { success: true, message: 'Email sent successfully' },
          { status: 200 }
        )
      }
    }

    // Rate limiting check (basic - check if too many requests from similar data)
    // In production, you'd want to use Redis or a database for this

    // Send email
    await sendContactEmail({
      name,
      email,
      phone,
      service,
      message: message || 'No message provided',
      source,
    })

    return NextResponse.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send email. Please try again or call us directly.' },
      { status: 500 }
    )
  }
}