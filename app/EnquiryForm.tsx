'use client'

import { useState } from 'react'

export default function EnquiryForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending'); setError('')
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'That didn’t send. Please try again.')
      setState('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'That didn’t send. Please try again.')
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className="card text-center">
        <div className="text-3xl mb-2" aria-hidden="true">✓</div>
        <h3 className="text-xl font-semibold text-white mb-2">Thanks — that’s with me</h3>
        <p className="text-gray-400">I’ll be in touch shortly to get your trial set up. In the meantime, have a look around the demo.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="card grid gap-4 sm:grid-cols-2">
      <div>
        <label className="label" htmlFor="pc-name">Your name</label>
        <input id="pc-name" name="name" className="input" required maxLength={100} autoComplete="name" />
      </div>
      <div>
        <label className="label" htmlFor="pc-company">Company</label>
        <input id="pc-company" name="company" className="input" required maxLength={150} autoComplete="organization" />
      </div>
      <div>
        <label className="label" htmlFor="pc-email">Email</label>
        <input id="pc-email" name="email" type="email" className="input" required maxLength={200} autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="pc-phone">Phone (optional)</label>
        <input id="pc-phone" name="phone" type="tel" className="input" maxLength={40} autoComplete="tel" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="pc-machines">Roughly how many machines and vehicles?</label>
        <select id="pc-machines" name="machines" className="input" defaultValue="">
          <option value="">Choose…</option>
          <option>1–10</option><option>11–25</option><option>26–50</option><option>51–100</option><option>100+</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="pc-message">Anything else? (optional)</label>
        <textarea id="pc-message" name="message" rows={4} className="input" maxLength={2000}
          placeholder="e.g. what you use now, which machine types, vans as well…" />
      </div>
      {/* Spam trap: people never see this field; bots fill it in */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pc-website">Website</label>
        <input id="pc-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p className="sm:col-span-2 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-300">{error}</p>}
      <div className="sm:col-span-2">
        <button className="btn-primary w-full py-3 text-base" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Book my free trial'}
        </button>
        <p className="mt-2 text-xs text-gray-500 text-center">I’ll only use your details to reply about Plant Check. <a href="/privacy" className="underline hover:text-gray-300">Privacy</a></p>
      </div>
    </form>
  )
}
