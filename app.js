const SAMPLE_CLIPS = [
  {
    id: "block-party",
    title: "Block party shuts down the avenue after the speaker stack tips",
    channel: "Baul Clips",
    views: "1.2M views",
    age: "2 days ago",
    length: "3:41",
    blurb: "Someone plugged the aux into the wrong deck and the whole corner started a dance line.",
    category: "Wild",
  },
  {
    id: "freestyle",
    title: "Corner freestyle goes eight bars too long and the crowd stays",
    channel: "Late Mic",
    views: "842K views",
    age: "5 days ago",
    length: "4:12",
    blurb: "A cypher on a side street turns into the clip everyone is passing around tonight.",
    category: "Music",
  },
  {
    id: "hoop",
    title: "Pickup game ends on a half-court heave nobody called",
    channel: "Court Tape",
    views: "610K views",
    age: "1 week ago",
    length: "1:58",
    blurb: "Winner stays. The ball never touches the rim.",
    category: "Sports",
  },
  {
    id: "food",
    title: "Night shift cooks a full plate on one burner",
    channel: "After Hours",
    views: "390K views",
    age: "3 days ago",
    length: "6:05",
    blurb: "Eggs, rice, and whatever was left in the walk-in. No measuring cups.",
    category: "Life",
  },
  {
    id: "dance",
    title: "Train platform dance battle with the doors about to close",
    channel: "Baul Clips",
    views: "2.4M views",
    age: "12 hours ago",
    length: "2:27",
    blurb: "Two strangers, one speaker, and a conductor who waited an extra beat.",
    category: "Wild",
  },
  {
    id: "studio",
    title: "Bedroom session: hook written in one take",
    channel: "Late Mic",
    views: "188K views",
    age: "4 days ago",
    length: "5:33",
    blurb: "Mic on a stack of books. The second hook is the one that stuck.",
    category: "Music",
  },
  {
    id: "snow",
    title: "Snowball ceasefire breaks the second the camera turns",
    channel: "Street Roll",
    views: "955K views",
    age: "6 days ago",
    length: "2:04",
    blurb: "They agreed to stop. They did not stop.",
    category: "Wild",
  },
  {
    id: "open-mic",
    title: "Open mic host loses the list and the room picks the next act",
    channel: "Late Mic",
    views: "274K views",
    age: "8 days ago",
    length: "7:19",
    blurb: "No lineup, no problem. The third person up brought a guitar and a story.",
    category: "Music",
  },
  {
    id: "skate",
    title: "Empty lot session until the lights kick on",
    channel: "Court Tape",
    views: "141K views",
    age: "2 weeks ago",
    length: "3:09",
    blurb: "Last trick of the night is the one that lands.",
    category: "Sports",
  },
].map((clip) => ({
  ...clip,
  source: "sample",
  platform: "sample",
  vertical: false,
  baseLikes: 40 + (hashCode(clip.id) % 900),
  baseReposts: 3 + (hashCode(clip.id) % 60),
}));

const FRIENDS = ["Late Mic", "Court Tape", "Amina", "Jordan", "Street Roll", "After Hours", "Nia", "Diego"];
const SECTIONS = ["home", "videos", "shorts", "wall", "shop"]
  .concat(window.CBHemp ? ["hemp"] : [])
  .concat(window.CBAbout ? ["about"] : []);
const SECTION_TONE = { home: "dark", videos: "light", shorts: "dark", wall: "light", shop: "dark", hemp: "dark", about: "dark" };
const FILTERS = ["All", "Channel Baul", "News", "Shorts", "Links", "Mine", "Wild", "Music", "Sports", "Life"];
const MAX_UPLOAD = 200 * 1024 * 1024;
const YT_CHANNEL = "https://www.youtube.com/@ChannelBaul420";
const IG_CHANNEL = "https://www.instagram.com/baul_international/";
const SS_CHANNEL = "https://channelbaul.substack.com/";
const LOGO_SRC = "logo-small.jpg";
const IG_MARK = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#E1306C"/><rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.4" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="16.3" cy="7.8" r="0.9" fill="#fff"/></svg>`;
const YT_MARK = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#FF0033"/><path fill="#fff" d="M10 8.1v7.8l6.4-3.9z"/></svg>`;
const SS_MARK = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#FF6719"/><path fill="#fff" transform="translate(4.56 4.56) scale(0.62)" d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/></svg>`;
const NEWS_SOURCE_RE = /news|vox|al jazeera|democracy now|guardian|last\s*week|dw\b|bbc|cnn|intercept|middle east eye|mondoweiss/i;
const CANNABIS_TOPIC_RE = /^(cannabis|hemp|psychedelics|legalization|red_states)$/i;
/** Weed/hemp or psychedelic substance markers for Breaking legalization filter. */
const BREAKING_SUBSTANCE_RE =
  /\b(cannabis|marijuana|marihuana|weed|ganja|hemp|thc|cbd|psychedelic|psilocybin|psilocin|mdma|ayahuasca|lsd|ketamine|mushroom|dmt|mescaline)\b/i;
/** Legalization / decrim / policy reform markers. */
const BREAKING_POLICY_RE =
  /\b(legaliz|decriminal|reschedul|drug\s+policy|safe\s+supply|harm\s+reduction|ballot|measure\s+\d+|prop(osition)?\.?\s*\d+|bill\s+[hs]?\s*\.??\d+|ban\b|allow|regulated|adult[- ]use|medical\s+(cannabis|marijuana|mushroom)|therapy\s+approv|fda\s+approv|schedule\s+[ivx]+)\b/i;
const BREAKING_BLOCK_RE =
  /\b(gaza|palestine|palestinian|israel|idf|netanyahu|west\s+bank|rafah|hamas|hezbollah|ukraine|russia|putin|trump\s+rally|election\s+fraud)\b/i;
const BREAKING_GEO_USA_RE =
  /\b(usa|u\.?s\.?a?\.?\b|united\s+states|america|alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new\s+hampshire|new\s+jersey|new\s+mexico|new\s+york|north\s+carolina|north\s+dakota|ohio|oklahoma|oregon|pennsylvania|rhode\s+island|south\s+carolina|south\s+dakota|tennessee|texas|utah|vermont|virginia|washington|west\s+virginia|wisconsin|wyoming|red\s+state)\b/i;
const BREAKING_GEO_BD_RE = /\b(bangladesh|dhaka|bengali|chittagong|sylhet)\b/i;
const BREAKING_GEO_OTHER_RE =
  /\b(uk|u\.?k\.?|britain|british|england|scotland|wales|canada|canadian|ontario|quebec|alberta|manitoba|saskatchewan|nova\s+scotia|british\s+columbia|\bbc\b|pakistan|karachi|lahore|islamabad|india|delhi|mumbai|kolkata|australia|sydney|melbourne|japan|tokyo|osaka)\b/i;
const ARABIC_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
/** Non-Latin scripts (Arabic, Hebrew, Bengali/Devanagari, CJK, Cyrillic, Thai, Hangul). */
const NON_LATIN_SCRIPT_RE =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u0590-\u05FF\u0900-\u097F\u0980-\u09FF\u0E00-\u0E7F\u0400-\u04FF\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]/;

const state = {
  section: "home",
  activeId: null,
  query: "",
  filter: "All",
  playing: false,
  commentFor: null,
  invert: store.get("cb.invert", false),
  posts: store.get("cb.posts", null) || seedPosts(),
  likes: store.get("cb.likes", {}),
  sharedLiked: store.get("cb.sharedLikes", {}),
  clipComments: store.get("cb.clipComments", null),
  community: null,
  links: store.get("cb.links", []),
  uploads: [],
  channel: [],
  engagement: null,
  feedMeta: null,
  ownMedia: {},
  shortsLoops: 1,
  overlay: null,
  deviceDraft: null,
  linkDraft: null,
  nation: store.get("cb.nation", "US"),
  lang: store.get("cb.lang", "en"),
  langOpen: false,
  langQuery: "",
  langFocus: "",
  friend: null,
  shopAsks: store.get("cb.shopAsks", {}),
  cart: store.get("cb.cart", {}),
  cartOpen: false,
  checkoutOpen: false,
  checkoutBusy: false,
};

const app = document.querySelector("#app");
const overlayRoot = document.querySelector("#overlay");
const toastEl = document.querySelector("#toast");

function seedPosts() {
  const now = Date.now();
  const hour = 3600e3;
  return [
    {
      id: "p1",
      kind: "status",
      author: "Baul Clips",
      time: now - 2 * hour,
      text: "New clip up from the avenue. If you were there, drop the angle you shot.",
      likes: 48,
      liked: false,
      reposts: 12,
      comments: [
        { id: "c1", author: "Late Mic", text: "I was on the corner. That speaker stack was doomed." },
        { id: "c2", author: "Amina", text: "Posted my phone video on the wall." },
      ],
    },
    {
      id: "p2",
      kind: "status",
      author: "Court Tape",
      time: now - 26 * hour,
      text: "Looking for a fifth tomorrow at the outdoor courts. Winner stays, losers bring water.",
      likes: 21,
      liked: false,
      reposts: 4,
      comments: [{ id: "c3", author: "Jordan", text: "I'm in after 6." }],
    },
    {
      id: "p3",
      kind: "status",
      author: "Channelbaul",
      time: now - 72 * hour,
      text: "Wall is open. Post a status, a link, or the clip you want on the front page.",
      likes: 86,
      liked: false,
      reposts: 19,
      comments: [],
    },
  ];
}

/* ---------- helpers ---------- */

function hashCode(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
const esc = escapeHtml;

/* Flag pairs must stay in one element. Uppercase titles and Anton otherwise draw them as letters. */
const EMOJI_RE =
  /(?:\p{Regional_Indicator}{2})|(?:\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\uFE0E)?)*)/gu;

function flagCode(flag) {
  const cps = [...String(flag)].map((ch) => ch.codePointAt(0));
  if (cps.length !== 2) return "";
  const a = cps[0] - 0x1f1e6;
  const b = cps[1] - 0x1f1e6;
  if (a < 0 || a > 25 || b < 0 || b > 25) return "";
  return String.fromCharCode(65 + a, 65 + b).toLowerCase();
}

function escRich(value) {
  const raw = String(value ?? "");
  if (!raw) return "";
  EMOJI_RE.lastIndex = 0;
  let out = "";
  let last = 0;
  for (const match of raw.matchAll(EMOJI_RE)) {
    const i = match.index || 0;
    out += esc(raw.slice(last, i));
    const code = flagCode(match[0]);
    out += code
      ? `<img class="emoji-flag" alt="${esc(match[0])}" src="media/flags/${code}.svg" width="22" height="16" draggable="false" />`
      : `<span class="emoji">${esc(match[0])}</span>`;
    last = i + match[0].length;
  }
  out += esc(raw.slice(last));
  return out;
}

function fmtNum(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(".0", "")}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(".0", "")}K`;
  return String(n);
}

function ago(ts) {
  const s = Math.max(0, (Date.now() - ts) / 1000);
  if (!Number.isFinite(s)) return "";
  if (s < 60) return "Just now";
  const steps = [
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
    [Infinity, "year"],
  ];
  let v = s / 60;
  let unit = "minute";
  for (const [size, name] of steps) {
    unit = name;
    if (v < size) break;
    v /= size;
  }
  const n = Math.floor(v);
  return `${n} ${unit}${n === 1 ? "" : "s"} ago`;
}

function fmtDur(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return "";
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function fmtSize(bytes) {
  return bytes >= 1e9 ? `${(bytes / 1e9).toFixed(2)} GB` : `${(bytes / 1e6).toFixed(1)} MB`;
}

function handle(name) {
  return String(name || "").replace(/\s+/g, "");
}

function persist() {
  store.set("cb.posts", state.posts);
  store.set("cb.likes", state.likes);
  if (state.clipComments) store.set("cb.clipComments", state.clipComments);
  store.set("cb.links", state.links);
}

/* ---------- clips ---------- */

function channelClip(v) {
  const id = String(v.id || "");
  if (!/^[\w-]{11}$/.test(id)) return null;
  const short = !!v.short;
  return {
    id: `yt-${id}`,
    title: String(v.title || "Channel Baul video"),
    channel: "Channel Baul",
    views: typeof v.views === "number" ? `${fmtNum(v.views)} view${v.views === 1 ? "" : "s"}` : "",
    age: ago(Date.parse(v.published)),
    published: Date.parse(v.published) || 0,
    length: short ? "Short" : "",
    category: short ? "Short" : "Channel Baul",
    topic: "own",
    own: true,
    blurb: String(v.title || ""),
    source: "channel",
    platform: "youtube",
    media: yt(id, short),
    thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    vertical: short,
  };
}

function ytIdFromFeed(item) {
  const fromId = String(item.id || "").match(/^yt[:-]([\w-]{11})$/);
  if (fromId) return fromId[1];
  const fromUrl = String(item.url || "").match(/(?:v=|shorts\/|embed\/|youtu\.be\/)([\w-]{11})/);
  return fromUrl ? fromUrl[1] : "";
}

function feedClip(item) {
  if (!item) return null;
  let media = null;
  let articleOnly = false;
  if (item.platform === "youtube" || /^yt:/.test(String(item.id || ""))) {
    const id = ytIdFromFeed(item);
    if (!id) return null;
    const short = !!item.vertical || /\/shorts\//i.test(String(item.url || ""));
    media = yt(id, short);
  } else if (item.url) {
    media = parseVideoUrl(item.url);
    if (!media && (item.platform === "article" || /^https?:\/\//i.test(String(item.url)))) {
      articleOnly = true;
      media = { platform: "article", id: String(item.id || item.url), url: String(item.url), vertical: false };
    }
  }
  if (!media) return null;
  const isIg = media.platform === "instagram" || item.platform === "instagram";
  const sourceName = String(
    isIg
      ? item.author || item.source || "baul_international"
      : item.source || item.author || PLATFORMS[media.platform] || "Feed",
  );
  const own =
    !!item.own ||
    /channel\s*baul/i.test(sourceName) ||
    /baul_international/i.test(String(item.author || sourceName));
  // Only Channel Baul / @baul_international Instagram — skip third-party IG.
  if (isIg && !own) return null;
  const topic = String(item.topic || (own ? "own" : "global"));
  const tags = Array.isArray(item.tags) ? item.tags.map(String) : [];
  const cannabis = own
    ? false
    : CANNABIS_TOPIC_RE.test(topic) || tags.some((t) => CANNABIS_TOPIC_RE.test(t));
  const isNews =
    articleOnly ||
    (!cannabis &&
      (topic === "news" || NEWS_SOURCE_RE.test(sourceName) || topic === "global" || topic === "palestine"));
  const thumb =
    typeof item.thumbnail === "string" && item.thumbnail.startsWith("https://")
      ? item.thumbnail
      : articleOnly
        ? ""
        : thumbFor(media);
  const views = typeof item.views === "number" ? `${fmtNum(item.views)} view${item.views === 1 ? "" : "s"}` : "";
  let title = String(item.title || (articleOnly ? "Article" : "Video")).trim();
  if (isIg && (!title || /^Instagram (reel|post)\b/i.test(title))) {
    title = `@${String(item.author || "baul_international").replace(/^@/, "")}`;
  }
  const vertical = !!(media.vertical || item.vertical || (isIg && item.ig_kind === "reel"));
  if (isIg && media) media.vertical = vertical;
  return {
    id: String(item.id || `${media.platform}-${media.id}`).replace(/[^\w:-]/g, "-"),
    title,
    channel: own && isIg ? "baul_international" : sourceName,
    views,
    age: ago(Date.parse(item.published)),
    published: Date.parse(item.published) || 0,
    length: vertical ? "Short" : articleOnly ? "Article" : "",
    category: own ? "Channel Baul" : cannabis ? topic : isNews ? "News" : topic,
    topic,
    tags,
    own,
    cannabis,
    breaking: !!item.breaking || tags.includes("breaking") || tags.includes("legalization"),
    article: articleOnly,
    href: articleOnly ? String(item.url) : "",
    lang: String(item.lang || (ARABIC_SCRIPT_RE.test(title) ? "ar" : "en")),
    blurb: title,
    source: own ? "channel" : cannabis || articleOnly ? (cannabis ? "feed" : "news") : isNews ? "news" : "feed",
    platform: media.platform,
    media,
    thumb,
    vertical,
    baseLikes: (typeof item.score === "number" ? item.score : 0) + (hashCode(String(item.id)) % 50),
    baseReposts: 1 + (hashCode(String(item.id)) % 25),
  };
}

function engRow(clipOrId) {
  const id = typeof clipOrId === "string" ? clipOrId : clipOrId?.id;
  if (!id || !state.engagement?.clips) return null;
  const map = state.engagement.clips;
  return map[id] || map[id.replace(/^yt-/, "yt:")] || map[id.replace(/^yt:/, "yt-")] || null;
}

function ownMediaKey(clip) {
  if (!clip) return "";
  if (clip.platform === "youtube") {
    const id = ytIdFromFeed({ id: clip.id, url: clip.media?.url }) || String(clip.media?.id || "");
    return id ? `yt:${id}` : "";
  }
  if (clip.platform === "instagram") {
    const id = String(clip.media?.id || clip.id || "").replace(/^ig[:-]?/i, "");
    return id ? `ig:${id}` : "";
  }
  return "";
}

function localSrcFor(clip) {
  const key = ownMediaKey(clip);
  const file = key && state.ownMedia[key];
  return file ? `media/own/${file}` : "";
}

function withLocalSrc(clip) {
  if (!clip) return null;
  if (!(clip.own || clip.source === "channel")) return clip;
  const src = localSrcFor(clip);
  return src ? { ...clip, src } : clip;
}

function decorateClip(clip) {
  if (!clip) return null;
  clip = withLocalSrc(clip);
  const e = engRow(clip);
  if (!e) return clip;
  return {
    ...clip,
    views: `${fmtNum(e.views)} view${e.views === 1 ? "" : "s"}`,
    viewCount: e.views,
    baseLikes: e.likes,
    baseReposts: e.reposts ?? clip.baseReposts,
  };
}

function commentTotal(clipId) {
  const list = state.clipComments?.[clipId] || state.clipComments?.[clipId?.replace?.(/^yt-/, "yt:")] || [];
  return list.reduce((n, c) => n + 1 + ((c.replies && c.replies.length) || 0), 0);
}

function seedCommentsFromEngagement() {
  if (state.clipComments && typeof state.clipComments === "object" && Object.keys(state.clipComments).length) {
    return;
  }
  const map = state.engagement?.clips || {};
  const out = {};
  for (const [id, row] of Object.entries(map)) {
    out[id] = (row.comments || []).map((c) => ({
      id: c.id,
      author: c.author,
      handle: c.handle,
      city: c.city,
      country: c.country,
      nationality: c.nationality,
      text: c.text,
      createdAt: c.createdAt,
      likes: c.likes || 0,
      replies: (c.replies || []).map((r) => ({
        id: r.id,
        author: r.author,
        handle: r.handle,
        city: r.city,
        country: r.country,
        nationality: r.nationality,
        text: r.text,
        createdAt: r.createdAt,
        likes: r.likes || 0,
        replyTo: r.replyTo || c.author,
      })),
    }));
  }
  state.clipComments = out;
  store.set("cb.clipComments", out);
}

function communityComments(clipId) {
  const bag = state.community && state.community.comments;
  if (!bag || !clipId) return [];
  return (
    bag[clipId] ||
    bag[String(clipId).replace(/^yt-/, "yt:")] ||
    bag[String(clipId).replace(/^yt:/, "yt-")] ||
    []
  );
}

function commentsFor(clipId) {
  if (!clipId) return [];
  if (!state.community || state.community.shared) return communityComments(clipId);
  if (!state.clipComments) return [];
  return (
    state.clipComments[clipId] ||
    state.clipComments[String(clipId).replace(/^yt-/, "yt:")] ||
    state.clipComments[String(clipId).replace(/^yt:/, "yt-")] ||
    []
  );
}

function commentsKey(clipId) {
  if (!state.clipComments || !clipId) return clipId;
  if (state.clipComments[clipId]) return clipId;
  const a = String(clipId).replace(/^yt-/, "yt:");
  if (state.clipComments[a]) return a;
  const b = String(clipId).replace(/^yt:/, "yt-");
  if (state.clipComments[b]) return b;
  return clipId;
}

function commentMeta(c) {
  const place = [c.city, c.country].filter(Boolean).join(", ");
  const bits = [place, c.nationality].filter(Boolean);
  return bits.length ? `<em class="c-meta">${esc(bits.join(" · "))}</em>` : "";
}

function commentAuthorLabel(c) {
  const name = String((c && c.author) || "").trim();
  return name || "Guest";
}

function commentWhen(c) {
  const t = Number(c && c.createdAt);
  if (!Number.isFinite(t) || t <= 0) return "";
  return `<em class="c-meta">${esc(ago(t))}</em>`;
}

function renderCommentThread(list) {
  if (!list.length) return `<li class="muted">No comments yet.</li>`;
  return list
    .map((c) => {
      const reps = (c.replies || [])
        .map(
          (r) => `
        <li class="reply">
          <div class="c-head"><strong>${esc(commentAuthorLabel(r))}</strong>${commentMeta(r)}${commentWhen(r)}</div>
          <p>${r.replyTo ? `<span class="reply-to">@${esc(handle(r.replyTo))}</span> ` : ""}${esc(r.text)}</p>
        </li>`,
        )
        .join("");
      return `
      <li>
        <div class="c-head"><strong>${esc(commentAuthorLabel(c))}</strong>${commentMeta(c)}${commentWhen(c)}</div>
        <p>${esc(c.text)}</p>
        ${reps ? `<ul class="replies">${reps}</ul>` : ""}
      </li>`;
    })
    .join("");
}

function linkClip(link) {
  const media = parseVideoUrl(link.url);
  if (!media) return null;
  const name = PLATFORMS[media.platform];
  return {
    id: link.id,
    title: link.title || `${name} video`,
    channel: link.author || name,
    views: "",
    age: ago(link.addedAt),
    length: media.vertical ? "Short" : "",
    category: name,
    blurb: link.caption || media.url,
    source: "link",
    platform: media.platform,
    media,
    thumb: (link.thumb || "").startsWith("https://") ? link.thumb : thumbFor(media),
    vertical: media.vertical,
  };
}

function uploadClip(rec, url) {
  return {
    id: rec.id,
    title: rec.title || "My upload",
    channel: "You",
    views: "",
    age: ago(rec.addedAt),
    length: rec.vertical ? "Short" : fmtDur(rec.duration),
    category: "Upload",
    blurb: rec.caption || "",
    source: "upload",
    platform: "upload",
    src: url,
    size: rec.size,
    vertical: !!rec.vertical,
  };
}

function allClips() {
  const live = [...state.uploads, ...state.links.map(linkClip).filter(Boolean), ...state.channel];
  // Only fall back to sample clips when the feed has not loaded yet.
  return live.length ? live : SAMPLE_CLIPS;
}

function clipById(id) {
  return allClips().find((clip) => clip.id === id);
}

function visibleClips() {
  const q = state.query.trim().toLowerCase();
  return allClips().filter((clip) => {
    const f = state.filter;
    const matchesFilter =
      f === "All" ||
      (f === "Channel Baul" && (clip.source === "channel" || clip.own)) ||
      (f === "News" && (clip.source === "news" || clip.category === "News")) ||
      (f === "Shorts" && clip.vertical) ||
      (f === "Links" && clip.source === "link") ||
      (f === "Mine" && (clip.source === "upload" || clip.source === "link")) ||
      clip.category === f;
    const matchesQuery =
      !q ||
      [clip.title, clip.channel, clip.category, clip.topic, PLATFORMS[clip.platform]].some((t) =>
        String(t).toLowerCase().includes(q),
      );
    return matchesFilter && matchesQuery;
  });
}

function newsClips() {
  return allClips().filter((c) => c.source === "news" || c.category === "News");
}

/** Cannabis / hemp / psychedelic / legalization news for the Shorts lane (USA, BD, global). */
function isShortsCannabisNews(clip) {
  if (!clip || clip.own || clip.source === "channel" || clip.source === "upload" || clip.source === "link") {
    return false;
  }
  if (isCannabisClip(clip) || isLegalizationBreaking(clip)) return true;
  const topic = String(clip.topic || "");
  if (/^(cannabis|hemp|psychedelics|legalization|red_states)$/i.test(topic)) return true;
  if ((clip.tags || []).some((t) => /cannabis|hemp|psychedelic|legalization|breaking/i.test(String(t)))) {
    return true;
  }
  return false;
}

function shortsGeoBoost(clip) {
  const blob = [clip.title, clip.topic, clip.channel, ...(clip.tags || [])].join(" ");
  let n = 0;
  if (BREAKING_GEO_USA_RE.test(blob)) n += 3;
  if (BREAKING_GEO_BD_RE.test(blob)) n += 3;
  if (BREAKING_GEO_OTHER_RE.test(blob)) n += 1;
  return n;
}

function isPlayableShort(clip) {
  if (!clip) return false;
  if (clip.src) return true;
  // Own IG embeds OK in Shorts (brand chrome hidden in UI); local src preferred when present.
  if (clip.media && clip.media.platform && clip.media.platform !== "article") return true;
  return false;
}

function isShortsArticleCard(clip) {
  return !!(clip && isShortsCannabisNews(clip) && (clip.article || clip.media?.platform === "article") && clip.href);
}

function shortsEligible(clip) {
  if (!clip) return false;
  // Samples are ok as a fail-soft Shorts placeholder until feed loads.
  if (clip.source === "sample") return !!clip.vertical;
  const own = !!(clip.own || clip.source === "channel");
  if (own) {
    // Own Channel Baul: vertical / Shorts only (keep feed light so Home/Shorts never stall).
    if (clip.platform === "instagram") return !!clip.src;
    return !!(clip.vertical && isPlayableShort(clip));
  }
  if (isShortsCannabisNews(clip)) {
    return isPlayableShort(clip) || isShortsArticleCard(clip);
  }
  // User uploads / pasted vertical links
  return !!(clip.vertical && isPlayableShort(clip));
}

const SHORTS_PAGE = 24;

function shortsItems() {
  const pool = allClips().filter(shortsEligible);
  const own = pool.filter((c) => c.own || c.source === "channel" || c.source === "upload" || c.source === "sample");
  const news = pool
    .filter((c) => isShortsCannabisNews(c))
    .sort((a, b) => {
      const va = a.vertical || a.media?.platform === "youtube" ? 1 : 0;
      const vb = b.vertical || b.media?.platform === "youtube" ? 1 : 0;
      if (vb !== va) return vb - va;
      return shortsGeoBoost(b) - shortsGeoBoost(a);
    });
  // 1:1 Shorts feel: interleave own Channel Baul with hemp/marijuana/psychedelic news.
  const mixed = [];
  const max = Math.max(own.length, news.length);
  for (let i = 0; i < max; i++) {
    if (i < own.length) mixed.push(own[i]);
    if (i < news.length) mixed.push(news[i]);
  }
  for (const c of pool) {
    if (!mixed.includes(c)) mixed.push(c);
  }
  // Cap each loop — maybeExtendShorts repeats this page for infinite scroll.
  return mixed.slice(0, SHORTS_PAGE);
}

function isMine(clip) {
  return clip && (clip.source === "upload" || clip.source === "link");
}

function isReposted(type, id) {
  return state.posts.some((p) => p.kind === "repost" && p.repostOf?.type === type && p.repostOf.id === id);
}

function likeCount(clip) {
  if (!state.community || state.community.shared) {
    const n = Number(state.community && state.community.likes && state.community.likes[clip.id]);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }
  return (clip.baseLikes || 0) + (state.likes[clip.id] ? 1 : 0);
}

function clipLiked(id) {
  if (!state.community) return false;
  if (state.community.shared) return !!state.sharedLiked[id];
  return !!state.likes[id];
}

function repostCount(clip) {
  return (clip.baseReposts || 0) + (isReposted("clip", clip.id) ? 1 : 0);
}

/* ---------- view pieces ---------- */

function ytIdOf(clip) {
  if (!clip) return "";
  const mid = clip.media && clip.media.platform === "youtube" ? String(clip.media.id || "") : "";
  if (/^[\w-]{11}$/.test(mid)) return mid;
  const fromId = String(clip.id || "").match(/^yt[:-]([\w-]{11})$/);
  if (fromId) return fromId[1];
  const fromUrl = String(clip.media?.url || clip.href || "").match(/(?:v=|shorts\/|embed\/|youtu\.be\/)([\w-]{11})/);
  return fromUrl ? fromUrl[1] : "";
}

/** Landing/shorts still. YouTube: hqdefault → mqdefault → logo. Others: stored https thumb → logo. */
function thumbImgTag(clip) {
  const yid = ytIdOf(clip);
  if (yid) {
    const hq = `https://i.ytimg.com/vi/${yid}/hqdefault.jpg`;
    const mq = `https://i.ytimg.com/vi/${yid}/mqdefault.jpg`;
    return `<img src="${esc(hq)}" alt="" loading="eager" decoding="async" data-fb="${esc(mq)}|${LOGO_SRC}" />`;
  }
  const stored = typeof clip?.thumb === "string" && /^https:\/\//i.test(clip.thumb) ? clip.thumb : "";
  if (stored) return `<img src="${esc(stored)}" alt="" loading="eager" decoding="async" data-fb="${LOGO_SRC}" />`;
  return `<img src="${LOGO_SRC}" alt="" class="is-logo" loading="eager" decoding="async" />`;
}

