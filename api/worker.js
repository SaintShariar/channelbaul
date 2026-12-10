// Channel Baul API. Comments, like counts, and Stripe Checkout.
// Live host: the channelbaul-checkout Pages project (this account has no workers.dev subdomain).
// STRIPE_SECRET_KEY is a Pages secret in the Cloudflare dashboard. It is not in this file.
// Comments store a name only when someone types one, plus the text, clip id, and time.
// Redeploy from checkout/pages after bundling this file into dist/_worker.js.
import checkout from "../checkout/worker.js";

const SITE = new Set(["https://channelbaul.com", "https://www.channelbaul.com"]);
const CLIP_ID = /^[A-Za-z0-9_.:-]{1,80}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function siteOrigin(request) {
  const origin = request.headers.get("Origin") || "";
  return SITE.has(origin) ? origin : "";
}

function json(request, body, status) {
  const origin = siteOrigin(request);
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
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
    createdAt: row.created_at,
  };
}

async function readCommunity(env) {
  const comments = await env.DB.prepare(
    "SELECT id, clip_id, author, body, created_at FROM comments ORDER BY created_at DESC LIMIT 500",
  ).all();
  const likes = await env.DB.prepare("SELECT clip_id, count FROM likes").all();
  const likeMap = {};
  for (const row of likes.results || []) likeMap[row.clip_id] = row.count;
  return {
    shared: true,
    likes: likeMap,
    comments: (comments.results || []).map(commentRow).reverse(),
  };
}

async function readClip(env, clipId) {
  const comments = await env.DB.prepare(
    "SELECT id, clip_id, author, body, created_at FROM comments WHERE clip_id = ? ORDER BY created_at ASC LIMIT 200",
  )
    .bind(clipId)
    .all();
  return (comments.results || []).map(commentRow);
}

async function postComment(request, env) {
  const origin = siteOrigin(request);
  if (!origin) return json(request, { error: "origin" }, 403);
  if (Number(request.headers.get("content-length") || 0) > 8192) return json(request, { error: "large" }, 413);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") || "")) {
    return json(request, { error: "type" }, 415);
  }
  let payload;
  try {
    payload = JSON.parse(await request.text());
  } catch {
    return json(request, { error: "json" }, 400);
  }
  const clipId = payload && typeof payload.clipId === "string" ? payload.clipId : "";
  if (!CLIP_ID.test(clipId)) return json(request, { error: "clip" }, 400);
  const text = cleanText(payload.text);
  if (!text) return json(request, { error: "text" }, 400);
  const author = cleanAuthor(payload.author);
  const id = crypto.randomUUID();
  const createdAt = Date.now();
  await env.DB.prepare(
    "INSERT INTO comments (id, clip_id, author, body, created_at) VALUES (?, ?, ?, ?, ?)",
  )
    .bind(id, clipId, author, text, createdAt)
    .run();
  return json(request, { id, clipId, author, text, createdAt }, 201);
}

async function postLike(request, env) {
  const origin = siteOrigin(request);
  if (!origin) return json(request, { error: "origin" }, 403);
  if (Number(request.headers.get("content-length") || 0) > 2048) return json(request, { error: "large" }, 413);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") || "")) {
    return json(request, { error: "type" }, 415);
  }
  let payload;
  try {
    payload = JSON.parse(await request.text());
  } catch {
    return json(request, { error: "json" }, 400);
  }
  const clipId = payload && typeof payload.clipId === "string" ? payload.clipId : "";
  const delta = payload && payload.delta;
  if (!CLIP_ID.test(clipId) || (delta !== 1 && delta !== -1)) return json(request, { error: "like" }, 400);
  await env.DB.prepare(
    "INSERT INTO likes (clip_id, count) VALUES (?1, MAX(0, ?2)) ON CONFLICT(clip_id) DO UPDATE SET count = MAX(0, likes.count + ?2)",
  )
    .bind(clipId, delta)
    .run();
  const row = await env.DB.prepare("SELECT count FROM likes WHERE clip_id = ?").bind(clipId).first();
  return json(request, { clipId, count: row ? row.count : 0 }, 200);
}

async function admin(request, env) {
  const comments = await env.DB.prepare("SELECT COUNT(*) AS n FROM comments").first();
  const likes = await env.DB.prepare("SELECT COALESCE(SUM(count), 0) AS n FROM likes").first();
  return json(request, {
    ok: true,
    storage: "d1",
    stripeConfigured: !!env.STRIPE_SECRET_KEY,
    comments: comments ? comments.n : 0,
    likes: likes ? likes.n : 0,
  }, 200);
}

async function community(request, env) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") {
    return siteOrigin(request) ? json(request, {}, 204) : json(request, { error: "origin" }, 403);
  }
  if (!env.DB) return json(request, { error: "storage" }, 503);
  try {
    if (request.method === "GET" && url.pathname === "/api/admin") return await admin(request, env);
    if (request.method === "GET" && url.pathname === "/api/community") return json(request, await readCommunity(env), 200);
    if (request.method === "GET" && url.pathname === "/api/comments") {
      const clipId = url.searchParams.get("clip") || "";
      if (!CLIP_ID.test(clipId)) return json(request, { error: "clip" }, 400);
      return json(request, { shared: true, comments: await readClip(env, clipId) }, 200);
    }
    if (request.method === "POST" && url.pathname === "/api/comments") return await postComment(request, env);
    if (request.method === "POST" && url.pathname === "/api/likes") return await postLike(request, env);
    return json(request, { error: "path" }, 404);
  } catch {
    return json(request, { error: "storage" }, 500);
  }
}

export default {
  fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path === "/api/community" || path === "/api/comments" || path === "/api/likes" || path === "/api/admin") {
      return community(request, env);
    }
    return checkout.fetch(request, env, ctx);
  },
};
