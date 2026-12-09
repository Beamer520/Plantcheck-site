import Link from 'next/link'
import type { Metadata } from 'next'
import EnquiryForm from './EnquiryForm'

// ---------------------------------------------------------------------------
// Things you may want to change
// ---------------------------------------------------------------------------
const DEMO_URL = 'https://jg-plant-check-demo.vercel.app'
const PRICE_PER_MACHINE = '£3'      // per machine (or vehicle) per month
const MIN_PER_MONTH = '£50'         // smallest monthly bill
const TRIAL_DAYS = 30
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: 'Plant Check — Daily Pre-Use Plant Checks on Your Phone',
  description:
    'Operators scan the QR sticker on the machine, do the pre-use check on their phone and photograph defects. ' +
    'The office sees it straight away. LOLER & PUWER certs on the QR, weekly check sheets emailed to the client, vehicle checks and mileage.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Plant Check — daily plant checks on the phone',
    description: 'Pre-use checks, defects with photos, LOLER/PUWER certs and weekly sheets — no paper.',
    images: ['/office.webp'],
  },
}

const PAPER = [
  'Sheets filled in on Friday for the whole week — or not at all',
  'A defect is written down, but nobody in the office sees it',
  'Sheets go missing in cabs and site boxes',
  'HSE or the client asks for records and you’re digging through a drawer',
]

const STEPS = [
  {
    n: 1,
    title: 'Scan the QR sticker',
    text: 'Each machine has its own QR sticker. The operator scans it with their phone camera and enters their PIN. No app to install.',
  },
  {
    n: 2,
    title: 'Tick through the check',
    text: 'The checklist for that machine type, big buttons for gloves. Defects need a note and a photo, and the operator says whether it’s still safe to use.',
  },
  {
    n: 3,
    title: 'The office knows straight away',
    text: 'Defects land on the office dashboard and in the site agent’s inbox in seconds. Clear them with a note and the job sheet when they’re fixed.',
  },
]

const FEATURES = [
  ['Two levels of defect', 'NEEDS REPAIR (safe to use) or OUT OF USE (stop). The operator chooses; the office can change it.'],
  ['LOLER & PUWER on the QR', 'Anyone who scans the sticker can view the current certificates. Expiry warnings before they run out.'],
  ['Weekly sheets to the client', 'A signed-off weekly check sheet per machine as a PDF, emailed to the client automatically on Friday or Monday — or sent by hand.'],
  ['Missed checks show up', 'A day with no check shows as NOT CHECKED until a site agent marks it not in use. No gaps you don’t know about.'],
  ['Hours and servicing', 'Hours readings on every check, with wrong-looking readings flagged. Service countdown per machine, and service history with invoices.'],
  ['Vans, cars and wagons', 'Weekly vehicle checks, mileage log with private miles, fuel receipt photos, MOT, insurance and road tax dates.'],
  ['Site agents see their sites', 'Each site agent sees and gets emails for the machines on their own sites. The office sees everything.'],
  ['Your company, your logo', 'Your logo on the app and the PDFs. Your data is kept completely separate from every other company.'],
]

const FAQ = [
  ['Do operators need to download an app?', 'No. It runs in the phone’s web browser. They scan the QR sticker and type a 6-digit PIN — that’s it.'],
  ['Who sets it up?', `I do. Send me your machine list and checklists (or use the standard ones) and I’ll set up your machines, sites and people and send the QR stickers to print. You can be checking within a day or two.`],
  ['Can we use our own checklists?', 'Yes. Each machine type has its own checklist and tyre positions, and you can edit them any time.'],
  ['Does it work with no signal?', 'The phone needs signal or site Wi-Fi to send the check. Most sites have enough; if yours doesn’t, tell me and we’ll talk it through.'],
  ['Can we try it before paying?', `Yes — a free ${TRIAL_DAYS}-day trial on your own machines, set up for you. Nothing to pay and no card details. You can also click around the demo right now.`],
  ['Who’s behind it?', 'JG Plant Solutions — run by a working plant mechanic. It was built for a UK construction company’s own plant and shaped by their operators, fitters and site agents.'],
]

function Shot({ src, alt, phone }: { src: string; alt: string; phone: boolean }) {
  return (
    <div className={phone ? 'mx-auto w-full max-w-[260px] rounded-[2rem] border-[6px] border-gray-700 bg-gray-800 p-1 shadow-2xl' : 'rounded-xl border border-gray-700 bg-gray-800 p-1 shadow-2xl'}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className={phone ? 'block w-full rounded-[1.5rem]' : 'block w-full rounded-lg'} />
    </div>
  )
}

