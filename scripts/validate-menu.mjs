#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const DEFAULT_INPUT_PATH = "data/menu-snapshot.json";
const DEFAULT_ALLERGENS_PATH = "data/menu-allergen-overrides.json";
const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ALLERGEN_CODES = new Set([
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "L",
  "M",
  "N",
  "O",
  "P",
  "R",
]);
const SWEETENER_NOTES = new Set(["phenylalaninquelle", "abfuehrend"]);

function parseArgs(argv) {
  const parsed = {
    inputPath: DEFAULT_INPUT_PATH,
    allergensPath: DEFAULT_ALLERGENS_PATH,
    baseline: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--input" && argv[i + 1]) {
      parsed.inputPath = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--allergens" && argv[i + 1]) {
      parsed.allergensPath = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg === "--baseline") {
      parsed.baseline = true;
    }
  }

  return parsed;
}

function assert(condition, errors, message) {
  if (!condition) {
    errors.push(message);
  }
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isInteger(value) {
  return Number.isInteger(value);
}

function toSet(values) {
  return new Set(values);
}

function validateAllergenOverrides(allergenOverrides, itemNoSet, errors) {
  assert(
    allergenOverrides && typeof allergenOverrides === "object",
    errors,
    "Allergen overrides must be a JSON object."
  );

  const overrideItems = Array.isArray(allergenOverrides.items)
    ? allergenOverrides.items
    : [];
  assert(
    overrideItems.length > 0,
    errors,
    "Allergen overrides file has no item mappings."
  );

  const overrideItemNoSet = new Set();
  for (const entry of overrideItems) {
    assert(
      isInteger(entry.itemNo) && entry.itemNo > 0,
      errors,
      `Allergen override has invalid itemNo "${entry.itemNo}".`
    );
    assert(
      !overrideItemNoSet.has(entry.itemNo),
      errors,
      `Duplicate allergen override for itemNo ${entry.itemNo}.`
    );
    overrideItemNoSet.add(entry.itemNo);

    assert(
      itemNoSet.has(entry.itemNo),
      errors,
      `Allergen override references unknown itemNo ${entry.itemNo}.`
    );

    assert(
      Array.isArray(entry.allergenCodes),
      errors,
      `Item #${entry.itemNo} allergenCodes must be an array.`
    );
    assert(
      Array.isArray(entry.sweetenerNotes),
      errors,
      `Item #${entry.itemNo} sweetenerNotes must be an array.`
    );

    if (Array.isArray(entry.allergenCodes)) {
      const seenCodes = new Set();
      for (const code of entry.allergenCodes) {
        assert(
          ALLERGEN_CODES.has(code),
          errors,
          `Item #${entry.itemNo} contains invalid allergen code "${code}".`
        );
        assert(
          !seenCodes.has(code),
          errors,
          `Item #${entry.itemNo} repeats allergen code "${code}".`
        );
        seenCodes.add(code);
      }
    }

    if (Array.isArray(entry.sweetenerNotes)) {
      const seenNotes = new Set();
      for (const note of entry.sweetenerNotes) {
        assert(
          SWEETENER_NOTES.has(note),
          errors,
          `Item #${entry.itemNo} contains invalid sweetener note "${note}".`
        );
        assert(
          !seenNotes.has(note),
          errors,
          `Item #${entry.itemNo} repeats sweetener note "${note}".`
        );
        seenNotes.add(note);
      }
    }
  }

  for (const itemNo of itemNoSet) {
    assert(
      overrideItemNoSet.has(itemNo),
      errors,
      `Missing allergen override decision for item #${itemNo}.`
    );
  }
}

async function main() {
  const { inputPath, allergensPath, baseline } = parseArgs(process.argv.slice(2));
  const absoluteInputPath = path.resolve(ROOT_DIR, inputPath);
  const absoluteAllergensPath = path.resolve(ROOT_DIR, allergensPath);

  const [snapshotRaw, allergenRaw] = await Promise.all([
    fs.readFile(absoluteInputPath, "utf8"),
    fs.readFile(absoluteAllergensPath, "utf8"),
  ]);

  const snapshot = JSON.parse(snapshotRaw);
  const allergenOverrides = JSON.parse(allergenRaw);

  const errors = [];

  assert(
    snapshot && typeof snapshot === "object",
    errors,
    "Snapshot must be a JSON object."
  );

  const categories = Array.isArray(snapshot.categories) ? snapshot.categories : [];
  const items = Array.isArray(snapshot.items) ? snapshot.items : [];
  const optionGroups = Array.isArray(snapshot.optionGroups)
    ? snapshot.optionGroups
    : [];

  assert(categories.length > 0, errors, "Categories array is empty.");
  assert(items.length > 0, errors, "Items array is empty.");

  const categoryIds = categories.map((category) => category.id);
  const optionGroupIds = optionGroups.map((group) => group.id);

  assert(
    toSet(categoryIds).size === categoryIds.length,
    errors,
    "Category IDs must be unique."
  );
  assert(
    toSet(optionGroupIds).size === optionGroupIds.length,
    errors,
    "Option group IDs must be unique."
  );

  const categoryIdSet = toSet(categoryIds);
  const optionGroupIdSet = toSet(optionGroupIds);
  const itemNoSet = new Set();

  const itemCountByCategory = new Map();
  for (const category of categories) {
    itemCountByCategory.set(category.id, 0);
    assert(
      isNonEmptyString(category.name),
      errors,
      `Category "${category.id}" has an empty name.`
    );
    assert(
      isInteger(category.order) && category.order >= 0,
      errors,
      `Category "${category.id}" has invalid order "${category.order}".`
    );
    assert(
      isInteger(category.itemCount) && category.itemCount >= 0,
      errors,
      `Category "${category.id}" has invalid itemCount "${category.itemCount}".`
    );
  }

  for (const item of items) {
    assert(
      isInteger(item.itemNo) && item.itemNo > 0,
      errors,
      `Item has invalid itemNo "${item.itemNo}".`
    );
    assert(
      !itemNoSet.has(item.itemNo),
      errors,
      `Duplicate itemNo detected: ${item.itemNo}.`
    );
    itemNoSet.add(item.itemNo);

    assert(
      isNonEmptyString(item.name),
      errors,
      `Item #${item.itemNo} has an empty name.`
    );
    assert(
      typeof item.ingredients === "string",
      errors,
      `Item #${item.itemNo} ingredients must be a string.`
    );
    assert(
      isInteger(item.priceCents) && item.priceCents >= 0,
      errors,
      `Item #${item.itemNo} has invalid priceCents "${item.priceCents}".`
    );
    assert(
      categoryIdSet.has(item.categoryId),
      errors,
      `Item #${item.itemNo} references unknown category "${item.categoryId}".`
    );

    if (categoryIdSet.has(item.categoryId)) {
      itemCountByCategory.set(
        item.categoryId,
        (itemCountByCategory.get(item.categoryId) ?? 0) + 1
      );
    }

    if (Array.isArray(item.optionGroupIds)) {
      for (const optionGroupId of item.optionGroupIds) {
        assert(
          optionGroupIdSet.has(optionGroupId),
          errors,
          `Item #${item.itemNo} references unknown option group "${optionGroupId}".`
        );
      }
    } else {
      errors.push(`Item #${item.itemNo} optionGroupIds must be an array.`);
    }
  }

  for (const optionGroup of optionGroups) {
    assert(
      isNonEmptyString(optionGroup.label),
      errors,
      `Option group "${optionGroup.id}" has an empty label.`
    );
    assert(
      isInteger(optionGroup.minSelection) && optionGroup.minSelection >= 0,
      errors,
      `Option group "${optionGroup.id}" has invalid minSelection "${optionGroup.minSelection}".`
    );
    assert(
      isInteger(optionGroup.maxSelection) && optionGroup.maxSelection >= 0,
      errors,
      `Option group "${optionGroup.id}" has invalid maxSelection "${optionGroup.maxSelection}".`
    );
    assert(
      optionGroup.maxSelection >= optionGroup.minSelection,
      errors,
      `Option group "${optionGroup.id}" has maxSelection lower than minSelection.`
    );

    if (!Array.isArray(optionGroup.options)) {
      errors.push(`Option group "${optionGroup.id}" options must be an array.`);
      continue;
    }

    for (const option of optionGroup.options) {
      assert(
        isNonEmptyString(option.name),
        errors,
        `Option group "${optionGroup.id}" contains an option with empty name.`
      );
      assert(
        isInteger(option.priceDeltaCents),
        errors,
        `Option "${option.name}" in group "${optionGroup.id}" has invalid priceDeltaCents "${option.priceDeltaCents}".`
      );
    }
  }

  for (const category of categories) {
    const computedCount = itemCountByCategory.get(category.id) ?? 0;
    assert(
      computedCount === category.itemCount,
      errors,
      `Category "${category.name}" has itemCount=${category.itemCount} but computed=${computedCount}.`
    );
  }

  validateAllergenOverrides(allergenOverrides, itemNoSet, errors);

  if (baseline) {
    assert(
      categories.length === 14,
      errors,
      `Baseline expects 14 categories, found ${categories.length}.`
    );
    assert(
      items.length === 176,
      errors,
      `Baseline expects 176 items, found ${items.length}.`
    );
  }

  if (errors.length > 0) {
    console.error(`Menu validation failed with ${errors.length} issue(s):`);
    for (const issue of errors) {
      console.error(`- ${issue}`);
    }
    process.exit(1);
  }

  console.log("Menu validation passed.");
  console.log(
    `Categories: ${categories.length}, Items: ${items.length}, Option groups: ${optionGroups.length}`
  );
  console.log(
    `Allergen mappings: ${allergenOverrides.items.length}, explicit coverage: 100%`
  );
}

main().catch((error) => {
  console.error("Menu validation failed.");
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
