"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

type Category = "all" | "pizza" | "pasta" | "salads" | "drinks" | "desserts"

interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  image: string
  category: Category
  popular?: boolean
}

const menuItems: MenuItem[] = [
  // Pizzas
  {
    id: "margherita",
    name: "Margherita",
    description: "San Marzano Tomaten, Fior di Latte, frischer Basilikum, Olivenöl",
    price: "€11.90",
    image: "/images/pizza-margherita.jpg",
    category: "pizza",
    popular: true,
  },
  {
    id: "diavola",
    name: "Diavola",
    description: "Scharfe Salami, Mozzarella, Chiliflocken, Tomatensauce",
    price: "€14.50",
    image: "/images/pizza-diavola.jpg",
    category: "pizza",
  },
  {
    id: "quattro-formaggi",
    name: "Quattro Formaggi",
    description: "Mozzarella, Gorgonzola, Parmesan, Fontina",
    price: "€15.90",
    image: "/images/pizza-quattro-formaggi.jpg",
    category: "pizza",
    popular: true,
  },
  {
    id: "prosciutto",
    name: "Prosciutto e Rucola",
    description: "Parmaschinken, Rucola, Parmesanspäne, Mozzarella",
    price: "€15.90",
    image: "/images/pizza-prosciutto.jpg",
    category: "pizza",
  },
  {
    id: "capricciosa",
    name: "Capricciosa",
    description: "Schinken, Champignons, Artischocken, Oliven, Mozzarella",
    price: "€14.90",
    image: "/images/pizza-capricciosa.jpg",
    category: "pizza",
  },
  {
    id: "tonno",
    name: "Tonno",
    description: "Thunfisch, rote Zwiebeln, Kapern, Mozzarella, Tomatensauce",
    price: "€14.50",
    image: "/images/pizza-tonno.jpg",
    category: "pizza",
  },
  {
    id: "marinara",
    name: "Marinara",
    description: "San Marzano Tomaten, Knoblauch, Oregano, Olivenöl (ohne Käse)",
    price: "€9.90",
    image: "/images/pizza-margherita.jpg",
    category: "pizza",
  },
  {
    id: "hawaii",
    name: "Hawaii",
    description: "Schinken, Ananas, Mozzarella, Tomatensauce",
    price: "€13.50",
    image: "/images/pizza-prosciutto.jpg",
    category: "pizza",
  },
  // Pasta
  {
    id: "carbonara",
    name: "Spaghetti Carbonara",
    description: "Guanciale, Eigelb, Pecorino Romano, schwarzer Pfeffer",
    price: "€13.50",
    image: "/images/pasta-carbonara.jpg",
    category: "pasta",
    popular: true,
  },
  {
    id: "arrabbiata",
    name: "Penne Arrabbiata",
    description: "Scharfe Tomatensauce, Knoblauch, Chili, frische Petersilie",
    price: "€11.90",
    image: "/images/pasta-arrabbiata.jpg",
    category: "pasta",
  },
  {
    id: "bolognese",
    name: "Tagliatelle Bolognese",
    description: "Langsam geschmortes Rinderragout, Parmesan",
    price: "€14.50",
    image: "/images/pasta-carbonara.jpg",
    category: "pasta",
  },
  {
    id: "aglio-olio",
    name: "Spaghetti Aglio e Olio",
    description: "Knoblauch, Olivenöl, Chiliflocken, Petersilie",
    price: "€10.90",
    image: "/images/pasta-arrabbiata.jpg",
    category: "pasta",
  },
  // Salads
  {
    id: "caprese",
    name: "Caprese",
    description: "Büffelmozzarella, Strauchtomaten, frischer Basilikum, Olivenöl",
    price: "€9.90",
    image: "/images/salad-caprese.jpg",
    category: "salads",
  },
  {
    id: "insalata-mista",
    name: "Insalata Mista",
    description: "Gemischte Blattsalate, Kirschtomaten, Gurke, Balsamico",
    price: "€7.90",
    image: "/images/salad-caprese.jpg",
    category: "salads",
  },
  {
    id: "caesar",
    name: "Caesar Salat",
    description: "Romana, Parmesan, Croutons, Caesar Dressing",
    price: "€10.90",
    image: "/images/salad-caprese.jpg",
    category: "salads",
  },
  // Drinks
  {
    id: "aperol",
    name: "Aperol Spritz",
    description: "Aperol, Prosecco, Soda, Orangenscheibe",
    price: "€7.90",
    image: "/images/aperol-spritz.jpg",
    category: "drinks",
  },
  {
    id: "water",
    name: "San Pellegrino",
    description: "Sprudelndes Mineralwasser 750ml",
    price: "€4.50",
    image: "/images/aperol-spritz.jpg",
    category: "drinks",
  },
  {
    id: "wine-house",
    name: "Hauswein",
    description: "Rot oder Weiß, Glas",
    price: "€5.50",
    image: "/images/aperol-spritz.jpg",
    category: "drinks",
  },
  {
    id: "beer",
    name: "Peroni Nastro Azzurro",
    description: "Italienisches Lagerbier 330ml",
    price: "€4.90",
    image: "/images/aperol-spritz.jpg",
    category: "drinks",
  },
  // Desserts
  {
    id: "tiramisu",
    name: "Tiramisu",
    description: "Mascarpone, espressogetränkte Löffelbiskuits, Kakao",
    price: "€6.50",
    image: "/images/tiramisu.jpg",
    category: "desserts",
    popular: true,
  },
  {
    id: "panna-cotta",
    name: "Panna Cotta",
    description: "Vanillecreme mit Beerensauce",
    price: "€5.90",
    image: "/images/tiramisu.jpg",
    category: "desserts",
  },
]

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "Alle" },
  { value: "pizza", label: "Pizza" },
  { value: "pasta", label: "Pasta" },
  { value: "salads", label: "Salate" },
  { value: "drinks", label: "Getränke" },
  { value: "desserts", label: "Desserts" },
]

export function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>("all")

  const filteredItems =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  return (
    <div>
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-full transition-colors",
              activeCategory === cat.value
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              {item.popular && (
                <div className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Beliebt
                </div>
              )}
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {item.name}
                </h3>
                <span className="text-primary font-bold text-lg">
                  {item.price}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Keine Artikel in dieser Kategorie gefunden.</p>
        </div>
      )}
    </div>
  )
}