function advanceThumb(img) {
  if (!(img instanceof HTMLImageElement)) return;
  const raw = img.getAttribute("data-fb");
  if (!raw) return;
  const next = raw.split("|").filter(Boolean);
  const src = next.shift();
  if (!src) {
    img.removeAttribute("data-fb");
    return;
  }
  if (next.length) img.setAttribute("data-fb", next.join("|"));
  else img.removeAttribute("data-fb");
  if (/logo-small\.jpg/.test(src)) img.classList.add("is-logo");
  img.src = src;
}

function thumb(clip, extra = "") {
  const img = thumbImgTag(clip);
  const badge = clip.source === "sample" ? clip.category : PLATFORMS[clip.platform];
  return `<span class="thumb ${extra}">${img}<b>${esc(badge)}</b><i>Play</i>${
    clip.length ? `<em>${esc(clip.length)}</em>` : ""
  }</span>`;
}

function clipActions(clip) {
  const liked = clipLiked(clip.id);
  const reposted = isReposted("clip", clip.id);
  return `<span class="acts">
      <button type="button" class="act ${liked ? "is-on" : ""}" data-like-clip="${esc(clip.id)}" aria-pressed="${liked}">♥ <span data-n>${fmtNum(likeCount(clip))}</span></button>
      <button type="button" class="act ${reposted ? "is-on" : ""}" data-repost-clip="${esc(clip.id)}" aria-pressed="${reposted}">↻ Repost <span data-n>${fmtNum(repostCount(clip))}</span></button>
    </span>`;
}

function meta(clip, { views = true } = {}) {
  return [clip.channel, views ? clip.views : "", clip.age].filter(Boolean).map(esc).join(" · ");
}

function isNewsClip(clip) {
  return !!(clip && (clip.source === "news" || clip.category === "News"));
}

function hasArabicTitle(clip) {
  return !!(clip && ARABIC_SCRIPT_RE.test(String(clip.title || "")));
}

/** Primarily Latin script (accents OK). Skip Arabic/Bengali/etc. for ticker/home English feel. */
function isLatinEnglishTitle(title) {
  const t = String(title || "").trim();
  if (!t) return false;
  const letters = [...t].filter((c) => /\p{L}/u.test(c));
  if (!letters.length) return true;
  const latin = letters.filter((c) => {
    const cp = c.codePointAt(0);
    return (
      (cp >= 0x0041 && cp <= 0x007a) ||
      (cp >= 0x00c0 && cp <= 0x024f) ||
      (cp >= 0x1e00 && cp <= 0x1eff)
    );
  }).length;
  return latin / letters.length >= 0.7;
}

function isTickerSafe(clip) {
  return !!(clip && isLatinEnglishTitle(clip.title));
}

function isCannabisClip(clip) {
  return !!(clip && (clip.cannabis || CANNABIS_TOPIC_RE.test(String(clip.topic || ""))));
}

function clipSortScore(clip) {
  let score = 0;
  if (clip.own || clip.source === "channel") score += 4;
  if (isCannabisClip(clip)) score += 3;
  if (isLatinEnglishTitle(clip.title)) score += 2;
  return score;
}

function sortedHomeClips(clips) {
  return [...clips].sort((a, b) => {
    const d = clipSortScore(b) - clipSortScore(a);
    if (d) return d;
    return 0;
  });
}

/** Strict Breaking content: cannabis/hemp or psychedelic + legalization/decrim/policy. No war/geopolitics. */
function isLegalizationBreaking(clip) {
  if (!clip || clip.own || clip.source === "channel" || clip.source === "upload") return false;
  if (!isTickerSafe(clip)) return false;
  const title = String(clip.title || "");
  if (BREAKING_BLOCK_RE.test(title)) return false;
  const blob = [title, clip.topic, ...(clip.tags || [])].join(" ");
  const substance =
    BREAKING_SUBSTANCE_RE.test(blob) ||
    isCannabisClip(clip) ||
    /^(cannabis|hemp|psychedelics|legalization)$/i.test(String(clip.topic || ""));
  const policy =
    BREAKING_POLICY_RE.test(blob) ||
    clip.breaking ||
    (clip.tags || []).includes("legalization") ||
    String(clip.topic || "") === "legalization";
  // Known legalization outlets: substance alone is enough; otherwise need substance + policy.
  const outlet =
    /marijuana\s*moment|norml|high\s*times|leafly|doubleblind|psychedelic\s*alpha|maps|talking\s*drugs|filter\s*mag|drug\s*policy|cannabis\s*now|ganjapreneur|lucid\s*news/i.test(
      String(clip.channel || ""),
    );
  if (outlet && substance) return true;
  return substance && policy;
}

function breakingTickerScore(clip) {
  const blob = [clip.title, clip.topic, ...(clip.tags || [])].join(" ");
  let score = 10;
  if (BREAKING_GEO_USA_RE.test(blob)) score += 40;
  if (BREAKING_GEO_BD_RE.test(blob)) score += 40;
  if (BREAKING_GEO_OTHER_RE.test(blob)) score += 22;
  if (BREAKING_POLICY_RE.test(blob) || (clip.tags || []).includes("legalization")) score += 15;
  if (isCannabisClip(clip)) score += 8;
  return score;
}

/**
 * Exactly ONE own Channel Baul headline per calendar day (America/New_York).
 * Stable: hash(YYYY-MM-DD) % ownItems.length so it does not change on refresh.
 * Skips titles that fail the Latin/English ticker filter; walks to the next own item.
 */
