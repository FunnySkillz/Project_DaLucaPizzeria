import Link from "next/link"
import Image from "next/image"
import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-pizza.jpg"
          alt="Freshly baked Neapolitan pizza"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
            Echte Pizza. Frisch aus dem Ofen.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Holzofenpizza nach neapolitanischer Art mit original italienischen Zutaten. 
            In 15 Minuten fertig.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/menu">Jetzt bestellen</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="tel:+43123456789" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <span>Anrufen</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
