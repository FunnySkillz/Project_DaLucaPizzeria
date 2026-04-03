import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { MenuGrid } from "@/components/menu/menu-grid"

export const metadata = {
  title: "Speisekarte | Pizzeria Da Luca",
  description: "Entdecke unsere authentischen neapolitanischen Pizzen, frische Pasta, Salate und mehr. Jetzt bestellen mit Lieferung in Linz.",
}

export default function MenuPage() {
  return (
    <>
      <Header />
      <main className="pt-16 md:pt-20 pb-24 md:pb-0">
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Unsere Speisekarte
              </h1>
              <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                Authentisch italienische Aromen, täglich frisch zubereitet
              </p>
            </div>
            <MenuGrid />
          </div>
        </section>
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}
