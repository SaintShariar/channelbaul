// Creates one Stripe Checkout Session from the posted cart.
// Prices live here. The browser cannot set them.
// STRIPE_SECRET_KEY is a host environment secret. It is not in this file.

const SIZES = ["S", "M", "L", "XL", "XXL", "XXXL"];

const CATALOG = {
  hats: { name: "Channel Baul Hats", cents: 5000 },
  trucker: { name: "Channel Baul Trucker hat", cents: 5000 },
  hoodies: { name: "Channel Baul Hoodies", cents: 20000, sized: true },
  shirts: { name: "Channel Baul Shirts", cents: 10000, sized: true },
  sweatpants: { name: "Channel Baul Sweatpants", cents: 9999, sized: true },
  jeans: { name: "Channel Baul Jeans", cents: 39999, sized: true },
  belt: { name: "Channel Baul Zodiac belt", cents: 39999 },
  tshirts: { name: "Channel Baul T-shirts", cents: 2999, sized: true },
  punjabi: { name: "Channel Baul Punjabi", cents: 49999, sized: true },
  jamdani: { name: "Channel Baul Dhakai Jamdani", cents: 99999 },
  rajshahi: { name: "Channel Baul Rajshahi Silk", cents: 99999 },
  mirpur: { name: "Channel Baul Mirpur Benarasi Katan", cents: 99999 },
  tangail: { name: "Channel Baul Tangail Tant", cents: 99999 },
  papers: { name: "Channel Baul Hemp paper", cents: 499 },
  grinders: { name: "Channel Baul Grinders", cents: 1499 },
  stickers: { name: "Channel Baul Stickers", cents: 499 },
  lighter: { name: "Channel Baul Lighter", cents: 999 },
  journals: { name: "Channel Baul Journals", cents: 499 },
  "cotton-shawl": { name: "Channel Baul Cotton shawl", cents: 39999 },
  "jamdani-shawl": { name: "Channel Baul Jamdani shawl", cents: 39999 },
  "silk-shawl": { name: "Channel Baul Silk shawl", cents: 39999 },
  "wool-shawl": { name: "Channel Baul Wool shawl", cents: 39999 },
  "ektara-night": { name: "Channel Baul Night ektara", cents: 199999 },
  "ektara-brass": { name: "Channel Baul Brass peg ektara", cents: 199999 },
  "ektara-baul": { name: "Channel Baul Baul ektara", cents: 199999 },
  sunglasses: { name: "Channel Baul Sunglasses", cents: 69999 },
  "cushion-cover": { name: "Channel Baul Cushion cover", cents: 9999 },
  "nakshi-kantha": { name: "Channel Baul Nakshi kantha throw", cents: 49999 },
  "table-runner": { name: "Channel Baul Table runner", cents: 29999 },
  "wall-hanging": { name: "Channel Baul Wall hanging", cents: 39999 },
  "clay-vase": { name: "Channel Baul Clay vase", cents: 79999 },
  "ceramic-plate": { name: "Channel Baul Ceramic plate", cents: 39999 },
  basket: { name: "Channel Baul Basket", cents: 19999 },
  "candle-holder": { name: "Channel Baul Candle holder", cents: 9999 },
  rickshaw: { name: "Channel Baul Iron rickshaw", cents: 59999 },
};

function allowedOrigin(origin) {
  if (origin === "https://channelbaul.com" || origin === "https://www.channelbaul.com") return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) return origin;
  return "";
}

function json(origin, body, status) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  };
  if (origin) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-methods"] = "POST, OPTIONS";
    headers["access-control-allow-headers"] = "content-type";
    headers["vary"] = "Origin";
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function cartLines(payload) {
  const raw = payload && Array.isArray(payload.lines) ? payload.lines : null;
  if (!raw || raw.length < 1 || raw.length > 40) return { error: "cart" };
  const merged = new Map();
  for (const line of raw) {
    if (!line || typeof line !== "object") return { error: "line" };
    const id = String(line.id || "");
    const item = CATALOG[id];
    if (!item) return { error: "item" };
    const size = String(line.size || "");
    if (item.sized) {
      if (!SIZES.includes(size)) return { error: "size" };
    } else if (size) {
      return { error: "size" };
    }
    const qty = Math.floor(Number(line.qty));
    if (!Number.isFinite(qty) || qty < 1) return { error: "qty" };
    const key = item.sized ? id + ":" + size : id;
    merged.set(key, Math.min(99, (merged.get(key) || 0) + qty));
  }
  return {
    lines: [...merged.entries()].map(([key, qty]) => {
      const cut = key.lastIndexOf(":");
      const id = cut > 0 && SIZES.includes(key.slice(cut + 1)) ? key.slice(0, cut) : key;
      const size = id === key ? "" : key.slice(id.length + 1);
      return { id, size, qty, item: CATALOG[id] };
    }),
  };
}

function sessionBody(lines, origin) {
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", origin + "/?shop=1");
  params.set("cancel_url", origin + "/?cart=1");
  params.set("custom_text[submit][message]", "Channel Baul");
  params.set("payment_intent_data[description]", "Channel Baul");
  params.set("payment_intent_data[statement_descriptor]", "CHANNEL BAUL");
  lines.forEach((line, index) => {
    const prefix = `line_items[${index}]`;
    params.set(`${prefix}[quantity]`, String(line.qty));
    params.set(`${prefix}[price_data][currency]`, "usd");
    params.set(`${prefix}[price_data][unit_amount]`, String(line.item.cents));
    params.set(`${prefix}[price_data][product_data][name]`, line.item.name);
    if (line.size) params.set(`${prefix}[price_data][product_data][description]`, "Size " + line.size);
  });
  return params;
}

export default {
  async fetch(request, env) {
    const origin = allowedOrigin(request.headers.get("Origin") || "");
    if (request.method === "OPTIONS") {
      return json(origin, {}, origin ? 204 : 403);
    }
    if (request.method !== "POST") return json(origin, { error: "post" }, 405);
    if (!origin) return json("", { error: "origin" }, 403);
    if (!env.STRIPE_SECRET_KEY) return json(origin, { error: "unavailable" }, 503);

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json(origin, { error: "json" }, 400);
    }
    const cart = cartLines(payload);
    if (cart.error) return json(origin, { error: cart.error }, 400);

    const stripe = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.STRIPE_SECRET_KEY,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: sessionBody(cart.lines, origin),
    });
    const data = await stripe.json().catch(() => null);
    const url = data && typeof data.url === "string" ? data.url : "";
    if (!stripe.ok || !/^https:\/\/checkout\.stripe\.com\//.test(url)) {
      return json(origin, { error: "stripe" }, 502);
    }
    return json(origin, { url }, 200);
  },
};
