#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const DEFAULT_INPUT_PATH = "data/menu-snapshot.json";
const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(argv) {
  const parsed = {
    inputPath: DEFAULT_INPUT_PATH,
    baseline: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--input" && argv[i + 1]) {
      parsed.inputPath = argv[i + 1];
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

async function main() {
  const { inputPath, baseline } = parseArgs(process.argv.slice(2));
  const absoluteInputPath = path.resolve(ROOT_DIR, inputPath);
  const raw = await fs.readFile(absoluteInputPath, "utf8");
  const snapshot = JSON.parse(raw);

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
}

main().catch((error) => {
  console.error("Menu validation failed.");
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
