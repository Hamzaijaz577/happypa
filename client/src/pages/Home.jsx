import { useState } from 'react'
import { Link } from 'react-router-dom'
import BloomCalendar from '../components/BloomCalendar'
import PetalMotif from '../components/PetalMotif'
import Reveal from '../components/Reveal'
import FloatingPetals from '../components/FloatingPetals'
import SplitText from '../components/SplitText'
import Magnetic from '../components/Magnetic'
import TiltCard from '../components/TiltCard'
import StatsStrip from '../components/StatsStrip'

const teasers = [
  {
    title: 'Flower Designs',
    desc: 'Baskets, bouquets, buttonholes, garlands, table arrangements, ornamental designs & wreaths.',
    to: '/flower-designs',
    swatch: 'from-blush/40 to-gold/20',
    image: 'https://images.unsplash.com/photo-1523693916903-027d144a2b7d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Weddings and Events',
    desc: 'Bridal flowers, corporate events, and celebrations — designed to fit the atmosphere you want.',
    to: '/events',
    swatch: 'from-lilac/40 to-plum/10',
    image: 'https://images.unsplash.com/photo-1521543832500-49e69fb2bea2?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Workshops',
    desc: 'Learn floral design with friends, in a group, or online — all materials included.',
    to: '/workshops',
    swatch: 'from-gold/30 to-blush/20',
    image: 'https://images.unsplash.com/photo-1782061932586-c8a425a67e3f?auto=format&fit=crop&w=900&q=80',
  },
]

function TeaserImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  )
}

export default function Home() {
  const [heroLoaded, setHeroLoaded] = useState(false)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-plum-radial pt-16 pb-16 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32">
        {/* slow-breathing colour blobs for depth */}
        <div className="aurora-field">
          <div className="aurora-blob w-[420px] h-[420px] -top-32 -right-20 bg-blush/20 animate-aurora-a" />
          <div className="aurora-blob w-[360px] h-[360px] -bottom-24 -left-16 bg-lilac/20 animate-aurora-b" />
        </div>

        <PetalMotif
          className="pointer-events-none absolute -top-10 -right-10 w-72 h-80 opacity-[0.06] animate-float-slow"
          style={{ '--float-rot': '4deg' }}
        />
        <PetalMotif
          className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-72 opacity-[0.05] rotate-[18deg] animate-float"
        />
        <div className="pointer-events-none absolute -top-20 -right-24 w-96 h-96 bg-blush/10 rounded-organic blur-sm" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 bg-gold/10 rounded-organic" />

        <FloatingPetals count={10} tone="dark" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 grid md:grid-cols-12 gap-10 md:gap-10 items-center">
          <div className="md:col-span-7 text-center md:text-left">
            <p className="font-script text-xl sm:text-2xl text-gold-light mb-2 sm:mb-3 animate-fadeInUp">by Deepa Nagar</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-ivory">
              <SplitText text="Bespoke Floral" as="span" className="block" />
              <SplitText
                text="Designs"
                as="span"
                className="block italic text-blush-light"
                startDelay={220}
              />
            </h1>
            <p className="mt-4 sm:mt-5 font-script text-xl sm:text-2xl text-ivory/85 animate-fadeInUp [animation-delay:200ms]">
              &ldquo;Where petals make happy memories&rdquo;
            </p>
            <p className="mt-5 sm:mt-6 text-ivory/70 max-w-md mx-auto md:mx-0 font-body text-[15px] sm:text-base leading-relaxed animate-fadeInUp [animation-delay:300ms]">
              Flower designs, weddings &amp; events, and workshops — handmade in Markfield,
              Leicestershire, and delivered &amp; shipped all over the UK.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-wrap justify-center md:justify-start gap-4 animate-fadeInUp [animation-delay:400ms]">
              <Magnetic strength={0.3}>
                <a href="#get-in-touch" className="btn-primary">
                  Send Request
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <Link to="/flower-designs" className="btn-outline">
                  See Flower Designs
                </Link>
              </Magnetic>
            </div>
          </div>

          <div className="md:col-span-5 relative max-w-[280px] sm:max-w-xs md:max-w-none mx-auto animate-fadeInUp [animation-delay:250ms]">
            <div className="orbit-ring inset-[-8px] sm:inset-[-14px] animate-spin-slow" />
            <div className="orbit-ring inset-[-16px] sm:inset-[-26px] border-blush-light/30 animate-spin-slow-rev" />
            <div className="aspect-square rounded-full bg-petal-radial border-4 border-ivory/20 shadow-premium overflow-hidden animate-float">
              <img
                src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80"
                alt="A handmade bouquet of roses by Happy Petals"
                loading="eager"
                onLoad={() => setHeroLoaded(true)}
                className={`w-full h-full object-cover transition-opacity duration-1000 animate-kenburns ${
                  heroLoaded ? 'opacity-90' : 'opacity-0'
                }`}
              />
            </div>
            <div className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 bg-ivory rounded-2xl px-4 py-3 sm:px-5 sm:py-4 shadow-xl max-w-[170px] sm:max-w-[190px] border border-gold/20 animate-float-slow">
              <p className="font-display text-sm sm:text-base text-plum leading-snug">
                We Deliver and Ship all over the UK
              </p>
            </div>
          </div>
        </div>
      </section>

      <StatsStrip />

      {/* Service teasers */}
      <section className="py-16 md:py-24 bg-ivory relative">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <Reveal className="max-w-xl mb-10 md:mb-14 text-center md:text-left mx-auto md:mx-0">
            <p className="eyebrow justify-center md:justify-start">what we offer</p>
            <h2 className="section-heading mt-1">Flowers for every moment</h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
            {teasers.map((t, i) => (
              <Reveal key={t.to} delay={i * 120}>
                <TiltCard maxTilt={6} className="rounded-2xl h-full">
                  <Link to={t.to} className="group card-premium overflow-hidden block h-full">
                    <div className={`aspect-[4/3] bg-gradient-to-br ${t.swatch} relative overflow-hidden`}>
                      <TeaserImage src={t.image} alt={t.title} />
                      <PetalMotif tone="dark" className="absolute bottom-3 right-3 w-9 h-11 opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
                    </div>
                    <div className="p-5 md:p-6">
                      <h3 className="font-display text-lg md:text-xl text-plum mb-2">{t.title}</h3>
                      <p className="text-sm text-charcoal/70 leading-relaxed">{t.desc}</p>
                      <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-gold-dark group-hover:gap-2 transition-all">
                        Explore <span aria-hidden>→</span>
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BloomCalendar />
    </>
  )
}
