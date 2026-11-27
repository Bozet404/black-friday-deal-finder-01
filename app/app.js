// Bargain Beacon wiring: state, controls, hash links, first paint.
// One job: connect the search box, filters and sort controls to the
// deal list, and keep the address bar's hash in step so any filtered
// view can be shared or screenshotted with a plain link.

import { CATEGORIES, CHECKED_NOTE, DEALS, STORES } from "./deals.js";
import { DEFAULT_FILTERS, compareGroups, visibleDeals } from "./filters.js";
import { compareTable, dealCard, emptyState } from "./render.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const discountBox = document.getElementById("discount");
const lowsBox = document.getElementById("lows-only");
const sortBox = document.getElementById("sort");
const resetButton = document.getElementById("reset-filters");
const compareSlot = document.getElementById("compare-slot");

const state = Object.assign({}, DEFAULT_FILTERS);

function readHash() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  if (params.get("q")) state.query = params.get("q");
  if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) {
    state.category = params.get("cat");
  }
  if (params.get("store") && STORES.includes(params.get("store"))) {
    state.store = params.get("store");
  }
  if (["all", "50", "25", "10", "under10"].includes(params.get("off"))) {
    state.discount = params.get("off");
  }
  if (params.get("lows") === "1") state.lowsOnly = true;
  if (["verdict", "percent", "saved", "price-low", "price-high"].includes(params.get("sort"))) {
    state.sort = params.get("sort");
  }
  if (params.get("view") === "compare") {
    state.viewCompare = true;
  }
}

function writeHash() {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "all") params.set("cat", state.category);
  if (state.store !== "all") params.set("store", state.store);
  if (state.discount !== "all") params.set("off", state.discount);
  if (state.lowsOnly) params.set("lows", "1");
  if (state.sort !== "verdict") params.set("sort", state.sort);
  if (state.viewCompare) params.set("view", "compare");
  const hash = params.toString();
  history.replaceState(null, "", hash ? "#" + hash : window.location.pathname);
}

function fillOptions() {
  for (const name of CATEGORIES) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    categoryBox.appendChild(option);
  }
  for (const name of STORES) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    storeBox.appendChild(option);
  }
}

function paint() {
  const visible = visibleDeals(DEALS, state);
  grid.innerHTML = visible.length
    ? visible.map(dealCard).join("")
    : emptyState();
  const lows = DEALS.filter((d) => d.low).length;
  countLine.textContent =
    "Showing " +
    visible.length +
    " of " +
    DEALS.length +
    " deals · " +
    lows +
    " at their lowest price ever";
  searchBox.value = state.query;
  categoryBox.value = state.category;
  storeBox.value = state.store;
  discountBox.value = state.discount;
  lowsBox.checked = state.lowsOnly;
  sortBox.value = state.sort;
  if (state.viewCompare) {
    compareSlot.scrollIntoView({ block: "start" });
  }
}

function syncFromControls() {
  state.query = searchBox.value;
  state.category = categoryBox.value;
  state.store = storeBox.value;
  state.discount = discountBox.value;
  state.lowsOnly = lowsBox.checked;
  state.sort = sortBox.value;
  state.viewCompare = false;
  writeHash();
  paint();
}

searchBox.addEventListener("input", syncFromControls);
categoryBox.addEventListener("change", syncFromControls);
storeBox.addEventListener("change", syncFromControls);
discountBox.addEventListener("change", syncFromControls);
lowsBox.addEventListener("change", syncFromControls);
sortBox.addEventListener("change", syncFromControls);
resetButton.addEventListener("click", () => {
  Object.assign(state, DEFAULT_FILTERS, { viewCompare: false });
  writeHash();
  paint();
  searchBox.focus();
});

document.getElementById("checked-note").textContent = CHECKED_NOTE;
document.getElementById("total-deals").textContent = String(DEALS.length);
document.getElementById("total-stores").textContent = String(STORES.length);

fillOptions();
compareSlot.innerHTML = compareTable(compareGroups(DEALS));
readHash();
paint();
