import PetalMotif from './PetalMotif'
import FloatingPetals from './FloatingPetals'
import SplitText from './SplitText'

export default function PageHero({ title, tagline, image }) {
  return (
    <section className="relative overflow-hidden bg-plum-radial pt-14 pb-14 sm:pt-16 sm:pb-16 md:pt-20 md:pb-20">
      <div className="aurora-field">
        <div className="aurora-blob w-72 h-72 -top-20 -right-10 bg-blush/15 animate-aurora-a" />
        <div className="aurora-blob w-64 h-64 -bottom-20 -left-10 bg-lilac/10 animate-aurora-b" />
      </div>
      <PetalMotif className="pointer-events-none absolute -top-8 right-8 w-56 h-64 opacity-[0.07] animate-float-slow" />
      <PetalMotif className="pointer-events-none absolute -bottom-14 left-0 w-48 h-56 opacity-[0.05] rotate-12 animate-float" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(234,139,149,0.18),transparent_60%)]" />
      <FloatingPetals count={6} tone="dark" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 w-full grid md:grid-cols-12 gap-8 md:gap-10 items-center">
        <div className={image ? 'md:col-span-7' : 'md:col-span-12'}>
          <p className="font-script text-xl sm:text-2xl md:text-3xl text-gold-light mb-2 animate-fadeInUp inline-flex items-center gap-2">
            <PetalMotif tone="dark" className="w-4 h-5 opacity-70" />
            Happy Petals
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-ivory font-medium leading-[1.05]">
            <SplitText text={title} as="span" startDelay={100} />
          </h1>
          {tagline && (
            <p className="mt-3 sm:mt-4 text-ivory/70 text-[15px] sm:text-base max-w-md leading-relaxed animate-fadeInUp [animation-delay:300ms]">
              {tagline}
            </p>
          )}
          <div className="mt-5 sm:mt-6 h-px w-24 bg-gold-line animate-fadeInUp [animation-delay:450ms]" />
        </div>

        {image && (
          <div className="md:col-span-5 relative max-w-[220px] sm:max-w-[260px] md:max-w-none mx-auto animate-fadeInUp [animation-delay:250ms]">
            <div className="orbit-ring inset-[-8px] sm:inset-[-14px] animate-spin-slow" />
            <div className="orbit-ring inset-[-16px] sm:inset-[-26px] border-blush-light/30 animate-spin-slow-rev" />
            <div className="aspect-square rounded-full bg-petal-radial border-4 border-ivory/20 shadow-premium overflow-hidden animate-float">
              <img
                src={image}
                alt={title}
                loading="eager"
                className="w-full h-full object-cover animate-kenburns"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