function nyDateKey(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

function hashDateKey(key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (Math.imul(31, h) + key.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function tickerOwnClip() {
  const own = allClips().filter(
    (c) => c && (c.own || c.source === "channel") && c.source !== "upload" && c.id,
  );
  if (!own.length) return null;
  const start = hashDateKey(nyDateKey()) % own.length;
  for (let i = 0; i < own.length; i++) {
    const clip = own[(start + i) % own.length];
    if (isTickerSafe(clip)) return clip;
  }
  return null;
}

/** Breaking ticker: exactly one own headline + legalization-only news. Never views. */
function tickerClips() {
  const want = 12;
  const own = tickerOwnClip();
  const breaking = allClips()
    .filter(isLegalizationBreaking)
    .sort((a, b) => breakingTickerScore(b) - breakingTickerScore(a) || String(b.id).localeCompare(String(a.id)));
  const out = [];
  const seen = new Set();
  const add = (clip) => {
    if (!clip || seen.has(clip.id)) return;
    seen.add(clip.id);
    out.push(clip);
  };
  if (own) add(own);
  breaking.forEach((c) => {
    if (out.length >= want) return;
    add(c);
  });
  return out.slice(0, want);
}

const SHOP_GROUPS = [
  {
    id: "apparel",
    label: "apparel",
    items: [
      ["khufyah-traditional", "Khufyah, traditional colors", "Classic black-and-white keffiyeh.", "media/shop/khufyah-traditional-worn.webp"],
      ["khufyah-channel", "Khufyah, Channel Baul colors", "A yellow keffiyeh.", "media/shop/khufyah-channel.webp"],
      ["khufyah-palestinian", "Khufyah, Palestinian colors", "A red-and-white keffiyeh.", "media/shop/khufyah-palestinian-colors.jpg"],
      ["tshirts", "T-shirts", "The daily shirt. Logo on the back.", "media/shop/tshirt.jpg"],
      ["tshirt-cannabis", "Cannabis plant t-shirt", "Pop-art plant with soil and roots. Channel Baul mark at the bottom.", "media/shop/tshirt-cannabis-pop.jpg"],
      ["hats", "Hats", "Black and yellow. Sits low.", "media/shop/hat.jpg"],
      ["trucker", "Trucker hat", "Foam front, mesh back. Black and yellow.", "media/shop/trucker-hat.jpg"],
      ["sweatpants", "Sweatpants", "Loose, with yellow stitch on black.", "media/shop/sweatpants.jpg"],
      ["shirts", "Shirts", "Button front. Cut for a night out.", "media/shop/shirt.jpg"],
      ["hoodies", "Hoodies", "Heavy cotton. Channel Baul across the chest.", "media/shop/hoodie.jpg"],
      ["jeans", "Jeans", "Black denim. Thick contrast stitch. An ektara on the back pocket.", "media/shop/jeans.jpg"],
      ["belt", "Zodiac belt", "Black strap, yellow sparkle. Ektara studs. The Channel Baul mark on the buckle.", "media/shop/crystal-belt.jpg"],
      ["cotton-shawl", "Cotton shawl", "A men's cotton shawl, black with a yellow edge.", "media/shop/cotton-shawl.jpg"],
      ["jamdani-shawl", "Jamdani shawl", "Fine cotton jamdani, small woven figures on black.", "media/shop/jamdani-shawl.jpg"],
      ["silk-shawl", "Silk shawl", "A light silk shawl with a yellow border.", "media/shop/silk-shawl.jpg"],
      ["wool-shawl", "Wool shawl", "Thick wool for a cool night. Black, yellow stitch.", "media/shop/wool-shawl.jpg"],
      ["punjabi", "Punjabi", "A panjabi cut in the Channel Baul colors.", "media/shop/punjabi.jpg"],
      ["jamdani", "Dhakai Jamdani", "Fine cotton with the woven floral figures of Dhaka.", "media/shop/dhakai-jamdani.jpg"],
      ["rajshahi", "Rajshahi Silk", "Lustrous silk from the Rajshahi weave.", "media/shop/rajshahi-silk.jpg"],
      ["mirpur", "Mirpur Benarasi Katan", "Heavy katan silk with a Mirpur zari field.", "media/shop/mirpur-benarasi.jpg"],
      ["tangail", "Tangail Tant", "Cotton tant with a colored border and small butis.", "media/shop/tangail-tant.jpg"],
    ],
  },
  {
    id: "goods",
    label: "goods",
    items: [
      ["papers", "Hemp paper", "King-size slim. Hemp papers made in part from plantain.", "media/shop/papers.jpg"],
      ["grinders", "Grinders", "Keeps the flower even. Black and yellow, built for the session.", "media/shop/grinder.jpg"],
      ["sunglasses", "Sunglasses", "Dark lenses. Yellow arms.", "media/shop/sunglasses.jpg"],
      ["stickers", "Stickers", "The Channel Baul mark, cut as a sticker.", "media/shop/stickers.jpg"],
      ["lighter", "Lighter", "Black and yellow. The Channel Baul mark on the body.", "media/shop/lighter.jpg"],
      ["journals", "Journals", "A black book with the Channel Baul mark on the cover.", "media/shop/journal.jpg"],
    ],
  },
  {
    id: "hemp",
    label: "shopHemp",
    items: [
      ["sour-diesel", "Sour Diesel", "Sativa-leaning THCA flower. Gassy, sharp, and bright.", "media/shop/sour-diesel.jpg", "Caryophyllene, myrcene, limonene, pinene", "4.8", "Veg 4–6 weeks. Flower 10–11 weeks (about 14–17 in all)."],
      ["jack-herer", "Jack Herer", "Sativa-leaning THCA flower. Pine and spice, clear and up.", "media/shop/jack-herer.jpg", "Terpinolene, caryophyllene, pinene, humulene", "4.7", "Veg 4–6 weeks. Flower 8–10 weeks (about 12–16 in all)."],
      ["toad-venom", "Toad Venom", "Indica-leaning THCA flower. Earthy herb, dense and slow.", "media/shop/toad-venom.jpg", "Myrcene, caryophyllene, humulene, linalool", "4.6", "Veg 4–6 weeks. Flower 8–10 weeks (about 12–16 in all)."],
      ["super-lemon-haze", "Super Lemon Haze", "Sativa-leaning THCA flower. Lemon peel, fizzy and bright.", "media/shop/super-lemon-haze.jpg", "Limonene, terpinolene, caryophyllene, myrcene", "4.8", "Veg 4–8 weeks. Flower 9–10 weeks (about 13–18 in all)."],
      ["blue-dream", "Blue Dream", "Sativa-leaning THCA flower. Berry haze, easy and daytime.", "media/shop/blue-dream.jpg", "Myrcene, pinene, caryophyllene, limonene", "4.9", "Veg 4–6 weeks. Flower 9–10 weeks (about 13–16 in all)."],
      ["green-crack", "Green Crack", "Sativa-leaning THCA flower. Mango citrus, sharp and electric.", "media/shop/green-crack.jpg", "Myrcene, caryophyllene, pinene, ocimene", "4.6", "Veg 3–5 weeks. Flower 7–9 weeks (about 10–14 in all)."],
      ["strawberry-cough", "Strawberry Cough", "Sativa-leaning THCA flower. Strawberry candy, light and airy.", "media/shop/strawberry-cough.jpg", "Myrcene, pinene, caryophyllene, limonene", "4.5", "Veg 4–6 weeks. Flower 9–10 weeks (about 13–16 in all)."],
      ["northern-lights", "Northern Lights", "Indica-leaning THCA flower. Sweet pine, heavy and quiet.", "media/shop/northern-lights.jpg", "Myrcene, caryophyllene, limonene, linalool", "4.9", "Veg 3–5 weeks. Flower 7–9 weeks (about 10–14 in all)."],
      ["granddaddy-purple", "Granddaddy Purple", "Indica-leaning THCA flower. Grape and berry, dense and slow.", "media/shop/granddaddy-purple.jpg", "Myrcene, caryophyllene, pinene, linalool", "4.8", "Veg 4–6 weeks. Flower 8–9 weeks (about 12–15 in all)."],
      ["og-kush", "OG Kush", "Indica-leaning THCA flower. Earthy fuel, thick behind the eyes.", "media/shop/og-kush.jpg", "Myrcene, limonene, caryophyllene, linalool", "4.7", "Veg 4–6 weeks. Flower 8–9 weeks (about 12–15 in all)."],
      ["ice-cream-cake", "Ice Cream Cake", "Indica-leaning THCA flower. Vanilla dough, plush and evening.", "media/shop/ice-cream-cake.jpg", "Limonene, caryophyllene, linalool, myrcene", "4.6", "Veg 4–6 weeks. Flower 8–10 weeks (about 12–16 in all)."],
      ["bubba-kush", "Bubba Kush", "Indica-leaning THCA flower. Coffee and cocoa, deep and still.", "media/shop/bubba-kush.jpg", "Caryophyllene, myrcene, limonene, humulene", "4.8", "Veg 4–6 weeks. Flower 8–9 weeks (about 12–15 in all)."],
      ["purple-punch", "Purple Punch", "Indica-leaning THCA flower. Grape candy, soft and slow.", "media/shop/purple-punch.jpg", "Caryophyllene, limonene, linalool, pinene", "4.5", "Veg 3–5 weeks. Flower 7–9 weeks (about 10–14 in all)."],
      ["hindu-kush", "Hindu Kush", "Indica-leaning THCA flower. Sandalwood and spice, grounded.", "media/shop/hindu-kush.jpg", "Myrcene, caryophyllene, pinene, humulene", "4.7", "Veg 3–5 weeks. Flower 7–8 weeks (about 10–13 in all)."],
      ["prerolls", "Prerolls", "Rolled hemp flower. Unlit.", "media/shop/prerolls.jpg"],
      ["rosin", "Hash rosin", "Pressed hash rosin in glass.", "media/shop/hash-rosin.jpg"],
    ],
  },
  {
    id: "decor",
    label: "decor",
    items: [
      ["cushion-cover", "Cushion cover", "Black cotton, yellow edge, the mark in the corner.", "media/shop/cushion-cover.jpg"],
      ["nakshi-kantha", "Nakshi kantha throw", "A black throw with yellow running stitch.", "media/shop/nakshi-kantha.jpg"],
      ["table-runner", "Table runner", "Long black linen with a yellow border.", "media/shop/table-runner.jpg"],
      ["wall-hanging", "Wall hanging", "Cloth for the wall, the disc in the field.", "media/shop/wall-hanging.jpg"],
      ["clay-vase", "Clay vase", "Thrown clay, smoked black, a yellow band.", "media/shop/clay-vase.jpg"],
      ["ceramic-plate", "Ceramic plate", "A black plate with a yellow rim.", "media/shop/ceramic-plate.jpg"],
      ["basket", "Basket", "Woven cane, black, with a yellow rim.", "media/shop/basket.jpg"],
      ["candle-holder", "Candle holder", "A small clay cup and one unlit candle.", "media/shop/candle-holder.jpg"],
      ["rickshaw", "Iron rickshaw", "A small wrought-iron rickshaw, hand-painted black and yellow. For the shelf.", "media/shop/rickshaw.jpg"],
    ],
  },
  {
    id: "ektara",
    label: "ektara",
    items: [
      ["ektara-night", "Night ektara", "Matte black gourd, one yellow string. A quiet stage instrument.", "media/shop/ektara-night.jpg"],
      ["ektara-brass", "Brass peg ektara", "A heavier body, brass pegs, yellow binding on the neck.", "media/shop/ektara-brass.jpg"],
      ["ektara-baul", "Baul ektara", "The one-string lute from the mark, built to be held.", "media/shop/ektara-baul.jpg"],
    ],
  },
];

// Prices and sizes come from shop-catalog.js, the same file the checkout host reads.
const SHOP_CATALOG = window.SHOP_CATALOG || {};

function catalogItem(id) {
  return Object.prototype.hasOwnProperty.call(SHOP_CATALOG, id) ? SHOP_CATALOG[id] : null;
}

function priceCents(id) {
  const item = catalogItem(id);
  return item ? item.cents : null;
}

function formatCents(cents) {
  const dollars = Math.floor(cents / 100);
  const rem = cents % 100;
  if (rem === 0) return "$" + dollars;
  return "$" + dollars + "." + String(rem).padStart(2, "0");
}

function hempClosed(now = new Date()) {
  const ban = new Date(2026, 11, 10);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return today.getTime() >= ban.getTime();
}

function isHempItem(id) {
  if (id === "papers") return false;
  const hemp = SHOP_GROUPS.find((group) => group.id === "hemp");
  return !!(hemp && hemp.items.some((item) => item[0] === id));
}

// One Pay button posts the priced cart lines to SHOP_CHECKOUT_URL.
// That host creates one Stripe Checkout Session. This file does not hold a secret.
// Flower, prerolls, and hash rosin stay off Stripe. Hemp paper is allowed.
function hostedUrl(value) {
  const url = String(value || "").trim();
  if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:\/[a-z0-9._~:/?#\[\]@!$&'()*+,;=%-]*)?$/i.test(url)) return "";
  return url.replace(/\/+$/, "");
}

function checkoutEndpoint() {
  return hostedUrl(window.SHOP_CHECKOUT_URL);
}

function apiBase() {
  return hostedUrl(window.SHOP_API_URL || window.SHOP_CHECKOUT_URL);
}

function lineCents(row) {
  const cents = priceCents(row.item[0]);
  if (cents == null) return null;
  return cents * row.qty;
}

function orderTotalCents(rows) {
  return rows.reduce((sum, row) => sum + (lineCents(row) || 0), 0);
}

function starRow(rating) {
  const n = Number(rating);
  if (!n) return "";
  return `<p class="stars" style="--score:${n}" aria-label="${esc(String(n))} out of 5"><span class="starbar" aria-hidden="true">★★★★★</span><span>${esc(String(n))}</span></p>`;
}

const TERP_LINES = {
  caryophyllene: "Caryophyllene — pepper terpene, warm and grounded.",
  myrcene: "Myrcene — earthy mango, heavy body.",
  limonene: "Limonene — citrus peel, bright and lifted.",
  pinene: "Pinene — pine needle, clear and alert.",
  terpinolene: "Terpinolene — floral herb, lively.",
  humulene: "Humulene — woody hops, dry and earthy.",
  ocimene: "Ocimene — sweet herb, light and airy.",
  linalool: "Linalool — lavender, soft and calm.",
};

function terpNotes(list) {
  const lines = String(list || "")
    .split(",")
    .map((name) => TERP_LINES[name.trim().toLowerCase()])
    .filter(Boolean);
  if (!lines.length) return "";
  return `<ul class="terp-notes">${lines.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>`;
}

function knownShopItem(id) {
  return SHOP_GROUPS.some((group) => group.items.some((item) => item[0] === id));
}

const SIZES = ["S", "M", "L", "XL", "XXL", "XXXL"];

function itemTakesSize(id) {
  const item = catalogItem(id);
  return !!(item && item.sized);
}

function splitCartKey(key) {
  const cut = String(key).lastIndexOf(":");
  if (cut < 0) return { id: key, size: "" };
  const id = key.slice(0, cut);
  const size = key.slice(cut + 1);
  if (SIZES.includes(size)) return { id, size };
  return { id: key, size: "" };
}

// Returns the names of stored lines that can no longer be sold, so they are never dropped quietly.
function saveCart(next) {
  const clean = {};
  const dropped = [];
  Object.entries(next || {}).forEach(([key, qty]) => {
    const n = Math.floor(Number(qty) || 0);
    if (n < 1) return;
    const parsed = splitCartKey(key);
    const id = parsed.id;
    if (isHempItem(id) || !knownShopItem(id) || priceCents(id) == null) {
      dropped.push(shopItemName(id));
      return;
    }
    const slot = itemTakesSize(id) ? id + ":" + (SIZES.includes(parsed.size) ? parsed.size : "M") : id;
    clean[slot] = Math.min(99, (clean[slot] || 0) + n);
  });
  state.cart = clean;
  store.set("cb.cart", clean);
  return dropped;
}

// Another tab may have changed the cart. Always start from what is stored.
function syncCart() {
  return saveCart(store.get("cb.cart", {}));
}

function shopItemName(id) {
  for (const group of SHOP_GROUPS) {
    const item = group.items.find((row) => row[0] === id);
    if (item) return item[1];
  }
  return String(id);
}

const cartDroppedAtLoad = saveCart(state.cart);

window.addEventListener("storage", (event) => {
  if (event.key !== "cb.cart" || state.checkoutBusy) return;
  syncCart();
  render();
});

function cartEntries() {
  const rows = [];
  SHOP_GROUPS.forEach((group) => {
    group.items.forEach((item) => {
      if (isHempItem(item[0])) return;
      const keys = itemTakesSize(item[0]) ? SIZES.map((size) => item[0] + ":" + size) : [item[0]];
      keys.forEach((key) => {
        const qty = Math.floor(Number(state.cart[key]) || 0);
        if (qty > 0) rows.push({ item, qty, key, size: splitCartKey(key).size });
      });
    });
  });
  return rows;
}

function cartCount() {
  return cartEntries().reduce((sum, row) => sum + row.qty, 0);
}

function addToCart(id, size) {
  if (isHempItem(id)) {
    toast(hempClosed() ? "Hemp items are unavailable on and after December 10, 2026." : "Hemp items are unavailable.");
    return;
  }
  if (!knownShopItem(id) || priceCents(id) == null) {
    toast(shopItemName(id) + " cannot be paid here.");
    return;
  }
  syncCart();
  const picked = itemTakesSize(id) ? (SIZES.includes(size) ? size : "M") : "";
  const key = picked ? id + ":" + picked : id;
  const next = { ...state.cart, [key]: Math.min(99, (Number(state.cart[key]) || 0) + 1) };
  saveCart(next);
  toast("Added to cart.");
}

function removeFromCart(id) {
  syncCart();
  const next = { ...state.cart };
  delete next[id];
  saveCart(next);
}

function cartLineHtml(row, withRemove) {
  const cents = lineCents(row);
  const line = cents == null ? "" : formatCents(cents);
  return `<li>
    <span class="checkout-item">
      <strong>${esc(row.item[1])}</strong>
      ${row.size ? `<span class="checkout-size">Size ${esc(row.size)}</span>` : ""}
      <span class="checkout-qty">Qty ${row.qty}</span>
    </span>
    ${line ? `<span class="line-price">${line}</span>` : ""}
    ${withRemove ? `<span class="cart-line-actions"><button type="button" class="btn" data-cart-remove="${esc(row.key)}">Remove</button></span>` : ""}
  </li>`;
}

function cartPanel() {
  if (!state.cartOpen) return "";
  if (state.checkoutOpen) return checkoutPanel();
  const rows = cartEntries();
  const priced = rows.some((row) => lineCents(row) != null);
  return `<button type="button" class="cart-backdrop" data-cart-close aria-label="Close cart"></button>
    <aside class="cart-panel" role="dialog" aria-label="Cart">
      <header>
        <h2>Cart</h2>
        <button type="button" class="btn" data-cart-close>Close</button>
      </header>
      ${
        rows.length
          ? `<ul class="cart-lines">${rows.map((row) => cartLineHtml(row, true)).join("")}</ul>`
          : `<p class="cart-empty">Cart is empty.</p>`
      }
      ${priced ? `<p class="cart-total">Total ${formatCents(orderTotalCents(rows))}</p>` : ""}
      ${rows.length ? `<button type="button" class="btn cart-pay" data-checkout-open>${esc(tr("checkout"))}</button>` : ""}
    </aside>`;
}

function unpayableRows() {
  return cartEntries().filter((row) => lineCents(row) == null || isHempItem(row.item[0]));
}

function checkoutFailed(message) {
  state.checkoutBusy = false;
  render();
  toast(message);
}

// The host must answer with exactly the lines and total that were sent, or Pay stops.
function sameCart(sent, got) {
  if (!got || got.total !== sent.total || !Array.isArray(got.lines) || got.lines.length !== sent.lines.length) return false;
  return sent.lines.every((line, i) => {
    const back = got.lines[i];
    return back && back.id === line.id && back.size === line.size && back.qty === line.qty;
  });
}

async function startCheckout() {
  if (state.checkoutBusy) return;
  const dropped = syncCart();
  if (dropped.length) {
    render();
    toast("No longer sold, removed from cart: " + dropped.join(", ") + ". Check the cart, then Pay.");
    return;
  }
  const endpoint = checkoutEndpoint();
  const rows = cartEntries();
  if (!rows.length) {
    toast("Cart is empty.");
    return;
  }
  const blocked = unpayableRows();
  if (blocked.length) {
    toast("Cannot be paid here: " + blocked.map((row) => row.item[1]).join(", ") + ". Remove it to Pay.");
    return;
  }
  if (!endpoint) {
    toast("Payment is not connected yet.");
    return;
  }
  const sent = {
    lines: rows.map((row) => ({ id: row.item[0], size: row.size || "", qty: row.qty })),
    total: orderTotalCents(rows),
  };
  const headers = { "Content-Type": "application/json" };
  if (/\.loca\.lt$/i.test(new URL(endpoint).hostname)) headers["Bypass-Tunnel-Reminder"] = "true";
  state.checkoutBusy = true;
  render();
  try {
    const res = await fetch(endpoint, { method: "POST", headers, body: JSON.stringify(sent) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok && data && data.error === "item" && Array.isArray(data.items) && data.items.length) {
      const names = data.items.map((id) => shopItemName(String(id).split(" ")[0]));
      return checkoutFailed("Cannot be paid here: " + names.join(", ") + ". Remove it to Pay.");
    }
    if (!res.ok && data && data.error === "total") {
      return checkoutFailed("Prices changed. Reload the page, then Pay.");
    }
    const url = data && typeof data.url === "string" ? data.url : "";
    if (!res.ok || !/^https:\/\/checkout\.stripe\.com\//.test(url)) return checkoutFailed("Payment could not start.");
    if (!sameCart(sent, data)) return checkoutFailed("Stripe did not get the whole cart. Nothing was charged. Try Pay again.");
    location.assign(url);
  } catch {
    checkoutFailed("Payment could not start.");
  }
}

function confirmCashOrder() {
  if (state.checkoutBusy) return;
  const dropped = syncCart();
  if (dropped.length) {
    render();
    toast("No longer sold, removed from cart: " + dropped.join(", ") + ". Check the cart, then Pay.");
    return;
  }
  const rows = cartEntries();
  if (!rows.length) {
    toast("Cart is empty.");
    return;
  }
  const blocked = unpayableRows();
  if (blocked.length) {
    toast("Cannot be paid here: " + blocked.map((row) => row.item[1]).join(", ") + ". Remove it to Pay.");
    return;
  }
  saveCart({});
  state.cartOpen = false;
  state.checkoutOpen = false;
  render();
  toast("Cash order confirmed. Pay in cash. Nothing was charged online.");
}

function checkoutPanel() {
  const rows = cartEntries();
  const priced = rows.length > 0 && unpayableRows().length === 0;
  const pay = priced
    ? `<button type="button" class="btn cart-pay" data-checkout-pay${state.checkoutBusy ? " disabled" : ""}>${state.checkoutBusy ? "Opening Stripe…" : "Pay"}</button>`
    : "";
  const cash = priced
    ? `<button type="button" class="btn cart-pay" data-checkout-cash${state.checkoutBusy ? " disabled" : ""}>Cash</button>`
    : "";
  return `<button type="button" class="cart-backdrop" data-cart-close aria-label="Close checkout"></button>
    <aside class="cart-panel" role="dialog" aria-label="Checkout">
      <header>
        <h2>Checkout</h2>
        <button type="button" class="btn" data-cart-close>Close</button>
      </header>
      ${
        rows.length
          ? `<ul class="cart-lines checkout-lines">${rows.map((row) => cartLineHtml(row, false)).join("")}</ul>`
          : `<p class="cart-empty">Cart is empty.</p>`
      }
      ${priced ? `<p class="cart-total">Total ${formatCents(orderTotalCents(rows))}</p>` : ""}
      <div class="cart-actions">
        <button type="button" class="btn ghost" data-checkout-back>Back</button>
        ${cash}
        ${pay}
      </div>
    </aside>`;
}

const SHOP_GALLERIES = {
  jeans: ["media/shop/jeans.jpg", "media/shop/jeans-front.jpg"],
  "khufyah-traditional": [
    "media/shop/khufyah-traditional-folded.webp",
    "media/shop/khufyah-traditional-worn.webp",
    "media/shop/khufyah-traditional-patterns.jpg",
    "media/shop/khufyah-traditional-loom.jpg",
  ],
};

const SHOP_SLIDE_MS = 4000;
let shopSlideTimer = 0;

function shopSlideBoxes() {
  return [...app.querySelectorAll(".shop-slides[data-auto]")];
}

function clearShopSlideTimer() {
  if (shopSlideTimer) {
    clearInterval(shopSlideTimer);
    shopSlideTimer = 0;
  }
}

function setShopSlide(box, index) {
  const imgs = [...box.querySelectorAll("img")];
  const dots = [...box.querySelectorAll("[data-slide-to]")];
  if (!imgs.length) return;
  const next = ((index % imgs.length) + imgs.length) % imgs.length;
  imgs.forEach((img, n) => {
    img.hidden = n !== next;
  });
  dots.forEach((dot, n) => dot.classList.toggle("is-on", n === next));
}

function advanceShopSlides() {
  shopSlideBoxes().forEach((box) => {
    if (box.dataset.paused === "1") return;
    const imgs = [...box.querySelectorAll("img")];
    let index = imgs.findIndex((img) => !img.hidden);
    if (index < 0) index = 0;
    setShopSlide(box, index + 1);
  });
}

function armShopSlides() {
  clearShopSlideTimer();
  if (!shopSlideBoxes().length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  shopSlideTimer = window.setInterval(advanceShopSlides, SHOP_SLIDE_MS);
}

function wireShopSlides() {
  shopSlideBoxes().forEach((box) => {
    box.addEventListener("pointerenter", () => {
      box.dataset.paused = "1";
      clearShopSlideTimer();
    });
    box.addEventListener("pointerleave", () => {
      box.dataset.paused = "";
      armShopSlides();
    });
  });
  armShopSlides();
}

function shopSlides(item) {
  const shots = SHOP_GALLERIES[item[0]];
  if (!shots) return `<img src="${esc(item[3])}?v=143" alt="${esc(item[1])}" />`;
  const auto = item[0] === "khufyah-traditional";
  const start = auto ? 1 : 0;
  const frames = shots
    .map((src, i) => `<img src="${esc(src)}?v=143" alt="${esc(item[1])}"${i === start ? "" : " hidden"} />`)
    .join("");
  const dots = shots
    .map((_, i) => {
      const label = shots.length === 2 ? (i ? "Front" : "Back") : "Photo " + (i + 1);
      return `<button type="button" class="slide-dot${i === start ? " is-on" : ""}" data-slide-to="${i}" aria-label="${label}"></button>`;
    })
    .join("");
  return `<div class="shop-slides${auto ? " is-fit" : ""}"${auto ? ' data-auto="1"' : ""}>${frames}<button type="button" class="slide-prev" data-slide="-1" aria-label="Previous photo">‹</button><button type="button" class="slide-next" data-slide="1" aria-label="Next photo">›</button><div class="slide-dots">${dots}</div></div>`;
}

function shopCells(group, card, hemp) {
  const cells = [];
  group.items.forEach((item, i) => {
    cells.push(card(item, hemp));
    const id = String(item[0]);
    const next = group.items[i + 1];
    const nextId = next ? String(next[0]) : "";
    if (id.indexOf("khufyah-") === 0 && nextId.indexOf("khufyah-") !== 0) {
      cells.push(`<p class="khufyah-note">Proceeds of Khufyah go into supporting the Palestinian people. <img class="emoji-flag" src="media/flags/ps.svg?v=126" alt="Palestine" width="22" height="16" /></p>`);
    }
  });
  return cells.join("");
}

function shop() {
  const closed = hempClosed();
  const card = (item, hemp) => {
    const locked = hemp && closed;
    return `<article class="shop-card inv${item[4] ? " is-strain" : ""}${hemp ? " is-unavailable" : ""}${locked ? " is-closed" : ""}">
      <div class="shop-pic">
        ${shopSlides(item)}
        ${hemp ? `<span class="age-badge" aria-label="18 plus only">18+</span>` : ""}
      </div>
      <h3>${esc(item[1])}</h3>
      ${!hemp && priceCents(item[0]) != null ? `<p class="price">${formatCents(priceCents(item[0]))}</p>` : ""}
      <p>${esc(item[2])}</p>
      ${String(item[0]).indexOf("khufyah-") === 0 ? `<p class="khufyah-seal"><span class="seal-mark" aria-hidden="true">✓</span> Authentic Palestine Made Product, Made by Palestinians <img class="emoji-flag" src="media/flags/ps.svg?v=125" alt="Palestine" width="22" height="16" /></p>` : ""}
      ${item[4] ? `<p class="terps"><span>All terps</span>${esc(item[4])}</p>${terpNotes(item[4])}` : ""}
      ${item[6] ? `<p class="times">${esc(item[6])}</p>` : ""}
      ${item[5] ? starRow(item[5]) : ""}
      ${
        item[4]
          ? `<label class="grams">Amount<select aria-label="Amount"><option>1g</option><option>3.5g</option><option>7g</option><option>14g</option><option>1 oz</option></select></label>`
          : ""
      }
      ${
        itemTakesSize(item[0])
          ? `<label class="grams">Size<select data-size aria-label="Size">${SIZES.map((size) => `<option${size === "M" ? " selected" : ""}>${size}</option>`).join("")}</select></label>`
          : ""
      }
      <footer>
        <span class="drop">${hemp ? "Unavailable" : esc(tr("available"))}</span>
        ${hemp ? "" : `<button type="button" class="btn" data-cart-add="${esc(item[0])}">${esc(tr("addToCart"))}</button>`}
      </footer>
    </article>`;
  };
  return `<main class="shop base">
    <header class="shop-head">
      <p class="kicker">CHANNEL BAUL</p>
      <h1>${esc(tr("shop"))}</h1>
      <p class="byline">${esc(tr("shopLead"))}</p>
    </header>
    ${SHOP_GROUPS.map((group) => {
      const hemp = group.id === "hemp";
      return `<section class="shop-group${hemp ? " shop-hemp" : ""}">
        <h2 class="label">${esc(tr(group.label))}</h2>
        <div class="shop-grid">${shopCells(group, card, hemp)}</div>
        ${
          hemp
            ? `<div class="hemp-note">
                <p>The 2018 Farm Bill is the federal hemp law these products have been sold under. Under that law, hemp means cannabis with about 0.3% delta-9 THC or less.</p>
                <p>These hemp products are not available. On and after December 10, 2026 they stay unavailable. That is this site’s compliance date for the federal hemp ban it is tracking.</p>
                <p class="fight">Fight for hemp. Speak up for hemp farmers and the people who sell lawful hemp.</p>
              </div>`
            : ""
        }
      </section>`;
    }).join("")}
  </main>`;
}

function hempClips() {
  return (state.channel || [])
    .filter((clip) => /\bhemp\b|\bCBD\b/i.test(clip.title || ""))
    .slice(0, 6)
    .map((clip) => card(clip, { views: false }))
    .join("");
}

function siteFinePrint() {
  return `<p class="fineprint">Copyright stays with the people who made the work. Channel Baul does not help anyone get around copyright locks. For a takedown notice, reach the channel through <a href="${YT_CHANNEL}" target="_blank" rel="noopener">YouTube @ChannelBaul420</a> or <a href="${IG_CHANNEL}" target="_blank" rel="noopener">Instagram @baul_international</a>.</p><p class="fineprint">Hemp items are 18+ only and are not available. On and after December 10, 2026 they stay unavailable under this site’s compliance date for the federal hemp ban it is tracking. Clips and posts here are commentary, not legal advice.</p>`;
}

function render() {
  const active = state.activeId ? clipById(state.activeId) : null;
  let body = "";
  try {
    if (state.section === "home") body = ticker() + home();
    else if (state.section === "videos" && !active) body = browse();
    else if (state.section === "videos" && active) body = watch(active);
    else if (state.section === "shorts") body = shorts();
    else if (state.section === "wall") body = wall();
    else if (state.section === "shop") body = shop();
    else if (state.section === "hemp" && window.CBHemp) body = window.CBHemp.view({ newsHtml: hempClips(), page: state.hempPage || "" });
    else if (state.section === "about" && window.CBAbout) body = window.CBAbout.view();
  } catch (err) {
    console.error("Channelbaul render section failed", err);
    state.section = "home";
    try {
      body = ticker() + home();
    } catch (err2) {
      console.error("Channelbaul home fallback failed", err2);
      body = `<main class="home base"><p class="empty">CHANNELBAUL — tap Home. Feed will retry.</p></main>`;
    }
  }
  app.innerHTML = `
    <header class="bar base">
      <button class="logo" data-go="home" type="button" aria-label="Channelbaul home">
        <img src="logo-small.jpg" alt="" width="40" height="40" /><span>CHANNELBAUL</span>
      </button>
      <nav class="nav">
        ${SECTIONS.map(
          (id) =>
            `<button type="button" data-go="${id}" class="${state.section === id && !(id === "videos" && active) ? "is-on" : ""}">${tr(id === "hemp" ? "hempNav" : id)}</button>`,
        ).join("")}
      </nav>
      <div class="bar-tools">
        ${
          window.CBHemp
            ? `<button type="button" class="cart-sticker-btn" data-go="hemp" title="${esc(tr("hempSticker"))}"><img class="cart-sticker" src="media/shop/weed-sticker.webp?v=144" alt="${esc(tr("hempSticker"))}" width="96" height="96" draggable="false" /></button>`
            : `<img class="cart-sticker" src="media/shop/weed-sticker.webp?v=144" alt="" aria-hidden="true" width="96" height="96" draggable="false" />`
        }
        <a class="bar-paper" href="#puran-patrika" title="Puran Patrika" aria-label="Puran Patrika"><img class="bar-paper-icon" src="media/icons/newspaper.svg?v=140" alt="" width="40" height="40" draggable="false" /></a>
        <button type="button" class="btn cart-btn" data-cart-open aria-pressed="${state.cartOpen}">Cart ${cartCount()}</button>
        <button type="button" class="btn" data-upload="device">▲ ${tr("upload")}</button>
        <button type="button" class="btn ghost invert-btn" data-invert aria-pressed="${state.invert}">◐ ${tr("invert")}</button>
        ${state.section === "home" ? langButton() : ""}
      </div>
      <form class="search" data-search>
        <input name="q" value="${esc(state.query)}" placeholder="${esc(tr("search"))}" aria-label="${esc(tr("search"))}" />
        <button type="submit" class="btn">${tr("searchBtn")}</button>
      </form>
    </header>
    ${body}
    ${cartPanel()}
    ${
      `<footer class="site-foot inv"><span>CHANNELBAUL.COM</span>${
            state.section === "home" ? landingChannelLinks() : state.section === "shorts" ? "" : textChannelLinks()
          }${siteFinePrint()}</footer>`
    }
  `;
  applyTone();
  measureBar();
  try {
    wireShorts();
    wireFeaturedAutoplay();
    wireShopSlides();
    if (window.CBHemp) window.CBHemp.wire(app);
    if (window.CBAbout) window.CBAbout.wire(app);
    bindDropStampDrift();
    moveDropStamps();
  } catch (err) {
    console.error("Channelbaul wire failed", err);
  }
  syncKnow();
  updateHash(active);
  scrollPatrikaIntoView();
}

function applyTone() {
  const base = SECTION_TONE[state.section] || "dark";
  const tone = state.invert ? (base === "dark" ? "light" : "dark") : base;
  document.body.dataset.polarity = tone;
  document.querySelectorAll("[data-invert]").forEach((b) => b.setAttribute("aria-pressed", String(state.invert)));
}

function measureBar() {
  const bar = app.querySelector(".bar");
  if (bar) document.documentElement.style.setProperty("--bar-h", `${bar.offsetHeight}px`);
}

function updateHash(active) {
  if (!active && state.section === "home" && location.hash === "#puran-patrika") return;
  const hash = active ? `#v=${active.id}` : state.section === "home" ? "" : state.section === "hemp" && state.hempPage ? `#hemp/${state.hempPage}` : `#${state.section}`;
  if (location.hash !== hash) history.replaceState(null, "", hash || location.pathname + location.search);
}

/** Display language for Breaking headlines. Dialects share one script. English stays the source text. */
function tickerTarget(code) {
  const c = String(code || "en");
  if (!c || c === "en") return "";
  if (c.indexOf("bn") === 0) return "bn";
  if (c === "zh") return "zh-CN";
  return c;
}

const tickerMem = Object.create(null);

function tickerCacheKey(target, text) {
  return target + "\n" + text;
}

function tickerCacheGet(target, text) {
  const key = tickerCacheKey(target, text);
  if (tickerMem[key]) return tickerMem[key];
  try {
    const bag = JSON.parse(sessionStorage.getItem("cb.tickerTr") || "{}");
    if (bag[key]) {
      tickerMem[key] = bag[key];
      return bag[key];
    }
  } catch {
    /* session cache is optional */
  }
  return "";
}

function tickerCacheSet(target, text, value) {
  const key = tickerCacheKey(target, text);
  tickerMem[key] = value;
  try {
    const bag = JSON.parse(sessionStorage.getItem("cb.tickerTr") || "{}");
    bag[key] = value;
    sessionStorage.setItem("cb.tickerTr", JSON.stringify(bag));
  } catch {
    /* quota or private mode */
  }
}

function decodeTr(text) {
  return String(text || "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function translationUsable(out, text) {
  const t = String(out || "").trim();
  if (!t) return false;
  if (/MYMEMORY WARNING|QUERY LENGTH|INVALID LANGUAGE PAIR|PLEASE SELECT/i.test(t)) return false;
  if (t === String(text || "").trim()) return false;
  return true;
}

function looksCantonese(text) {
  return /[嘅咗喺唔啲嚟冇嗰哋係佢諗咩俾睇仲會銷聯蘇達將為與這來們國說時後發開關東門書長議產種權從於個許過廣東話]/u.test(String(text || ""));
}

async function fetchMemoryLine(text, target) {
  const q = encodeURIComponent(String(text).slice(0, 480));
  const res = await fetch(
    "https://api.mymemory.translated.net/get?q=" + q + "&langpair=" + encodeURIComponent("en|" + target),
  );
  if (!res.ok) return "";
  const data = await res.json();
  return decodeTr(data && data.responseData && data.responseData.translatedText);
}

async function fetchGoogleLine(text, target) {
  const q = encodeURIComponent(String(text).slice(0, 480));
  const res = await fetch(
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
      encodeURIComponent(target) +
      "&dt=t&q=" +
      q,
  );
  if (!res.ok) return "";
  const data = await res.json();
  return decodeTr((data && data[0] ? data[0] : []).map((row) => (row && row[0]) || "").join(""));
}

async function translateLine(text, target) {
  const cached = tickerCacheGet(target, text);
  if (cached && (target !== "yue" || looksCantonese(cached))) return cached;
  let out = "";
  const tryTake = async (fn) => {
    try {
      const next = await fn();
      if (!translationUsable(next, text)) return;
      if (target === "yue" && !looksCantonese(next)) return;
      const mandarin = target === "yue" ? tickerCacheGet("zh-CN", text) : "";
      if (mandarin && next.trim() === mandarin.trim()) return;
      out = next.trim();
    } catch {
      /* try the other source */
    }
  };
  if (target === "yue") {
    await tryTake(() => fetchGoogleLine(text, "yue"));
    if (!out) await tryTake(() => fetchMemoryLine(text, "yue"));
  } else {
    await tryTake(() => fetchMemoryLine(text, target));
    if (!out) await tryTake(() => fetchGoogleLine(text, target));
  }
  if (!translationUsable(out, text)) return "";
  tickerCacheSet(target, text, out);
  return out;
}

async function ensureTickerTranslations() {
  const target = tickerTarget(state.lang);
  if (!target) return;
  let clips = [];
  try {
    clips = tickerClips();
  } catch {
    return;
  }
  const missing = [];
  const seen = new Set();
  clips.forEach((clip) => {
    const text = String(clip.title || "").trim();
    if (!text || seen.has(text) || tickerCacheGet(target, text)) return;
    seen.add(text);
    missing.push(text);
  });
  for (let i = 0; i < missing.length; i += 4) {
    await Promise.all(missing.slice(i, i + 4).map((text) => translateLine(text, target)));
  }
}

function tickerDialectLabel() {
  const code = String(state.lang || "");
  if (code.indexOf("bn-") !== 0) return "";
  const hit = langsFor(state.nation).find((row) => row.code === code);
  return hit ? hit.name : "";
}

function tickerTitle(clip) {
  const text = String(clip.title || "");
  const target = tickerTarget(state.lang);
  if (!target) return text;
  return tickerCacheGet(target, text);
}

function ticker() {
  const clips = tickerClips();
  if (!clips.length) return "";
  const dailyOwn = tickerOwnClip();
  const dialect = tickerDialectLabel();
  const items = (hidden) =>
    clips
      .map((clip) => {
        const title = tickerTitle(clip);
        if (!title) return "";
        const isBaul = !!(dailyOwn && clip.id === dailyOwn.id);
        const badge = isBaul ? `<span class="ticker-baul">BAUL</span>` : "";
        return `<button type="button" class="${isBaul ? "is-baul" : ""}" data-open="${esc(clip.id)}"${
          hidden ? ' tabindex="-1"' : ""
        }>${badge}${escRich(title)}</button>`;
      })
      .join("");
  const hempItem = (hidden) =>
    window.CBHemp
      ? `<button type="button" class="is-hemp" data-go="hemp"${hidden ? ' tabindex="-1"' : ""}><span class="ticker-baul">HEMP</span>${esc(window.CBHemp.tickerText())}</button>`
      : "";
  return `
    <div class="ticker inv" role="region" aria-label="${esc(tr("breaking"))}">
      <span class="ticker-tag">${esc(tr("breaking"))}${dialect ? `<span class="ticker-dialect">${esc(dialect)}</span>` : ""}</span>
      <div class="ticker-track">
        <div class="ticker-run">
          <div>${hempItem(false)}${items(false)}</div>
          <div aria-hidden="true">${hempItem(true)}${items(true)}</div>
        </div>
      </div>
    </div>`;
}

const TITLE_SLANG = [
  "WHOA", "NAH", "DEADASS", "NO CAP", "SHEESH", "WILDIN", "SAY LESS", "ON GOD", "BRUH", "HOLD UP",
  "AIN'T NO WAY", "THIS HIM", "SMH", "YIKES", "GAH DAMN", "YOU GOOD?",
  "KI RE", "AARE BHAI", "ORE BABA", "KI HOLO", "BAPRE BAP", "SHUNE NAO", "KIRE",
  "ARRE YAAR", "KYA BAAT", "BHAI SAHAB", "SCENE ON", "PAKKA", "OYE HOYE", "MAST",
  "WAH JI WAH", "KYA SCENE", "SUNO ZARA", "BOHAT", "BILKUL", "YAAR DEKHO", "HAAN BHAI",
];

function slangKick(clip) {
  const id = String((clip && (clip.id || clip.title)) || "");
  let n = 0;
  for (let i = 0; i < id.length; i += 1) n = (n + id.charCodeAt(i) * (i + 3)) % TITLE_SLANG.length;
  return TITLE_SLANG[n];
}

function slangTitle(clip) {
  return `<b class="wshh">${esc(slangKick(clip))}</b><span class="wshh-rest">${escRich(clip.title)}</span>`;
}

function card(clip, opts = {}) {
  const showViews = opts.views !== false && !isNewsClip(clip);
  return `
    <article class="card">
      <button class="card-hit" type="button" data-open="${esc(clip.id)}">
        ${thumb(clip)}
        <strong>${slangTitle(clip)}</strong>
        <span class="meta">${meta(clip, { views: showViews })}</span>
      </button>
      ${clipActions(clip)}
    </article>`;
}

/** Prefer Channel Baul "Ghanja/Ganja interview" as the home featured clip. */
const PREFERRED_FEATURED_IDS = ["yt:TdL6AnpOwBM", "yt-TdL6AnpOwBM"];
const PREFERRED_FEATURED_TITLE_RE = /\b(ghanja|ganja)\b.*\binterview\b|\binterview\b.*\b(ghanja|ganja)\b/i;

function pickFeaturedClip(clips) {
  const byId = clips.find((c) => PREFERRED_FEATURED_IDS.includes(c.id));
  if (byId) return byId;
  const byTitle = clips.find(
    (c) => (c.own || c.source === "channel") && PREFERRED_FEATURED_TITLE_RE.test(String(c.title || "")),
  );
  if (byTitle) return byTitle;
  return (
    clips.find((c) => (c.source === "channel" || c.own) && !c.vertical) ||
    clips.find((c) => c.own) ||
    clips.find((c) => isCannabisClip(c) && !c.vertical) ||
    clips.find((c) => !c.vertical) ||
    clips[0]
  );
}

function videoDrops(clips) {
  return clips
    .filter((clip) => clip && !clip.article && clip.platform !== "article" && (clip.src || (clip.media && clip.media.platform !== "article")))
    .sort((a, b) => {
      const ownA = a.own || a.source === "channel" ? 1 : 0;
      const ownB = b.own || b.source === "channel" ? 1 : 0;
      if (ownB !== ownA) return ownB - ownA;
      return (b.published || 0) - (a.published || 0);
    });
}

function dropPost(clip) {
  return `<article class="feed-drop">
      <button type="button" class="feed-drop-hit" data-open="${esc(clip.id)}">
        ${thumb(clip)}
        <span>
          <strong>${slangTitle(clip)}</strong>
          <em>${meta(clip, { views: !isNewsClip(clip) })}</em>
        </span>
      </button>
      ${clipActions(clip)}
    </article>`;
}

const DROP_STAMP_FILES = [
  "media/stamps/dhaka.jpg",
  "media/stamps/feni.jpg",
  "media/stamps/noakhali.jpg",
  "media/stamps/sylhet.jpg",
  "media/stamps/kushtia.jpg",
  "media/stamps/photo-01.webp",
  "media/stamps/photo-02.webp",
  "media/stamps/photo-03.webp",
  "media/stamps/photo-04.webp",
  "media/stamps/photo-05.webp",
  "media/stamps/photo-06.webp",
  "media/stamps/photo-07.webp",
  "media/stamps/photo-08.webp",
];

function dropStampPhotos() {
  const cols = [
    { x: "0%", drift: "0.42", spin: "0.04" },
    { x: "14%", drift: "1", spin: "-0.05" },
    { x: "68%", drift: "0.82", spin: "0.045" },
    { x: "78%", drift: "0.46", spin: "-0.04" },
  ];
  const photos = [];
  const rows = 12;
  for (let i = 0; i < rows; i++) {
    cols.forEach((col, c) => {
      const n = i * cols.length + c;
      const file = DROP_STAMP_FILES[n % DROP_STAMP_FILES.length];
      const tall = /photo-0[35678]\.webp$/.test(file);
      const y = Math.min(86, 1 + i * (80 / (rows - 1)) + (c % 2 ? 3.1 : 0));
      const rot = ((n * 17) % 21) - 10;
      const w = (tall ? 118 : 136) + ((n * 13) % (tall ? 36 : 52));
      photos.push({
        src: `${file}?v=114`,
        x: col.x,
        y: `${y.toFixed(2)}%`,
        r: `${rot}deg`,
        w,
        drift: col.drift,
        spin: col.spin,
      });
    });
  }
  return photos;
}

const DROP_STAMP_PHOTOS = dropStampPhotos();

function stampScatterHtml(photos) {
  return `<div class="stamp-scatter" aria-hidden="true">${photos
    .map(
      (s) =>
        `<img src="${s.src}" alt="postage stamp" loading="lazy" decoding="async" style="--x:${s.x};--y:${s.y};--r:${s.r};--w:${s.w}" data-drift="${s.drift}" data-spin="${s.spin}" />`,
    )
    .join("")}</div>`;
}

let stampDriftRaf = 0;

function moveDropStamps() {
  stampDriftRaf = 0;
  const scroller = document.getElementById("app");
  const field = scroller && scroller.querySelector(".stamp-field");
  if (!field) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const imgs = field.querySelectorAll(".stamp-scatter img");
  if (reduce) {
    imgs.forEach((img) => {
      img.style.transform = "";
    });
    return;
  }
  const view = scroller.getBoundingClientRect();
  const rect = field.getBoundingClientRect();
  const travel = rect.height + view.height || 1;
  const basis = ((view.bottom - rect.top) / travel - 0.5) * 56;
  imgs.forEach((img) => {
    const speed = Number(img.dataset.drift) || 0.5;
    const spin = Number(img.dataset.spin) || 0;
    const dy = Math.max(-22, Math.min(22, basis * speed));
    img.style.transform = `translate3d(0,${dy.toFixed(2)}px,0) rotate(calc(var(--r) + ${(dy * spin).toFixed(3)}deg))`;
  });
}

function bindDropStampDrift() {
  const scroller = document.getElementById("app");
  if (!scroller || scroller.dataset.stampDrift === "1") return;
  scroller.dataset.stampDrift = "1";
  scroller.addEventListener(
    "scroll",
    () => {
      if (stampDriftRaf) return;
      stampDriftRaf = requestAnimationFrame(moveDropStamps);
    },
    { passive: true },
  );
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.addEventListener) motion.addEventListener("change", moveDropStamps);
}

/* Channel Baul Substack posts (channelbaul.substack.com), newest first. */
const PATRIKA_POSTS = [
  { t: "USA 🇺🇸 vs Corporate Cannabis", u: "https://channelbaul.substack.com/p/usa-vs-corporate-cannabis", d: "2026-12-05T00:48:00.000Z", k: "Protect the millions of families dependent on the hemp industry, the veterans, our military who is seeking a healthy alternative as opposed to expensive pharmaceuticals,", i: "https://substackcdn.com/image/fetch/$s_!x0Jr!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fadec05c2-9f22-46be-90fe-33a227c757cb_1370x1788.jpeg" },
  { t: "🚨 BLACK PEOPLE GOT BUSTED. CORPORATIONS GOT THE KEYS. 🌿 Georgia’s Corporate Cannabis Gold Rush: Black Politicians, Corruption, Law Enforcement and the Business of Selling Black Struggle.", u: "https://channelbaul.substack.com/p/black-people-got-busted-corporations", d: "2026-12-03T01:26:26.000Z", k: "Georgia’s Corporate Cannabis Gold Rush: Black Politicians, Corruption, Law Enforcement and the Business of Selling Black Struggle.", i: "" },
  { t: "Men can be seen risking his life for some alcohol. However marijuana continues to be shown disfavorly in conservative news media 🍀", u: "https://channelbaul.substack.com/p/men-can-be-seen-risking-his-life", d: "2026-11-26T18:13:22.000Z", k: "Unfortunate when accessible opportunities for youth are metricated by 5 panel pre-employment testing procedures and beaucratic discrepancies in legislation where industries large corporations are shown favor rather than protecting worker rights, are the cause of reckless behavior", i: "" },
  { t: "And today TCI says thank you, out loud, to the 17 Tennessee legislators who have carried pro-cannabis bills in the Tennessee General Assembly.", u: "https://channelbaul.substack.com/p/and-today-tci-says-thank-you-out", d: "2026-11-26T16:18:10.000Z", k: "These are the legislators who put their names on full legalization, decriminalization, home grow, and medical bills for Tennesseans.", i: "https://substackcdn.com/image/fetch/$s_!oFsV!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2537e01b-a444-449a-ba5d-b8d3e4eb75bb_1080x1350.jpeg" },
  { t: "Italian lawmakers have introduced two proposals to legalize recreational marijuana,", u: "https://channelbaul.substack.com/p/italian-lawmakers-have-introduced", d: "2026-11-26T14:13:34.000Z", k: "Including one that would establish a state-controlled marijuana market and allow home cultivation of up to five plants.", i: "https://substackcdn.com/image/fetch/$s_!cKbJ!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F49dacc21-e90a-419b-ac12-af75a7e19d8b_989x527.jpeg" },
  { t: "Cannabis 10X Stronger than Steel 🍀 Can Composite Armor Save Lives? Can it improve quality of life for military veterans 🇺🇸", u: "https://channelbaul.substack.com/p/cannabis-10x-stronger-than-steel", d: "2026-11-26T14:08:21.000Z", k: "Can it improve quality of life for military veterans 🇺🇸", i: "" },
  { t: "Curaleaf CEO on Corporate Cannabis 🍀 says he will use the First Black Republican Governor Byron Donald's to Ban Black Hemp Business 🇺🇸", u: "https://channelbaul.substack.com/p/curaleaf-ceo-on-corporate-cannabis-929", d: "2026-11-25T23:30:18.000Z", k: "Many anti hemp lobbyists use black community leaders against the black community itself, and destroy black owned hemp business that allow a cheap inexpensive entry to the hemp business 🍀", i: "" },
  { t: "Curaleaf CEO on Corporate Cannabis 🍀 says he will the First Black Republican Governor Byron Donald's to Ban Black Hemp Business 🇺🇸", u: "https://channelbaul.substack.com/p/curaleaf-ceo-on-corporate-cannabis", d: "2026-11-25T23:23:28.000Z", k: "Many anti hemp lobbyists use black community leaders against the black community itself, and destroy black owned hemp business that allow a cheap inexpensive entry to the hemp business 🍀", i: "" },
  { t: "A recent survey of U.S. military veterans found 87% support for federally legalizing medical cannabis", u: "https://channelbaul.substack.com/p/a-recent-survey-of-us-military-veterans", d: "2026-11-25T13:51:31.000Z", k: "", i: "https://substackcdn.com/image/fetch/$s_!oZtr!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8785aac4-e8fe-4909-9d6a-a6de307cad65_1080x1356.jpeg" },
  { t: "Police have arrested Sheikh Aslam, better known as “Sweden Aslam” and described as one of Dhaka’s top criminals in Bangladesh, at Hazrat Shahjalal International Airport.", u: "https://channelbaul.substack.com/p/police-have-arrested-sheikh-aslam", d: "2026-11-23T05:09:16.000Z", k: "Despite his criminal records, He has a affinity for his love of sugary american candy snack: \"Swedish Fish\".", i: "https://substackcdn.com/image/fetch/$s_!AGU0!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb0ead25b-c30b-4736-8e43-007816e1532e_1080x1282.jpeg" },
  { t: "Bangladesh Students stop a Female Terrorist from Awami League,", u: "https://channelbaul.substack.com/p/bangladesh-students-stop-a-female", d: "2026-11-22T22:49:52.000Z", k: "Under the Leadership of Sheikh Hasina, Labeled by Media as \"December Sheikh Hasina Returns For Revenge\"", i: "" },
  { t: "Nizam Hazari is considered the current \"Godfather of Feni\",", u: "https://channelbaul.substack.com/p/nizam-hazari-is-considered-the-current", d: "2026-11-22T21:11:55.000Z", k: "Nizam Uddin Hazari (born 1 January 1966) is an Awami League politician, He is the nephew of the Jayinal Hazari nicknamed the \"The Godfather\",", i: "" },
  { t: "Shamim Osman is seen walking around with a AR-15 Firearm as the members of Awami League Gang Murder Innocent Civilians, Students and Law Enforcement.", u: "https://channelbaul.substack.com/p/shamim-osman-is-seen-walking-around", d: "2026-11-21T18:06:41.000Z", k: "He is a former belongs to Awami League a member representing the Narayanganj-4 constituency,", i: "" },
  { t: "Muammar Gaddafi takes on CNN's Larry King over 9/11 and questions whether Al Qaeda chief Osama bin Laden was responsible and who benefitted from the War 🇮🇱🇺🇸", u: "https://channelbaul.substack.com/p/muammar-gaddafi-takes-on-cnns-larry", d: "2026-11-21T16:14:45.000Z", k: "The former Libyan leader gave this interview in 2009, two years before he was killed by NATO-backed militias near his hometown of Sirte.", i: "" },
  { t: "ছাত্রলীগ ছুটাতে এসে ... খিলগাঁও থানায় এসে বিএনপির নেতা পরিচয় দিয়ে, রমনা থানা ছাত্রলীগের সহ-সভাপতিকে ছুটাতে এসে তোঁপের মুখে এই ...", u: "https://channelbaul.substack.com/p/133", d: "2026-11-21T06:50:40.000Z", k: "", i: "" },
  { t: "Ground breaking Muslim Cannabis Ceremony in Bangladesh", u: "https://channelbaul.substack.com/p/ground-breaking-muslim-cannabis-ceremony", d: "2026-11-21T05:18:55.000Z", k: "A Ground breaking Muslim Cannabis Ceremony, sparks debates, as the video shows Bangladesh singing and enjoying after indulging in Cannabis.", i: "" },
  { t: "1563 the year europe met bhang", u: "https://channelbaul.substack.com/p/1563-the-year-europe-met-bhang", d: "2026-11-18T02:30:17.000Z", k: "Goa, 1563. Garcie Orta, a Portuguese doctor who had lived in present day Bangladesh almost 30 years, prints one of the first books in Bangladesh. Chapter 8 is cannabis, \"do bangue.\" It is Europe's first detailed eyewitness account of bhang.", i: "https://substackcdn.com/image/fetch/$s_!SnGE!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2951b821-9ac9-4bf3-a50c-cf170ad3e6c0_1080x1210.jpeg" },
];

function patrikaDate(iso) {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  return new Date(t).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

function patrikaDek(post) {
  const k = String(post.k || "").replace(/\s+/g, " ").trim();
  if (!k || (k.match(/#/g) || []).length >= 3) return "";
  const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const kt = norm(k);
  const tt = norm(post.t);
  if (!kt || !tt || tt.includes(kt) || kt.includes(tt)) return "";
  return k;
}

function patrikaStory(post, lead) {
  const dek = patrikaDek(post);
  const when = patrikaDate(post.d);
  const photo =
    lead && /^https:\/\//.test(post.i)
      ? `<img class="patrika-photo" src="${esc(post.i)}" alt="" />`
      : "";
  return `<a class="patrika-story${lead ? " is-lead" : ""}" href="${esc(post.u)}" target="_blank" rel="noopener">
      <h3>${escRich(post.t)}</h3>
      <p class="patrika-by">By Channel Baul${when ? ` · ${esc(when)}` : ""}</p>
      ${photo}
      ${dek ? `<p class="patrika-dek">${escRich(dek)}</p>` : ""}
    </a>`;
}

function patrikaHtml() {
  const posts = PATRIKA_POSTS.filter((p) => p && p.u && p.t);
  if (!posts.length) return "";
  const lead = posts[0];
  const left = posts.slice(1, 4);
  const right = posts.slice(4, 7);
  const more = posts.slice(7);
  const edition = patrikaDate(lead.d) || patrikaDate(new Date().toISOString());
  return `<section class="patrika" id="puran-patrika" aria-label="Puran Patrika" data-patrika-count="${posts.length}">
    <div class="patrika-sheet">
      <header class="patrika-mast">
        <span class="patrika-no">No. 1</span>
        <span class="patrika-date">${esc(edition)}</span>
        <h2>Puran Patrika</h2>
      </header>
      <div class="patrika-grid">
        <div class="patrika-col">${left.map((p) => patrikaStory(p, false)).join("")}</div>
        <div class="patrika-lead">${patrikaStory(lead, true)}</div>
        <div class="patrika-col">${right.map((p) => patrikaStory(p, false)).join("")}</div>
      </div>
      ${
        more.length
          ? `<div class="patrika-more">
        <p class="patrika-more-label">More from this edition</p>
        <div class="patrika-more-grid">${more.map((p) => patrikaStory(p, false)).join("")}</div>
      </div>`
          : ""
      }
    </div>
  </section>`;
}

function knowHtml() {
  return `<button type="button" class="know-backdrop" data-know-close aria-label="Close"></button>
    <div class="know" role="dialog" aria-modal="false" aria-labelledby="know-title">
      <button type="button" class="know-x" data-know-close aria-label="Close">×</button>
      <p class="know-kicker">Channel Baul</p>
      <h2 id="know-title">Be in the know</h2>
      <p class="know-line">Sign up now. Hemp, cannabis, psychedelics, the paper, and the drops.</p>
      <form data-know novalidate action="https://channelbaul.substack.com/api/v1/free?nojs=true" method="post" target="cb-know-frame">
        <input type="hidden" name="source" value="channelbaul.com" />
        <input type="hidden" name="current_url" value="https://channelbaul.com/" />
        <label class="sr-only" for="know-email">Email</label>
        <input id="know-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder="Email address" />
        <button type="submit">Sign up</button>
        <p class="know-msg" data-know-msg role="status"></p>
      </form>
      <iframe class="know-frame" name="cb-know-frame" title="" hidden></iframe>
    </div>`;
}

const KNOW_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function submitKnow(form) {
  const msg = form.querySelector("[data-know-msg]");
  const btn = form.querySelector("button");
  const email = String(new FormData(form).get("email") || "").trim();
  const say = (text, state) => {
    if (!msg) return;
    msg.textContent = text;
    msg.dataset.state = state;
  };
  if (!KNOW_EMAIL_RE.test(email)) {
    say("Enter an email address.", "error");
    return;
  }
  const frame = form.parentElement?.querySelector("iframe[name='cb-know-frame']") || document.querySelector("iframe[name='cb-know-frame']");
  if (!frame) {
    say("That email didn't go through. Try again.", "error");
    return;
  }
  const current = form.querySelector("[name=current_url]");
  if (current) current.value = location.href;
  if (btn) btn.disabled = true;
  say("", "");
  let settled = false;
  const finish = (ok) => {
    if (settled) return;
    settled = true;
    if (btn) btn.disabled = false;
    if (ok) {
      say("You're on the list.", "ok");
      knowStoreSet("cb.knowSubscribed", "1");
      knowStoreSet("cb.knowSeen", "1");
      form.reset();
    } else {
      say("That email didn't go through. Try again.", "error");
    }
  };
  const timer = setTimeout(() => finish(false), 15000);
  frame.addEventListener(
    "load",
    () => {
      clearTimeout(timer);
      finish(true);
    },
    { once: true },
  );
  form.submit();
}

const KNOW_WAIT_MS = 1800000;
const KNOW_SEEN_KEY = "cb.knowSeen";
const KNOW_SUB_KEY = "cb.knowSubscribed";
const KNOW_ARRIVAL_KEY = "cb.knowArrival";
let knowVisible = false;
let knowTimer = 0;
let knowArmed = false;
let knowFocused = false;

function knowStoreGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function knowStoreSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private browsing */
  }
}

function knowFinished() {
  return knowStoreGet(KNOW_SEEN_KEY) === "1" || knowStoreGet(KNOW_SUB_KEY) === "1";
}

function knowArrival() {
  try {
    const saved = Number(sessionStorage.getItem(KNOW_ARRIVAL_KEY));
    if (Number.isFinite(saved) && saved > 0) return saved;
    const now = Date.now();
    sessionStorage.setItem(KNOW_ARRIVAL_KEY, String(now));
    return now;
  } catch {
    return Date.now();
  }
}

function knowHolding() {
  return !!(state.checkoutOpen || state.cartOpen);
}

function mountKnow() {
  if (document.getElementById("know-pop")) return;
  const pop = document.createElement("div");
  pop.id = "know-pop";
  pop.hidden = true;
  pop.innerHTML = knowHtml();
  document.body.appendChild(pop);
}

function syncKnow() {
  mountKnow();
  const pop = document.getElementById("know-pop");
  if (!pop) return;
  const show = knowVisible && !knowHolding();
  pop.hidden = !show;
  if (!show) return;
  knowStoreSet(KNOW_SEEN_KEY, "1");
  if (!knowFocused) {
    knowFocused = true;
    pop.querySelector("#know-email")?.focus();
  }
}

function dismissKnow() {
  knowVisible = false;
  knowStoreSet(KNOW_SEEN_KEY, "1");
  const pop = document.getElementById("know-pop");
  if (pop) pop.hidden = true;
}

function openKnow() {
  if (knowFinished()) return;
  knowVisible = true;
  syncKnow();
}

function armKnow() {
  mountKnow();
  if (knowArmed) return;
  knowArmed = true;
  if (knowFinished()) return;
  const wait = Math.max(0, knowArrival() + KNOW_WAIT_MS - Date.now());
  clearTimeout(knowTimer);
  knowTimer = setTimeout(openKnow, wait);
}

function baulDefine() {
  return `<section class="baul-define" aria-label="Baul">
    <div class="baul-define-track" aria-hidden="true">
      <img src="media/baul-salon.jpg?v=129" alt="" width="1800" height="1200" />
      <img src="media/baul-salon.jpg?v=129" alt="" width="1800" height="1200" />
    </div>
    <div class="baul-define-card">
      <div>
        <h2><span lang="bn">বাউল</span> | Baul</h2>
        <p class="baul-pos">noun</p>
        <p class="baul-gloss">One of a class of a syncretic religious sect of hardy, mystic minstrels from rural Bengal.</p>
        <p class="baul-credit">Photograph: Ardour art, Wikimedia Commons, CC BY-SA 4.0.</p>
      </div>
    </div>
  </section>`;
}

function home() {
  const clips = sortedHomeClips(allClips().filter((c) => c.own || isLatinEnglishTitle(c.title)));
  const featured = pickFeaturedClip(clips);
  if (!featured) return `<main class="home base"><p class="empty">No clips yet.</p></main>${patrikaHtml()}`;
  const rest = clips.filter((c) => c !== featured);
  const flat = rest.filter((c) => !c.vertical);
  const tall = rest
    .filter((c) => c.vertical)
    .sort((a, b) => {
      const pic = (c) => (ytIdOf(c) || /^https:\/\//.test(String(c.thumb || "")) ? 1 : 0);
      return pic(b) - pic(a);
    });
  const cannabisBand = flat.filter((c) => isCannabisClip(c));
  const news = newsClips().filter((c) => c !== featured && !c.vertical && isLatinEnglishTitle(c.title));
  const risePool = cannabisBand.length ? cannabisBand : news.length ? news : flat;
  const rise = risePool.slice(0, 5);
  const latest = flat.filter((c) => !rise.includes(c)).slice(0, 8);
  const newsBand = (cannabisBand.length ? cannabisBand : news).slice(0, 8);
  const drops = videoDrops(rest).slice(0, 16);
  const ownFeatured = !!(featured.own || featured.source === "channel");
  return `
    <main class="home base">
      <div class="home-layout">
        <article class="feature${ownFeatured ? " is-own" : ""}">
          <p class="kicker">${ownFeatured ? "Channel Baul · Featured" : "Front page"}</p>
          <div class="feature-player player ${featured.vertical ? "tall" : ""}" data-feature-id="${esc(featured.id)}">
            ${featurePoster(featured)}
          </div>
          <button class="feature-hit" type="button" data-open="${esc(featured.id)}">
            <h1>${slangTitle(featured)}</h1>
          </button>
          <p class="byline">${meta(featured, { views: !isNewsClip(featured) })}</p>
          <div class="chips">${["Channel Baul", "News", "Shorts", "Wild", "Music"]
            .map((c) => `<button type="button" data-chip="${c}">${c}</button>`)
            .join("")}</div>
          ${clipActions(featured)}
        </article>
        <aside class="rise inv">
          <h2>${cannabisBand.length ? tr("culture") : news.length ? tr("world") : tr("rising")}</h2>
          <ol>
            ${rise
              .map(
                (clip, i) => `
              <li>
                <button type="button" data-open="${esc(clip.id)}">
                  <span class="n">${i + 1}</span>
                  ${thumb(clip, "mini")}
                  <span><strong>${slangTitle(clip)}</strong><em>${meta(clip, { views: !news.length && !isNewsClip(clip) })}</em></span>
                </button>
              </li>`,
              )
              .join("")}
          </ol>
          <div class="submit base">
            <h3>Send a clip</h3>
            <p>Phone video, a link from YouTube, TikTok, Instagram, X and more.</p>
            <div class="row">
              <button type="button" class="btn" data-upload="device">Upload</button>
              <button type="button" class="btn ghost" data-upload="link">Paste a link</button>
            </div>
          </div>
        </aside>
      </div>
    </main>
    ${baulDefine()}
    ${
      newsBand.length
        ? `<section class="latest-band inv">
      <div class="latest">
        <div class="strip-head"><h2 class="label">${cannabisBand.length ? tr("hemp") : tr("news")}</h2><button type="button" class="btn ghost" data-chip="${cannabisBand.length ? "Channel Baul" : "News"}">${cannabisBand.length ? tr("channel") : tr("allnews")}</button></div>
        <div class="cards">${newsBand.map((c) => card(c, { views: false })).join("")}</div>
      </div>
    </section>`
        : ""
    }
    ${
      drops.length
        ? `<section class="latest-band stamp-field base">
      ${stampScatterHtml(DROP_STAMP_PHOTOS)}
      <div class="feed-drops">
        <h2 class="label">Drops</h2>
        ${drops.map(dropPost).join("")}
      </div>
    </section>`
        : ""
    }
    <section class="latest-band ${newsBand.length ? "base" : "inv"}">
      <div class="latest">
        <h2 class="label">${tr("latest")}</h2>
        <div class="cards">${(latest.length ? latest : flat.slice(0, 8)).map(card).join("")}</div>
      </div>
    </section>
    ${
      tall.length
        ? `<section class="shorts-strip ${newsBand.length ? "inv" : "base"}">
      <div class="latest">
        <div class="strip-head"><h2 class="label">${tr("shorts")}</h2><button type="button" class="btn" data-go="shorts">${tr("doom")} ↓</button></div>
        <div class="tall-row">
          ${tall
            .slice(0, 8)
            .map(
              (clip) => `
            <button type="button" class="tall" data-go="shorts" data-start="${esc(clip.id)}">
              ${thumb(clip, "vert")}
              <strong>${slangTitle(clip)}</strong>
            </button>`,
            )
            .join("")}
        </div>
      </div>
    </section>`
        : ""
    }
    ${patrikaHtml()}`;
}

function ownChannelClip(clip) {
  return !!(clip && (clip.own || clip.source === "channel"));
}

function ytCard(clip) {
  return `
            <article class="yt">
              <button class="card-hit" type="button" data-open="${esc(clip.id)}">
                ${thumb(clip)}
                <span class="yt-meta">
                  <span class="avatar">${esc(clip.channel.slice(0, 1))}</span>
                  <span>
                    <strong>${slangTitle(clip)}</strong>
                    <em>${esc(clip.channel)}<br />${[
                      state.filter !== "News" && !isNewsClip(clip) ? clip.views : "",
                      clip.age,
                    ]
                      .filter(Boolean)
                      .map(esc)
                      .join(" · ")}</em>
                  </span>
                </span>
              </button>
              ${clipActions(clip)}
            </article>`;
}

function ytBlock(title, clips) {
  if (!clips.length) return "";
  return `<div class="browse-block"><h2 class="label">${esc(title)}</h2><div class="yt-grid">${clips.map(ytCard).join("")}</div></div>`;
}

function browse() {
  const clips = visibleClips();
  const splitBaul = state.filter === "All" || state.filter === "Channel Baul";
  let grid = "";
  if (clips.length && splitBaul) {
    const own = clips.filter(ownChannelClip);
    const other = clips.filter((clip) => !ownChannelClip(clip));
    grid =
      ytBlock("Channel Baul", own.filter((clip) => !clip.vertical)) +
      ytBlock("Channel Baul Shorts", own.filter((clip) => clip.vertical)) +
      (state.filter === "All" ? ytBlock("News and other clips", other) : "");
  } else if (clips.length) {
    grid = `<div class="yt-grid">${clips.map(ytCard).join("")}</div>`;
  }
  return `
    <section class="channel-banner inv">
      <img src="logo-small.jpg" alt="" width="64" height="64" />
      <div>
        <strong>Channel Baul</strong>
        <span>${
          state.channel.length
            ? `${state.channel.length} feed clips${state.feedMeta ? ` · updated ${esc(state.feedMeta)}` : ""}`
            : "Clips and links"
        } · @ChannelBaul420 · Instagram @baul_international</span>
      </div>
      <a class="btn" href="${YT_CHANNEL}" target="_blank" rel="noopener">Subscribe</a>
      <button type="button" class="btn ghost" data-upload="link">Add a video</button>
    </section>
    <main class="browse base">
      <aside class="side inv">
        <p>Library</p>
        ${FILTERS.map(
          (name) =>
            `<button type="button" data-filter="${name}" class="${state.filter === name ? "is-on" : ""}">${name}</button>`,
        ).join("")}
      </aside>
      <section>
        <h1>${state.query.trim() ? `Results for “${esc(state.query.trim())}”` : state.filter === "All" ? "Videos" : esc(state.filter)}</h1>
        ${
          clips.length === 0
            ? `<p class="empty">${
                state.filter === "Mine" ? "Nothing yet. Upload a video or paste a link to add one." : "No clips match that search."
              }</p>`
            : ""
        }
        ${grid}
      </section>
    </main>`;
}

function safeLocalVideo(src, opts) {
  try {
    if (typeof localVideoHtml === "function") return localVideoHtml(src, opts);
  } catch {
    /* fall through */
  }
  return `<video src="${esc(src)}" playsinline ${opts?.sound ? "" : "muted"} ${opts?.autoplay ? "autoplay" : "controls"} data-own></video>`;
}

function featurePoster(clip) {
  return `${thumbImgTag(clip)}<span class="short-play">▶</span>`;
}

function featureLiveHtml(clip) {
  if (clip.src) return safeLocalVideo(clip.src, { autoplay: true, sound: true, controls: true, title: clip.title });
  if (clip.media) return mediaHtml(clip.media, { autoplay: true, sound: true, title: clip.title });
  return featurePoster(clip);
}

function player(clip) {
  if (clip.src || clip.source === "upload") {
    return `<div class="player ${clip.vertical ? "tall" : ""}">${safeLocalVideo(clip.src, {
      autoplay: true,
      loop: !!clip.vertical,
      controls: true,
      title: clip.title,
    })}</div>`;
  }
  if (clip.media) {
    return `<div class="player ${clip.vertical ? "tall" : ""}">${mediaHtml(clip.media, {
      autoplay: true,
      title: clip.title,
    })}</div>`;
  }
  return `
    <button class="stage ${state.playing ? "is-on" : ""}" type="button" data-play>
      ${thumb(clip, "stage")}
      <span class="play-label">${state.playing ? "Playing preview" : "Play preview"}</span>
    </button>
    <div class="scrub" aria-hidden="true"><span></span></div>`;
}

function watch(clip) {
  const next = allClips()
    .filter((item) => item.id !== clip.id)
    .slice(0, 12);
  return `
    <main class="watch base">
      <div>
        ${player(clip)}
        <h1>${escRich(clip.title)}</h1>
        <div class="watch-row">
          <div>
            <strong>${esc(clip.channel)}</strong>
            <span>${[clip.views, clip.age, PLATFORMS[clip.platform]].filter(Boolean).map(esc).join(" · ")}</span>
          </div>
          <div class="row">
            ${clipActions(clip)}
            <button type="button" class="act" data-share="${esc(clip.id)}">⤴ Share</button>
            ${
              clip.media
                ? `<a class="act" href="${esc(clip.media.url)}" target="_blank" rel="noopener">Open on ${esc(PLATFORMS[clip.platform])}</a>`
                : ""
            }
            ${isMine(clip) ? `<button type="button" class="act danger" data-delete="${esc(clip.id)}">Delete</button>` : ""}
          </div>
        </div>
        ${clip.blurb ? `<p class="desc inv">${esc(clip.blurb)}</p>` : ""}
        ${clip.source === "upload" ? `<p class="note">Saved on this device only for now.</p>` : ""}
      </div>
      <aside class="upnext">
        <h2 class="label">Up next</h2>
        ${next
          .map(
            (item) => `
          <button type="button" data-open="${esc(item.id)}">
            ${thumb(item, "row")}
            <span><strong>${escRich(item.title)}</strong><em>${meta(item)}</em></span>
          </button>`,
          )
          .join("")}
      </aside>
    </main>`;
}

/* ---------- shorts ---------- */

/** Shorts caption handle — never show Instagram brand word. */
function shortHandle(clip) {
  if (clip.platform === "instagram" || /instagram/i.test(String(clip.channel || ""))) {
    if (clip.own || clip.source === "channel") return "baul_international";
    const raw = String(clip.channel || "baul_international")
      .replace(/instagram/gi, "")
      .replace(/[·•|_-]+/g, " ")
      .trim();
    return handle(raw || "baul_international");
  }
  if (clip.own || clip.source === "channel") return "ChannelBaul420";
  return handle(clip.channel);
}

function shortTopicPill(clip) {
  // Never surface PLATFORMS.instagram / "Instagram" on Shorts chrome.
  if (clip.platform === "instagram") return clip.own || clip.source === "channel" ? "Channel Baul" : "";
  if (clip.own || clip.source === "channel") return "Channel Baul";
  if (isCannabisClip(clip) || /cannabis|hemp|marijuana|weed|ganja/i.test(String(clip.topic || clip.title || ""))) {
    return String(clip.topic || "Cannabis").replace(/_/g, " ");
  }
  if (/psychedelic/i.test(String(clip.topic || clip.title || ""))) return "Psychedelics";
  if (clip.breaking || String(clip.topic || "") === "legalization") return "Legalization";
  if (clip.article) return "News";
  const plat = PLATFORMS[clip.platform];
  if (plat && !/instagram/i.test(plat)) return "";
  return "";
}

function textChannelLinks() {
  return `<a href="${YT_CHANNEL}" target="_blank" rel="noopener">YouTube @ChannelBaul420</a><a href="${IG_CHANNEL}" target="_blank" rel="noopener">Instagram @baul_international</a>`;
}

function landingChannelLinks() {
  return `<a class="brand-link" href="${YT_CHANNEL}" target="_blank" rel="noopener">${YT_MARK}<span>YouTube @ChannelBaul420</span></a><a class="brand-link" href="${IG_CHANNEL}" target="_blank" rel="noopener">${IG_MARK}<span>Instagram @baul_international</span></a><a class="brand-link" href="${SS_CHANNEL}" target="_blank" rel="noopener">${SS_MARK}<span>Substack @channelbaul</span></a>`;
}

function shortPoster(clip) {
  if (isShortsArticleCard(clip)) {
    const bg = typeof clip.thumb === "string" && clip.thumb.startsWith("https://") ? clip.thumb : "";
    return `<div class="short-article" style="${bg ? `background-image:url('${esc(bg)}')` : ""}">
      ${bg ? "" : thumbImgTag(clip)}
      <div class="short-article-inner">
        <span class="pill">${esc(shortTopicPill(clip) || "News")}</span>
        <h2>${escRich(clip.title)}</h2>
        <p>${esc(clip.channel)}</p>
        <a class="btn" href="${esc(clip.href)}" target="_blank" rel="noopener">Open story</a>
      </div>
    </div>`;
  }
  return thumbImgTag(clip);
}

function shortPlayerHtml(clip, autoplay) {
  if (clip.src) return safeLocalVideo(clip.src, { autoplay, loop: true, title: clip.title });
  if (clip.media && clip.media.platform !== "article") return mediaHtml(clip.media, { autoplay, title: clip.title });
  return "";
}

function shortCard(clip, key) {
  const liked = clipLiked(clip.id);
  const reposted = isReposted("clip", clip.id);
  const comments = commentTotal(clip.id);
  const pill = shortTopicPill(clip);
  const who = shortHandle(clip);
  const avatar =
    clip.source === "channel" || clip.own || clip.platform === "instagram"
      ? `<img src="${LOGO_SRC}" alt="" />`
      : `<span>${esc(String(who || "?").slice(0, 1))}</span>`;
  return `
    <section class="short${isShortsArticleCard(clip) ? " is-article" : ""}" data-short="${esc(clip.id)}" data-key="${key}" data-role="poster">
      <div class="short-frame">
        <div class="short-media">${shortPoster(clip)}</div>
        <div class="short-info">
          <p>${escRich(clip.title)}</p>
          ${pill ? `<span class="pill">${esc(pill)}</span>` : ""}
        </div>
        <div class="rail">
          <button type="button" class="rail-avatar" data-open="${esc(clip.id)}" aria-label="Open clip">${avatar}</button>
          <button type="button" class="${liked ? "is-on" : ""}" data-like-clip="${esc(clip.id)}" aria-pressed="${liked}"><b>♥</b><span data-n>${fmtNum(likeCount(clip))}</span></button>
          <button type="button" data-comments-clip="${esc(clip.id)}"><b>✎</b><span data-c>${comments}</span></button>
          <button type="button" class="${reposted ? "is-on" : ""}" data-repost-clip="${esc(clip.id)}" aria-pressed="${reposted}"><b>↻</b><span data-n>${fmtNum(repostCount(clip))}</span></button>
          <button type="button" data-share="${esc(clip.id)}"><b>⤴</b><span>Share</span></button>
        </div>
      </div>
    </section>`;
}

function shortsLoop(loop) {
  return shortsItems()
    .map((clip, i) => shortCard(clip, `${loop}-${i}`))
    .join("");
}

function shorts() {
  const items = shortsItems();
  if (!items.length) {
    return `<main class="shorts base" data-shorts tabindex="-1" aria-label="Shorts feed"><section class="short" data-role="poster"><div class="short-frame"><div class="short-media">${thumbImgTag({})}</div><div class="short-info"><p>Shorts will show Channel Baul and cannabis news here.</p></div></div></section></main>`;
  }
  let html = "";
  for (let loop = 0; loop < state.shortsLoops; loop++) html += shortsLoop(loop);
  return `<main class="shorts base" data-shorts tabindex="-1" aria-label="Shorts feed">${html}</main>`;
}

let shortsScrollRaf = 0;
let shortsPlayTimer = 0;

function shortSlides(feed) {
  return feed ? feed.querySelectorAll(".short") : [];
}

function shortIndexAt(feed) {
  const slides = shortSlides(feed);
  const box = feed.getBoundingClientRect();
  const mid = box.top + box.height * 0.5;
  let index = 0;
  let best = Infinity;
  for (let i = 0; i < slides.length; i++) {
    const r = slides[i].getBoundingClientRect();
    const d = Math.abs(r.top + r.height * 0.5 - mid);
    if (d < best) {
      best = d;
      index = i;
    }
  }
  return { slides, index };
}

function unloadShort(el) {
  if (!el || el.dataset.role === "poster") return;
  const clip = clipById(el.dataset.short);
  const slot = el.querySelector(".short-media");
  const video = slot?.querySelector("video");
  if (video) {
    try {
      video.pause();
    } catch {
      /* already gone */
    }
  }
  el.dataset.role = "poster";
  el.classList.remove("is-live", "is-buffering");
  if (clip && slot) slot.innerHTML = shortPoster(clip);
}

function mountShort(el, role) {
  if (!el || el.dataset.role === role) return;
  const clip = clipById(el.dataset.short);
  const slot = el.querySelector(".short-media");
  if (!clip || !slot || isShortsArticleCard(clip)) {
    if (el) el.dataset.role = "poster";
    return;
  }
  if (role === "play" && el.dataset.role === "preload") {
    const video = slot.querySelector("video");
    if (video) {
      el.dataset.role = "play";
      el.classList.add("is-live", "is-buffering");
      video.muted = true;
      const done = () => el.classList.remove("is-buffering");
      video.addEventListener("loadeddata", done, { once: true });
      video.addEventListener("canplay", done, { once: true });
      const pending = video.play();
      if (pending && typeof pending.then === "function") pending.then(done).catch(() => {});
      return;
    }
  }
  const autoplay = role === "play";
  const media = shortPlayerHtml(clip, autoplay);
  el.dataset.role = media ? role : "poster";
  el.classList.toggle("is-live", !!media && autoplay);
  el.classList.toggle("is-buffering", !!media && autoplay);
  const spin = autoplay && media ? `<span class="short-spin" aria-hidden="true"></span>` : "";
  slot.innerHTML = `${shortPoster(clip)}${spin}${media}`;
  const node = slot.querySelector("video, iframe");
  if (!node) return;
  const done = () => el.classList.remove("is-buffering");
  node.addEventListener("loadeddata", done, { once: true });
  node.addEventListener("canplay", done, { once: true });
  node.addEventListener("load", done, { once: true });
  if (node.tagName === "VIDEO" && autoplay) {
    node.muted = true;
    const pending = node.play();
    if (pending && typeof pending.then === "function") pending.then(done).catch(() => {});
  }
}

function releaseDriftingEmbeds(feed) {
  const { slides, index } = shortIndexAt(feed);
  const active = slides[index];
  const top = active ? active.getBoundingClientRect().top - feed.getBoundingClientRect().top : 0;
  const drifting = Math.abs(top) > 12;
  for (let i = 0; i < slides.length; i++) {
    const keep = !drifting && (i === index || i === index + 1);
    if (!keep) unloadShort(slides[i]);
  }
  if (active && index >= slides.length - 3) maybeExtendShorts(active);
}

function scheduleShortsPlay(feed) {
  clearTimeout(shortsPlayTimer);
  shortsPlayTimer = setTimeout(() => {
    if (!feed.isConnected) return;
    const { slides, index } = shortIndexAt(feed);
    for (let i = 0; i < slides.length; i++) {
      if (i === index) mountShort(slides[i], "play");
      else if (i === index + 1) mountShort(slides[i], "preload");
      else unloadShort(slides[i]);
    }
  }, 180);
}

function onShortsScroll(event) {
  const feed = event.currentTarget;
  if (shortsScrollRaf) return;
  shortsScrollRaf = requestAnimationFrame(() => {
    shortsScrollRaf = 0;
    releaseDriftingEmbeds(feed);
    scheduleShortsPlay(feed);
  });
}

function wireShorts() {
  const feed = app.querySelector("[data-shorts]");
  if (!feed) return;
  feed.addEventListener("scroll", onShortsScroll, { passive: true });
  if (state.startShort) {
    const target = feed.querySelector(`[data-short="${CSS.escape(state.startShort)}"]`);
    state.startShort = null;
    if (target) feed.scrollTop = target.offsetTop;
  }
  scheduleShortsPlay(feed);
}

let featuredObserver;
let featureUnlockBound = false;

function unmuteFeature(slot, video) {
  if (!video) return;
  video.muted = false;
  video.volume = 1;
  const pending = video.play();
  if (pending && typeof pending.then === "function") {
    pending
      .then(() => slot.querySelector("[data-feature-sound]")?.remove())
      .catch(() => {});
  } else {
    slot.querySelector("[data-feature-sound]")?.remove();
  }
}

function bindFeatureUnlock() {
  if (featureUnlockBound) return;
  featureUnlockBound = true;
  const unlock = () => {
    const slot = document.querySelector("[data-feature-id]");
    const video = slot && slot.querySelector("video");
    if (video) unmuteFeature(slot, video);
  };
  window.addEventListener("pointerdown", unlock, { once: true });
  window.addEventListener("keydown", unlock, { once: true });
}

function playFeatureWithSound(slot, video) {
  video.muted = false;
  video.volume = 1;
  bindFeatureUnlock();
  const blocked = () => {
    video.muted = true;
    const again = video.play();
    if (again && typeof again.catch === "function") again.catch(() => {});
    if (!slot.querySelector("[data-feature-sound]")) {
      slot.insertAdjacentHTML(
        "beforeend",
        `<button type="button" class="feature-sound" data-feature-sound>Tap for sound</button>`,
      );
    }
  };
  const pending = video.play();
  if (pending && typeof pending.then === "function") {
    pending
      .then(() => {
        if (!video.muted) slot.querySelector("[data-feature-sound]")?.remove();
      })
      .catch(blocked);
  }
}

function unmuteEmbed(frame) {
  const send = () => {
    try {
      frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: "unMute", args: [] }), "*");
      frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: "setVolume", args: [100] }), "*");
    } catch {
      /* embed may block the message */
    }
  };
  frame.addEventListener("load", send, { once: true });
  setTimeout(send, 600);
}

function wireFeaturedAutoplay() {
  featuredObserver?.disconnect();
  featuredObserver = null;
  const slot = app.querySelector("[data-feature-id]");
  if (!slot) return;
  const clip = clipById(slot.dataset.featureId);
  if (!clip) return;
  featuredObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const on = e.isIntersecting && e.intersectionRatio >= 0.45;
        const live = slot.classList.contains("is-live");
        if (on === live) return;
        slot.classList.toggle("is-live", on);
        if (!on) {
          slot.querySelectorAll("iframe, video").forEach((node) => node.remove());
          if (!slot.querySelector("img")) slot.innerHTML = featurePoster(clip);
          return;
        }
        if (!slot.querySelector("img")) slot.innerHTML = featurePoster(clip);
        if (!slot.querySelector("iframe, video")) {
          slot.insertAdjacentHTML("beforeend", featureLiveHtml(clip));
          const frame = slot.querySelector("iframe");
          if (frame) {
            frame.style.opacity = "0";
            frame.addEventListener(
              "load",
              () => {
                frame.style.opacity = "1";
              },
              { once: true },
            );
          }
        }
        const v = slot.querySelector("video");
        if (v) playFeatureWithSound(slot, v);
        const frame = slot.querySelector("iframe");
        if (frame) unmuteEmbed(frame);
      });
    },
    { threshold: [0, 0.45, 1] },
  );
  featuredObserver.observe(slot);
}

