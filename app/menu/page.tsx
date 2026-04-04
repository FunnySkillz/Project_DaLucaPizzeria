import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StickyCTA } from "@/components/sticky-cta";
import { MenuGrid } from "@/components/menu/menu-grid";
import { AllergenInformation } from "@/components/menu/allergen-information";
import { getMenuStats } from "@/lib/menu-data";

const menuStats = getMenuStats();

export const metadata = {
  title: "Speisekarte | Pizzeria Da Luca",
  description:
    "Die vollständige Speisekarte von Pizzeria Da Luca mit 176 Artikeln in 14 Kategorien. Mit Zutaten, Preisen und Extras.",
};

export default function MenuPage() {
  return (
    <>
      <Header />
      <main className="pt-16 pb-24 md:pt-20 md:pb-0">
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
                Unsere Speisekarte
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                Alle aktuellen Artikel von Pizzeria Da Luca auf einen Blick:{" "}
                {menuStats.itemCount} Speisen und Getränke in{" "}
                {menuStats.categoryCount} übersichtlich aufgeteilten Kategorien.
              </p>
            </div>
            <MenuGrid />
            <AllergenInformation />
          </div>
        </section>
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
