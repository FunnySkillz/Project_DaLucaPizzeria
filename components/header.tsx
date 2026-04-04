"use client"

import Link from "next/link"
import { Phone, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="Pizzeria Da Luca Startseite">
            <Logo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link 
              href="/" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Startseite
            </Link>
            <Link 
              href="/menu" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Speisekarte
            </Link>
            <Link 
              href="/#delivery" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Lieferung
            </Link>
            <Link 
              href="/#contact" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Kontakt
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 md:flex">
            <Button variant="outline" size="sm" asChild>
              <a href="tel:+43732330104" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>Anrufen</span>
              </a>
            </Button>
            <Button size="sm" asChild>
              <Link href="/menu">Jetzt bestellen</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="p-2 text-foreground md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-border py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              <Link 
                href="/" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Startseite
              </Link>
              <Link 
                href="/menu" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Speisekarte
              </Link>
              <Link 
                href="/#delivery" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Lieferung
              </Link>
              <Link 
                href="/#contact" 
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Kontakt
              </Link>
              <div className="flex flex-col gap-2 border-t border-border pt-4">
                <Button variant="outline" size="sm" asChild className="w-full">
                  <a href="tel:+43732330104" className="flex items-center justify-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>Anrufen</span>
                  </a>
                </Button>
                <Button size="sm" asChild className="w-full">
                  <Link href="/menu">Jetzt bestellen</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
