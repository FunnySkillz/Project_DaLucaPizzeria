import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatEuro,
  getMenuCategories,
  getMenuRepresentativeItems,
} from "@/lib/menu-data";

const menuCategories = getMenuCategories();
const menuPreviewItems = getMenuRepresentativeItems(8);
const categoryNameById = new Map(
  menuCategories.map((category) => [category.id, category.name] as const)
);

export function MenuPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Unsere Speisekarte
            </h2>
            <p className="mt-2 text-muted-foreground">
              Live-Überblick aus der vollständigen Menü-Datenquelle
            </p>
          </div>
          <div className="flex max-w-3xl flex-wrap gap-2">
            {menuCategories.map((category) => (
              <span
                key={category.id}
                className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {category.name} ({category.itemCount})
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {menuPreviewItems.map((item) => (
            <div
              key={item.itemNo}
              className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30"
            >
              <div className="min-w-0">
                <h3 className="truncate font-medium text-foreground">{item.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {categoryNameById.get(item.categoryId)}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-primary">
                {formatEuro(item.priceCents)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" asChild>
            <Link href="/menu" className="flex items-center gap-2">
              <span>Zur Speisekarte</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