function maybeExtendShorts(el) {
  const feed = el.parentElement;
  if (!feed) return;
  const all = feed.querySelectorAll(".short");
  const index = Array.prototype.indexOf.call(all, el);
  if (index < all.length - 3 || state.shortsLoops >= 40) return;
  feed.insertAdjacentHTML("beforeend", shortsLoop(state.shortsLoops));
  state.shortsLoops += 1;
}

function stepShorts(dir) {
  const feed = app.querySelector("[data-shorts]");
  if (feed) feed.scrollBy({ top: dir * feed.clientHeight, behavior: "auto" });
}

/* ---------- wall ---------- */

function miniCard(ref) {
  if (ref.type === "post") {
    const original = state.posts.find((p) => p.id === ref.id);
    return `<button type="button" class="mini-card quote" data-jump="${esc(ref.id)}">
        <span><strong>@${esc(handle(ref.author))}</strong><em>${esc(original ? original.text : ref.text)}</em></span>
      </button>`;
  }
  const clip = clipById(ref.id);
  const shown = clip || {
    title: ref.title,
    channel: ref.channel,
    thumb: (ref.thumb || "").startsWith("https://") ? ref.thumb : "",
    category: ref.platformName || "Clip",
    platform: "sample",
    source: "sample",
    length: ref.length || "",
  };
  return `<button type="button" class="mini-card" data-open="${esc(ref.id)}">
      ${thumb(shown, "mini")}
      <span><strong>${esc(shown.title)}</strong><em>@${esc(handle(shown.channel))}${clip ? "" : " · no longer available"}</em></span>
    </button>`;
}

