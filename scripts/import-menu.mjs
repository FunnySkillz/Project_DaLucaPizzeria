#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const DEFAULT_SOURCE_URL = "https://pizzeriadaluca.orderboy.at/online-bestellen";
const DEFAULT_OUTPUT_PATH = "data/menu-snapshot.json";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const HTML_ENTITY_MAP = {
  amp: "&",
  apos: "'",
  quot: '"',
  lt: "<",
  gt: ">",
  nbsp: " ",
};

const CATEGORY_IMAGE_KEYS = {
  Salate: "salads",
  "Pizza, klein": "pizza-small",
  "Pizza, groß": "pizza-large",
  "Familien-Pizza": "family-pizza",
  Kebap: "kebap",
  Burger: "burger",
  "Burger Menüs": "burger-menus",
  Pasta: "pasta",
  Bosner: "bosner",
  Kinderpizza: "kids-pizza",
  "Snacks - Saucen": "snacks",
  Desserts: "desserts",
  "Alkoholfreie Getränke": "soft-drinks",
  "Alkoholische Getränke": "alcoholic-drinks",
};

function parseArgs(argv) {
  const parsed = {
    sourceUrl: DEFAULT_SOURCE_URL,
    outputPath: DEFAULT_OUTPUT_PATH,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--source" && argv[i + 1]) {
      parsed.sourceUrl = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--out" && argv[i + 1]) {
      parsed.outputPath = argv[i + 1];
      i += 1;
      continue;
    }
  }

  return parsed;
}

function decodeHtmlEntities(input) {
  if (!input) {
    return "";
  }

  return String(input).replace(
    /&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g,
    (fullMatch, entity) => {
      if (entity.startsWith("#x") || entity.startsWith("#X")) {
        const codePoint = Number.parseInt(entity.slice(2), 16);
        if (Number.isFinite(codePoint)) {
          return String.fromCodePoint(codePoint);
        }
        return fullMatch;
      }

      if (entity.startsWith("#")) {
        const codePoint = Number.parseInt(entity.slice(1), 10);
        if (Number.isFinite(codePoint)) {
          return String.fromCodePoint(codePoint);
        }
        return fullMatch;
      }

      return HTML_ENTITY_MAP[entity] ?? fullMatch;
    }
  );
}

function normalizeText(input) {
  return decodeHtmlEntities(input).replace(/\s+/g, " ").trim();
}

function toCents(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return 0;
  }
  return Math.round(number * 100);
}

function parseCategories(html) {
  const categories = [];
  const seenCategoryIds = new Set();
  const categoryPattern = /data-category-id="([^"]+)"\s+data-category-name="([^"]+)"/g;

  for (const match of html.matchAll(categoryPattern)) {
    const id = match[1];
    const name = normalizeText(match[2]);
    if (!id || seenCategoryIds.has(id)) {
      continue;
    }
    seenCategoryIds.add(id);
    categories.push({ id, name });
  }

  return categories;
}

function parseItems(html) {
  const items = [];
  const itemPattern = /data-item="([^"]+)"/g;

  for (const match of html.matchAll(itemPattern)) {
    const rawJson = decodeHtmlEntities(match[1]);
    const parsed = JSON.parse(rawJson);

    const optionGroupIds = Array.isArray(parsed.choices)
      ? [...new Set(parsed.choices.map((choice) => String(choice.id)))]
      : [];

    items.push({
      itemNo: Number(parsed.itemNr),
      name: normalizeText(parsed.names?.standard ?? ""),
      ingredients: normalizeText(parsed.info ?? ""),
      priceCents: toCents(parsed.standardprice),
      categoryId: String(parsed.catId),
      optionGroupIds,
    });
  }

  return items.sort((left, right) => left.itemNo - right.itemNo);
}

function parseOptionGroups(html, usedOptionGroupIds) {
  const choicesMatch = html.match(
    /window\.choices\s*=\s*(\[[\s\S]*?\]);\s*<\/script>/
  );
  if (!choicesMatch) {
    return [];
  }

  const choicesJson = decodeHtmlEntities(choicesMatch[1]);
  const parsedChoices = JSON.parse(choicesJson);
  const optionGroups = [];

  for (const group of parsedChoices) {
    const groupId = String(group.id);
    if (!usedOptionGroupIds.has(groupId)) {
      continue;
    }

    const options = Array.isArray(group.choiceItems)
      ? group.choiceItems
          .map((option) => ({
            name: normalizeText(option.name ?? ""),
            priceDeltaCents: toCents(option.price ?? 0),
          }))
          .filter((option) => option.name.length > 0)
      : [];

    optionGroups.push({
      id: groupId,
      label: normalizeText(group.name || group.meta || "Optionen"),
      minSelection: Number(group.minSelectionCount ?? 0),
      maxSelection: Number(group.maxSelectionCount ?? 0),
      options,
    });
  }

  return optionGroups;
}

function buildSnapshot(html, sourceUrl) {
  const rawCategories = parseCategories(html);
  const rawItems = parseItems(html);

  const itemCountByCategoryId = new Map();
  for (const item of rawItems) {
    itemCountByCategoryId.set(
      item.categoryId,
      (itemCountByCategoryId.get(item.categoryId) ?? 0) + 1
    );
  }

  const categories = rawCategories.map((category, index) => ({
    id: category.id,
    name: category.name,
    order: index,
    itemCount: itemCountByCategoryId.get(category.id) ?? 0,
    imageKey: CATEGORY_IMAGE_KEYS[category.name] ?? "generic",
  }));

  const usedOptionGroupIds = new Set(
    rawItems.flatMap((item) => item.optionGroupIds)
  );
  const optionGroups = parseOptionGroups(html, usedOptionGroupIds);

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    source: {
      url: sourceUrl,
      fetchedAt: new Date().toISOString(),
    },
    stats: {
      categoryCount: categories.length,
      itemCount: rawItems.length,
      optionGroupCount: optionGroups.length,
    },
    categories,
    optionGroups,
    items: rawItems,
  };
}

async function main() {
  const { sourceUrl, outputPath } = parseArgs(process.argv.slice(2));
  const outputAbsolutePath = path.resolve(ROOT_DIR, outputPath);

  const response = await fetch(sourceUrl);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch menu source (${response.status} ${response.statusText})`
    );
  }

  const html = await response.text();
  const snapshot = buildSnapshot(html, sourceUrl);

  if (snapshot.stats.categoryCount === 0 || snapshot.stats.itemCount === 0) {
    throw new Error("Parsed menu snapshot is empty.");
  }

  await fs.mkdir(path.dirname(outputAbsolutePath), { recursive: true });
  await fs.writeFile(
    outputAbsolutePath,
    `${JSON.stringify(snapshot, null, 2)}\n`,
    "utf8"
  );

  console.log(`Menu import completed.`);
  console.log(`Source: ${sourceUrl}`);
  console.log(`Output: ${outputAbsolutePath}`);
  console.log(
    `Categories: ${snapshot.stats.categoryCount}, Items: ${snapshot.stats.itemCount}, Option groups: ${snapshot.stats.optionGroupCount}`
  );
}

main().catch((error) => {
  console.error("Menu import failed.");
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
