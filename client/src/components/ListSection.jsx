import { useState } from 'react'
import PetalMotif from './PetalMotif'
import Reveal from './Reveal'
import TiltCard from './TiltCard'

export default function ListSection({ title, intro, columnA, columnB, swatch, reverse, image }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <Reveal className={`grid md:grid-cols-2 gap-8 md:gap-10 items-center py-10 md:py-12 border-b border-plum/10 last:border-b-0`}>
      <div className={reverse ? 'md:order-2' : ''}>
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
      </div>
      <div className={reverse ? 'md:order-1' : ''}>
        <h3 className="font-display text-xl md:text-2xl text-plum mb-2 md:mb-3">{title}</h3>
        {intro && <p className="text-charcoal/70 leading-relaxed mb-4 md:mb-5 text-[15px] md:text-base">{intro}</p>}
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
          <ul className="space-y-1.5">
            {columnA.map((item) => (
              <li key={item} className="text-sm text-charcoal/70 flex gap-2">
                <span className="text-gold-dark mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <ul className="space-y-1.5">
            {columnB.map((item) => (
              <li key={item} className="text-sm text-charcoal/70 flex gap-2">
                <span className="text-gold-dark mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )
}
