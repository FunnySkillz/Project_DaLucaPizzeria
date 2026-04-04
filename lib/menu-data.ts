import snapshotJson from "@/data/menu-snapshot.json";
import allergenOverridesJson from "@/data/menu-allergen-overrides.json";

export type MenuImageKey =
  | "salads"
  | "pizza-small"
  | "pizza-large"
  | "family-pizza"
  | "kebap"
  | "burger"
  | "burger-menus"
  | "pasta"
  | "bosner"
  | "kids-pizza"
  | "snacks"
  | "desserts"
  | "soft-drinks"
  | "alcoholic-drinks"
  | "generic";

export type AllergenCode =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "L"
  | "M"
  | "N"
  | "O"
  | "P"
  | "R";

export type SweetenerNote = "phenylalaninquelle" | "abfuehrend";

export interface MenuCategory {
  id: string;
  name: string;
  order: number;
  itemCount: number;
  imageKey: MenuImageKey;
}

export interface MenuOption {
  name: string;
  priceDeltaCents: number;
}

export interface MenuOptionGroup {
  id: string;
  label: string;
  minSelection: number;
  maxSelection: number;
  options: MenuOption[];
}

interface MenuItemBase {
  itemNo: number;
  name: string;
  ingredients: string;
  priceCents: number;
  categoryId: string;
  optionGroupIds: string[];
}

export interface MenuItem extends MenuItemBase {
  allergenCodes: AllergenCode[];
  sweetenerNotes: SweetenerNote[];
}

export interface MenuSnapshot {
  version: number;
  generatedAt: string;
  source: {
    url: string;
    fetchedAt: string;
  };
  stats: {
    categoryCount: number;
    itemCount: number;
    optionGroupCount: number;
  };
  categories: MenuCategory[];
  optionGroups: MenuOptionGroup[];
  items: MenuItemBase[];
}

interface MenuAllergenOverrideItem {
  itemNo: number;
  allergenCodes: AllergenCode[];
  sweetenerNotes: SweetenerNote[];
}

interface MenuAllergenOverrides {
  version: number;
  standDerQuelle: string;
  reviewedOn: string;
  items: MenuAllergenOverrideItem[];
}

export interface AllergenLegendItem {
  code: AllergenCode;
  title: string;
  anchorId: string;
}

const menuSnapshot = snapshotJson as MenuSnapshot;
const allergenOverrides = allergenOverridesJson as MenuAllergenOverrides;

const categoryImageMap: Record<MenuImageKey, string> = {
  salads: "/images/salad-caprese.jpg",
  "pizza-small": "/images/pizza-margherita.jpg",
  "pizza-large": "/images/pizza-quattro-formaggi.jpg",
  "family-pizza": "/images/pizza-capricciosa.jpg",
  kebap: "/images/hero-pizza.jpg",
  burger: "/images/pizza-diavola.jpg",
  "burger-menus": "/images/pizza-prosciutto.jpg",
  pasta: "/images/pasta-carbonara.jpg",
  bosner: "/images/pizza-tonno.jpg",
  "kids-pizza": "/images/pizza-margherita.jpg",
  snacks: "/images/pizza-capricciosa.jpg",
  desserts: "/images/tiramisu.jpg",
  "soft-drinks": "/images/aperol-spritz.jpg",
  "alcoholic-drinks": "/images/aperol-spritz.jpg",
  generic: "/placeholder.jpg",
};

const allergenLegend: AllergenLegendItem[] = [
  { code: "A", title: "glutenhaltiges Getreide", anchorId: "allergen-code-a" },
  { code: "B", title: "Krebstiere", anchorId: "allergen-code-b" },
  { code: "C", title: "Ei", anchorId: "allergen-code-c" },
  { code: "D", title: "Fisch", anchorId: "allergen-code-d" },
  { code: "E", title: "Erdnuss", anchorId: "allergen-code-e" },
  { code: "F", title: "Soja", anchorId: "allergen-code-f" },
  { code: "G", title: "Milch oder Laktose", anchorId: "allergen-code-g" },
  { code: "H", title: "Schalenfruechte", anchorId: "allergen-code-h" },
  { code: "L", title: "Sellerie", anchorId: "allergen-code-l" },
  { code: "M", title: "Senf", anchorId: "allergen-code-m" },
  { code: "N", title: "Sesam", anchorId: "allergen-code-n" },
  { code: "O", title: "Sulfite", anchorId: "allergen-code-o" },
  { code: "P", title: "Lupinen", anchorId: "allergen-code-p" },
  { code: "R", title: "Weichtiere", anchorId: "allergen-code-r" },
];

