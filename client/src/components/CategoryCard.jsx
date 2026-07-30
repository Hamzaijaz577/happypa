import { useState } from 'react'
import PetalMotif from './PetalMotif'
import Reveal from './Reveal'
import TiltCard from './TiltCard'

export default function CategoryCard({ title, description, swatch, image }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <Reveal className={`grid md:grid-cols-2 gap-6 md:gap-8 items-center py-8 md:py-10 border-b border-plum/10 last:border-b-0`}>
      <TiltCard maxTilt={5} className="rounded-2xl">
        <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${swatch} border border-gold/20 shadow-card relative overflow-hidden flex items-center justify-center group`}>
          {image && (
            <img
              src={image}
              alt={title}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
          <PetalMotif
            tone="dark"
            className={`w-16 h-20 transition-opacity duration-500 ${
              image ? 'absolute bottom-3 right-3 w-10 h-12 opacity-20 group-hover:opacity-30' : 'opacity-20 group-hover:opacity-30 group-hover:scale-110'
            }`}
          />
        </div>
      </TiltCard>
      <div>
        <h3 className="font-display text-xl md:text-2xl text-plum mb-2 md:mb-3">{title}</h3>
        <p className="text-charcoal/70 leading-relaxed text-[15px] md:text-base">{description}</p>
      </div>
    </Reveal>
  )
}
