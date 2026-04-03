import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const menuCategories = [
  { name: "Pizza", count: 12 },
  { name: "Pasta", count: 6 },
  { name: "Salate", count: 4 },
  { name: "Getränke", count: 8 },
]

const menuItems = [
  { name: "Margherita", category: "Pizza", price: "€11.90" },
  { name: "Diavola", category: "Pizza", price: "€14.50" },
  { name: "Prosciutto e Rucola", category: "Pizza", price: "€15.90" },
  { name: "Quattro Formaggi", category: "Pizza", price: "€15.90" },
  { name: "Carbonara", category: "Pasta", price: "€13.50" },
  { name: "Caprese Salat", category: "Salate", price: "€9.90" },
  { name: "Tiramisu", category: "Dessert", price: "€6.50" },
  { name: "Aperol Spritz", category: "Getränke", price: "€7.90" },
]

export function MenuPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Unsere Speisekarte
            </h2>
            <p className="mt-2 text-muted-foreground">
              Frische Zutaten, authentische Rezepte
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {menuCategories.map((cat) => (
              <span
                key={cat.name}
                className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1.5 rounded-full"
              >
                {cat.name} ({cat.count})
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between p-4 bg-card rounded-lg border border-border hover:border-primary/30 transition-colors"
            >
              <div>
                <h3 className="font-medium text-foreground">{item.name}</h3>
                <p className="text-xs text-muted-foreground">{item.category}</p>
              </div>
              <span className="text-primary font-semibold">{item.price}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button size="lg" asChild>
            <Link href="/menu" className="flex items-center gap-2">
              <span>Zur Speisekarte</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
