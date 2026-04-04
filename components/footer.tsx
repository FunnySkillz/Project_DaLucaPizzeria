import Link from "next/link"
import { Phone, MapPin, Clock } from "lucide-react"
import { Logo } from "@/components/logo"

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-4 inline-flex" aria-label="Pizzeria Da Luca Startseite">
              <Logo size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Authentische neapolitanische Pizza mit Leidenschaft gemacht in Linz, Österreich.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Schnellzugriff
            </h4>
            <nav className="flex flex-col gap-2">
              <Link 
                href="/" 
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Startseite
              </Link>
              <Link 
                href="/menu" 
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Speisekarte
              </Link>
              <Link 
                href="/#delivery" 
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Lieferinfo
              </Link>
              <Link
                href="/impressum"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Impressum & AGB
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Kontakt
            </h4>
            <div className="flex flex-col gap-3">
              <a 
                href="tel:+43123456789" 
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4 text-primary" />
                +43 123 456 789
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                <span>Hauptplatz 12, 4020 Linz</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 text-primary" />
                <div>
                  <p>Mon-Thu: 11:00 - 22:00</p>
                  <p>Fri-Sat: 11:00 - 23:00</p>
                  <p>Sun: 12:00 - 21:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Pizzeria Da Luca. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  )
}