const allergenLegendByCode = new Map(allergenLegend.map((entry) => [entry.code, entry] as const));
const allergenOverrideByItemNo = new Map(
  allergenOverrides.items.map((entry) => [entry.itemNo, entry] as const)
);

const categories = [...menuSnapshot.categories].sort(
  (left, right) => left.order - right.order
);

const items = [...menuSnapshot.items]
  .sort((left, right) => left.itemNo - right.itemNo)
  .map((item) => {
    const override = allergenOverrideByItemNo.get(item.itemNo);
    return {
      ...item,
      allergenCodes: override?.allergenCodes ?? [],
      sweetenerNotes: override?.sweetenerNotes ?? [],
    } satisfies MenuItem;
  });

const optionGroupById = new Map(
  menuSnapshot.optionGroups.map((group) => [group.id, group] as const)
);
const itemsByCategoryId = new Map<string, MenuItem[]>();

for (const item of items) {
  const categoryItems = itemsByCategoryId.get(item.categoryId) ?? [];
  categoryItems.push(item);
  itemsByCategoryId.set(item.categoryId, categoryItems);
}

export function getMenuCategories(): MenuCategory[] {
  return categories;
}

export function getMenuItems(): MenuItem[] {
  return items;
}

export function getMenuItemsByCategory(categoryId: string): MenuItem[] {
  return itemsByCategoryId.get(categoryId) ?? [];
}

export function getMenuOptionGroupsByIds(optionGroupIds: string[]): MenuOptionGroup[] {
  return optionGroupIds
    .map((optionGroupId) => optionGroupById.get(optionGroupId))
    .filter((group): group is MenuOptionGroup => Boolean(group));
}

export function getMenuStats() {
  return {
    categoryCount: categories.length,
    itemCount: items.length,
    optionGroupCount: optionGroupById.size,
    standDerAllergenQuelle: allergenOverrides.standDerQuelle,
    allergenReviewedOn: allergenOverrides.reviewedOn,
  };
}

export function getMenuCategoryImageSrc(imageKey: MenuImageKey): string {
  return categoryImageMap[imageKey] ?? categoryImageMap.generic;
}

export function getMenuRepresentativeItems(limit = 8): MenuItem[] {
  const picked: MenuItem[] = [];
  const pickedItemNos = new Set<number>();

  for (const category of categories) {
    if (picked.length >= limit) {
      break;
    }

    const firstCategoryItem = getMenuItemsByCategory(category.id)[0];
    if (!firstCategoryItem || pickedItemNos.has(firstCategoryItem.itemNo)) {
      continue;
    }

    picked.push(firstCategoryItem);
    pickedItemNos.add(firstCategoryItem.itemNo);
  }

  if (picked.length < limit) {
    for (const item of items) {
      if (picked.length >= limit) {
        break;
      }
      if (pickedItemNos.has(item.itemNo)) {
        continue;
      }
      picked.push(item);
      pickedItemNos.add(item.itemNo);
    }
  }

  return picked;
}

export function getAllergenLegend(): AllergenLegendItem[] {
  return allergenLegend;
}

export function getItemAllergenCodes(itemNo: number): AllergenCode[] {
  return allergenOverrideByItemNo.get(itemNo)?.allergenCodes ?? [];
}

export function getItemSweetenerNotes(itemNo: number): SweetenerNote[] {
  return allergenOverrideByItemNo.get(itemNo)?.sweetenerNotes ?? [];
}

export function getAllergenByCode(code: AllergenCode): AllergenLegendItem | undefined {
  return allergenLegendByCode.get(code);
}

export function formatEuro(cents: number): string {
  const absoluteCents = Math.abs(cents);
  const euros = Math.floor(absoluteCents / 100);
  const remainingCents = String(absoluteCents % 100).padStart(2, "0");
  const sign = cents < 0 ? "-" : "";
  return `${sign}€ ${euros.toLocaleString("de-AT")},${remainingCents}`;
}

export function formatEuroDelta(cents: number): string {
  if (cents === 0) {
    return "inkl.";
  }
  if (cents > 0) {
    return `+ ${formatEuro(cents)}`;
  }
  return `- ${formatEuro(Math.abs(cents))}`;
}
