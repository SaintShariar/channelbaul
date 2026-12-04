// Local checkout endpoint. It asks the Stripe CLI, which is already logged in,
// to create one Checkout Session. This file does not contain a secret key.
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { spawn } = require("child_process");
const { cartLines, sessionMatches, summary } = require("./cart.js");

const PORT = Number(process.env.PORT || 8791);
const STRIPE = process.env.STRIPE_CLI || "C:\\Users\\Shari\\AppData\\Local\\Temp\\stripe-cli\\stripe.exe";
// Shared with the Cloudflare Pages proxy as a host secret. Lives outside git.
const TOKEN_FILE = path.join(process.env.LOCALAPPDATA || "", "channelbauk-checkout", "proxy-token");
const PROXY_TOKEN = fs.existsSync(TOKEN_FILE) ? fs.readFileSync(TOKEN_FILE, "utf8").trim() : "";

function fromProxy(req) {
  if (!PROXY_TOKEN) return false;
  const got = Buffer.from(String(req.headers["x-checkout-proxy"] || ""));
  const want = Buffer.from(PROXY_TOKEN);
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}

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

function stripe(method, path, data) {
  const args = [method, path, "--live", "--log-level", "error"];
  Object.entries(data || {}).forEach(([key, value]) => args.push("-d", `${key}=${value}`));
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
        if (json.error) return reject(new Error("stripe"));
        resolve(json);
      } catch {
        reject(new Error("parse"));
      }
    });
  });
}

async function createSession(lines, total, origin) {
  const orderId = crypto.randomUUID();
  const data = {
    mode: "payment",
    success_url: origin + "/?shop=1&session_id={CHECKOUT_SESSION_ID}",
    cancel_url: origin + "/?cart=1",
    client_reference_id: orderId,
    "metadata[site]": "channelbaul",
    "metadata[order_id]": orderId,
    "custom_text[submit][message]": "Channel Baul",
    "payment_intent_data[description]": "Channel Baul",
    "payment_intent_data[statement_descriptor]": "CHANNEL BAUL",
  };
  lines.forEach((line, index) => {
    const prefix = `line_items[${index}]`;
    data[`${prefix}[quantity]`] = line.qty;
    data[`${prefix}[price_data][currency]`] = "usd";
    data[`${prefix}[price_data][unit_amount]`] = line.cents;
    data[`${prefix}[price_data][product_data][name]`] = line.name;
  });
  const session = await stripe("post", "/v1/checkout/sessions", data);
  if (!session.url || !/^https:\/\/checkout\.stripe\.com\//.test(session.url)) throw new Error("url");
  const items = await stripe("get", `/v1/checkout/sessions/${session.id}/line_items`, { limit: 100 });
  if (!sessionMatches(lines, total, session, items.data)) {
    await stripe("post", `/v1/checkout/sessions/${session.id}/expire`).catch(() => {});
    throw new Error("mismatch");
  }
  return session.url;
}

async function sessionStatus(res, origin, sessionId) {
  if (!/^cs_live_[A-Za-z0-9]+$/.test(sessionId)) return send(res, origin, 400, { error: "session" });
  try {
    const data = await stripe("get", "/v1/checkout/sessions/" + sessionId);
    if (!data.metadata || data.metadata.site !== "channelbaul") return send(res, origin, 404, { error: "session" });
    send(res, origin, 200, { paid: data.status === "complete" && data.payment_status === "paid" });
  } catch {
    send(res, origin, 404, { error: "session" });
  }
}

const server = http.createServer((req, res) => {
  const origin = allowedOrigin(req.headers.origin || "");
  if (req.method === "OPTIONS") return send(res, origin, origin ? 204 : 403, {});
  if (!origin) return send(res, "", 403, { error: "origin" });
  if (PROXY_TOKEN && !fromProxy(req)) return send(res, origin, 403, { error: "proxy" });
  const reqUrl = new URL(req.url, "http://127.0.0.1");
  if (req.method === "GET" && reqUrl.pathname === "/status") {
    return sessionStatus(res, origin, reqUrl.searchParams.get("session_id") || "");
  }
  if (req.method !== "POST") return send(res, origin, 405, { error: "post" });
  if (limited()) return send(res, origin, 429, { error: "busy" });
  const chunks = [];
  let size = 0;
  req.on("data", (chunk) => {
    size += chunk.length;
    if (size < 16384) chunks.push(chunk);
  });
  req.on("end", async () => {
    if (size >= 16384) return send(res, origin, 413, { error: "large" });
    let payload;
    try {
      payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return send(res, origin, 400, { error: "json" });
    }
    const cart = cartLines(payload);
    if (cart.error) return send(res, origin, 400, { error: cart.error, items: cart.items });
    try {
      const url = await createSession(cart.lines, cart.total, origin);
      send(res, origin, 200, { url, ...summary(cart.lines, cart.total) });
    } catch (err) {
      send(res, origin, 502, { error: err.message === "mismatch" ? "mismatch" : "stripe" });
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("checkout listening on 127.0.0.1:" + PORT);
});
