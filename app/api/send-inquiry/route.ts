import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

interface InquiryData {
  name: string
  phone: string
  topic: string
  contactMethod: 'whatsapp' | 'email' | 'phone'
}

export async function POST(request: NextRequest) {
  try {
    const body: InquiryData = await request.json()
    const { name, phone, topic, contactMethod } = body

    // Validate required fields
    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      )
    }

    if (!phone || !phone.trim()) {
      return NextResponse.json(
        { error: 'Phone number is required' },
        { status: 400 }
      )
    }

    if (!topic || !topic.trim()) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Ensure ADMIN_EMAIL is set
    const adminEmail = process.env.ADMIN_EMAIL
    if (!adminEmail) {
      console.error('ADMIN_EMAIL environment variable not set')
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    // Send admin notification email
    const result = await resend.emails.send({
      from: 'AstroKalki <noreply@astrokalki.com>',
      to: adminEmail,
      subject: `New AstroKalki inquiry from ${name}`,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 20px 0; color: #1a1a1a;">New Inquiry</h2>
          
          <div style="background: #f9f9f9; border-left: 4px solid #4a5d47; padding: 20px; margin: 20px 0; border-radius: 4px;">
            <p style="margin: 0 0 12px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 0 0 12px 0;"><strong>WhatsApp / Phone:</strong> ${phone}</p>
            <p style="margin: 0 0 12px 0;"><strong>Preferred Contact Method:</strong> ${contactMethod}</p>
            <p style="margin: 0 0 12px 0;"><strong>Message:</strong></p>
            <p style="margin: 0; white-space: pre-wrap; color: #555; line-height: 1.6;">${topic}</p>
          </div>

          <p style="font-size: 12px; color: #999; margin-top: 30px; margin-bottom: 0;">
            Submitted at ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    })

    if (result.error) {
      console.error('Email error:', result.error)
      return NextResponse.json(
        { error: 'Failed to send inquiry' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, message: 'Inquiry sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
