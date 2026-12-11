// Channel Baul hosted API + checkout. Built 2026-12-10T19:14:11.3167071-05:00.
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// shop-catalog.js
var require_shop_catalog = __commonJS({
  "shop-catalog.js"() {
    (function(root) {
      const SIZES = Object.freeze(["S", "M", "L", "XL", "XXL", "XXXL"]);
      const items = {
        hats: { name: "Channel Baul Hats", cents: 5e3 },
        trucker: { name: "Channel Baul Trucker hat", cents: 5e3 },
        hoodies: { name: "Channel Baul Hoodies", cents: 2e4, sized: true },
        shirts: { name: "Channel Baul Shirts", cents: 1e4, sized: true },
        sweatpants: { name: "Channel Baul Sweatpants", cents: 9999, sized: true },
        jeans: { name: "Channel Baul Jeans", cents: 39999, sized: true },
        belt: { name: "Channel Baul Zodiac belt", cents: 39999 },
        tshirts: { name: "Channel Baul T-shirts", cents: 2999, sized: true },
        "tshirt-cannabis": { name: "Channel Baul Cannabis plant t-shirt", cents: 4999, sized: true },
        punjabi: { name: "Channel Baul Punjabi", cents: 49999, sized: true },
        jamdani: { name: "Channel Baul Dhakai Jamdani", cents: 99999 },
        rajshahi: { name: "Channel Baul Rajshahi Silk", cents: 99999 },
        mirpur: { name: "Channel Baul Mirpur Benarasi Katan", cents: 99999 },
        tangail: { name: "Channel Baul Tangail Tant", cents: 99999 },
        "khufyah-traditional": { name: "Channel Baul Khufyah, traditional colors", cents: 9999 },
        "khufyah-channel": { name: "Channel Baul Khufyah, Channel Baul colors", cents: 9999 },
        "khufyah-palestinian": { name: "Channel Baul Khufyah, Palestinian colors", cents: 9999 },
        papers: { name: "Channel Baul Hemp paper", cents: 499 },
        grinders: { name: "Channel Baul Grinders", cents: 1499 },
        sunglasses: { name: "Channel Baul Sunglasses", cents: 69999 },
        stickers: { name: "Channel Baul Stickers", cents: 499 },
        lighter: { name: "Channel Baul Lighter", cents: 999 },
        journals: { name: "Channel Baul Journals", cents: 499 },
        "cushion-cover": { name: "Channel Baul Cushion cover", cents: 9999 },
        "nakshi-kantha": { name: "Channel Baul Nakshi kantha throw", cents: 49999 },
        "table-runner": { name: "Channel Baul Table runner", cents: 29999 },
        "wall-hanging": { name: "Channel Baul Wall hanging", cents: 39999 },
        "clay-vase": { name: "Channel Baul Clay vase", cents: 79999 },
        "ceramic-plate": { name: "Channel Baul Ceramic plate", cents: 39999 },
        basket: { name: "Channel Baul Basket", cents: 19999 },
        "candle-holder": { name: "Channel Baul Candle holder", cents: 9999 },
        rickshaw: { name: "Channel Baul Iron rickshaw", cents: 59999 },
        "cotton-shawl": { name: "Channel Baul Cotton shawl", cents: 39999 },
        "jamdani-shawl": { name: "Channel Baul Jamdani shawl", cents: 39999 },
        "silk-shawl": { name: "Channel Baul Silk shawl", cents: 39999 },
        "wool-shawl": { name: "Channel Baul Wool shawl", cents: 39999 },
        "ektara-night": { name: "Channel Baul Night ektara", cents: 199999 },
        "ektara-brass": { name: "Channel Baul Brass peg ektara", cents: 199999 },
        "ektara-baul": { name: "Channel Baul Baul ektara", cents: 199999 }
      };
      Object.values(items).forEach((item) => Object.freeze(item));
      root.SHOP_CATALOG = Object.freeze(items);
      root.SHOP_SIZES = SIZES;
    })(typeof globalThis !== "undefined" ? globalThis : window);
  }
});

