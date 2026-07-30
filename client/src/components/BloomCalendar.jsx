import Reveal from './Reveal'

const months = [
  { m: 'Jan', flower: 'Amaryllis', note: 'bold winter colour' },
  { m: 'Feb', flower: 'Anemone', note: 'delicate, dark-eyed' },
  { m: 'Mar', flower: 'Daffodil', note: 'first sign of spring' },
  { m: 'Apr', flower: 'Tulip', note: 'clean, graphic lines' },
  { m: 'May', flower: 'Peony', note: 'full, romantic blooms' },
  { m: 'Jun', flower: 'Sweet Pea', note: 'scented cottage-garden' },
  { m: 'Jul', flower: 'Dahlia', note: 'rich summer texture' },
  { m: 'Aug', flower: 'Sunflower', note: 'warm, wide-faced' },
  { m: 'Sep', flower: 'Chrysanthemum', note: 'reliable autumn colour' },
  { m: 'Oct', flower: 'Rose Hip', note: 'foraged, rustic' },
  { m: 'Nov', flower: 'Amaryllis Bud', note: 'festive anticipation' },
  { m: 'Dec', flower: 'Holly & Fir', note: 'evergreen, fragrant' },
]

export default function BloomCalendar() {
  return (
    <section id="bloom-calendar" className="py-14 md:py-20 bg-ivory">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Reveal className="max-w-xl mb-8 md:mb-10">
          <p className="eyebrow">what's in season</p>
          <h2 className="section-heading mt-1">The Bloom Calendar</h2>
          <p className="mt-3 text-charcoal/70 leading-relaxed text-[15px] md:text-base">
            Every bouquet we send follows the season, not a catalogue. Scroll through the year
            to see what's cut fresh this month.
          </p>
        </Reveal>

        <Reveal delay={150} className="bloom-scroll flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 sm:-mx-6 sm:px-6 snap-x snap-mandatory">
          {months.map((item, i) => (
            <div
              key={item.m}
              className="snap-start shrink-0 w-44 rounded-2xl border border-gold/20 bg-white shadow-card p-5 hover:border-gold/60 hover:shadow-premium hover:-translate-y-1 hover:animate-pulse-glow transition-all duration-300"
            >
              <span className="font-display text-xs tracking-[0.2em] text-gold-dark uppercase">
                {item.m}
              </span>
              <p className="font-display text-lg text-plum mt-2 leading-snug">{item.flower}</p>
              <p className="text-xs text-charcoal/60 mt-2">{item.note}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
