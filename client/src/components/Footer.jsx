export default function Footer() {
  return (
    <footer className="bg-plum-deep border-t border-gold/10 py-6 md:py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        <div className="flex items-center gap-2.5">
          <img src="/images/logo.png" alt="Happy Petals" className="h-9 w-9 rounded-full object-cover ring-1 ring-gold/30" />
          <p className="font-display text-lg text-ivory">Happy Petals</p>
        </div>
        <p className="text-xs text-ivory/40 text-center">
          Copyright {new Date().getFullYear()}. Happy Petals, Markfield.
        </p>
        <div className="flex gap-5 text-sm text-ivory/60">
          <a href="#" aria-label="Facebook" className="hover:text-gold-light transition-colors">Facebook</a>
          <a href="#" aria-label="Instagram" className="hover:text-gold-light transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
