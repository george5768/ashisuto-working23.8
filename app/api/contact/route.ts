import { Resend } from 'resend';
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error('Contact email failed: RESEND_API_KEY is not configured');
    return NextResponse.json({ error: 'Missing API key' }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  const { name, email, message, mobile, company } = await req.json()

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  try {
    const result = await resend.emails.send({
      from: 'updates <contact@updates.ashisuto-tech.com>', // must match your verified domain
      to: ['ashisutoglobal@ashisuto-global.com'],
      subject: 'New Contact Form Submission',
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Company Name:</strong> ${company}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `
    })

    if (result.error) {
      console.error('Resend error:', result.error)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }

    return NextResponse.json({ success: true, data: result })
  } catch (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}