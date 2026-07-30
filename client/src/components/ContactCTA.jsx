import { useState } from 'react'
import PetalMotif from './PetalMotif'
import Reveal from './Reveal'
import FloatingPetals from './FloatingPetals'
import Magnetic from './Magnetic'

export default function ContactCTA() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="get-in-touch" className="relative py-16 md:py-24 bg-plum-radial overflow-hidden">
      <div className="aurora-field">
        <div className="aurora-blob w-96 h-96 top-1/3 left-1/4 bg-lilac/10 animate-aurora-a" />
      </div>
      <FloatingPetals count={6} tone="dark" />
      <PetalMotif className="pointer-events-none absolute -top-12 -left-12 w-64 h-72 opacity-[0.05] animate-float-slow" />
      <PetalMotif className="pointer-events-none absolute -bottom-16 -right-10 w-64 h-72 opacity-[0.05] rotate-[24deg] animate-float" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal className="text-center mb-10 md:mb-12">
          <p className="font-script text-xl text-gold-light mb-1">reach out</p>
          <h2 className="font-display text-3xl md:text-4xl text-ivory mb-2">
            Get In Touch
          </h2>
          <div className="gold-rule" />
        </Reveal>

        <div className="grid md:grid-cols-5 gap-8 md:gap-10">
          {/* Form */}
          <Reveal className="md:col-span-3" delay={100}>
          <form onSubmit={handleSubmit} className="grid gap-5 bg-ivory/[0.06] border border-gold/20 rounded-2xl p-5 sm:p-8 backdrop-blur-sm shadow-premium">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm text-ivory/70 mb-1.5">Name</label>
                <input
                  id="name" name="name" required
                  value={form.name} onChange={handleChange}
                  className="w-full rounded-lg bg-ivory/10 border border-ivory/20 px-4 py-2.5 text-ivory placeholder:text-ivory/30 focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-ivory/70 mb-1.5">Email</label>
                <input
                  id="email" name="email" type="email" required
                  value={form.email} onChange={handleChange}
                  className="w-full rounded-lg bg-ivory/10 border border-ivory/20 px-4 py-2.5 text-ivory placeholder:text-ivory/30 focus:outline-none focus:ring-2 focus:ring-gold"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-ivory/70 mb-1.5">Message</label>
              <textarea
                id="message" name="message" required rows={4}
                value={form.message} onChange={handleChange}
                className="w-full rounded-lg bg-ivory/10 border border-ivory/20 px-4 py-2.5 text-ivory placeholder:text-ivory/30 focus:outline-none focus:ring-2 focus:ring-gold"
                placeholder="Tell us about your order, event, or workshop request…"
              />
            </div>

            <Magnetic strength={0.25} className="justify-self-start">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send Request'}
              </button>
            </Magnetic>

            {status === 'sent' && (
              <p className="text-lilac text-sm">Thanks — we'll get back to you shortly.</p>
            )}
            {status === 'error' && (
              <p className="text-blush-light text-sm">
                Something went wrong sending that. Please try again in a moment.
              </p>
            )}
          </form>
          </Reveal>

          {/* Details */}
          <Reveal className="md:col-span-2 grid gap-6 md:gap-8 text-ivory/80" delay={200}>
            <div>
              <p className="font-display text-lg text-ivory mb-2">Address</p>
              <p className="text-sm leading-relaxed">
                6 Robinson Way<br />
                Markfield<br />
                Leicestershire<br />
                LE67 9QQ
              </p>
            </div>
            <div>
              <p className="font-display text-lg text-ivory mb-2">Contact</p>
              <p className="text-sm leading-relaxed">
                T: 07515 737158<br />
                E: happypetalsleics@gmail.com<br />
                W: www.happypetals.co.uk
              </p>
            </div>
            <div>
              <p className="font-display text-lg text-ivory mb-2">Visiting</p>
              <p className="text-sm leading-relaxed">Call us prior to visiting us</p>
            </div>
            <div>
              <p className="font-display text-lg text-ivory mb-2">We Deliver and Ship all over the UK</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