export default function PlantCheckPage() {
  return (
    <div className="min-h-screen bg-gray-950">

      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="font-bold text-white">Plant <span className="text-brand-400">Check</span></span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-4">
            <a href={`${DEMO_URL}/admin/login`} className="hidden sm:inline text-sm text-gray-400 hover:text-white transition-colors">Live demo</a>
            <a href="#trial" className="btn-primary text-sm py-1.5 px-4">Free trial</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="max-w-6xl mx-auto px-6 pt-16 pb-16 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-brand-400 rounded-full" />
            <span className="text-brand-400 text-sm font-medium">Built by a plant mechanic, for UK sites</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Daily plant checks on the phone.<br />
            <span className="text-brand-400">Defects in the office in seconds.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl">
            Operators scan the QR sticker on the machine, tick through the pre-use check and photograph any faults.
            You get a dated record for every machine, every day — and no more paper sheets.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#trial" className="btn-primary text-base px-8 py-3 text-center">Book a free {TRIAL_DAYS}-day trial</a>
            <a href={`${DEMO_URL}/admin/login`} className="btn-secondary text-base px-8 py-3 text-center">Try the live demo</a>
          </div>
          <p className="text-gray-500 text-sm mt-4">I set it up for you. No card details. Demo logins are shown on the demo’s login page.</p>
        </div>
        <Shot src="/check.webp" alt="The pre-use check on a phone, with one item marked as a defect" phone />
      </header>

      {/* Problem */}
      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-6 py-14 grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Paper check sheets don’t work</h2>
            <p className="text-gray-400">
              Everyone on site knows it. The check is a box to tick, the defect never reaches the fitter,
              and when something goes wrong the paperwork can’t show the machine was checked.
            </p>
          </div>
          <ul className="space-y-3">
            {PAPER.map(p => (
              <li key={p} className="flex gap-3 text-gray-300">
                <span className="mt-1 text-red-400" aria-hidden="true">✗</span><span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center">How it works</h2>
        <p className="text-gray-400 text-center mb-12">About a minute a machine for the operator. Nothing to chase for the office.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map(s => (
            <div key={s.n} className="card">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 shrink-0 rounded-full bg-brand-500 text-white font-bold flex items-center justify-center">{s.n}</span>
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
              </div>
              <p className="text-gray-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Office view */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">What the office sees</h2>
            <p className="text-gray-400 mb-4">
              One screen: what’s been checked today, what hasn’t, and every open defect with the operator’s note and photos.
            </p>
            <p className="text-gray-400">
              Take a machine out of use with one click. When it’s fixed, clear it with what was done and the job sheet —
              the site agent gets an email straight away.
            </p>
          </div>
          <Shot src="/office.webp" alt="The office dashboard: machines checked today, one out of use and one needing repair, with open defects listed" phone={false} />
        </div>
      </section>

      {/* QR / certs */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-center">
          <Shot src="/qr.webp" alt="The page a machine’s QR sticker opens, showing its current LOLER and PUWER certificates" phone />
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Certificates on the machine</h2>
            <p className="text-gray-400 mb-4">
              The QR sticker isn’t just for the check. Anyone who scans it — the client, an inspector, the site manager — sees the machine’s
              current LOLER and PUWER certificates and can open the PDF. Nothing else is shown without a PIN.
            </p>
            <p className="text-gray-400">
              The office uploads them once. Plant Check warns you before they run out, and the operator sees a warning if one has expired.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-gray-800 bg-gray-900/50">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-12 text-center">Everything the office needs, in one place</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(([t, d]) => (
              <div key={t} className="card !p-5">
                <h3 className="font-semibold text-white mb-2">{t}</h3>
                <p className="text-sm text-gray-400">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Simple pricing</h2>
        <div className="card">
          <div className="text-5xl font-bold text-white">{PRICE_PER_MACHINE}<span className="text-xl font-medium text-gray-400"> per machine / month</span></div>
          <p className="text-gray-400 mt-3">Vans and cars count as machines. Minimum {MIN_PER_MONTH} a month. Unlimited operators, site agents and checks.</p>
          <ul className="mt-6 grid gap-2 text-left text-gray-300 sm:grid-cols-2 max-w-xl mx-auto">
            {['Set-up done for you', 'QR stickers ready to print', 'Your logo on the app and PDFs', 'Email support from the person who built it', 'No contract — cancel monthly', `${TRIAL_DAYS}-day free trial`].map(x => (
              <li key={x} className="flex gap-2"><span className="text-green-400" aria-hidden="true">✓</span>{x}</li>
            ))}
          </ul>
          <a href="#trial" className="btn-primary inline-block mt-8 px-8 py-3">Start the free trial</a>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gray-800 bg-gray-900/50">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">Questions</h2>
          <div className="space-y-3">
            {FAQ.map(([q, a]) => (
              <details key={q} className="card !p-5 group">
                <summary className="cursor-pointer list-none font-semibold text-white flex justify-between gap-4">
                  {q}<span className="text-brand-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-gray-400">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Trial form */}
      <section id="trial" className="max-w-2xl mx-auto px-6 py-20 scroll-mt-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center">Book your free {TRIAL_DAYS}-day trial</h2>
        <p className="text-gray-400 text-center mb-8">Tell me a bit about your plant and I’ll get back to you, usually the same evening.</p>
        <EnquiryForm />
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-600 px-6">
          <span>© {new Date().getFullYear()} JG Plant Solutions</span>
          <Link href="/privacy" className="hover:text-gray-400 transition-colors">Privacy</Link>
        </div>
      </footer>
    </div>
  )
}
