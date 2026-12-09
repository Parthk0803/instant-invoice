/* ================================================================
   Instant Invoice — "Aaj ka Post" (dukaan ki branding image)
   Roz ek nayi post, phone ke andar hi banti hai (canvas). Koi server / third party nahi.
   7 din = 7 template. Hafta badalne par product, offer, suvichar aur rang badal jaate hain,
   isliye post kai hafton tak repeat nahi hoti.
   ================================================================ */

/* ---------- DEMO dukaan (abhi sab ke liye yahi) ----------
   Asli version mein ye details admin har dukaan ke liye bharega. */
const POST_SHOP = {
  name: "KP Mobile Shop",
  tagline: "Har mobile ka bharosemand saathi",
  phone: "98765 43210",
  address: "Main Bazaar, Station Road",
  timing: "10:00 AM – 9:00 PM",
  services: [
    { n: "Mobile Repair", i: "wrench" }, { n: "Screen Change", i: "screen" },
    { n: "Battery Change", i: "battery" }, { n: "Recharge", i: "bolt" },
    { n: "Bill Payment", i: "bill" }, { n: "Data Transfer", i: "transfer" },
  ],
  products: [
    { n: "Smartphones", s: "Sabhi brands ke naye models", i: "phone" },
    { n: "Fast Charger", s: "Original 25W • 33W • 65W", i: "plug" },
    { n: "Earphones", s: "Wired • Bluetooth • Neckband", i: "headphones" },
    { n: "Mobile Cover", s: "Har model ka stylish cover", i: "cover" },
    { n: "Tempered Glass", s: "Screen ki poori suraksha", i: "shield" },
    { n: "Power Bank", s: "10000 • 20000 mAh", i: "powerbank" },
    { n: "Smart Watch", s: "Fitness + calling watch", i: "watch" },
  ],
  trust: ["100% Original Parts", "Same Day Repair", "Repair par Warranty", "Sahi aur Fair Price", "Bharosemand Service"],
  offers: [
    { a: "Har Mobile Cover par", b: "10% OFF" },
    { a: "Tempered Glass ki", b: "FREE Fitting" },
    { a: "Earphones par", b: "Special Price" },
    { a: "Screen Repair par", b: "₹100 OFF" },
  ],
  quotes: [
    "Mehnat itni khamoshi se karo ki safalta shor macha de.",
    "Bharosa sabse bada business hai — aur hum use nibhate hain.",
    "Har din ek naya mauka hai, behtar banne ka.",
    "Chhoti shuruaat se hi badi manzil milti hai.",
    "Imaandari ka phal hamesha meetha hota hai.",
  ],
};

/* ---------- rang (4 theme) ---------- */
const POST_PAL = [
  { bg1: "#0F1A2E", bg2: "#22325A", a1: "#FBBF24", a2: "#EA580C", sub: "#CBD5E1" },   // navy + gold (brand)
  { bg1: "#2A0B52", bg2: "#5B1A8C", a1: "#F9A8D4", a2: "#FB923C", sub: "#E9D5FF" },   // purple + pink
  { bg1: "#032B2A", bg2: "#0F5E58", a1: "#FDE047", a2: "#22C55E", sub: "#CCFBF1" },   // teal + yellow
  { bg1: "#3F0A0A", bg2: "#8A1C1C", a1: "#FCD34D", a2: "#F97316", sub: "#FECACA" },   // maroon + gold
];

/* ---------- icons (khud banaye, 24×24) ---------- */
const POST_ICON = {
  phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M10.5 18.5h3",
  plug: "M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5",
  headphones: "M3 18v-6a9 9 0 0 1 18 0v6 M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z",
  cover: "M7 2h10a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z M7.5 5.5h4v5h-4z",
  shield: "M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z M8.5 12l2.5 2.5 4.5-4.5",
  powerbank: "M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M13 7l-3 5h4l-3 5",
  watch: "M9 2h6l1 4H8z M8 18h8l-1 4H9z M7 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z M12 9.5V12l1.8 1.8",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z",
  screen: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M9 6l3 4-2 2.5 3 4.5",
  battery: "M3 7h15a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z M22 10.5v3 M6 10v4 M9.5 10v4 M13 10v4",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  bill: "M6 2h12v20l-3-2-3 2-3-2-3 2z M9 7h6 M9 11h6 M9 15h4",
  transfer: "M7 4L3 8l4 4 M3 8h14 M17 12l4 4-4 4 M21 16H7",
  check: "M5 12.5l4.5 4.5L19 7.5",
  tag: "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z M7 7h.01",
  call: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
  pin: "M12 22s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z M12 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z",
  clock: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20z M12 6.5V12l3.5 2",
  star: "M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21.1l1.5-7L2 9.3l7-.8z",
};

