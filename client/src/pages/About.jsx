import { useState } from 'react'
import PageHero from '../components/PageHero'
import PetalMotif from '../components/PetalMotif'
import Reveal from '../components/Reveal'

export default function About() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <PageHero
        title="About"
        tagline="Meet Deepa Nagar, the floral designer behind Happy Petals."
        image="https://images.unsplash.com/photo-1497276236755-0f85ba99a126?auto=format&fit=crop&w=900&q=80"
      />

      <section className="py-12 md:py-20 bg-ivory">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 grid md:grid-cols-12 gap-8 md:gap-10">
          <Reveal className="md:col-span-5 group">
            <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-blush/30 via-gold/20 to-lilac/30 border border-gold/20 shadow-card relative overflow-hidden flex items-center justify-center">
              <img
                src="/images/Deepa-Nagar-headshot.jpg"
                alt="Deepa Nagar, founder and floral designer at Happy Petals"
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                  loaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <PetalMotif tone="dark" className="absolute bottom-4 right-4 w-14 h-16 opacity-20" />
            </div>
          </Reveal>
          <Reveal className="md:col-span-7" delay={150}>
            <p className="eyebrow mb-1">meet the founder</p>
            <h2 className="font-display text-3xl text-plum mb-1">Deepa Nagar</h2>
            <p className="text-charcoal/50 mb-5">Floral Design and Owner</p>

            <div className="space-y-4 text-charcoal/75 leading-relaxed text-[15px]">
              <p>
                Hello and welcome to the Happy Petals family &mdash; &ldquo;where petals make
                happy moments&rdquo;.
              </p>
              <p>
                I have a passion and love for flowers which I would love to share with others
                through creating my flower arrangements and teaching at my workshops.
              </p>
              <p>
                Receiving flowers can bring so much joy and happiness along with smiles,
                laughter and cheerfulness. A unique gift of flowers is an excellent way of
                showing love, sending congratulations or expressing appreciation for someone
                else.
              </p>
              <p>
                I love to inspire and share my love of petals with everyone, whether it is a
                special day or you just want to spend time with others doing something creative.
              </p>
              <p>
                Flowers have been sparking joy in my life ever since I was introduced to
                floristry in the 1990s when I lived in Kenya. I realised that every delicate
                petal was important in telling a story or creating a memory or emotion, which
                made me smile. I knew at that point that working with flowers was what I want
                to do for the rest of my life.
              </p>
              <p>
                Since then I have been educating myself and working my way to becoming a
                professional floral designer. Happy Petals is where I have realised that dream.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