function postHtml(post) {
  const reposted = isReposted("post", post.id);
  const count = (post.reposts || 0) + (reposted ? 1 : 0);
  const origin = post.repostOf;
  let head = "";
  if (post.kind === "repost") {
    const who = origin.type === "post" ? origin.author : origin.channel;
    head = `<p class="repost-head">↻ You reposted @${esc(handle(who))}</p>`;
  } else if (post.kind === "upload") {
    head = `<p class="repost-head">▲ You shared a clip</p>`;
  }
  return `
    <article class="post inv" id="post-${esc(post.id)}">
      ${head}
      <header>
        <button type="button" class="who" data-friend="${esc(post.author)}">${wallAvatar(post.author)}${wallName(post.author)}</button>
        <em>${esc(ago(post.time))}</em>
      </header>
      ${post.text ? `<p>${esc(post.text)}</p>` : ""}
      ${origin ? miniCard(origin) : ""}
      <footer>
        <button type="button" data-like="${esc(post.id)}" class="${post.liked ? "is-on" : ""}">♥ Like · ${post.likes}</button>
        <button type="button" data-comment="${esc(post.id)}">✎ Comment · ${post.comments.length}</button>
        ${
          post.kind === "repost"
            ? `<button type="button" data-undo-repost="${esc(post.id)}">↻ Undo repost</button>`
            : `<button type="button" data-repost-post="${esc(post.id)}" class="${reposted ? "is-on" : ""}">↻ Repost · ${count}</button>`
        }
      </footer>
      ${
        post.comments.length
          ? `<ul class="comments">${post.comments
              .map((c) => `<li><button type="button" data-friend="${esc(c.author)}">${baulKind(c.author) ? wallName(c.author) : `<strong>${esc(c.author)}</strong>`}</button> ${esc(c.text)}</li>`)
              .join("")}</ul>`
          : ""
      }
      ${
        state.commentFor === post.id
          ? `<form class="commentbox" data-add-comment="${esc(post.id)}">
              <input name="comment" placeholder="Write a comment…" aria-label="Comment" maxlength="500" />
              <button type="submit" class="btn">Post</button>
            </form>`
          : ""
      }
    </article>`;
}