const POST_DAYS = ["Ravivaar", "Somvaar", "Mangalvaar", "Budhvaar", "Guruvaar", "Shukravaar", "Shanivaar"];
const PFONT = '"Montserrat","Nirmala UI","Noto Sans Devanagari",sans-serif';

/* ---------- chhote helpers ---------- */
function pf(x, w, s) { x.font = `${w} ${s}px ${PFONT}`; }
function prr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function pgrad(x, x0, y0, x1, y1, c1, c2) { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; }
function picon(x, name, cx, cy, size, color, lw = 1.9) {
  x.save(); x.translate(cx - size / 2, cy - size / 2); x.scale(size / 24, size / 24);
  x.strokeStyle = color; x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round";
  x.stroke(new Path2D(POST_ICON[name])); x.restore();
}
function pwrap(x, text, maxW) {
  const words = String(text).split(/\s+/), out = []; let line = "";
  for (const w of words) { const t = line ? line + " " + w : w; if (x.measureText(t).width <= maxW || !line) line = t; else { out.push(line); line = w; } }
  if (line) out.push(line); return out;
}
/* text ko chaudai mein fit karne ke liye font chhota karna */
function pfit(x, weight, text, maxW, start, min = 30) { let s = start; pf(x, weight, s); while (x.measureText(text).width > maxW && s > min) { s -= 2; pf(x, weight, s); } return s; }
function pcenter(x, text, cx, y) { x.textAlign = "center"; x.fillText(text, cx, y); x.textAlign = "left"; }
function pspaced(x, text, cx, y, gap) { // letter-spacing wala text (center)
  const chars = [...text]; const w = chars.reduce((s, c) => s + x.measureText(c).width, 0) + gap * (chars.length - 1);
  let px = cx - w / 2; x.textAlign = "left"; chars.forEach(c => { x.fillText(c, px, y); px += x.measureText(c).width + gap; });
}
function pchip(x, text, cx, y, P, dark = true) { // chhota label pill (center)
  pf(x, 800, 26); const chars = [...text], gap = 5;
  const w = chars.reduce((s, c) => s + x.measureText(c).width, 0) + gap * (chars.length - 1) + 64;
  x.fillStyle = pgrad(x, cx - w / 2, 0, cx + w / 2, 0, P.a1, P.a2); prr(x, cx - w / 2, y, w, 58, 29); x.fill();
  x.fillStyle = dark ? "#111827" : "#fff"; pspaced(x, text, cx, y + 39, gap);
  return y + 58;
}

/* ---------- background ---------- */
function pbg(x, W, H, P, style) {
  x.fillStyle = pgrad(x, 0, 0, W, H, P.bg1, P.bg2); x.fillRect(0, 0, W, H);
  x.save();
  if (style === 0) {          // bade gol ghere
    x.globalAlpha = .10; x.fillStyle = P.a1; x.beginPath(); x.arc(W * .92, H * .12, W * .38, 0, 7); x.fill();
    x.globalAlpha = .07; x.fillStyle = P.a2; x.beginPath(); x.arc(W * .05, H * .9, W * .45, 0, 7); x.fill();
  } else if (style === 1) {   // dot grid
    x.globalAlpha = .12; x.fillStyle = "#fff";
    for (let gx = 40; gx < W; gx += 54) for (let gy = 40; gy < H; gy += 54) { x.beginPath(); x.arc(gx, gy, 2.4, 0, 7); x.fill(); }
    x.globalAlpha = .12; x.fillStyle = P.a1; x.beginPath(); x.arc(W * .85, H * .55, W * .3, 0, 7); x.fill();
  } else if (style === 2) {   // tirchhi patti
    x.globalAlpha = .13; x.fillStyle = pgrad(x, 0, 0, W, 0, P.a1, P.a2);
    x.translate(W / 2, H / 2); x.rotate(-0.42); x.fillRect(-W * 1.2, -H * .09, W * 2.4, H * .18);
    x.globalAlpha = .07; x.fillRect(-W * 1.2, H * .16, W * 2.4, H * .05); x.fillRect(-W * 1.2, -H * .27, W * 2.4, H * .05);
  } else {                    // rings
    x.globalAlpha = .12; x.strokeStyle = P.a1; x.lineWidth = 3;
    for (let r = 120; r < W * 1.2; r += 90) { x.beginPath(); x.arc(W * .5, H * .45, r, 0, 7); x.stroke(); }
  }
  x.restore();
  // halki vignette
  const v = x.createRadialGradient(W / 2, H / 2, W * .35, W / 2, H / 2, W * .95); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.35)");
  x.fillStyle = v; x.fillRect(0, 0, W, H);
}

