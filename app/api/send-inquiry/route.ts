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

    // Validation
    if (!name || !phone || !topic) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Send confirmation email to user
    const userEmailResult = await resend.emails.send({
      from: 'AstroKalki <noreply@astrokalki.com>',
      to: phone.includes('@') ? phone : 'inquiry@astrokalki.com',
      subject: 'Your message has been received',
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <h1 style="font-size: 28px; font-weight: 600; margin: 0 0 20px 0; color: #1a1a1a;">Message received.</h1>
          <p style="font-size: 16px; line-height: 1.6; color: #666; margin: 0 0 20px 0;">
            Thank you for reaching out, <strong>${name}</strong>.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #666; margin: 0 0 20px 0;">
            Your message about <em>"${topic.substring(0, 50)}${topic.length > 50 ? '...' : ''}"</em> has been received.
          </p>
          <p style="font-size: 16px; line-height: 1.6; color: #666; margin: 0 0 20px 0;">
            You will hear back within 24 hours via ${contactMethod === 'whatsapp' ? 'WhatsApp' : contactMethod === 'email' ? 'email' : 'phone call'}.
          </p>
          <div style="border-top: 1px solid #e5e5e5; padding-top: 20px; margin-top: 30px;">
            <p style="font-size: 14px; color: #999; margin: 0;">AstroKalki</p>
            <p style="font-size: 12px; color: #ccc; margin: 5px 0 0 0;">Private guidance for life's weight.</p>
          </div>
        </div>
      `,
    })

    if (userEmailResult.error) {
      console.error('User email error:', userEmailResult.error)
      return NextResponse.json(
        { error: 'Failed to send confirmation email' },
        { status: 500 }
      )
    }

    // Send notification email to admin
    const adminEmailResult = await resend.emails.send({
      from: 'AstroKalki <noreply@astrokalki.com>',
      to: process.env.ADMIN_EMAIL || 'admin@astrokalki.com',
      subject: `New inquiry from ${name}`,
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 20px 0; color: #1a1a1a;">New Inquiry</h2>
          
          <div style="background: #f9f9f9; border-left: 4px solid #4a5d47; padding: 20px; margin: 20px 0; border-radius: 4px;">
            <p style="margin: 0 0 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 0 0 10px 0;"><strong>Contact:</strong> ${phone}</p>
            <p style="margin: 0 0 10px 0;"><strong>Preferred Method:</strong> ${contactMethod}</p>
            <p style="margin: 0;"><strong>Topic:</strong></p>
            <p style="margin: 10px 0 0 0; white-space: pre-wrap; color: #666;">${topic}</p>
          </div>

          <p style="font-size: 14px; color: #999; margin-top: 30px;">
            Sent at ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    })

    if (adminEmailResult.error) {
      console.error('Admin email error:', adminEmailResult.error)
      // Don't fail the request if admin email fails
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully',
      },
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
