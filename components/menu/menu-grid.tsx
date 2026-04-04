"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatEuro,
  formatEuroDelta,
  getAllergenByCode,
  getMenuCategories,
  getMenuCategoryImageSrc,
  getMenuItemsByCategory,
  getMenuOptionGroupsByIds,
  getMenuStats,
} from "@/lib/menu-data";

const menuStats = getMenuStats();
const allCategories = getMenuCategories();
const allSections = allCategories.map((category) => ({
  category,
  items: getMenuItemsByCategory(category.id),
}));
const totalItemCountByCategory = new Map(
  allSections.map((section) => [section.category.id, section.items.length] as const)
);

function normalizeText(value: string): string {
  return value.toLocaleLowerCase("de-AT").trim();
}

export function MenuGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState(allCategories[0]?.id ?? "");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const normalizedQuery = normalizeText(searchQuery);

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) {
      return allSections;
    }

    return allSections
      .map((section) => ({
        category: section.category,
        items: section.items.filter((item) => {
          const name = normalizeText(item.name);
          const ingredients = normalizeText(item.ingredients);
          return name.includes(normalizedQuery) || ingredients.includes(normalizedQuery);
        }),
      }))
      .filter((section) => section.items.length > 0);
  }, [normalizedQuery]);

  const filteredItemCountByCategory = useMemo(
    () =>
      new Map(
        filteredSections.map((section) => [section.category.id, section.items.length] as const)
      ),
    [filteredSections]
  );

  useEffect(() => {
    if (filteredSections.length === 0) {
      setActiveCategoryId("");
      return;
    }

    const activeStillVisible = filteredSections.some(
      (section) => section.category.id === activeCategoryId
    );
    if (!activeStillVisible) {
      setActiveCategoryId(filteredSections[0].category.id);
    }
  }, [activeCategoryId, filteredSections]);

  useEffect(() => {
    if (filteredSections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length === 0) {
          return;
        }

        visibleEntries.sort(
          (left, right) =>
            right.intersectionRatio - left.intersectionRatio ||
            left.boundingClientRect.top - right.boundingClientRect.top
        );

        const nextCategoryId = visibleEntries[0].target.getAttribute("data-category-id");
        if (nextCategoryId) {
          setActiveCategoryId(nextCategoryId);
        }
      },
      {
        root: null,
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const section of filteredSections) {
      const sectionElement = sectionRefs.current[section.category.id];
      if (sectionElement) {
        observer.observe(sectionElement);
      }
    }

    return () => observer.disconnect();
  }, [filteredSections]);

  const scrollToCategory = (categoryId: string) => {
    const sectionElement = sectionRefs.current[categoryId];
    if (!sectionElement) {
      return;
    }

    const headerOffset = window.innerWidth >= 768 ? 172 : 140;
    const targetTop = sectionElement.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    setActiveCategoryId(categoryId);
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 rounded-2xl border border-border/60 bg-card/70 p-5 backdrop-blur-sm md:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/90">
          Vollständige Speisekarte
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>{menuStats.categoryCount} Kategorien</span>
          <span aria-hidden>•</span>
          <span>{menuStats.itemCount} Artikel</span>
          <span aria-hidden>•</span>
          <span>{menuStats.optionGroupCount} Auswahlgruppen</span>
        </div>

        <label htmlFor="menu-search" className="sr-only">
          Speisekarte durchsuchen
        </label>
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="menu-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Suche nach Artikeln oder Zutaten ..."
            className="h-11 w-full rounded-xl border border-border/70 bg-background/70 pl-10 pr-4 text-sm text-foreground outline-none transition focus:border-primary/70 focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <div className="sticky top-16 z-30 mb-8 -mx-4 border-y border-border/60 bg-background/90 px-4 py-3 backdrop-blur md:top-20 md:mb-10">
        <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max items-center gap-2 pr-4">
            {allCategories.map((category) => {
              const totalCount = totalItemCountByCategory.get(category.id) ?? 0;
              const filteredCount = filteredItemCountByCategory.get(category.id) ?? 0;
              const isHiddenByFilter = normalizedQuery.length > 0 && filteredCount === 0;
              const isActive = activeCategoryId === category.id && !isHiddenByFilter;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => scrollToCategory(category.id)}
                  disabled={isHiddenByFilter}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-[0_0_0_3px_rgba(0,0,0,0.12)]"
                      : "border-border/70 bg-card text-foreground hover:border-primary/60 hover:text-primary",
                    isHiddenByFilter && "cursor-not-allowed opacity-35 hover:border-border/70"
                  )}
                >
                  {category.name} ({normalizedQuery ? filteredCount : totalCount})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredSections.length === 0 ? (
        <div className="rounded-2xl border border-border/70 bg-card/70 p-8 text-center">
          <p className="text-lg font-semibold text-foreground">Keine Treffer gefunden</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Bitte passe deine Suche an oder leere das Suchfeld.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {filteredSections.map((section, sectionIndex) => (
            <section
              key={section.category.id}
              data-category-id={section.category.id}
              id={`category-${section.category.id}`}
              ref={(node) => {
                sectionRefs.current[section.category.id] = node;
              }}
              className="scroll-mt-44"
            >
              <header className="relative mb-5 overflow-hidden rounded-2xl border border-border/70 bg-card">
                <div className="absolute inset-0">
                  <Image
                    src={getMenuCategoryImageSrc(section.category.imageKey)}
                    alt={`Kategorie ${section.category.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 1100px"
                    className="object-cover opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
                </div>

                <div className="relative flex flex-col gap-3 p-5 md:flex-row md:items-end md:justify-between md:p-7">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/90">
                      Sektion {sectionIndex + 1}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-foreground md:text-3xl">
                      {section.category.name}
                    </h2>
                  </div>
                  <span className="w-fit rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-sm font-medium text-foreground">
                    {section.items.length} Artikel
                  </span>
                </div>
              </header>

              <div className="grid gap-4">
                {section.items.map((item, itemIndex) => {
                  const optionGroups = getMenuOptionGroupsByIds(item.optionGroupIds);
                  const allergenLegendEntries = item.allergenCodes
                    .map((code) => getAllergenByCode(code))
                    .filter(
                      (entry): entry is NonNullable<ReturnType<typeof getAllergenByCode>> =>
                        Boolean(entry)
                    );

                  return (
                    <article
                      key={`${item.categoryId}-${item.itemNo}`}
                      className={cn(
                        "rounded-xl border border-border/70 bg-card/80 p-4 transition",
                        "hover:border-primary/50 hover:bg-card",
                        "animate-in fade-in slide-in-from-bottom-1 duration-500"
                      )}
                      style={{
                        animationDelay: `${Math.min(itemIndex, 8) * 28}ms`,
                      }}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <p className="text-xs font-medium tracking-wide text-muted-foreground">
                            Artikelnr. #{item.itemNo}
                          </p>
                          <h3 className="mt-1 text-lg font-semibold text-foreground md:text-xl">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-lg font-bold text-primary">{formatEuro(item.priceCents)}</p>
                      </div>

                      <div className="mt-4 rounded-lg bg-background/45 p-3">
                        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/90">
                          Zutaten
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.ingredients || "Zutaten auf Anfrage"}
                        </p>
                      </div>

                      <div className="mt-3 rounded-lg border border-border/60 bg-background/40 p-3">
                        <p className="text-xs font-semibold uppercase tracking-wide text-foreground/90">
                          Allergene (Codex)
                        </p>
                        {allergenLegendEntries.length > 0 ? (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {allergenLegendEntries.map((entry) => (
                              <a
                                key={`${item.itemNo}-${entry.code}`}
                                href={`#${entry.anchorId}`}
                                className="inline-flex items-center gap-1 rounded-full border border-primary/45 bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary transition hover:bg-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                                aria-label={`Allergen ${entry.code}: ${entry.title}`}
                              >
                                <span>{entry.code}</span>
                                <span className="text-[11px] text-foreground/80">{entry.title}</span>
                              </a>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-1 text-sm text-muted-foreground">
                            Keine kennzeichnungspflichtigen Allergene erfasst.
                          </p>
                        )}

                        {item.sweetenerNotes.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {item.sweetenerNotes.map((note) => (
                              <span
                                key={`${item.itemNo}-${note}`}
                                className="inline-flex rounded-full border border-border/70 bg-secondary/35 px-2.5 py-1 text-[11px] font-medium text-foreground/85"
                              >
                                {note === "phenylalaninquelle"
                                  ? "Enthält eine Phenylalaninquelle"
                                  : "Kann bei übermäßigem Verzehr abführend wirken"}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {optionGroups.length > 0 && (
                        <details className="group mt-3 rounded-lg border border-border/60 bg-secondary/20">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2.5">
                            <span className="text-sm font-medium text-foreground">
                              Optionale Zutaten & Auswahl ({optionGroups.length})
                            </span>
                            <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                          </summary>

                          <div className="space-y-3 border-t border-border/60 p-3">
                            {optionGroups.map((group) => (
                              <div key={group.id} className="rounded-md bg-background/60 p-3">
                                <p className="text-sm font-semibold text-foreground">{group.label}</p>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                  Auswahl: min. {group.minSelection} / max. {group.maxSelection}
                                </p>
                                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                                  {group.options.map((option, optionIndex) => (
                                    <li
                                      key={`${group.id}-${optionIndex}`}
                                      className="flex items-center justify-between gap-3 rounded-sm px-1 py-0.5 text-sm"
                                    >
                                      <span className="text-muted-foreground">{option.name}</span>
                                      <span className="shrink-0 font-medium text-foreground">
                                        {formatEuroDelta(option.priceDeltaCents)}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </details>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