/* ---------- upar: dukaan ka naam ---------- */
function phead(x, W, top, P, D, day) {
  const M = 64, s = 104;
  x.fillStyle = pgrad(x, M, top, M + s, top + s, P.a1, P.a2); prr(x, M, top, s, s, 26); x.fill();
  pf(x, 800, 44); x.fillStyle = "#111827"; pcenter(x, D.ini, M + s / 2, top + s / 2 + 16);
  const tx = M + s + 26, maxW = W - tx - M - 220;
  x.fillStyle = "#fff"; pfit(x, 800, D.name, maxW, 46, 30); x.fillText(D.name, tx, top + 50);
  pf(x, 500, 25); x.fillStyle = P.sub; x.fillText(pwrap(x, D.tagline, maxW + 200)[0], tx, top + 90);
  // din ka label (right)
  pf(x, 700, 22); const dl = day.toUpperCase(), w = x.measureText(dl).width + 40;
  x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 2; prr(x, W - M - w, top + 8, w, 46, 23); x.stroke();
  x.fillStyle = "#fff"; pcenter(x, dl, W - M - w / 2, top + 39);
  return top + s;
}

/* ---------- niche: contact ---------- */
function pfoot(x, W, H, bottomPad, P, D) {
  const M = 64, h = 128, y = H - bottomPad - h;
  x.fillStyle = "rgba(255,255,255,.09)"; prr(x, M, y, W - 2 * M, h, 28); x.fill();
  x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 2; prr(x, M, y, W - 2 * M, h, 28); x.stroke();
  // phone (bada)
  x.fillStyle = pgrad(x, M + 24, y, M + 100, y + h, P.a1, P.a2); x.beginPath(); x.arc(M + 70, y + h / 2, 40, 0, 7); x.fill();
  picon(x, "call", M + 70, y + h / 2, 38, "#111827", 2.2);
  pf(x, 600, 21); x.fillStyle = P.sub; x.fillText("CALL / WHATSAPP", M + 128, y + 50);
  pf(x, 800, 40); x.fillStyle = "#fff"; x.fillText("+91 " + D.phone, M + 128, y + 95);
  // address + timing (right)
  const rx = W - M - 30; x.textAlign = "right";
  pf(x, 600, 23); x.fillStyle = "#fff"; x.fillText(D.address, rx, y + 54);
  pf(x, 500, 22); x.fillStyle = P.sub; x.fillText(D.timing, rx, y + 92); x.textAlign = "left";
  const aw = (pf(x, 600, 23), x.measureText(D.address).width), tw = (pf(x, 500, 22), x.measureText(D.timing).width);
  picon(x, "pin", rx - aw - 22, y + 46, 26, P.a1, 2.2); picon(x, "clock", rx - tw - 22, y + 84, 24, P.a1, 2.2);
  // powered by
  pf(x, 600, 17); x.fillStyle = "rgba(255,255,255,.5)"; pspaced(x, "POWERED BY NARSIMHA TECH", W / 2, H - bottomPad + 44, 3);
  return y;
}

/* ================= 7 TEMPLATES =================
   Har template main area (top..bottom) mein apna content beech mein rakhta hai. */

