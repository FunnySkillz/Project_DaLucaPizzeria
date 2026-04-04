import snapshotJson from "@/data/menu-snapshot.json";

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

export interface MenuItem {
  itemNo: number;
  name: string;
  ingredients: string;
  priceCents: number;
  categoryId: string;
  optionGroupIds: string[];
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
  items: MenuItem[];
}

const menuSnapshot = snapshotJson as MenuSnapshot;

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

const categories = [...menuSnapshot.categories].sort(
  (left, right) => left.order - right.order
);
const items = [...menuSnapshot.items].sort((left, right) => left.itemNo - right.itemNo);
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
  };
}

export function getMenuCategoryImageSrc(imageKey: MenuImageKey): string {
  return categoryImageMap[imageKey] ?? categoryImageMap.generic;
}

export function getMenuRepresentativeItems(limit = 8): MenuItem[] {
  const picked = [];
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
