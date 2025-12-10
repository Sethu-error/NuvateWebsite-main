export const dynamic = 'force-static'
export const revalidate = 0
import { NextRequest, NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validators'

interface ContactFormData {
  name: string
  email: string
  company?: string
  subject: string
  message: string
}

// Rate limiting: Simple in-memory store (use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimitStore.get(ip)

  if (!limit || now > limit.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + 60000 }) // 1 minute window
    return true
  }

  if (limit.count >= 5) {
    // Max 5 requests per minute
    return false
  }

  limit.count++
  return true
}

async function sendEmail(data: ContactFormData) {
  // TODO: Implement actual email sending
  // Example with SendGrid:
  /*
  const sgMail = require('@sendgrid/mail')
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
  
  const msg = {
    to: process.env.CONTACT_EMAIL || 'hello@nuvate.com',
    from: process.env.FROM_EMAIL || 'noreply@nuvate.com',
    subject: `New Contact Form Submission: ${data.subject}`,
    text: `
      Name: ${data.name}
      Email: ${data.email}
      Company: ${data.company || 'N/A'}
      Subject: ${data.subject}
      Message: ${data.message}
    `,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Company:</strong> ${data.company || 'N/A'}</p>
      <p><strong>Subject:</strong> ${data.subject}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, '<br>')}</p>
    `,
  }
  
  await sgMail.send(msg)
  */

  // Example with Nodemailer:
  /*
  const nodemailer = require('nodemailer')
  
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
  
  await transporter.sendMail({
    from: process.env.FROM_EMAIL || 'noreply@nuvate.com',
    to: process.env.CONTACT_EMAIL || 'hello@nuvate.com',
    subject: `New Contact Form Submission: ${data.subject}`,
    text: `...`,
    html: `...`,
  })
  */

  // Simulate email sending
  console.log('Email would be sent:', data)
  return true
}

export async function POST(request: NextRequest) {
  try {
    // Check rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown'
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    // Parse and validate request body
    const body = await request.json()

    // Check honeypot field (spam prevention)
    if (body.honeypot) {
      // Silently reject spam
      return NextResponse.json({ message: 'Thank you for your message!' }, { status: 200 })
    }

    // Validate form data
    const validationResult = contactFormSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: validationResult.error.flatten() },
        { status: 400 }
      )
    }

    // Send email
    try {
      await sendEmail(validationResult.data)
    } catch (emailError) {
      console.error('Email sending failed:', emailError)
      // Don't expose email errors to client
      return NextResponse.json(
        { error: 'Failed to send message. Please try again later.' },
        { status: 500 }
      )
    }

    // Return success response
    return NextResponse.json(
      {
        message: "Thank you for your message! We'll get back to you within 24 hours.",
        success: true,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    )
  }
}

// Optional: Add GET method to check API health
export async function GET() {
  return NextResponse.json(
    { status: 'Contact API is running', timestamp: new Date().toISOString() },
    { status: 200 }
  )
}