// Somvaar — Hamari Services
function tServices(x, W, top, bot, P, D, k, story) {
  const n = story ? 6 : 4, list = Array.from({ length: n }, (_, i) => D.services[(k + i) % D.services.length]);
  const cols = 2, rows = n / cols, cw = 440, ch = story ? 210 : 190, gap = 28;
  const blockH = 58 + 40 + 2 * 70 + 40 + rows * ch + (rows - 1) * gap;
  let y = top + (bot - top - blockH) / 2;
  y = pchip(x, "HAMARI SERVICES", W / 2, y, P) + 40;
  x.fillStyle = "#fff"; pf(x, 800, 58);
  ["Aapke mobile ki har zaroorat", "ek hi jagah!"].forEach((l, i) => { if (i) x.fillStyle = P.a1; pcenter(x, l, W / 2, y + 56 + i * 70); });
  y += 140 + 40;
  const gx = (W - cols * cw - gap) / 2;
  list.forEach((s, i) => {
    const cx = gx + (i % cols) * (cw + gap), cy = y + Math.floor(i / cols) * (ch + gap);
    x.fillStyle = "rgba(255,255,255,.08)"; prr(x, cx, cy, cw, ch, 30); x.fill();
    x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 2; prr(x, cx, cy, cw, ch, 30); x.stroke();
    x.fillStyle = pgrad(x, cx, cy, cx + 100, cy + 100, P.a1, P.a2); prr(x, cx + 30, cy + ch / 2 - 48, 96, 96, 24); x.fill();
    picon(x, s.i, cx + 78, cy + ch / 2, 54, "#111827", 2);
    x.fillStyle = "#fff"; pfit(x, 700, s.n, cw - 170, 36, 24);
    const ls = pwrap(x, s.n, cw - 170); ls.slice(0, 2).forEach((l, j) => x.fillText(l, cx + 148, cy + ch / 2 + 12 - (ls.length > 1 ? 22 : 0) + j * 44));
  });
}

// Mangal / Guru — Aaj ka Product
function tProduct(x, W, top, bot, P, D, k, story, label) {
  const p = D.products[k % D.products.length], r = story ? 230 : 135;
  const g1 = story ? 60 : 36, g2 = story ? 60 : 44, nameS = story ? 84 : 72, subGap = story ? 60 : 50, g3 = story ? 70 : 34;
  const blockH = 58 + g1 + 2 * r + g2 + nameS + subGap + g3 + 76;
  let y = top + (bot - top - blockH) / 2;
  y = pchip(x, label, W / 2, y, P) + g1;
  const cy = y + r;
  const g = x.createRadialGradient(W / 2, cy, r * .2, W / 2, cy, r * 1.6); g.addColorStop(0, P.a1 + "55"); g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g; x.beginPath(); x.arc(W / 2, cy, r * 1.6, 0, 7); x.fill();
  x.strokeStyle = "rgba(255,255,255,.25)"; x.lineWidth = 3; x.setLineDash([10, 14]); x.beginPath(); x.arc(W / 2, cy, r + (story ? 34 : 24), 0, 7); x.stroke(); x.setLineDash([]);
  x.fillStyle = pgrad(x, W / 2 - r, cy - r, W / 2 + r, cy + r, P.a1, P.a2); x.beginPath(); x.arc(W / 2, cy, r, 0, 7); x.fill();
  picon(x, p.i, W / 2, cy, r * 1.08, "#111827", 1.7);
  [[-1.1, -.8, story ? 26 : 20], [1.15, -.55, story ? 18 : 14], [1, .95, story ? 22 : 17]].forEach(([a, b, s]) => { x.save(); x.translate(W / 2 + a * r, cy + b * r); x.fillStyle = "#fff"; x.beginPath();
    x.moveTo(0, -s); x.quadraticCurveTo(0, 0, s, 0); x.quadraticCurveTo(0, 0, 0, s); x.quadraticCurveTo(0, 0, -s, 0); x.quadraticCurveTo(0, 0, 0, -s); x.fill(); x.restore(); });
  y = cy + r + g2;
  x.fillStyle = "#fff"; pfit(x, 800, p.n, W - 160, nameS, 44); pcenter(x, p.n, W / 2, y + nameS * .78);
  y += nameS;
  pf(x, 500, story ? 34 : 30); x.fillStyle = P.sub; pcenter(x, p.s, W / 2, y + subGap - 12);
  y += subGap + g3;
  pf(x, 700, story ? 30 : 28); const t = "Abhi dukaan par aaiye  →", w = x.measureText(t).width + 80;
  x.strokeStyle = P.a1; x.lineWidth = 3; prr(x, W / 2 - w / 2, y, w, 72, 36); x.stroke();
  x.fillStyle = P.a1; pcenter(x, t, W / 2, y + 47);
}

