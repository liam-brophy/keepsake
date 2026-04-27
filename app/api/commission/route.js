/**
 * POST /api/commission
 *
 * Receives commission inquiry form submissions.
 *
 * Priority order:
 *  1. COMMISSION_FORM_ENDPOINT set → forward payload as JSON to that URL
 *  2. COMMISSION_SMTP_HOST set     → send email via Nodemailer
 *  3. Neither set (local dev)      → log to console and return success
 */
export async function POST(request) {
  try {
    const data = await request.json()
    const { name, email, details } = data

    if (!name || !email || !details) {
      return Response.json(
        { error: 'Name, email, and project details are required.' },
        { status: 400 }
      )
    }

    if (process.env.COMMISSION_FORM_ENDPOINT) {
      // Forward to a webhook (Zapier, Make, Notion API, etc.)
      const res = await fetch(process.env.COMMISSION_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(`Webhook returned ${res.status}`)

    } else if (process.env.COMMISSION_SMTP_HOST) {
      // Send via Nodemailer
      const nodemailer = await import('nodemailer')
      const transporter = nodemailer.default.createTransport({
        host: process.env.COMMISSION_SMTP_HOST,
        port: Number(process.env.COMMISSION_SMTP_PORT) || 587,
        auth: {
          user: process.env.COMMISSION_SMTP_USER,
          pass: process.env.COMMISSION_SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: process.env.COMMISSION_SMTP_USER,
        to: process.env.COMMISSION_TO_EMAIL,
        replyTo: email,
        subject: `Commission inquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Project type: ${data.projectType || 'Not specified'}`,
          `Timeline: ${data.timeline || 'Not specified'}`,
          `Budget: ${data.budget || 'Not specified'}`,
          '',
          `Details:\n${details}`,
        ].join('\n'),
      })

    } else {
      // Local dev — no delivery configured, log to terminal
      console.log('[/api/commission] No delivery method configured — logging submission:')
      console.log(JSON.stringify(data, null, 2))
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('[/api/commission]', error)
    return Response.json({ error: 'Submission failed. Please try again.' }, { status: 500 })
  }
}
