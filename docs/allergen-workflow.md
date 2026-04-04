# Allergen Workflow (Internal)

This project uses written allergen information with Codex letter codes.

## Files
- `data/menu-snapshot.json`: Imported menu source data.
- `data/menu-allergen-overrides.json`: Manual/maintained allergen decisions per item.
- `scripts/validate-menu.mjs`: Integrity and allergen coverage checks.

## Update Process
1. Run `npm run menu:import` after source menu changes.
2. Open `data/menu-allergen-overrides.json` and update every changed/new item:
   - Set `allergenCodes` explicitly (`[]` allowed only by deliberate decision).
   - Set `sweetenerNotes` when applicable:
     - `phenylalaninquelle`
     - `abfuehrend`
3. Run `npm run menu:validate` and `npm run menu:validate:baseline`.
4. Spot-check changed items in `/menu` UI:
   - Code chips visible and link to legend.
   - Legal text blocks still present in allergen section.

## Review Triggers
- Recipe changes by kitchen.
- Supplier/product changes (especially sauces, dressings, premixes, drinks).
- Seasonal menu additions/removals.

## Important
- This file supports implementation consistency and internal QA.
- Regulatory/legal interpretation should be confirmed against current official guidance.