// Budhvaar — Kyun hum?
function tTrust(x, W, top, bot, P, D, k, story) {
  const n = story ? 5 : 4, list = Array.from({ length: n }, (_, i) => D.trust[(k + i) % D.trust.length]);
  const rowH = story ? 118 : 104, blockH = 58 + 40 + 2 * 68 + 40 + n * rowH;
  let y = top + (bot - top - blockH) / 2;
  y = pchip(x, "BHAROSA HI PEHCHAAN", W / 2, y, P) + 40;
  pf(x, 800, 60); x.fillStyle = "#fff"; pcenter(x, "Kyun chunein", W / 2, y + 56);
  x.fillStyle = P.a1; pfit(x, 800, D.name + "?", W - 160, 60, 40); pcenter(x, D.name + "?", W / 2, y + 124);
  y += 136 + 40;
  const bx = 150, bw = W - 300;
  list.forEach((t, i) => {
    const ry = y + i * rowH;
    x.fillStyle = i % 2 ? "rgba(255,255,255,.05)" : "rgba(255,255,255,.10)"; prr(x, bx, ry, bw, rowH - 18, 24); x.fill();
    x.fillStyle = pgrad(x, bx + 22, ry, bx + 82, ry + 60, P.a1, P.a2); x.beginPath(); x.arc(bx + 58, ry + (rowH - 18) / 2, 32, 0, 7); x.fill();
    picon(x, "check", bx + 58, ry + (rowH - 18) / 2, 36, "#111827", 3);
    pf(x, 700, 38); x.fillStyle = "#fff"; x.fillText(t, bx + 116, ry + (rowH - 18) / 2 + 13);
  });
}

// Shukravaar — Suvichar
function tQuote(x, W, top, bot, P, D, k, story) {
  const q = D.quotes[k % D.quotes.length];
  pf(x, 700, story ? 66 : 58); const lines = pwrap(x, q, W - 220), lh = story ? 88 : 78;
  const blockH = 58 + 40 + 150 + lines.length * lh + 60 + 8 + 50 + 40;
  let y = top + (bot - top - blockH) / 2;
  y = pchip(x, "AAJ KA SUVICHAR", W / 2, y, P) + 40;
  pf(x, 800, 260); x.fillStyle = P.a1; x.globalAlpha = .9; pcenter(x, "“", W / 2, y + 200); x.globalAlpha = 1;
  y += 150;
  pf(x, 700, story ? 66 : 58); x.fillStyle = "#fff"; lines.forEach((l, i) => pcenter(x, l, W / 2, y + 60 + i * lh));
  y += lines.length * lh + 60;
  x.fillStyle = pgrad(x, W / 2 - 80, 0, W / 2 + 80, 0, P.a1, P.a2); prr(x, W / 2 - 80, y, 160, 8, 4); x.fill();
  pf(x, 600, 32); x.fillStyle = P.sub; pcenter(x, "Shubh Shukravaar — " + D.name, W / 2, y + 60);
}

// Shanivaar — Weekend Special
function tOffer(x, W, top, bot, P, D, k, story) {
  const o = D.offers[k % D.offers.length];
  const blockH = 120 + 50 + 60 + 190 + 70 + 60 + 90;
  let y = top + (bot - top - blockH) / 2;
  // tirchha banner
  x.save(); x.translate(W / 2, y + 60); x.rotate(-0.05);
  x.fillStyle = pgrad(x, -W / 2, 0, W / 2, 0, P.a1, P.a2); x.fillRect(-W * .42, -60, W * .84, 120);
  pf(x, 800, 64); x.fillStyle = "#111827"; pspaced(x, "WEEKEND SPECIAL", 0, 22, 6); x.restore();
  y += 120 + 50;
  pf(x, 600, 46); x.fillStyle = "#fff"; pcenter(x, o.a, W / 2, y + 44);
  y += 60;
  x.fillStyle = P.a1; pfit(x, 800, o.b, W - 140, 170, 80); pcenter(x, o.b, W / 2, y + 160);
  // tag icons
  y += 190 + 70;
  pf(x, 600, 32); x.fillStyle = P.sub; pcenter(x, "Sirf Shanivaar & Ravivaar • Stock rehne tak", W / 2, y);
  y += 60;
  pf(x, 800, 32); const t = "Aaj hi aaiye!", w = x.measureText(t).width + 90;
  x.fillStyle = "#fff"; prr(x, W / 2 - w / 2, y, w, 84, 42); x.fill();
  x.fillStyle = "#111827"; pcenter(x, t, W / 2, y + 54);
}

