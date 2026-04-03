import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const featuredPizzas = [
  {
    name: "Margherita",
    description: "San Marzano Tomaten, Fior di Latte, frischer Basilikum",
    price: "€11.90",
    image: "/images/pizza-margherita.jpg",
    popular: true,
  },
  {
    name: "Diavola",
    description: "Scharfe Salami, Mozzarella, Chiliflocken",
    price: "€14.50",
    image: "/images/pizza-diavola.jpg",
    popular: false,
  },
  {
    name: "Quattro Formaggi",
    description: "Mozzarella, Gorgonzola, Parmesan, Fontina",
    price: "€15.90",
    image: "/images/pizza-quattro-formaggi.jpg",
    popular: true,
  },
]

export function FeaturedPizzas() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Unsere Favoriten
          </h2>
          <p className="mt-3 text-muted-foreground">
            Von unseren Gästen ausgewählt
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {featuredPizzas.map((pizza) => (
            <div
              key={pizza.name}
              className="group relative bg-background rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors"
            >
              {pizza.popular && (
                <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Beliebt
                </div>
              )}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={pizza.image}
                  alt={pizza.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {pizza.name}
                  </h3>
                  <span className="text-primary font-semibold">{pizza.price}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {pizza.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <Link href="/menu">Zur Speisekarte</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
