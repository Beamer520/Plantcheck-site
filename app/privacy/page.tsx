import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Privacy — Plant Check', alternates: { canonical: '/privacy' } }

export default function Privacy() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 text-gray-300 space-y-5">
      <Link href="/" className="text-brand-400 hover:text-brand-300 text-sm">← Plant Check</Link>
      <h1 className="text-3xl font-bold text-white">Privacy</h1>
      <p>This website is run by JG Plant Solutions, which makes Plant Check.</p>
      <h2 className="text-xl font-semibold text-white pt-2">What this site collects</h2>
      <p>
        Only what you type into the trial form: your name, company, email, phone number (if you give it), roughly how many machines you have,
        and your message. The site doesn’t use advertising or tracking cookies.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">What it’s used for</h2>
      <p>
        To reply to you about Plant Check and, if you go ahead, to set up your trial. It isn’t sold, shared for marketing,
        or added to a mailing list without asking you.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Where it goes</h2>
      <p>
        The form is sent to me by email using Resend. The site is hosted on Vercel. Both act only on my instructions.
        Enquiries that don’t lead anywhere are deleted within 12 months.
      </p>
      <h2 className="text-xl font-semibold text-white pt-2">Your rights</h2>
      <p>
        You can ask to see, correct or delete what I hold about you at any time — just reply to any email from me.
        If you’re unhappy with how your details are handled you can complain to the Information Commissioner’s Office (ico.org.uk).
      </p>
    </main>
  )
}
