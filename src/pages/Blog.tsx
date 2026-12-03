import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import FinalCTA from '../components/FinalCTA'
import SoroBlog from '../components/SoroBlog'

export default function Blog() {
  const [subscribing, setSubscribing] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [email, setEmail] = useState('')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setSubscribing(true)
    try {
      await Promise.allSettled([
        fetch('https://formsubmit.co/ajax/info@fintrustglobal.ae', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            email,
            _subject: 'New Newsletter Subscription - Fintrust Global',
            _replyto: email,
          }),
        }),
        fetch('https://formspree.io/f/xwllnadp', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            email,
            _replyto: email,
            _subject: 'New Newsletter Subscription - Fintrust Global',
          }),
        }),
      ])
      setSubscribed(true)
      setEmail('')
    } catch (err) {
      console.error('Newsletter error:', err)
      setSubscribed(true)
    } finally {
      setSubscribing(false)
    }
  }

  return (
    <main className="bg-[#FCFBF8] min-h-screen text-[#212e52] selection:bg-[#212e52] selection:text-white">

      {/* ─── EDITORIAL HEADER / HERO ─── */}
      <section className="pt-36 pb-16 md:pt-48 md:pb-20 border-b border-[#212e52]/10">
        <div className="container-site max-w-[1360px]">
          <div className="max-w-4xl">
            {/* Minimal Kicker */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#212e52]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#212e52]/70">
                Fintrust Journal · UAE Financial Intelligence
              </span>
            </motion.div>

            {/* Normal Heading (matching Home page typography) */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-normal tracking-tight leading-[1.08] mb-6 text-[#1a1a1a]"
            >
              Perspectives on finance,{' '}
              <span className="block text-[#212e52]">growth & compliance.</span>
            </motion.h1>

            {/* Editorial Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg md:text-xl text-[#212e52]/60 font-light leading-relaxed max-w-2xl"
            >
              Authoritative insights, regulatory breakdowns, and strategic analysis curated for founders, CFOs, and business leaders in the UAE.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT AREA ─── */}
      <section className="py-16 md:py-24">
        <div className="container-site max-w-[1360px]">

          {/* ─── SORO BLOG EMBED ─── */}
          <SoroBlog />

          {/* ─── MINIMAL NEWSLETTER / EDITORIAL CALLOUT ─── */}
          <div className="mt-32 pt-16 border-t border-[#212e52]/10">
            <div className="rounded-2xl border border-[#212e52]/10 bg-white/60 p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#212e52]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#212e52]/70">
                    Fintrust Briefing
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#1a1a1a] mb-3">
                  Stay ahead of UAE financial regulations.
                </h3>
                <p className="text-[#212e52]/60 text-sm font-light leading-relaxed">
                  Join hundreds of UAE founders, CFOs, and executives who receive our concise, monthly briefings on tax law, audit readiness, and advisory insights.
                </p>
              </div>

              <div className="w-full lg:w-auto">
                {subscribed ? (
                  <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-[#212e52]/5 text-[#212e52] border border-[#212e52]/10 text-sm font-medium">
                    <span className="text-[#212e52]">✓</span>
                    <span>Thank you for subscribing. We&apos;ll be in touch.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md">
                    <input
                      type="email"
                      required
                      placeholder="Enter your corporate email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="px-5 py-3.5 text-xs bg-white border border-[#212e52]/15 rounded-full text-[#212e52] placeholder-[#212e52]/40 focus:outline-none focus:border-[#212e52] min-w-[260px]"
                    />
                    <button
                      type="submit"
                      disabled={subscribing}
                      className="px-6 py-3.5 bg-[#212e52] hover:bg-[#111111] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors duration-300 flex-shrink-0 disabled:opacity-75 disabled:cursor-wait"
                    >
                      {subscribing ? 'Subscribing...' : 'Subscribe'}
                    </button>
                  </form>
                )}
                <p className="text-[11px] text-[#212e52]/40 mt-3 font-light">
                  Strictly business. No spam. Unsubscribe at any time. Or{' '}
                  <Link to="/#contact" className="underline hover:text-[#212e52]">
                    contact our advisory team
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── FINAL CTA SECTION ─── */}
      <FinalCTA />
    </main>
  )
}
