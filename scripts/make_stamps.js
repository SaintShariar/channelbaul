const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "..", "media", "stamps");
fs.mkdirSync(outDir, { recursive: true });

const W = 220;
const H = 290;

function holes() {
  const r = 5.2;
  const step = 16;
  const parts = [];
  for (let x = step / 2; x < W; x += step) {
    parts.push(`<circle cx="${x.toFixed(1)}" cy="0" r="${r}"/>`);
    parts.push(`<circle cx="${x.toFixed(1)}" cy="${H}" r="${r}"/>`);
  }
  for (let y = step / 2; y < H; y += step) {
    parts.push(`<circle cx="0" cy="${y.toFixed(1)}" r="${r}"/>`);
    parts.push(`<circle cx="${W}" cy="${y.toFixed(1)}" r="${r}"/>`);
  }
  return parts.join("");
}

const motifs = {
  arches: `<g fill="none" stroke="#current" stroke-width="1.6">
    <path d="M28 118 h124"/>
    <path d="M40 118 v-28 a16 16 0 0 1 32 0 v28"/>
    <path d="M78 118 v-36 a16 16 0 0 1 32 0 v36"/>
    <path d="M116 118 v-28 a16 16 0 0 1 32 0 v28"/>
    <path d="M36 118 v22 h116 v-22"/>
    <path d="M48 140 v-10 M70 140 v-10 M100 140 v-10 M128 140 v-10"/>
  </g>`,
  ferry: `<g fill="none" stroke="#current" stroke-width="1.6">
    <path d="M24 128 c20 10 40 10 60 0 s40-10 72 0"/>
    <path d="M40 128 l18-22 h48 l14 22"/>
    <path d="M78 106 v-28"/>
    <path d="M78 78 l34 16 -34 8"/>
    <path d="M30 146 c24 8 48 8 72 0 s40-8 64 0"/>
  </g>`,
  waves: `<g fill="none" stroke="#current" stroke-width="1.6">
    <path d="M22 100 c16 8 24 8 40 0 s24-8 40 0 s24 8 40 0 s24-8 36 0"/>
    <path d="M22 118 c16 8 24 8 40 0 s24-8 40 0 s24 8 40 0 s24-8 36 0"/>
    <path d="M22 136 c16 8 24 8 40 0 s24-8 40 0 s24 8 40 0 s24-8 36 0"/>
    <path d="M70 96 l16-20 10 8"/>
    <path d="M86 76 v16"/>
  </g>`,
  hills: `<g fill="none" stroke="#current" stroke-width="1.6">
    <path d="M20 140 c24-36 48-36 70-8 c16-28 40-34 70-6 v28 h-140 z"/>
    <path d="M48 112 c8-16 18-16 26 0"/>
    <path d="M118 108 c6-12 14-12 20 0"/>
    <path d="M96 96 c10 6 10 16 0 22 c-6-8-6-16 0-22 z"/>
  </g>`,
  ektara: `<g fill="none" stroke="#current" stroke-width="1.6">
    <path d="M92 150 c-18 0-28-14-22-28 c6-16 28-22 40-10 c10 10 8 28-6 36"/>
    <path d="M108 118 v-52"/>
    <path d="M100 66 h16"/>
    <path d="M108 118 c-8 8-8 20 2 26"/>
    <circle cx="108" cy="60" r="3" fill="#current" stroke="none"/>
  </g>`,
};

const stamps = [
  { id: "dhaka", ink: "#1c4a34", bn: "ঢাকা", en: "DACCA", office: "DACCA", date: "21 MAR 64", value: "10p", motif: "arches" },
  { id: "feni", ink: "#1a3d72", bn: "ফেনী", en: "FENI", office: "FENI", date: "4 AUG 71", value: "6p", motif: "ferry" },
  { id: "noakhali", ink: "#0d555c", bn: "নোয়াখালী", en: "NOAKHALI", office: "NOAKHALI", date: "9 NOV 70", value: "1a", motif: "waves" },
  { id: "sylhet", ink: "#3c4a16", bn: "সিলেট", en: "SYLHET", office: "SYLHET", date: "2 FEB 68", value: "8p", motif: "hills" },
  { id: "kushtia", ink: "#6a3014", bn: "কুষ্টিয়া", en: "KUSHTIA", office: "KUSHTIA", date: "17 OCT 72", value: "4p", motif: "ektara" },
];

const perf = holes();

for (const s of stamps) {
  const motif = motifs[s.motif].replaceAll("#current", s.ink);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${s.en} postage stamp">
  <defs>
    <mask id="perf">
      <rect width="${W}" height="${H}" fill="#fff"/>
      <g fill="#000">${perf}</g>
    </mask>
  </defs>
  <g mask="url(#perf)">
    <rect width="${W}" height="${H}" fill="${s.paper}"/>
    <rect x="16" y="16" width="188" height="258" fill="none" stroke="${s.ink}" stroke-width="1.2"/>
    <rect x="22" y="22" width="176" height="246" fill="none" stroke="${s.ink}" stroke-width="0.4" opacity="0.7"/>
    <text x="110" y="48" text-anchor="middle" fill="${s.ink}" font-family="Nirmala UI, Vrinda, 'Noto Sans Bengali', sans-serif" font-size="22">${s.bn}</text>
    <g transform="translate(20,36)">${motif}</g>
    <text x="110" y="214" text-anchor="middle" fill="${s.ink}" font-family="Georgia, 'Times New Roman', serif" font-size="15" letter-spacing="1.5">${s.en}</text>
    <text x="28" y="248" fill="${s.ink}" font-family="Georgia, 'Times New Roman', serif" font-size="13">${s.value}</text>
    <text x="192" y="248" text-anchor="end" fill="${s.ink}" font-family="Georgia, 'Times New Roman', serif" font-size="11">BANGLADESH</text>
    <g transform="translate(138,78) rotate(-18)" fill="none" stroke="${s.ink}" stroke-width="1.3" opacity="0.78">
      <circle cx="0" cy="0" r="34"/>
      <circle cx="0" cy="0" r="27"/>
      <text x="0" y="-6" text-anchor="middle" fill="${s.ink}" stroke="none" font-family="Georgia, 'Times New Roman', serif" font-size="8" letter-spacing="0.6">${s.office}</text>
      <text x="0" y="8" text-anchor="middle" fill="${s.ink}" stroke="none" font-family="Georgia, 'Times New Roman', serif" font-size="8">${s.date}</text>
    </g>
  </g>
</svg>
`;
  fs.writeFileSync(path.join(outDir, `${s.id}.svg`), svg);
  console.log(s.id);
}
