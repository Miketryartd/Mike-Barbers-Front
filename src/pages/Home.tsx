import CtaBanner from '../components/CtaBanner'
import Hero from '../components/Hero'
import Services from '../components/Services'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import Testimonials from '../components/Testimonials'

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <Testimonials />
        <CtaBanner />
      </main>
      <SiteFooter />
    </div>
  )
}