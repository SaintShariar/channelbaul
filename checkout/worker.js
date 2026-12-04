// Creates one Stripe Checkout Session from the posted cart.
// Prices come from shop-catalog.js. The browser cannot set them.
// STRIPE_SECRET_KEY is a host environment secret. It is not in this file.
import cart from "./cart.js";

const { cartLines, sessionMatches, summary } = cart;

function allowedOrigin(origin) {
  if (origin === "https://channelbaul.com" || origin === "https://www.channelbaul.com") return origin;
  return "";
}

function json(origin, body, status) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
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
      ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body,
  });
  const data = await res.json().catch(() => null);
  return res.ok ? data : null;
}

export default {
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
  },
};