// checkout/cart.js
var require_cart = __commonJS({
  "checkout/cart.js"(exports, module) {
    require_shop_catalog();
    var CATALOG = globalThis.SHOP_CATALOG;
    var SIZES = globalThis.SHOP_SIZES;
    var MAX_LINES = 40;
    var MAX_QTY = 99;
    function has(id) {
      return Object.prototype.hasOwnProperty.call(CATALOG, id);
    }
    function lineName(item, size) {
      return item.name + (size ? ", Size " + size : "");
    }
    function cartLines2(payload) {
      const raw = payload && Array.isArray(payload.lines) ? payload.lines : null;
      if (!raw || raw.length < 1 || raw.length > MAX_LINES) return { error: "cart", items: [] };
      const bad = [];
      const seen = /* @__PURE__ */ new Set();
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
    function sessionMatches2(lines, total, session, stripeLines) {
      if (!session || session.amount_total !== total || session.currency !== "usd") return false;
      if (!Array.isArray(stripeLines) || stripeLines.length !== lines.length) return false;
      return lines.every((line, i) => {
        const got = stripeLines[i];
        return got && got.quantity === line.qty && got.price && got.price.unit_amount === line.cents && got.amount_total === line.cents * line.qty && got.description === line.name;
      });
    }
    function summary2(lines, total) {
      return { lines: lines.map((line) => ({ id: line.id, size: line.size, qty: line.qty })), total };
    }
    module.exports = { cartLines: cartLines2, sessionMatches: sessionMatches2, summary: summary2 };
  }
});

// checkout/worker.js
var import_cart = __toESM(require_cart());
var { cartLines, sessionMatches, summary } = import_cart.default;
function allowedOrigin(origin) {
  if (origin === "https://channelbaul.com" || origin === "https://www.channelbaul.com") return origin;
  return "";
}
function json(origin, body, status) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  };
  if (origin) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-methods"] = "GET, POST, OPTIONS";
    headers["access-control-allow-headers"] = "content-type";
    headers["vary"] = "Origin";
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}
function sessionBody(lines, origin, orderId) {
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("success_url", origin + "/?shop=1&session_id={CHECKOUT_SESSION_ID}");
  params.set("cancel_url", origin + "/?cart=1");
  params.set("client_reference_id", orderId);
  params.set("metadata[site]", "channelbaul");
  params.set("metadata[order_id]", orderId);
  params.set("metadata[cart]", lines.map((line) => `${line.id}${line.size ? ":" + line.size : ""}x${line.qty}`).join(",").slice(0, 500));
  params.set("custom_text[submit][message]", "Channel Baul");
  params.set("payment_intent_data[description]", "Channel Baul");
  params.set("payment_intent_data[statement_descriptor]", "CHANNEL BAUL");
  lines.forEach((line, index) => {
    const prefix = `line_items[${index}]`;
    params.set(`${prefix}[quantity]`, String(line.qty));
    params.set(`${prefix}[price_data][currency]`, "usd");
    params.set(`${prefix}[price_data][unit_amount]`, String(line.cents));
    params.set(`${prefix}[price_data][product_data][name]`, line.name);
  });
  return params;
}
async function stripeCall(env, method, path, body) {
  const res = await fetch("https://api.stripe.com/v1/" + path, {
    method,
    headers: {
      Authorization: "Bearer " + env.STRIPE_SECRET_KEY,
      ...body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}
    },
    body
  });
  const data = await res.json().catch(() => null);
  return res.ok ? data : null;
}
var worker_default = {
  async fetch(request, env) {
    const origin = allowedOrigin(request.headers.get("Origin") || "");
    if (request.method === "OPTIONS") {
      return json(origin, {}, origin ? 204 : 403);
    }
    if (!origin) return json("", { error: "origin" }, 403);
    if (!env.STRIPE_SECRET_KEY) return json(origin, { error: "unavailable" }, 503);
    const requestUrl = new URL(request.url);
    if (request.method === "GET" && requestUrl.pathname === "/status") {
      const sessionId = requestUrl.searchParams.get("session_id") || "";
      if (!/^cs_(?:live|test)_[A-Za-z0-9]+$/.test(sessionId)) return json(origin, { error: "session" }, 400);
      const data = await stripeCall(env, "GET", "checkout/sessions/" + encodeURIComponent(sessionId));
      if (!data || data.metadata?.site !== "channelbaul") return json(origin, { error: "session" }, 404);
      return json(origin, { paid: data.status === "complete" && data.payment_status === "paid" }, 200);
    }
    if (request.method !== "POST" || requestUrl.pathname !== "/") return json(origin, { error: "post" }, 405);
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 16384) return json(origin, { error: "large" }, 413);
    if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") || "")) {
      return json(origin, { error: "type" }, 415);
    }
    let payload;
    try {
      payload = JSON.parse(await request.text());
    } catch {
      return json(origin, { error: "json" }, 400);
    }
    const parsed = cartLines(payload);
    if (parsed.error) return json(origin, { error: parsed.error, items: parsed.items }, 400);
    const { lines, total } = parsed;
    const orderId = crypto.randomUUID();
    const session = await stripeCall(env, "POST", "checkout/sessions", sessionBody(lines, origin, orderId));
    const url = session && typeof session.url === "string" ? session.url : "";
    if (!url || !/^https:\/\/checkout\.stripe\.com\//.test(url)) return json(origin, { error: "stripe" }, 502);
    const stripeLines = await stripeCall(env, "GET", "checkout/sessions/" + encodeURIComponent(session.id) + "/line_items?limit=100");
    if (!sessionMatches(lines, total, session, stripeLines && stripeLines.data)) {
      await stripeCall(env, "POST", "checkout/sessions/" + encodeURIComponent(session.id) + "/expire");
      return json(origin, { error: "mismatch" }, 502);
    }
    return json(origin, { url, ...summary(lines, total) }, 200);
  }
};

