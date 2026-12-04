// Cloudflare Pages entry: the fixed Pay address for channelbaul.com.
// With a STRIPE_SECRET_KEY host secret it creates the session itself (worker.js).
// Without one it checks the cart, then forwards it to checkout/server.js through the
// tunnel address stored in KV (CHECKOUT_KV key "upstream"), signed with PROXY_TOKEN.
import direct from "../../worker.js";
import cart from "../../cart.js";

const { cartLines, summary } = cart;

function allowedOrigin(origin) {
  if (origin === "https://channelbaul.com" || origin === "https://www.channelbaul.com") return origin;
  return "";
}

function json(origin, body, status) {
  const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
  if (origin) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-methods"] = "GET, POST, OPTIONS";
    headers["access-control-allow-headers"] = "content-type";
    headers["vary"] = "Origin";
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}

function sameSummary(want, got) {
  if (!got || got.total !== want.total || !Array.isArray(got.lines) || got.lines.length !== want.lines.length) return false;
  return want.lines.every((line, i) => {
    const back = got.lines[i];
    return back && back.id === line.id && back.size === line.size && back.qty === line.qty;
  });
}

async function forward(env, origin, path, init) {
  const upstream = env.CHECKOUT_KV ? await env.CHECKOUT_KV.get("upstream") : "";
  if (!upstream || !/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$|^https:\/\/[a-z0-9-]+\.loca\.lt$/.test(upstream)) return null;
  const headers = {
    Origin: origin,
    "X-Checkout-Proxy": String(env.PROXY_TOKEN).trim(),
    "Bypass-Tunnel-Reminder": "true",
    ...(init.body ? { "Content-Type": "application/json" } : {}),
  };
  try {
    const res = await fetch(upstream + path, { ...init, headers, signal: AbortSignal.timeout(25000) });
    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  } catch {
    return null;
  }
}

async function proxied(request, env) {
  const origin = allowedOrigin(request.headers.get("Origin") || "");
  if (request.method === "OPTIONS") return json(origin, {}, origin ? 204 : 403);
  if (!origin) return json("", { error: "origin" }, 403);
  if (!env.PROXY_TOKEN) return json(origin, { error: "unavailable" }, 503);
  const url = new URL(request.url);

  if (request.method === "GET" && url.pathname === "/status") {
    const sessionId = url.searchParams.get("session_id") || "";
    if (!/^cs_live_[A-Za-z0-9]+$/.test(sessionId)) return json(origin, { error: "session" }, 400);
    const got = await forward(env, origin, "/status?session_id=" + sessionId, { method: "GET" });
    if (!got || got.status !== 200 || !got.data) return json(origin, { error: "session" }, 404);
    return json(origin, { paid: got.data.paid === true }, 200);
  }

  if (request.method !== "POST" || url.pathname !== "/") return json(origin, { error: "post" }, 405);
  if (Number(request.headers.get("content-length") || 0) > 16384) return json(origin, { error: "large" }, 413);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") || "")) return json(origin, { error: "type" }, 415);
  let payload;
  try {
    payload = JSON.parse(await request.text());
  } catch {
    return json(origin, { error: "json" }, 400);
  }
  const parsed = cartLines(payload);
  if (parsed.error) return json(origin, { error: parsed.error, items: parsed.items }, 400);
  const want = summary(parsed.lines, parsed.total);

  const got = await forward(env, origin, "/", { method: "POST", body: JSON.stringify(want) });
  if (!got) return json(origin, { error: "offline" }, 503);
  if (got.status !== 200 || !got.data) return json(origin, got.data || { error: "stripe" }, got.status >= 400 ? got.status : 502);
  const link = typeof got.data.url === "string" ? got.data.url : "";
  if (!/^https:\/\/checkout\.stripe\.com\//.test(link) || !sameSummary(want, got.data)) {
    return json(origin, { error: "mismatch" }, 502);
  }
  return json(origin, { url: link, ...want }, 200);
}

export default {
  fetch(request, env, ctx) {
    if (env.STRIPE_SECRET_KEY) return direct.fetch(request, env, ctx);
    return proxied(request, env);
  },
};
