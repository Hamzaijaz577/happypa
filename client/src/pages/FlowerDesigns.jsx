import PageHero from '../components/PageHero'
import CategoryCard from '../components/CategoryCard'

const categories = [
  {
    title: 'Baskets',
    description:
      "Baskets are a fun and beautiful gift for anyone, at any time, for any occasion. They're versatile and look great on a table or hanging up somewhere prominent.",
    swatch: 'from-blush/40 to-gold/20',
    image: 'https://images.unsplash.com/photo-1494336956603-39a3641efa1c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Bouquets',
    description:
      'Bouquets are personal and perfect for all occasions — weddings, celebrations, expressing an emotion, or a simple get well soon.',
    swatch: 'from-lilac/40 to-plum/10',
    image: 'https://images.unsplash.com/photo-1523693916903-027d144a2b7d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Buttonholes',
    description:
      'These beautiful mini flower arrangements can really add elegance to any formal event or wedding outfit.',
    swatch: 'from-gold/30 to-blush/20',
    image: 'https://images.unsplash.com/photo-1647275402197-3fc57ff38340?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Garlands',
    description:
      "Garlands can be worn or used as decoration in your home or event. They look amazing when worn at a wedding. Alternatively, draped on a mantel piece or hung on a wall, they bring nature inside.",
    swatch: 'from-plum/20 to-lilac/30',
    image: 'https://images.unsplash.com/photo-1576325878722-fdd77a7ed2b3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Table Arrangements',
    description:
      'Brighten up your dining room table, coffee table, or event with table arrangements. Whatever the season or celebration, these designs bring a centrepiece to admire and inspire.',
    swatch: 'from-blush/30 to-lilac/20',
    image: 'https://images.unsplash.com/photo-1533616688419-b7a585564566?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Ornamental Designs',
    description:
      'Personal ornamental flower arrangements designed to suit your needs — as a gift, to decorate your home, or to create the right atmosphere at your event. Orders can be made in bulk or as a one-off unique design, in the size you require.',
    swatch: 'from-gold/20 to-plum/10',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Wreaths',
    description:
      'Decorate your door or walls with a uniquely designed wreath, any time of year — themed to a season or a particular occasion. See our wreath workshops to learn how to make your own for yourself or someone you love.',
    swatch: 'from-lilac/30 to-blush/20',
    image: 'https://images.unsplash.com/photo-1601929045700-0f4aff15a8b4?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function FlowerDesigns() {
  return (
    <>
      <PageHero
        title="Flower Designs"
        tagline="Baskets, bouquets, buttonholes, garlands & more — handmade for every occasion."
        image="https://images.unsplash.com/photo-1523693916903-027d144a2b7d?auto=format&fit=crop&w=900&q=80"
      />

      <section className="py-12 md:py-20 bg-ivory">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="font-script text-xl sm:text-2xl md:text-3xl text-plum text-center mb-10 md:mb-14 px-2">
            &ldquo;Using petals to create, inspire and create happy memories&rdquo;
          </p>
          {categories.map((c) => (
            <CategoryCard key={c.title} {...c} />
          ))}
        </div>
      </section>
    </>
  )
}