// api/worker.js
var SITE = /* @__PURE__ */ new Set(["https://channelbaul.com", "https://www.channelbaul.com"]);
var CLIP_ID = /^[A-Za-z0-9_.:-]{1,80}$/;
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function siteOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  return SITE.has(origin) ? origin : "";
}
function json2(request, body, status) {
  const origin = siteOrigin(request);
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  };
  if (origin) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-methods"] = "GET, POST, OPTIONS";
    headers["access-control-allow-headers"] = "content-type";
    headers["vary"] = "Origin";
  } else if (!request.headers.get("Origin") && request.method === "GET") {
    headers["access-control-allow-origin"] = "*";
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}
function cleanAuthor(raw) {
  const name = String(raw || "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (!name || EMAIL.test(name)) return "";
  return name;
}
function cleanText(raw) {
  const text = String(raw || "").replace(/\u0000/g, "").trim().slice(0, 500);
  return text;
}
function commentRow(row) {
  return {
    id: row.id,
    clipId: row.clip_id,
    author: row.author || "",
    text: row.body,
    createdAt: row.created_at
  };
}
async function readCommunity(env) {
  const comments = await env.DB.prepare(
    "SELECT id, clip_id, author, body, created_at FROM comments ORDER BY created_at DESC LIMIT 500"
  ).all();
  const likes = await env.DB.prepare("SELECT clip_id, count FROM likes").all();
  const likeMap = {};
  for (const row of likes.results || []) likeMap[row.clip_id] = row.count;
  return {
    shared: true,
    likes: likeMap,
    comments: (comments.results || []).map(commentRow).reverse()
  };
}
async function readClip(env, clipId) {
  const comments = await env.DB.prepare(
    "SELECT id, clip_id, author, body, created_at FROM comments WHERE clip_id = ? ORDER BY created_at ASC LIMIT 200"
  ).bind(clipId).all();
  return (comments.results || []).map(commentRow);
}
async function postComment(request, env) {
  const origin = siteOrigin(request);
  if (!origin) return json2(request, { error: "origin" }, 403);
  if (Number(request.headers.get("content-length") || 0) > 8192) return json2(request, { error: "large" }, 413);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") || "")) {
    return json2(request, { error: "type" }, 415);
  }
  let payload;
  try {
    payload = JSON.parse(await request.text());
  } catch {
    return json2(request, { error: "json" }, 400);
  }
  const clipId = payload && typeof payload.clipId === "string" ? payload.clipId : "";
  if (!CLIP_ID.test(clipId)) return json2(request, { error: "clip" }, 400);
  const text = cleanText(payload.text);
  if (!text) return json2(request, { error: "text" }, 400);
  const author = cleanAuthor(payload.author);
  const id = crypto.randomUUID();
  const createdAt = Date.now();
  await env.DB.prepare(
    "INSERT INTO comments (id, clip_id, author, body, created_at) VALUES (?, ?, ?, ?, ?)"
  ).bind(id, clipId, author, text, createdAt).run();
  return json2(request, { id, clipId, author, text, createdAt }, 201);
}
async function postLike(request, env) {
  const origin = siteOrigin(request);
  if (!origin) return json2(request, { error: "origin" }, 403);
  if (Number(request.headers.get("content-length") || 0) > 2048) return json2(request, { error: "large" }, 413);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") || "")) {
    return json2(request, { error: "type" }, 415);
  }
  let payload;
  try {
    payload = JSON.parse(await request.text());
  } catch {
    return json2(request, { error: "json" }, 400);
  }
  const clipId = payload && typeof payload.clipId === "string" ? payload.clipId : "";
  const delta = payload && payload.delta;
  if (!CLIP_ID.test(clipId) || delta !== 1 && delta !== -1) return json2(request, { error: "like" }, 400);
  await env.DB.prepare(
    "INSERT INTO likes (clip_id, count) VALUES (?1, MAX(0, ?2)) ON CONFLICT(clip_id) DO UPDATE SET count = MAX(0, likes.count + ?2)"
  ).bind(clipId, delta).run();
  const row = await env.DB.prepare("SELECT count FROM likes WHERE clip_id = ?").bind(clipId).first();
  return json2(request, { clipId, count: row ? row.count : 0 }, 200);
}
async function admin(request, env) {
  const comments = await env.DB.prepare("SELECT COUNT(*) AS n FROM comments").first();
  const likes = await env.DB.prepare("SELECT COALESCE(SUM(count), 0) AS n FROM likes").first();
  return json2(request, {
    ok: true,
    storage: "d1",
    stripeConfigured: !!env.STRIPE_SECRET_KEY,
    comments: comments ? comments.n : 0,
    likes: likes ? likes.n : 0
  }, 200);
}
async function community(request, env) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") {
    return siteOrigin(request) ? json2(request, {}, 204) : json2(request, { error: "origin" }, 403);
  }
  if (!env.DB) return json2(request, { error: "storage" }, 503);
  try {
    if (request.method === "GET" && url.pathname === "/api/admin") return await admin(request, env);
    if (request.method === "GET" && url.pathname === "/api/community") return json2(request, await readCommunity(env), 200);
    if (request.method === "GET" && url.pathname === "/api/comments") {
      const clipId = url.searchParams.get("clip") || "";
      if (!CLIP_ID.test(clipId)) return json2(request, { error: "clip" }, 400);
      return json2(request, { shared: true, comments: await readClip(env, clipId) }, 200);
    }
    if (request.method === "POST" && url.pathname === "/api/comments") return await postComment(request, env);
    if (request.method === "POST" && url.pathname === "/api/likes") return await postLike(request, env);
    return json2(request, { error: "path" }, 404);
  } catch {
    return json2(request, { error: "storage" }, 500);
  }
}
var worker_default2 = {
  fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path === "/api/community" || path === "/api/comments" || path === "/api/likes" || path === "/api/admin") {
      return community(request, env);
    }
    return worker_default.fetch(request, env, ctx);
  }
};
export {
  worker_default2 as default
};
