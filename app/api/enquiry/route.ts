import { NextResponse } from 'next/server'
import { z } from 'zod'

// Trial requests from the form are emailed to you through Resend.
// Needs these in Vercel (this project → Settings → Environment Variables):
//   RESEND_API_KEY          – the same Resend key Plant Check uses
//   PLANTCHECK_ENQUIRY_TO   – where to send the enquiries (your email)
//   PLANTCHECK_ENQUIRY_FROM – optional, defaults to Plant Check <noreply@jgplantsolutions.com>

const Body = z.object({
  name: z.string().trim().min(1).max(100),
  company: z.string().trim().min(1).max(150),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(''),
  machines: z.string().trim().max(20).optional().default(''),
  message: z.string().trim().max(2000).optional().default(''),
  website: z.string().optional().default(''), // spam trap
})

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please fill in your name, company and a valid email address.' }, { status: 400 })
  }
  const b = parsed.data
  if (b.website) return NextResponse.json({ ok: true }) // bot — pretend it worked

  const key = process.env.RESEND_API_KEY
  const to = process.env.PLANTCHECK_ENQUIRY_TO
  if (!key || !to) {
    console.error('plantcheck-enquiry: RESEND_API_KEY or PLANTCHECK_ENQUIRY_TO is not set')
    return NextResponse.json({ error: 'Sorry, the form isn’t working right now. Please try again later.' }, { status: 500 })
  }

  const rows: [string, string][] = [
    ['Name', b.name], ['Company', b.company], ['Email', b.email], ['Phone', b.phone || '—'],
    ['Machines/vehicles', b.machines || '—'], ['Message', b.message || '—'],
  ]
  const html = `<h2 style="font-family:sans-serif">New Plant Check trial request</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;font-weight:bold;vertical-align:top">${k}</td><td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table>`
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.PLANTCHECK_ENQUIRY_FROM || 'Plant Check <noreply@jgplantsolutions.com>',
      to: to.split(',').map(s => s.trim()).filter(Boolean),
      reply_to: b.email,
      subject: `Plant Check trial request — ${b.company}`,
      html, text,
    }),
  })
  if (!res.ok) {
    console.error('plantcheck-enquiry: Resend error', res.status, await res.text().catch(() => ''))
    return NextResponse.json({ error: 'Sorry, that didn’t send. Please try again in a minute.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
