import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Bereit zu bestellen?
        </h2>
        <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
          Heiße, frische Pizza direkt zu dir geliefert. Worauf wartest du?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="bg-background text-foreground hover:bg-background/90"
          >
            <Link href="/menu">Jetzt bestellen</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
          >
            <a href="tel:+43123456789" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <span>+43 123 456 789</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
