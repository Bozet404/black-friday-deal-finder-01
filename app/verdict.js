// Verdict logic: is a deal really a deal?
// One job: turn a deal's two prices (and its record-low flag) into an
// honest signal a shopper can trust. The discount percent is always
// computed from the two prices, never typed in, so the numbers on the
// card can never disagree with each other.

export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.sale) return 0;
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, deal.was - deal.sale);
}

// Verdict tiers, strictest first.
export function verdictOf(deal) {
  const pct = discountPercent(deal);
  if (deal.low) {
    return {
      tier: "new-low",
      label: "NEW LOW",
      evidence: "Lowest price ever reported for this item.",
    };
  }
  if (pct >= 50) {
    return {
      tier: "strong",
      label: "STRONG DEAL",
      evidence: pct + "% below list — one of the deepest cuts today.",
    };
  }
  if (pct >= 25) {
    return {
      tier: "good",
      label: "GOOD DEAL",
      evidence: pct + "% below list — a solid Black Friday cut.",
    };
  }
  if (pct >= 10) {
    return {
      tier: "modest",
      label: "MODEST DEAL",
      evidence:
        "A real cut, but only " +
        pct +
        "% — check it against the usual street price.",
    };
  }
  return {
    tier: "routine",
    label: "ROUTINE SALE",
    evidence:
      "Only " +
      pct +
      "% off list — a small cut, not a doorbuster. Buy it because you need it, not for the discount.",
  };
}

// Rank for "best first" sorting: new lows first, then biggest percent.
export function verdictRank(deal) {
  const order = { "new-low": 0, strong: 1, good: 2, modest: 3, routine: 4 };
  return order[verdictOf(deal).tier];
}