// Ravivaar — Good Morning + timing
function tMorning(x, W, top, bot, P, D, k, story) {
  const r = story ? 150 : 82, ray1 = story ? 28 : 18, ray2 = story ? 62 : 44;
  const titleS = story ? 112 : 92, cardH = story ? 150 : 128, g = story ? 60 : 30;
  const blockH = 2 * (r + ray2) + g + titleS + 54 + g + cardH;
  let y = top + (bot - top - blockH) / 2;
  const cy = y + r + ray2;
  const gl = x.createRadialGradient(W / 2, cy, r * .3, W / 2, cy, r * 2.4); gl.addColorStop(0, P.a1 + "66"); gl.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = gl; x.beginPath(); x.arc(W / 2, cy, r * 2.4, 0, 7); x.fill();
  x.strokeStyle = P.a1; x.lineWidth = story ? 10 : 8; x.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.beginPath(); x.moveTo(W / 2 + Math.cos(a) * (r + ray1), cy + Math.sin(a) * (r + ray1)); x.lineTo(W / 2 + Math.cos(a) * (r + ray2), cy + Math.sin(a) * (r + ray2)); x.stroke(); }
  x.fillStyle = pgrad(x, W / 2 - r, cy - r, W / 2 + r, cy + r, P.a1, P.a2); x.beginPath(); x.arc(W / 2, cy, r, 0, 7); x.fill();
  y = cy + r + ray2 + g;
  pf(x, 800, titleS); x.fillStyle = "#fff"; pcenter(x, "Good Morning", W / 2, y + titleS * .8);
  y += titleS;
  pf(x, 600, story ? 40 : 36); x.fillStyle = P.a1; pcenter(x, "Shubh Ravivaar 🙏", W / 2, y + 42);
  y += 54 + g;
  const cw = 720, cx = (W - cw) / 2;
  x.fillStyle = "rgba(255,255,255,.10)"; prr(x, cx, y, cw, cardH, 30); x.fill();
  x.strokeStyle = "rgba(255,255,255,.18)"; x.lineWidth = 2; prr(x, cx, y, cw, cardH, 30); x.stroke();
  picon(x, "clock", cx + 80, y + cardH / 2, 60, P.a1, 2.2);
  pf(x, 600, 30); x.fillStyle = P.sub; x.fillText("Aaj dukaan khuli hai", cx + 140, y + cardH / 2 - 12);
  pf(x, 800, 44); x.fillStyle = "#fff"; x.fillText(D.timing, cx + 140, y + cardH / 2 + 38);
}

/* ---------- din ke hisaab se kaunsa template ---------- */
function weekNo(d) { const m = new Date(d); m.setHours(0, 0, 0, 0); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return Math.floor(m.getTime() / (7 * 864e5)); }

async function makePost(date, shuffle = 0, story = false) {
  try { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px Montserrat`))); } catch (e) {}
  const day = date.getDay(), wk = weekNo(date) + shuffle;
  const D = Object.assign({}, POST_SHOP);
  if (typeof SHOP !== "undefined") { D.name = SHOP.name; if (SHOP.mob) D.phone = SHOP.mob.slice(0, 5) + " " + SHOP.mob.slice(5); }
  const w0 = D.name.trim().split(/\s+/)[0] || "";
  D.ini = /^[A-Z0-9]{2,3}$/.test(w0) ? w0 : (typeof initials === "function" ? initials(D.name) : D.name.slice(0, 2)).toUpperCase();
  const P = POST_PAL[(wk + day) % POST_PAL.length];
  const W = 1080, H = story ? 1920 : 1080, padT = story ? 170 : 60, padB = story ? 190 : 70;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  x.textBaseline = "alphabetic";
  pbg(x, W, H, P, (wk + day * 3) % 4);
  const top = phead(x, W, padT, P, D, POST_DAYS[day]) + (story ? 40 : 18);
  const bot = pfoot(x, W, H, padB, P, D) - (story ? 40 : 18);
  const k = wk * 2;
  switch (day) {
    case 1: tServices(x, W, top, bot, P, D, wk, story); break;
    case 2: tProduct(x, W, top, bot, P, D, k, story, "AAJ KA PRODUCT"); break;
    case 3: tTrust(x, W, top, bot, P, D, wk, story); break;
    case 4: tProduct(x, W, top, bot, P, D, k + 1, story, "NAYA STOCK AAYA"); break;
    case 5: tQuote(x, W, top, bot, P, D, wk, story); break;
    case 6: tOffer(x, W, top, bot, P, D, wk, story); break;
    default: tMorning(x, W, top, bot, P, D, wk, story);
  }
  return c;
}