const VERIFIED = `<i class="vcheck" aria-label="Verified"></i>`;

function baulKind(name) {
  const n = String(name || "").toLowerCase().replace(/[^a-z]/g, "");
  if (n === "baulclips" || n === "bailclips") return "clips";
  if (n === "channelbaul" || n === "channelbail") return "channel";
  return "";
}

function wallAvatar(name) {
  if (!baulKind(name)) return `<span class="avatar">${esc(String(name || "?").slice(0, 1))}</span>`;
  return `<span class="avatar is-verified"><img src="logo-small.jpg" alt="" />${VERIFIED}</span>`;
}

function wallName(name) {
  return `<strong>${esc(name)}${baulKind(name) ? VERIFIED : ""}</strong>`;
}

function currentNation() {
  return typeof nationByIso === "function" ? nationByIso(state.nation) : { iso: "US", country: "United States", lang: "en", language: "English" };
}

function langsFor(iso) {
  return typeof nationLangs === "function" ? nationLangs(iso) : [{ code: "en", name: "English" }];
}

function applyLang() {
  const langs = langsFor(state.nation);
  if (!langs.some((l) => l.code === state.lang)) state.lang = langs[0].code;
  if (typeof setSiteLang === "function") setSiteLang(state.lang);
  else document.documentElement.lang = state.lang || "en";
}

function chooseNationLang(iso, code) {
  state.nation = iso;
  state.lang = code;
  state.langOpen = false;
  state.langFocus = "";
  state.langQuery = "";
  store.set("cb.nation", iso);
  store.set("cb.lang", code);
  applyLang();
  ensureTickerTranslations().finally(() => render());
}

function langButton() {
  const n = currentNation();
  return `<div class="lang">
    <button type="button" class="flag-btn" data-lang-toggle aria-expanded="${state.langOpen}" aria-label="${esc(n.country)}">
      <img src="${flagSrc(n.iso, 80)}" alt="" width="40" height="28" />
    </button>
    ${state.langOpen ? `<div class="lang-panel" data-lang-panel><input data-lang-q value="${esc(state.langQuery)}" placeholder="${esc(tr("langPh"))}" aria-label="${esc(tr("langPh"))}" /><ul data-lang-list>${nationListHtml()}</ul></div>` : ""}
  </div>`;
}

