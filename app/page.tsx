import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { HeroSection } from "@/components/sections/hero"
import { FeaturedPizzas } from "@/components/sections/featured-pizzas"
import { MenuPreview } from "@/components/sections/menu-preview"
import { WhyDaLuca } from "@/components/sections/why-da-luca"
import { DeliveryInfo } from "@/components/sections/delivery-info"
import { Testimonials } from "@/components/sections/testimonials"
import { Gallery } from "@/components/sections/gallery"
import { FinalCTA } from "@/components/sections/final-cta"

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pt-16 md:pt-20 pb-20 md:pb-0">
        <HeroSection />
        <FeaturedPizzas />
        <MenuPreview />
        <WhyDaLuca />
        <DeliveryInfo />
        <Testimonials />
        <Gallery />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}
