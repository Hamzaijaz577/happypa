import PageHero from '../components/PageHero'
import ListSection from '../components/ListSection'
import PetalMotif from '../components/PetalMotif'
import Reveal from '../components/Reveal'

const friendBlurbs = [
  {
    title: 'Group Workshops',
    desc: 'There is a discount for more than 6 people in a group.',
  },
  {
    title: 'Virtual Workshops',
    desc: "Don't let distance be an issue — online workshops are available.",
  },
  {
    title: 'Team Building Workshops',
    desc: 'Those who play together work better together.',
  },
]

const upcomingDates = [
  { when: 'March', desc: "Mother's Day Workshops" },
  { when: 'October', desc: 'Halloween Spooky Flower Show' },
  { when: 'December', desc: 'Festive Wreath Workshops' },
]

export default function Workshops() {
  return (
    <>
      <PageHero
        title="Workshops"
        tagline="Learn floral design with friends, in a group, or online — all materials included."
        image="https://images.unsplash.com/photo-1782061932586-c8a425a67e3f?auto=format&fit=crop&w=900&q=80"
      />

      {/* Flowers with Friends intro */}
      <section className="py-12 md:py-20 bg-ivory">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="font-script text-xl sm:text-2xl md:text-3xl text-plum text-center mb-10 md:mb-14 px-2">
            &ldquo;I love to inspire and share my love of petals with everyone&rdquo;
          </p>
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-center pb-10 md:pb-14 border-b border-plum/10">
            <Reveal className="group">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-blush/40 to-gold/20 border border-gold/20 shadow-card relative overflow-hidden flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1782061932586-c8a425a67e3f?auto=format&fit=crop&w=1200&q=80"
                  alt="Hands arranging fresh flowers during a Happy Petals workshop"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <PetalMotif tone="dark" className="absolute bottom-3 right-3 w-10 h-12 opacity-20" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display text-2xl text-plum mb-3">Flowers with Friends</h2>
              <p className="text-charcoal/70 leading-relaxed mb-3">
                Workshops are a great way of spending time with friends and family, learning
                floral arrangement skills, and enjoying your creations for weeks afterwards.
              </p>
              <p className="text-charcoal/70 leading-relaxed">
                Whether it's part of a celebration or a joint activity get-together, my
                workshops are full of flowers and fun. I'm happy to host at my home, at a
                venue of your choice, or online — all materials are provided and included
                in the price.
              </p>
            </Reveal>
          </div>

          {/* three blurbs */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6 py-10 md:py-14 border-b border-plum/10">
            {friendBlurbs.map((b, i) => (
              <Reveal key={b.title} delay={i * 100} className="rounded-2xl border border-gold/20 shadow-card hover:shadow-premium hover:-translate-y-1 transition-all duration-300 p-6 bg-white">
                <h3 className="font-display text-lg text-plum mb-2">{b.title}</h3>
                <p className="text-sm text-charcoal/70 leading-relaxed">{b.desc}</p>
              </Reveal>
            ))}
          </div>

          {/* Prebook Workshops */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-start py-10 md:py-14 border-b border-plum/10">
            <Reveal>
              <h3 className="font-display text-2xl text-plum mb-3">Prebook Workshops</h3>
              <p className="text-charcoal/70 leading-relaxed mb-5">
                Come and book a place on one of my planned workshops, which happen throughout the year.
              </p>
              <ul className="space-y-1.5 mb-8">
                {['Seasonal flower arranging', 'Festive Wreath Making', "Mother's Day Floral Experience", 'Halloween Spooky Flower Show'].map((i) => (
                  <li key={i} className="text-sm text-charcoal/70 flex gap-2">
                    <span className="text-gold-dark mt-1">•</span>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="rounded-2xl border border-gold/20 bg-plum-radial p-6 shadow-premium">
              <p className="font-display text-lg text-ivory mb-4">Next Planned Workshop Dates</p>
              <ul className="space-y-3">
                {upcomingDates.map((d) => (
                  <li key={d.when} className="flex gap-4 text-sm">
                    <span className="font-display text-gold-light w-20 shrink-0">{d.when}</span>
                    <span className="text-ivory/75">{d.desc}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <ListSection
            title="Flower Arranging Workshops"
            intro="Book Deepa for a unique workshop, catered specifically for your group's theme."
            swatch="from-lilac/40 to-plum/10"
            image="https://images.unsplash.com/photo-1523693916903-027d144a2b7d?auto=format&fit=crop&w=1200&q=80"
            columnA={['Flower arranging', 'Bouquet making', 'Floral Baskets', 'Table Arrangements']}
            columnB={['Hen Do/Wedding', 'Baby Shower', 'Celebration', 'Friendship/Love', 'Corporate']}
          />

          <ListSection
            title="Wreath Making Workshops"
            intro="Enjoy making wreaths any time of the year — for any occasion or celebration, or a get-together with friends."
            swatch="from-gold/30 to-blush/20"
            image="https://images.unsplash.com/photo-1601929045700-0f4aff15a8b4?auto=format&fit=crop&w=1200&q=80"
            reverse
            columnA={['Seasonal Wreaths', 'Festive Wreaths', 'Celebration Wreaths', 'Wedding/Hen Do Wreaths', 'Baby Shower Wreaths']}
            columnB={["Valentine's Wreath", "Mother's Day Wreath", 'Easter Wreath', 'Halloween Wreath', 'Christmas Wreath']}
          />

          <p className="text-center text-sm text-charcoal/60 pt-10">
            Workshops include all the materials you'll need, and can be instructed face to
            face or online.
          </p>
        </div>
      </section>
    </>
  )
}
