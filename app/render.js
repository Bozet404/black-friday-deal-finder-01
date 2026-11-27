// Rendering: deal cards and the compare table.
// One job: turn deal objects into HTML. All prices are formatted here,
// in one place, so every card spells money the same way.

import { CHECKED_AT } from "./deals.js";
import { discountPercent, dollarsSaved, verdictOf } from "./verdict.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function initials(name) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean);
  return (words[0] || "?").slice(0, 1) + (words[1] ? words[1].slice(0, 1) : "");
}

function storeClass(store) {
  return "store-" + store.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  const verdict = verdictOf(deal);
  const saved = dollarsSaved(deal);
  return (
    '<article class="card" data-id="' +
    deal.id +
    '">' +
    '<div class="card-top"><span class="tile" aria-hidden="true">' +
    initials(deal.name) +
    "</span>" +
    '<div><h3 class="card-name">' +
    deal.name +
    "</h3>" +
    '<p class="card-meta"><span class="store ' +
    storeClass(deal.store) +
    '">' +
    deal.store +
    "</span> · " +
    deal.category +
    "</p></div></div>" +
    '<p class="prices"><span class="sale">' +
    money(deal.sale) +
    '</span> <span class="was">' +
    money(deal.was) +
    '</span> <span class="off">-' +
    pct +
    "%</span></p>" +
    '<p class="saved">You save ' +
    money(saved) +
    "</p>" +
    '<p class="verdict verdict-' +
    verdict.tier +
    '">' +
    verdict.label +
    "</p>" +
    '<p class="evidence">' +
    verdict.evidence +
    "</p>" +
    '<p class="checked">Checked ' +
    CHECKED_AT +
    "<br>Source: " +
    deal.source +
    "</p>" +
    '<a class="deal-link" href="' +
    deal.url +
    '" target="_blank" rel="noopener">View at ' +
    deal.store +
    " &rarr;</a>" +
    "</article>"
  );
}

export function compareTable(groups) {
  if (!groups.length) return "";
  let rows = "";
  for (const group of groups) {
    for (let i = 0; i < group.deals.length; i++) {
      const deal = group.deals[i];
      const pct = discountPercent(deal);
      rows +=
        "<tr>" +
        (i === 0
          ? '<td rowspan="' + group.deals.length + '" class="cmp-name">' + group.name + "</td>"
          : "") +
        "<td>" +
        deal.store +
        "</td>" +
        '<td class="num">' +
        money(deal.sale) +
        (i === 0 ? ' <span class="best">BEST</span>' : "") +
        "</td>" +
        '<td class="num">' +
        money(deal.was) +
        "</td>" +
        '<td class="num">-' +
        pct +
        "%</td>" +
        '<td><a href="' +
        deal.url +
        '" target="_blank" rel="noopener">View &rarr;</a></td>' +
        "</tr>";
    }
  }
  return (
    '<section class="compare" id="compare"><h2>Same product, compared across stores</h2>' +
    "<p>Four products in this list are on sale at more than one store. The cheapest price wins — the rest is the same item.</p>" +
    '<div class="table-wrap"><table><thead><tr><th>Product</th><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th></th></tr></thead><tbody>' +
    rows +
    "</tbody></table></div></section>"
  );
}

export function emptyState() {
  return (
    '<p class="empty">No deals match those filters. Try clearing the search or picking a wider discount range — every deal we checked is still listed above the filters.</p>'
  );
}