function nationListHtml() {
  const q = String(state.langQuery || "").trim().toLowerCase();
  const rows = (typeof NATIONS !== "undefined" ? NATIONS : []).filter(
    (n) => !q || n.country.toLowerCase().includes(q) || n.language.toLowerCase().includes(q) || langsFor(n.iso).some((l) => l.name.toLowerCase().includes(q)),
  );
  return rows
    .map((n) => {
      const langs = langsFor(n.iso);
      const flag = `<img src="${flagSrc(n.iso, 40)}" alt="" width="28" height="20" />`;
      if (langs.length < 2) {
        const on = state.nation === n.iso ? "is-on" : "";
        return `<li><button type="button" class="${on}" data-nation="${esc(n.iso)}" data-set-lang="${esc(langs[0].code)}">${flag}<span><b>${esc(n.country)}</b><small>${esc(langs[0].name)}</small></span></button></li>`;
      }
      const open = state.langFocus === n.iso;
      const choices = langs
        .map(
          (l) =>
            `<button type="button" data-nation="${esc(n.iso)}" data-set-lang="${esc(l.code)}" class="${state.nation === n.iso && state.lang === l.code ? "is-on" : ""}">${esc(l.name)}</button>`,
        )
        .join("");
      return `<li class="nation-multi${open ? " is-open" : ""}"><button type="button" data-expand-nation="${esc(n.iso)}">${flag}<span><b>${esc(n.country)}</b><small>${langs.map((l) => esc(l.name)).join(" · ")}</small></span></button>${open ? `<div class="lang-choices">${choices}</div>` : ""}</li>`;
    })
    .join("");
}

function collectPeople() {
  const map = new Map();
  const add = (raw) => {
    const name = String(raw.author || "").trim();
    if (!name || /^you$/i.test(name)) return;
    const key = name.toLowerCase();
    if (!map.has(key)) map.set(key, { name, handle: raw.handle || "", city: raw.city || "", country: raw.country || "", nationality: raw.nationality || "", comments: [] });
    const row = map.get(key);
    if (raw.handle && !row.handle) row.handle = raw.handle;
    if (raw.city && !row.city) row.city = raw.city;
    if (raw.country && !row.country) row.country = raw.country;
    if (raw.nationality && !row.nationality) row.nationality = raw.nationality;
    const text = String(raw.text || "").trim();
    if (text && !row.comments.some((c) => c.text === text)) row.comments.push({ text, clipId: raw.clipId || "" });
  };
  const walk = (id, c) => {
    add({ ...c, clipId: id });
    (c.replies || []).forEach((r) => add({ ...r, clipId: id }));
  };
  const saved = state.clipComments;
  if (saved && typeof saved === "object" && Object.keys(saved).length) {
    Object.entries(saved).forEach(([id, list]) => (list || []).forEach((c) => walk(id, c)));
  } else {
    Object.entries(state.engagement?.clips || {}).forEach(([id, pack]) => (pack.comments || []).forEach((c) => walk(id, c)));
  }
  state.posts.forEach((p) => {
    add({ author: p.author, text: p.text });
    (p.comments || []).forEach((c) => add({ author: c.author, text: c.text }));
  });
  FRIENDS.forEach((name) => add({ author: name }));
  return [...map.values()].sort((a, b) => b.comments.length - a.comments.length || a.name.localeCompare(b.name));
}

function wallFriends() {
  const people = collectPeople();
  const pin = (kind, label) => people.find((p) => baulKind(p.name) === kind) || { name: label, handle: "", city: "", country: "", nationality: "", comments: [] };
  return [pin("channel", "Channel Baul"), pin("clips", "Baul Clips"), ...people.filter((p) => !baulKind(p.name))];
}

function personalityOf(person) {
  const texts = person.comments.map((c) => c.text).filter(Boolean);
  const first = person.name.split(/\s+/)[0];
  if (!texts.length) return `${first} ${tr("quiet")}`;
  const blob = texts.join(" ");
  const place = [person.city, person.country].filter(Boolean).join(", ");
  const where = place ? `${first} · ${place}${person.nationality ? " · " + person.nationality : ""}.` : `${first}.`;
  const traits = [];
  if (/clip|footage|news|cable|timeline|caption/i.test(blob)) traits.push("trusts the clip more than the package");
  if (/weed|ganja|ghanja|hemp|cannabis|marijuana|legaliz/i.test(blob)) traits.push("talks hemp and legalization like neighborhood news");
  if (/diaspora|home|bangla|desi|second-gen/i.test(blob)) traits.push("keeps the line between here and home");
  if (/same here|keep posting|need this/i.test(blob)) traits.push("shows up to back the next person");
  if (/speaker|corner|freestyle|mic|beat/i.test(blob)) traits.push("sounds like they were in the room");
  if (!traits.length) traits.push("stays on what they just watched");
  const quote = texts[0].length > 180 ? `${texts[0].slice(0, 177)}…` : texts[0];
  return `${where} ${first} ${traits.slice(0, 2).join(" and ")}. “${quote}”`;
}

function friendFace(person) {
  if (baulKind(person.name)) return wallAvatar(person.name);
  return `<span class="face">${esc(person.name.slice(0, 1))}</span>`;
}

function friendPage(person) {
  const place = [person.city, person.country, person.nationality].filter(Boolean).join(" · ");
  return `<article class="friend-page inv">
    <button type="button" class="btn ghost" data-wall-back>${tr("back")}</button>
    <header class="friend-head">${wallAvatar(person.name)}<div><h1>${wallName(person.name)}</h1>${place ? `<p>${esc(place)}</p>` : ""}${person.handle ? `<p>@${esc(String(person.handle).replace(/^@/, ""))}</p>` : ""}</div></header>
    <h2>${tr("personality")}</h2>
    <p class="personality">${esc(personalityOf(person))}</p>
    <h2>${tr("said")}</h2>
    ${
      person.comments.length
        ? `<ul class="comments">${person.comments
            .map((c) => `<li>${c.clipId ? `<button type="button" data-open="${esc(c.clipId)}">` : "<span>"}${esc(c.text)}${c.clipId ? "</button>" : "</span>"}</li>`)
            .join("")}</ul>`
        : ""
    }
  </article>`;
}

function wall() {
  const people = wallFriends();
  const open = people.find((p) => p.name.toLowerCase() === String(state.friend || "").toLowerCase());
  return `
    <main class="wall base">
      <div class="wall-head inv"><span class="avatar is-verified head-mark"><img src="logo-small.jpg" alt="" />${VERIFIED}</span><strong>channelbaul</strong>${VERIFIED}<span>${tr("wall")}</span></div>
      <div class="cols">
        <aside class="profile inv">
          <div class="pic-wrap"><img class="pic" src="logo.jpg" alt="Channel Baul logo" />${VERIFIED}</div>
          <h1>Channelbaul${VERIFIED}</h1>
          <p class="byline">channelbaul.com — clips, statuses, and whoever is around tonight.</p>
          <dl>
            <div><dt>${tr("network")}</dt><dd>channelbaul.com</dd></div>
            <div><dt>${tr("posts")}</dt><dd>${state.posts.length}</dd></div>
            <div><dt>${tr("reposts")}</dt><dd>${state.posts.filter((p) => p.kind === "repost").length}</dd></div>
          </dl>
          <a class="btn" href="${YT_CHANNEL}" target="_blank" rel="noopener">${tr("yt")}</a>
          <h2>${tr("friends")}</h2>
          <ul>
            ${people.map((p) => `<li><button type="button" data-friend="${esc(p.name)}">${friendFace(p)}${baulKind(p.name) ? wallName(p.name) : esc(p.name)}</button></li>`).join("")}
          </ul>
        </aside>
        <section>
          ${
            open
              ? friendPage(open)
              : `<form class="publisher" data-post>
            <label for="status">${tr("mind")}</label>
            <textarea id="status" name="status" rows="3" maxlength="1000" placeholder="${esc(tr("write"))}"></textarea>
            <div><span>${tr("saved")}</span><span class="row"><button type="button" class="btn ghost" data-upload="link">+ ${tr("vlink")}</button><button type="submit" class="btn">${tr("share")}</button></span></div>
          </form>
          ${state.posts.map(postHtml).join("")}`
          }
        </section>
        <aside class="online">
          <h2>${tr("online")}</h2>
          <ul>
            ${people.slice(0, 6).map((p) => `<li><i class="dot"></i><button type="button" data-friend="${esc(p.name)}">${esc(p.name)}</button></li>`).join("")}
          </ul>
        </aside>
      </div>
    </main>`;
}

/* ---------- overlays ---------- */

function renderOverlay() {
  const o = state.overlay;
  if (!o) {
    overlayRoot.innerHTML = "";
    document.body.classList.remove("has-overlay");
    return;
  }
  document.body.classList.add("has-overlay");
  let inner = "";
  if (o.type === "repost") inner = repostSheet(o.target);
  if (o.type === "upload") inner = uploadPanel(o.tab);
  if (o.type === "comments") inner = commentsSheet(o.clipId);
  overlayRoot.innerHTML = `<div class="overlay" data-backdrop>${inner}</div>`;
  const focus = overlayRoot.querySelector("[data-autofocus]");
  if (focus) focus.focus();
}

function repostSheet(target) {
  const preview =
    target.type === "clip"
      ? miniCard({ type: "clip", id: target.id })
      : miniCard({ type: "post", id: target.id, ...(state.posts.find((p) => p.id === target.id) || {}) });
  return `
    <form class="sheet base" data-repost-confirm role="dialog" aria-modal="true" aria-label="Repost">
      <header><h2>↻ Repost to your Wall</h2><button type="button" class="x" data-close aria-label="Close">✕</button></header>
      ${preview}
      <input name="caption" maxlength="300" placeholder="Add a caption (optional)" aria-label="Caption" data-autofocus />
      <div class="row end"><button type="button" class="btn ghost" data-close>Cancel</button><button type="submit" class="btn">Repost</button></div>
    </form>`;
}

function commentsNote() {
  if (!state.community) return `<p class="muted">Loading comments…</p>`;
  if (state.community.shared) return "";
  return `<p class="muted">Only on this device. Other people cannot see these.</p>`;
}

function commentsSheet(clipId) {
  const clip = clipById(clipId);
  const list = commentsFor(clipId);
  const total = commentTotal(clipId);
  const body = state.community ? renderCommentThread(list) : `<li class="muted">Loading comments…</li>`;
  return `
    <form class="sheet base" data-clip-comment="${esc(clipId)}" role="dialog" aria-modal="true" aria-label="Comments">
      <header><h2>Comments · ${total}</h2><button type="button" class="x" data-close aria-label="Close">✕</button></header>
      <p class="muted">${esc(clip ? clip.title : "")}</p>
      ${commentsNote()}
      <ul class="comments">${body}</ul>
      <div class="row"><input name="name" maxlength="40" placeholder="Name (optional)" aria-label="Name" autocomplete="nickname" /></div>
      <div class="row"><input name="comment" maxlength="500" placeholder="Write a comment…" aria-label="Comment" data-autofocus /><button type="submit" class="btn">Post</button></div>
    </form>`;
}

function uploadPanel(tab) {
  return `
    <section class="panel base" role="dialog" aria-modal="true" aria-label="Upload">
      <header><h2>Upload</h2><button type="button" class="x" data-close aria-label="Close">✕</button></header>
      <div class="tabs" role="tablist">
        <button type="button" role="tab" data-tab="device" class="${tab === "device" ? "is-on" : ""}" aria-selected="${tab === "device"}">From your device</button>
        <button type="button" role="tab" data-tab="link" class="${tab === "link" ? "is-on" : ""}" aria-selected="${tab === "link"}">From a link</button>
      </div>
      ${tab === "device" ? deviceForm() : linkForm()}
    </section>`;
}

function deviceForm() {
  const d = state.deviceDraft || {};
  const big = d.file && d.file.size > MAX_UPLOAD;
  return `
    <form class="upload-form" data-upload-device>
      <label class="drop ${d.file ? "has-file" : ""}" data-drop>
        <input type="file" name="file" accept="video/*" data-file />
        ${
          d.file
            ? `<video src="${esc(d.url)}" controls playsinline preload="metadata"></video>
               <span>${esc(d.file.name)} · ${fmtSize(d.file.size)} — tap to pick another</span>`
            : `<strong>Drop a video here</strong><span>or tap to choose one from your phone or computer</span>`
        }
      </label>
      ${big ? `<p class="warn">That file is over 200 MB. It may fail to save or slow this browser down.</p>` : ""}
      <label>Title<input name="title" maxlength="140" value="${esc(d.title || "")}" data-draft="title" placeholder="What happened?" /></label>
      <label>Caption<textarea name="caption" rows="2" maxlength="500" data-draft="caption" placeholder="Optional">${esc(d.caption || "")}</textarea></label>
      <label class="check"><input type="checkbox" name="wall" ${d.toWall === false ? "" : "checked"} data-draft="toWall" /> Also post it to my Wall</label>
      <p class="note">Saved on this device only for now. Other people can’t see device uploads yet.</p>
      <div class="row end"><button type="submit" class="btn" ${d.file ? "" : "disabled"}>Save upload</button></div>
    </form>`;
}

function linkForm() {
  const d = state.linkDraft || {};
  return `
    <form class="upload-form" data-add-link>
      <label>Video link<input name="url" type="url" inputmode="url" value="${esc(d.url || "")}" data-link-url placeholder="https://youtu.be/… or a TikTok, Instagram, X, Vimeo link" data-autofocus /></label>
      <div class="link-preview" data-link-preview>${linkPreview()}</div>
      <label>Title<input name="title" maxlength="140" value="${esc(d.title || "")}" data-draft-link="title" placeholder="Filled in automatically when possible" /></label>
      <label>Caption<textarea name="caption" rows="2" maxlength="500" data-draft-link="caption" placeholder="Optional">${esc(d.caption || "")}</textarea></label>
      <label class="check"><input type="checkbox" name="wall" ${d.toWall === false ? "" : "checked"} data-draft-link="toWall" /> Also post it to my Wall</label>
      <p class="note">Works with YouTube, Shorts, Vimeo, TikTok, Instagram, X, Twitch, Streamable, Dailymotion, Facebook and .mp4/.webm links. The video plays from its own site; the link is saved on this device.</p>
      <div class="row end"><button type="submit" class="btn">Add video</button></div>
    </form>`;
}

function linkPreview() {
  const d = state.linkDraft;
  if (!d || !d.url) return `<p class="muted">Paste a link to preview it.</p>`;
  if (!d.media) return `<p class="warn">That link isn’t supported yet. Try a YouTube, Vimeo, TikTok, Instagram, X, Twitch, Streamable, Dailymotion or Facebook video link.</p>`;
  return `
    <span class="pill">${esc(PLATFORMS[d.media.platform])}${d.media.vertical ? " · Short" : ""}</span>
    ${d.loading ? `<span class="muted">Looking up title…</span>` : d.title ? `<strong>${esc(d.title)}</strong>` : ""}
    <div class="player ${d.media.vertical ? "tall" : ""}">${mediaHtml(d.media, { title: "Preview" })}</div>`;
}

let toastTimer;
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
}

/* ---------- actions ---------- */

function go(section) {
  state.section = section;
  state.hempPage = "";
  state.activeId = null;
  state.playing = false;
  state.friend = null;
  state.langOpen = false;
  render();
  app.scrollTop = 0;
}

function openClip(id) {
  const clip = clipById(id);
  if (!clip) return toast("That clip isn’t available anymore.");
  if (clip.article && clip.href) {
    window.open(clip.href, "_blank", "noopener");
    return;
  }
  state.section = "videos";
  state.activeId = id;
  state.playing = false;
  render();
  app.scrollTop = 0;
}

function syncClipButtons(id) {
  const clip = clipById(id);
  if (!clip) return;
  const sel = CSS.escape(id);
  const liked = clipLiked(id);
  const reposted = isReposted("clip", id);
  document.querySelectorAll(`[data-like-clip="${sel}"]`).forEach((b) => {
    b.classList.toggle("is-on", liked);
    b.setAttribute("aria-pressed", String(liked));
    b.querySelector("[data-n]").textContent = fmtNum(likeCount(clip));
  });
  document.querySelectorAll(`[data-repost-clip="${sel}"]`).forEach((b) => {
    b.classList.toggle("is-on", reposted);
    b.setAttribute("aria-pressed", String(reposted));
    b.querySelector("[data-n]").textContent = fmtNum(repostCount(clip));
  });
  document.querySelectorAll(`[data-comments-clip="${sel}"] [data-c]`).forEach((s) => {
    s.textContent = commentTotal(id);
  });
}

function refreshAfterPostsChange(clipId) {
  persist();
  if (state.section === "wall") render();
  else if (clipId) syncClipButtons(clipId);
}

function addRepost(target, caption = "") {
  let repostOf;
  if (target.type === "clip") {
    const clip = clipById(target.id);
    if (!clip) return;
    repostOf = {
      type: "clip",
      id: clip.id,
      title: clip.title,
      channel: clip.channel,
      thumb: clip.thumb || "",
      platformName: clip.source === "sample" ? clip.category : PLATFORMS[clip.platform],
      length: clip.length || "",
    };
  } else {
    const post = state.posts.find((p) => p.id === target.id);
    if (!post) return;
    repostOf = { type: "post", id: post.id, author: post.author, text: post.text };
  }
  state.posts.unshift({
    id: uid("rp"),
    kind: "repost",
    author: "You",
    time: Date.now(),
    text: caption.trim(),
    likes: 0,
    liked: false,
    reposts: 0,
    comments: [],
    repostOf,
  });
}

function removeRepost(type, id) {
  state.posts = state.posts.filter((p) => !(p.kind === "repost" && p.repostOf?.type === type && p.repostOf.id === id));
}

function toggleRepost(type, id) {
  if (isReposted(type, id)) {
    removeRepost(type, id);
    refreshAfterPostsChange(type === "clip" ? id : null);
    toast("Repost removed");
  } else {
    state.overlay = { type: "repost", target: { type, id } };
    renderOverlay();
  }
}

async function copyLink(id) {
  const url = `${location.origin === "null" ? "https://channelbaul.com" : location.origin}${location.pathname}#v=${encodeURIComponent(id)}`;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = url;
    document.body.append(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  toast("Link copied");
}

async function deleteClip(id) {
  const clip = clipById(id);
  if (!clip || !isMine(clip)) return;
  if (!confirm(`Delete “${clip.title}” from this device?`)) return;
  if (clip.source === "upload") {
    try {
      await uploadsDb.remove(id);
    } catch {
      /* already gone */
    }
    URL.revokeObjectURL(clip.src);
    state.uploads = state.uploads.filter((u) => u.id !== id);
  } else {
    state.links = state.links.filter((l) => l.id !== id);
  }
  delete state.likes[id];
  persist();
  state.activeId = null;
  render();
  toast("Deleted");
}

function openUpload(tab) {
  state.overlay = { type: "upload", tab };
  renderOverlay();
}

window.CBWallUpload = (file, title, caption) => {
  if (!file || !String(file.type || "").startsWith("video/")) return false;
  if (state.deviceDraft?.url) URL.revokeObjectURL(state.deviceDraft.url);
  state.deviceDraft = { file, url: URL.createObjectURL(file), title: title || "My hemp story", caption: caption || "" };
  openUpload("device");
  return true;
};

function closeOverlay() {
  if (state.overlay?.type === "upload" && state.deviceDraft?.url && !state.deviceDraft.saved) {
    URL.revokeObjectURL(state.deviceDraft.url);
    state.deviceDraft = null;
  }
  state.overlay = null;
  renderOverlay();
}

function pickFile(file) {
  if (!file) return;
  if (!file.type.startsWith("video/")) return toast("Pick a video file");
  if (state.deviceDraft?.url) URL.revokeObjectURL(state.deviceDraft.url);
  const prev = state.deviceDraft || {};
  state.deviceDraft = {
    ...prev,
    file,
    url: URL.createObjectURL(file),
    title: prev.title || file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
  };
  renderOverlay();
}

function videoMeta(url) {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    const done = (m) => {
      clearTimeout(timer);
      resolve(m);
    };
    const timer = setTimeout(() => done({ w: 0, h: 0, duration: 0 }), 8000);
    v.preload = "metadata";
    v.muted = true;
    v.onloadedmetadata = () => done({ w: v.videoWidth, h: v.videoHeight, duration: v.duration });
    v.onerror = () => done({ w: 0, h: 0, duration: 0 });
    v.src = url;
  });
}

async function saveDeviceUpload() {
  const d = state.deviceDraft;
  if (!d?.file) return toast("Pick a video first");
  const info = await videoMeta(d.url);
  const record = {
    id: uid("up"),
    title: (d.title || "My upload").trim().slice(0, 140),
    caption: (d.caption || "").trim().slice(0, 500),
    blob: d.file,
    type: d.file.type,
    size: d.file.size,
    vertical: info.h > info.w && info.w > 0,
    duration: info.duration,
    addedAt: Date.now(),
  };
  let saved = true;
  try {
    await uploadsDb.put(record);
  } catch {
    saved = false;
  }
  d.saved = true;
  state.uploads.unshift(uploadClip(record, d.url));
  if (d.toWall !== false) addSharePost(record.id, record.caption);
  state.deviceDraft = null;
  state.overlay = null;
  state.filter = "All";
  persist();
  renderOverlay();
  openClip(record.id);
  toast(saved ? "Saved on this device" : "Couldn’t save to this browser — it will disappear on refresh");
}

function addSharePost(clipId, text) {
  const clip = clipById(clipId);
  if (!clip) return;
  state.posts.unshift({
    id: uid("sp"),
    kind: "upload",
    author: "You",
    time: Date.now(),
    text: text || "",
    likes: 0,
    liked: false,
    reposts: 0,
    comments: [],
    repostOf: {
      type: "clip",
      id: clip.id,
      title: clip.title,
      channel: clip.channel,
      thumb: clip.thumb || "",
      platformName: PLATFORMS[clip.platform],
      length: clip.length || "",
    },
  });
}

