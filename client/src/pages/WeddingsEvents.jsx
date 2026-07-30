import PageHero from '../components/PageHero'
import ListSection from '../components/ListSection'

export default function WeddingsEvents() {
  return (
    <>
      <PageHero
        title="Weddings & Events"
        tagline="Bridal flowers, corporate events, and celebrations designed around you."
        image="https://images.unsplash.com/photo-1521543832500-49e69fb2bea2?auto=format&fit=crop&w=900&q=80"
      />

      <section className="py-12 md:py-20 bg-ivory">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <p className="font-script text-xl sm:text-2xl md:text-3xl text-plum text-center mb-10 md:mb-14 px-2">
            &ldquo;Where petals make your day happy&rdquo;
          </p>
          <ListSection
            title="Wedding Flowers"
            intro="Celebrate your love using petals in a variety of ways:"
            swatch="from-blush/40 to-gold/20"
            image="https://images.unsplash.com/photo-1521543832500-49e69fb2bea2?auto=format&fit=crop&w=1200&q=80"
            columnA={['Bridal Bouquets', 'Groomsmen Buttonholes', 'Wedding Garlands', 'Floral Hair Accessories', 'Corsages']}
            columnB={['Floral Baskets', 'Table Arrangements', 'Flower Walls', 'Stage Decorations', 'Ornamental Decoration']}
          />

          <ListSection
            title="Corporate Events"
            intro="Flowers can create the atmosphere you are looking for during your event."
            swatch="from-lilac/40 to-plum/10"
            image="https://images.unsplash.com/photo-1497276236755-0f85ba99a126?auto=format&fit=crop&w=1200&q=80"
            reverse
            columnA={['Award Ceremonies', 'Presentations', 'Product Launch', 'Graduation', 'Seasonal Events']}
            columnB={['Office Christmas Parties', 'Retirement Do', 'VIP Meetings', 'Photoshoots']}
          />

          <ListSection
            title="Celebration Events"
            intro="Celebrate your event with flowers."
            swatch="from-gold/30 to-blush/20"
            image="https://images.unsplash.com/photo-1508808703020-ef18109db02f?auto=format&fit=crop&w=1200&q=80"
            columnA={['Birthday Parties', 'Engagement Parties', 'Anniversary Parties', 'Baby Showers', 'Prom/Exam Result Celebrations']}
            columnB={["New Year's Party", 'Easter Celebrations', 'Halloween', 'Diwali', 'Christmas Party']}
          />
        </div>
      </section>
    </>
  )
}
