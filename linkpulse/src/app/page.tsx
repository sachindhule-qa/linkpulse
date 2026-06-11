import Hero from '@/components/Landing/Hero'
import LiveDemo from '@/components/Landing/LiveDemo'
import PainSection from '@/components/Landing/PainSection'
import VideoDemo from '@/components/Landing/VideoDemo'
import HowItWorks from '@/components/Landing/HowItWorks'
import WhatsAppPreview from '@/components/Landing/WhatsAppPreview'
import Features from '@/components/Landing/Features'
import Testimonials from '@/components/Landing/Testimonials'
import Pricing from '@/components/Landing/Pricing'
import FAQ from '@/components/Landing/FAQ'
import FinalCTA from '@/components/Landing/FinalCTA'
import Footer from '@/components/Landing/Footer'

export default function HomePage() {
  return (
    <>
      <Hero />
      <LiveDemo />
      <PainSection />
      <VideoDemo />
      <HowItWorks />
      <WhatsAppPreview />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  )
}