let metaTimer;
function onLinkInput(value) {
  const media = parseVideoUrl(value);
  const prev = state.linkDraft || {};
  const sameMedia = prev.media && media && prev.media.platform === media.platform && prev.media.id === media.id;
  state.linkDraft = {
    ...prev,
    url: value,
    media,
    title: sameMedia ? prev.title : prev.titleTouched ? prev.title : "",
    author: sameMedia ? prev.author : "",
    thumb: sameMedia ? prev.thumb : "",
    loading: !!media && !sameMedia,
  };
  updateLinkPreview();
  clearTimeout(metaTimer);
  if (!media || sameMedia) return;
  metaTimer = setTimeout(async () => {
    const info = await fetchVideoMeta(media);
    const d = state.linkDraft;
    if (!d || d.media !== media) return;
    d.loading = false;
    if (info) {
      if (!d.titleTouched) d.title = info.title;
      d.author = info.author;
      d.thumb = info.thumb;
      const titleInput = overlayRoot.querySelector('[data-draft-link="title"]');
      if (titleInput && !d.titleTouched) titleInput.value = d.title;
    }
    updateLinkPreview();
  }, 350);
}

function updateLinkPreview() {
  const box = overlayRoot.querySelector("[data-link-preview]");
  if (box) box.innerHTML = linkPreview();
}

function saveLink() {
  const d = state.linkDraft;
  if (!d?.media) return toast("Paste a supported video link first");
  const link = {
    id: uid("ln"),
    url: d.media.url,
    title: (d.title || "").trim().slice(0, 140),
    author: (d.author || "").slice(0, 80),
    thumb: d.thumb || "",
    caption: (d.caption || "").trim().slice(0, 500),
    addedAt: Date.now(),
  };
  state.links.unshift(link);
  if (d.toWall !== false) addSharePost(link.id, link.caption);
  state.linkDraft = null;
  state.overlay = null;
  persist();
  renderOverlay();
  openClip(link.id);
  toast(d.media.vertical ? "Added — it’s in Shorts too" : "Video added");
}

/* ---------- events ---------- */

document.addEventListener("input", (event) => {
  const q = event.target.closest("[data-lang-q]");
  if (!q) return;
  state.langQuery = q.value;
  const list = document.querySelector("[data-lang-list]");
  if (list) list.innerHTML = nationListHtml();
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-know-close]")) {
    dismissKnow();
    return;
  }
  const slide = event.target.closest("[data-slide],[data-slide-to]");
  if (slide) {
    const box = slide.closest(".shop-slides");
    if (!box) return;
    const imgs = [...box.querySelectorAll("img")];
    let index = imgs.findIndex((img) => !img.hidden);
    if (index < 0) index = 0;
    if (slide.dataset.slideTo !== undefined) index = Number(slide.dataset.slideTo);
    else index = index + Number(slide.dataset.slide);
    setShopSlide(box, index);
    if (box.dataset.auto) armShopSlides();
    return;
  }
  const inLang = event.target.closest("[data-lang-panel],[data-lang-toggle]");
  const wasLang = state.langOpen;
  if (state.langOpen && !inLang) state.langOpen = false;
  const t = event.target.closest(
    "[data-backdrop],[data-close],[data-go],[data-open],[data-filter],[data-chip],[data-play],[data-like],[data-comment],[data-like-clip],[data-repost-clip],[data-repost-post],[data-undo-repost],[data-share],[data-delete],[data-invert],[data-upload],[data-tab],[data-jump],[data-comments-clip],[data-lang-toggle],[data-expand-nation],[data-set-lang],[data-friend],[data-wall-back],[data-ask],[data-cart-open],[data-cart-close],[data-cart-add],[data-cart-remove],[data-checkout-open],[data-checkout-back],[data-checkout-pay],[data-checkout-cash]",
  );
  if (!t) {
    if (wasLang) render();
    return;
  }
  const d = t.dataset;
  if (d.backdrop !== undefined) {
    if (event.target === t) closeOverlay();
    return;
  }
  if (d.close !== undefined) return closeOverlay();
  if (d.langToggle !== undefined) {
    state.langOpen = !wasLang;
    return render();
  }
  if (d.expandNation) {
    state.langOpen = true;
    state.langFocus = state.langFocus === d.expandNation ? "" : d.expandNation;
    return render();
  }
  if (d.setLang && d.nation) return chooseNationLang(d.nation, d.setLang);
  if (d.wallBack !== undefined) {
    state.friend = null;
    return render();
  }
  if (d.friend) {
    state.section = "wall";
    state.friend = d.friend;
    state.activeId = null;
    return render();
  }
  if (d.cartOpen !== undefined) {
    if (state.cartOpen) {
      state.cartOpen = false;
      state.checkoutOpen = false;
    } else {
      syncCart();
      state.cartOpen = true;
      state.checkoutOpen = false;
    }
    return render();
  }
  if (d.cartClose !== undefined) {
    state.cartOpen = false;
    state.checkoutOpen = false;
    return render();
  }
  if (d.checkoutOpen !== undefined) {
    syncCart();
    state.cartOpen = true;
    state.checkoutOpen = true;
    return render();
  }
  if (d.checkoutBack !== undefined) {
    state.checkoutOpen = false;
    return render();
  }
  if (d.checkoutPay !== undefined) {
    startCheckout();
    return;
  }
  if (d.checkoutCash !== undefined) {
    confirmCashOrder();
    return;
  }
  if (d.cartAdd) {
    const card = t.closest(".shop-card");
    const pick = card && card.querySelector("[data-size]");
    addToCart(d.cartAdd, pick ? pick.value : "");
    return render();
  }
  if (d.cartRemove) {
    removeFromCart(d.cartRemove);
    return render();
  }
  if (d.ask) {
    if (isHempItem(d.ask)) {
      toast(hempClosed() ? "Hemp items are unavailable on and after December 10, 2026." : "Hemp items are unavailable.");
      return render();
    }
    toast("Use Add to cart.");
    return render();
  }
  if (d.go) {
    if (d.start) state.startShort = d.start;
    if (d.go === "shorts") state.shortsLoops = 1;
    return go(d.go);
  }
  if (d.open) return openClip(d.open);
  if (d.filter) {
    state.filter = d.filter;
    return render();
  }
  if (d.chip) {
    state.filter = d.chip;
    state.query = "";
    return go("videos");
  }
  if (d.play !== undefined) {
    state.playing = !state.playing;
    return render();
  }
  if (d.likeClip) {
    void toggleClipLike(d.likeClip);
    return;
  }
  if (d.repostClip) return toggleRepost("clip", d.repostClip);
  if (d.repostPost) return toggleRepost("post", d.repostPost);
  if (d.undoRepost) {
    const post = state.posts.find((p) => p.id === d.undoRepost);
    state.posts = state.posts.filter((p) => p.id !== d.undoRepost);
    refreshAfterPostsChange(post?.repostOf?.type === "clip" ? post.repostOf.id : null);
    return toast("Repost removed");
  }
  if (d.share) return copyLink(d.share);
  if (d.delete) return deleteClip(d.delete);
  if (d.invert !== undefined) {
    state.invert = !state.invert;
    store.set("cb.invert", state.invert);
    return applyTone();
  }
  if (d.upload) return openUpload(d.upload);
  if (d.tab) {
    state.overlay = { type: "upload", tab: d.tab };
    return renderOverlay();
  }
  if (d.commentsClip) {
    state.overlay = { type: "comments", clipId: d.commentsClip };
    renderOverlay();
    void refreshClipComments(d.commentsClip);
    return;
  }
  if (d.jump) {
    const el = document.getElementById(`post-${d.jump}`);
    if (!el) return toast("That post isn’t here anymore.");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    return;
  }
  if (d.like) {
    state.posts = state.posts.map((post) =>
      post.id === d.like ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) } : post,
    );
    persist();
    return render();
  }
  if (d.comment) {
    state.commentFor = state.commentFor === d.comment ? null : d.comment;
    render();
    app.querySelector(".commentbox input")?.focus();
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  event.preventDefault();
  if (form.matches("[data-know]")) return submitKnow(form);
  if (form.matches("[data-search]")) {
    state.query = new FormData(form).get("q").toString();
    state.filter = "All";
    return go("videos");
  }
  if (form.matches("[data-post]")) {
    const text = new FormData(form).get("status").toString().trim();
    if (!text) return;
    state.posts.unshift({
      id: uid("p"),
      kind: "status",
      author: "You",
      time: Date.now(),
      text,
      likes: 0,
      liked: false,
      reposts: 0,
      comments: [],
    });
    persist();
    return render();
  }
  if (form.dataset.addComment) {
    const text = new FormData(form).get("comment").toString().trim();
    if (!text) return;
    state.posts = state.posts.map((post) =>
      post.id === form.dataset.addComment
        ? { ...post, comments: [...post.comments, { id: uid("c"), author: "You", text }] }
        : post,
    );
    state.commentFor = null;
    persist();
    return render();
  }
  if (form.dataset.clipComment) {
    const id = form.dataset.clipComment;
    const data = new FormData(form);
    const typed = String(data.get("name") || "").trim();
    const author = cleanCommentAuthor(typed);
    if (typed && !author) toast("Name skipped. An email is not stored.");
    const text = String(data.get("comment") || "").trim().slice(0, 500);
    if (!text) return;
    void submitClipComment(id, text, author);
    return;
  }
  if (form.matches("[data-repost-confirm]")) {
    const target = state.overlay?.target;
    if (!target) return closeOverlay();
    addRepost(target, new FormData(form).get("caption").toString());
    state.overlay = null;
    renderOverlay();
    refreshAfterPostsChange(target.type === "clip" ? target.id : null);
    return toast("Reposted to your Wall");
  }
  if (form.matches("[data-upload-device]")) return saveDeviceUpload();
  if (form.matches("[data-add-link]")) return saveLink();
});

document.addEventListener("input", (event) => {
  const el = event.target;
  if (el.matches("[data-link-url]")) return onLinkInput(el.value);
  if (el.dataset.draft) {
    state.deviceDraft ||= {};
    state.deviceDraft[el.dataset.draft] = el.type === "checkbox" ? el.checked : el.value;
  }
  if (el.dataset.draftLink) {
    state.linkDraft ||= {};
    state.linkDraft[el.dataset.draftLink] = el.type === "checkbox" ? el.checked : el.value;
    if (el.dataset.draftLink === "title") state.linkDraft.titleTouched = true;
  }
});

document.addEventListener("change", (event) => {
  const el = event.target;
  if (el.matches("[data-file]")) pickFile(el.files?.[0]);
  else if (el.type === "checkbox" && (el.dataset.draft || el.dataset.draftLink)) {
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
});

document.addEventListener("dragover", (event) => {
  const drop = event.target.closest?.("[data-drop]");
  if (!drop) return;
  event.preventDefault();
  drop.classList.add("is-over");
});

document.addEventListener("dragleave", (event) => {
  event.target.closest?.("[data-drop]")?.classList.remove("is-over");
});

document.addEventListener("drop", (event) => {
  const drop = event.target.closest?.("[data-drop]");
  if (!drop) return;
  event.preventDefault();
  pickFile(event.dataTransfer?.files?.[0]);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const pop = document.getElementById("know-pop");
    if (pop && !pop.hidden) {
      dismissKnow();
      return;
    }
  }
  if (event.key === "Escape" && state.overlay) return closeOverlay();
  if (state.section !== "shorts" || state.overlay) return;
  if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]")) return;
  if (["ArrowDown", "j", "J", "PageDown"].includes(event.key)) {
    event.preventDefault();
    stepShorts(1);
  } else if (["ArrowUp", "k", "K", "PageUp"].includes(event.key)) {
    event.preventDefault();
    stepShorts(-1);
  }
});

window.addEventListener("resize", measureBar);

/* ---------- boot ---------- */

function readHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  state.friend = null;
  if (h.startsWith("v=")) {
    state.section = "videos";
    state.activeId = h.slice(2);
  } else if (h.startsWith("f=")) {
    state.section = "wall";
    state.friend = h.slice(2);
    state.activeId = null;
  } else if (window.CBHemp && (h === "hemp" || h.startsWith("hemp/"))) {
    state.section = "hemp";
    state.activeId = null;
    state.hempPage = h.slice(5).replace(/[^a-z0-9/-]/gi, "").replace(/\/+$/, "");
  } else if (h === "puran-patrika") {
    state.section = "home";
    state.activeId = null;
    state.hempPage = "";
    state.scrollPatrika = true;
  } else if (SECTIONS.includes(h)) {
    state.section = h;
    state.activeId = null;
  }
}

function scrollPatrikaIntoView() {
  if (!state.scrollPatrika) return;
  state.scrollPatrika = false;
  const el = document.getElementById("puran-patrika");
  if (el) el.scrollIntoView({ block: "start" });
}

function fetchJson(url, ms = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { cache: "no-cache", signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

function safeRender() {
  try {
    render();
  } catch (err) {
    console.error(err);
    if (!app) return;
    app.innerHTML = `<header class="bar base"><button class="logo" type="button" data-go="home"><span>CHANNELBAUL</span></button></header><main class="home base"><p class="empty">Channelbaul is up.</p></main>`;
  }
}

async function loadEngagement() {
  try {
    const res = await fetchJson("engagement.json");
    if (!res.ok) return;
    state.engagement = await res.json();
    seedCommentsFromEngagement();
  } catch {
    state.engagement = null;
    if (!state.clipComments) state.clipComments = {};
  }
}

async function loadOwnMedia() {
  state.ownMedia = {};
  try {
    const res = await fetchJson("media/own/manifest.json");
    if (!res.ok) return;
    const data = await res.json();
    const files = data && typeof data.files === "object" ? data.files : data;
    if (files && typeof files === "object") state.ownMedia = files;
  } catch {
    state.ownMedia = {};
  }
}

async function loadChannel() {
  state.channel = [];
  state.feedMeta = null;
  try {
    const feedRes = await fetchJson("feed.json");
    if (feedRes.ok) {
      const data = await feedRes.json();
      const items = Array.isArray(data.items) ? data.items : [];
      state.channel = sortedHomeClips(items.map(feedClip).map(decorateClip).filter(Boolean));
      if (data.generated) {
        const t = Date.parse(data.generated);
        state.feedMeta = Number.isFinite(t) ? ago(t) : "";
      }
      if (state.channel.length) return;
    }
  } catch {
    /* fall through to videos.json */
  }
  try {
    const res = await fetchJson("videos.json");
    if (!res.ok) return;
    const data = await res.json();
    state.channel = (Array.isArray(data.videos) ? data.videos : [])
      .map(channelClip)
      .map(decorateClip)
      .filter(Boolean);
  } catch {
    state.channel = [];
  }
}

async function loadUploads() {
  try {
    const records = await Promise.race([
      uploadsDb.all(),
      new Promise((_, reject) => setTimeout(() => reject(new Error("uploads")), 4000)),
    ]);
    state.uploads = records
      .sort((a, b) => b.addedAt - a.addedAt)
      .map((rec) => uploadClip(rec, URL.createObjectURL(rec.blob)));
  } catch {
    state.uploads = [];
  }
}

window.addEventListener("hashchange", () => {
  const before = `${state.section}|${state.hempPage || ""}|${state.activeId || ""}`;
  readHash();
  const patrika = !!state.scrollPatrika;
  safeRender();
  if (!patrika && `${state.section}|${state.hempPage || ""}|${state.activeId || ""}` !== before && app) app.scrollTop = 0;
});

async function refreshAfterData() {
  // Re-apply engagement + local own media after feed load.
  state.channel = state.channel.map(decorateClip).filter(Boolean);
  try {
    seedCommentsFromEngagement();
  } catch {
    /* comments optional */
  }
  const feed = app.querySelector("[data-shorts]");
  const top = feed ? feed.scrollTop : 0;
  try {
    await ensureTickerTranslations();
  } catch {
    /* ticker keeps English only when the language is English */
  }
  safeRender();
  const again = app.querySelector("[data-shorts]");
  if (again) again.scrollTop = top;
}

document.addEventListener(
  "error",
  (event) => {
    if (event.target instanceof HTMLImageElement) advanceThumb(event.target);
  },
  true,
);
document.addEventListener(
  "load",
  (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.hasAttribute("data-fb")) return;
    if (/ytimg\.com/i.test(img.currentSrc || img.src) && img.naturalWidth > 0 && img.naturalWidth <= 120) {
      advanceThumb(img);
    }
  },
  true,
);

function readShopReturn() {
  const params = new URLSearchParams(location.search);
  if (params.get("cart") === "1") {
    state.section = "shop";
    state.cartOpen = true;
    state.checkoutOpen = false;
    history.replaceState(null, "", location.pathname + "#shop");
  } else if (params.get("shop") === "1") {
    const sessionId = params.get("session_id") || "";
    state.section = "shop";
    state.cartOpen = false;
    state.checkoutOpen = false;
    history.replaceState(null, "", location.pathname + "#shop");
    return sessionId;
  }
  return "";
}

async function confirmCheckoutSuccess(sessionId) {
  const endpoint = checkoutEndpoint();
  if (!endpoint || !/^cs_(?:live|test)_[A-Za-z0-9]+$/.test(sessionId)) return;
  try {
    const statusUrl = new URL("status", endpoint.replace(/\/?$/, "/"));
    statusUrl.searchParams.set("session_id", sessionId);
    const res = await fetch(statusUrl);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.paid !== true) return;
    saveCart({});
    render();
    toast("Payment received. Cart cleared.");
  } catch {
    // Keep the cart when Stripe status cannot be verified.
  }
}

function cleanCommentAuthor(raw) {
  const name = String(raw || "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (!name || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(name)) return "";
  return name;
}

function groupSharedComments(list) {
  const out = {};
  (list || []).forEach((c) => {
    const id = c && c.clipId;
    if (!id) return;
    if (!out[id]) out[id] = [];
    out[id].push(c);
  });
  return out;
}

async function loadCommunity() {
  const base = apiBase();
  if (!base) {
    state.community = { shared: false, likes: {}, comments: {} };
    return;
  }
  try {
    const res = await fetch(base + "/api/community", { cache: "no-store" });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || data.shared !== true) throw new Error("down");
    state.community = {
      shared: true,
      likes: data.likes && typeof data.likes === "object" ? data.likes : {},
      comments: groupSharedComments(data.comments),
    };
  } catch {
    state.community = { shared: false, likes: {}, comments: {} };
  }
}

async function refreshClipComments(clipId) {
  if (!state.community || !state.community.shared) return;
  const base = apiBase();
  if (!base) return;
  try {
    const res = await fetch(base + "/api/comments?clip=" + encodeURIComponent(clipId), { cache: "no-store" });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || !Array.isArray(data.comments)) return;
    state.community.comments[clipId] = data.comments;
    if (state.overlay && state.overlay.type === "comments" && state.overlay.clipId === clipId) renderOverlay();
    syncClipButtons(clipId);
  } catch {
    /* keep the comments already loaded */
  }
}

const likeFlight = new Set();

async function toggleClipLike(id) {
  if (!id || likeFlight.has(id)) return;
  if (!state.community) {
    toast("Likes are still loading.");
    return;
  }
  if (!state.community.shared) {
    if (state.likes[id]) delete state.likes[id];
    else state.likes[id] = true;
    persist();
    syncClipButtons(id);
    toast("Saved on this device only.");
    return;
  }
  const was = !!state.sharedLiked[id];
  const delta = was ? -1 : 1;
  const prev = Number(state.community.likes[id]) || 0;
  if (was) delete state.sharedLiked[id];
  else state.sharedLiked[id] = true;
  state.community.likes[id] = Math.max(0, prev + delta);
  store.set("cb.sharedLikes", state.sharedLiked);
  syncClipButtons(id);
  likeFlight.add(id);
  try {
    const base = apiBase();
    const res = await fetch(base + "/api/likes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clipId: id, delta }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || typeof data.count !== "number") throw new Error("like");
    state.community.likes[id] = data.count;
    syncClipButtons(id);
  } catch {
    if (was) state.sharedLiked[id] = true;
    else delete state.sharedLiked[id];
    state.community.likes[id] = prev;
    store.set("cb.sharedLikes", state.sharedLiked);
    syncClipButtons(id);
    toast("Like was not shared.");
  } finally {
    likeFlight.delete(id);
  }
}

async function submitClipComment(id, text, author) {
  if (!text) return;
  if (!state.community) {
    toast("Comments are still loading.");
    return;
  }
  if (state.community.shared) {
    const base = apiBase();
    try {
      const res = await fetch(base + "/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clipId: id, author, text }),
      });
      const saved = await res.json().catch(() => null);
      if (!res.ok || !saved || !saved.id) {
        toast("Comment was not shared.");
        return;
      }
      const prev = communityComments(id).filter((c) => c.id !== saved.id);
      state.community.comments[id] = [...prev, saved];
      renderOverlay();
      syncClipButtons(id);
    } catch {
      toast("Comment was not shared.");
    }
    return;
  }
  state.clipComments ||= {};
  const key = commentsKey(id);
  const prev = commentsFor(id);
  state.clipComments[key] = [...prev, { id: uid("c"), author: author || "You", text, replies: [], createdAt: Date.now() }];
  persist();
  renderOverlay();
  syncClipButtons(id);
  toast("Saved on this device only.");
}

applyLang();
readHash();
const checkoutReturnSession = readShopReturn();
safeRender();
armKnow();
if (cartDroppedAtLoad.length) toast("No longer sold, removed from cart: " + cartDroppedAtLoad.join(", ") + ".");
if (checkoutReturnSession) void confirmCheckoutSuccess(checkoutReturnSession);
// Progressive boot: paint Home/Shorts as soon as feed is ready — never wait on huge engagement.json.
loadOwnMedia().catch(() => {}).finally(() => {
  loadChannel()
    .catch(() => {})
    .finally(() => {
      refreshAfterData();
      loadCommunity()
        .catch(() => {})
        .finally(() => {
          if (state.overlay && state.overlay.type === "comments") renderOverlay();
          refreshAfterData();
        });
      loadEngagement()
        .catch(() => {})
        .finally(refreshAfterData);
      loadUploads()
        .catch(() => {})
        .finally(refreshAfterData);
    });
});
