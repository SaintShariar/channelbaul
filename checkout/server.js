// Local checkout endpoint. It asks the Stripe CLI, which is already logged in,
// to create one Checkout Session. This file does not contain a secret key.
const http = require("http");
const { spawn } = require("child_process");

const PORT = Number(process.env.PORT || 8791);
const STRIPE = process.env.STRIPE_CLI || "C:\\Users\\Shari\\AppData\\Local\\Temp\\stripe-cli\\stripe.exe";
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

const hits = [];
function limited() {
  const now = Date.now();
  while (hits.length && hits[0] < now - 60000) hits.shift();
  if (hits.length >= 30) return true;
  hits.push(now);
  return false;
}

function allowedOrigin(origin) {
  if (origin === "https://channelbaul.com" || origin === "https://www.channelbaul.com") return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) return origin;
  return "";
}

function send(res, origin, status, body) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  };
  if (origin) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-methods"] = "POST, OPTIONS";
    headers["access-control-allow-headers"] = "content-type, bypass-tunnel-reminder";
    headers.vary = "Origin";
  }
  res.writeHead(status, headers);
  res.end(JSON.stringify(body));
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
    } else if (size) return { error: "size" };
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

function createSession(lines, origin) {
  const args = [
    "checkout",
    "sessions",
    "create",
    "--live",
    "--log-level",
    "error",
    "--mode",
    "payment",
    "--success-url",
    origin + "/?shop=1",
    "--cancel-url",
    origin + "/?cart=1",
    "-d",
    "custom_text[submit][message]=Channel Baul",
    "-d",
    "payment_intent_data[description]=Channel Baul",
    "-d",
    "payment_intent_data[statement_descriptor]=CHANNEL BAUL",
  ];
  lines.forEach((line, index) => {
    const prefix = `line_items[${index}]`;
    args.push("-d", `${prefix}[quantity]=${line.qty}`);
    args.push("-d", `${prefix}[price_data][currency]=usd`);
    args.push("-d", `${prefix}[price_data][unit_amount]=${line.item.cents}`);
    args.push("-d", `${prefix}[price_data][product_data][name]=${line.item.name}`);
    if (line.size) args.push("-d", `${prefix}[price_data][product_data][description]=Size ${line.size}`);
  });
  return new Promise((resolve, reject) => {
    const child = spawn(STRIPE, args, { windowsHide: true });
    let out = "";
    child.stdout.on("data", (chunk) => {
      out += chunk;
    });
    child.stderr.on("data", () => {});
    child.on("error", () => reject(new Error("spawn")));
    child.on("close", (code) => {
      const start = out.indexOf("{");
      if (code !== 0 || start < 0) return reject(new Error("stripe"));
      try {
        const json = JSON.parse(out.slice(start));
        if (!json.url || !/^https:\/\/checkout\.stripe\.com\//.test(json.url)) return reject(new Error("url"));
        resolve(json.url);
      } catch {
        reject(new Error("parse"));
      }
    });
  });
}

const server = http.createServer((req, res) => {
  const origin = allowedOrigin(req.headers.origin || "");
  if (req.method === "OPTIONS") return send(res, origin, origin ? 204 : 403, {});
  if (req.method !== "POST") return send(res, origin, 405, { error: "post" });
  if (!origin) return send(res, "", 403, { error: "origin" });
  if (limited()) return send(res, origin, 429, { error: "busy" });
  const chunks = [];
  let size = 0;
  req.on("data", (chunk) => {
    size += chunk.length;
    if (size < 100000) chunks.push(chunk);
  });
  req.on("end", async () => {
    if (size >= 100000) return send(res, origin, 400, { error: "json" });
    let payload;
    try {
      payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return send(res, origin, 400, { error: "json" });
    }
    const cart = cartLines(payload);
    if (cart.error) return send(res, origin, 400, { error: cart.error });
    try {
      const url = await createSession(cart.lines, origin);
      send(res, origin, 200, { url });
    } catch {
      send(res, origin, 502, { error: "stripe" });
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("checkout listening on 127.0.0.1:" + PORT);
});
