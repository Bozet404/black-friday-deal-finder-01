// Filter and sort logic for the deal list.
// One job: take the full deal list and a filter state, return the deals
// a shopper should see, in the order they asked for. No DOM here, so
// the rules can be tested on their own.

import { discountPercent, dollarsSaved, verdictOf, verdictRank } from "./verdict.js";

export const DEFAULT_FILTERS = {
  query: "",
  category: "all",
  store: "all",
  discount: "all", // all | 50 | 25 | 10 | under10
  lowsOnly: false,
  sort: "verdict", // verdict | percent | saved | price-low | price-high
};

export function discountBand(pct) {
  if (pct >= 50) return "50";
  if (pct >= 25) return "25";
  if (pct >= 10) return "10";
  return "under10";
}

export function applyFilters(deals, filters) {
  const q = filters.query.trim().toLowerCase();
  return deals.filter((deal) => {
    if (q) {
      const hay = (deal.name + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.category !== "all" && deal.category !== filters.category) return false;
    if (filters.store !== "all" && deal.store !== filters.store) return false;
    if (filters.discount !== "all" && discountBand(discountPercent(deal)) !== filters.discount) {
      return false;
    }
    if (filters.lowsOnly && verdictOf(deal).tier !== "new-low") return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === "percent") {
    list.sort((a, b) => discountPercent(b) - discountPercent(a));
  } else if (sort === "saved") {
    list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  } else if (sort === "price-low") {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === "price-high") {
    list.sort((a, b) => b.sale - a.sale);
  } else {
    // "verdict": new lows first, then biggest percent off.
    list.sort(
      (a, b) =>
        verdictRank(a) - verdictRank(b) || discountPercent(b) - discountPercent(a),
    );
  }
  return list;
}

export function visibleDeals(deals, filters) {
  return sortDeals(applyFilters(deals, filters), filters.sort);
}

// Products sold at more than one store, cheapest first, for the
// "same product, compared" table.
export function compareGroups(deals) {
  const byGroup = new Map();
  for (const deal of deals) {
    if (!deal.group) continue;
    if (!byGroup.has(deal.group)) byGroup.set(deal.group, []);
    byGroup.get(deal.group).push(deal);
  }
  const groups = [];
  for (const list of byGroup.values()) {
    if (list.length < 2) continue;
    const sorted = list.slice().sort((a, b) => a.sale - b.sale);
    groups.push({ name: sorted[0].name, deals: sorted });
  }
  return groups;
}
