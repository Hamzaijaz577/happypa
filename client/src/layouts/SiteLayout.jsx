import Navbar from '../components/Navbar'
import ContactCTA from '../components/ContactCTA'
import Footer from '../components/Footer'
import IntroLoader from '../components/IntroLoader'
import ScrollProgress from '../components/ScrollProgress'
import PageTransition from '../components/PageTransition'

export default function SiteLayout() {
  return (
    <>
      <IntroLoader />
      <ScrollProgress />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <PageTransition />
        </main>
        <ContactCTA />
        <Footer />
      </div>
    </>
  )
}
