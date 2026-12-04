// Cart rules shared by worker.js and server.js. Prices come from shop-catalog.js only.
require("../shop-catalog.js");

const CATALOG = globalThis.SHOP_CATALOG;
const SIZES = globalThis.SHOP_SIZES;
const MAX_LINES = 40;
const MAX_QTY = 99;

function has(id) {
  return Object.prototype.hasOwnProperty.call(CATALOG, id);
}

function lineName(item, size) {
  return item.name + (size ? ", Size " + size : "");
}

// Returns { lines, total } or { error, items }. Never drops a line: any line that
// cannot be charged exactly as sent fails the whole cart and is named in items.
function cartLines(payload) {
  const raw = payload && Array.isArray(payload.lines) ? payload.lines : null;
  if (!raw || raw.length < 1 || raw.length > MAX_LINES) return { error: "cart", items: [] };
  const bad = [];
  const seen = new Set();
  const lines = [];
  for (const line of raw) {
    if (!line || typeof line !== "object") return { error: "line", items: [] };
    const id = typeof line.id === "string" ? line.id : "";
    const label = id.slice(0, 40) || "unknown item";
    if (!has(id)) {
      bad.push(label);
      continue;
    }
    const item = CATALOG[id];
    const size = typeof line.size === "string" ? line.size : "";
    if (item.sized ? !SIZES.includes(size) : size !== "") {
      bad.push(label + (size ? " " + size.slice(0, 8) : ""));
      continue;
    }
    const qty = line.qty;
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) {
      bad.push(label);
      continue;
    }
    const key = id + ":" + size;
    if (seen.has(key)) {
      bad.push(label);
      continue;
    }
    seen.add(key);
    lines.push({ id, size, qty, cents: item.cents, name: lineName(item, size) });
  }
  if (bad.length) return { error: "item", items: bad };
  const total = lines.reduce((sum, line) => sum + line.cents * line.qty, 0);
  if (payload.total !== total) return { error: "total", items: [] };
  return { lines, total };
}

// True only when Stripe holds exactly these lines, quantities, prices, and total.
function sessionMatches(lines, total, session, stripeLines) {
  if (!session || session.amount_total !== total || session.currency !== "usd") return false;
  if (!Array.isArray(stripeLines) || stripeLines.length !== lines.length) return false;
  return lines.every((line, i) => {
    const got = stripeLines[i];
    return (
      got &&
      got.quantity === line.qty &&
      got.price &&
      got.price.unit_amount === line.cents &&
      got.amount_total === line.cents * line.qty &&
      got.description === line.name
    );
  });
}

function summary(lines, total) {
  return { lines: lines.map((line) => ({ id: line.id, size: line.size, qty: line.qty })), total };
}

module.exports = { cartLines, sessionMatches, summary };
