"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background/95 backdrop-blur-sm border-t border-border p-4">
      <Button size="lg" asChild className="w-full">
        <Link href="/menu">Jetzt bestellen</Link>
      </Button>
    </div>
  )
}
