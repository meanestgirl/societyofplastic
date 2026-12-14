/* ==========================================================================
   BAGIAN I: BURN BOOK PUBLIK (Supabase via fetch, tanpa SDK) — editor hias + dinding bersama
   ========================================================================== */
const BB_CONFIG = Object.assign({ supabaseUrl: "", anonKey: "" }, window.BURNBOOK_CONFIG || {}); // isi di js/config.js
const BB_ONLINE = () => !!(BB_CONFIG.supabaseUrl && BB_CONFIG.anonKey);
const BB_FONTS = {
  hand: { n: "Quick Scribble", f: "'Milestone Script',cursive", m: 1.05, w: 400 },
  spidol: { n: "Marker", f: "'Permanent Marker',cursive", m: 0.85, w: 400 },
  cakar: { n: "Chicken Scratch", f: "'Gloria Hallelujah',cursive", m: 0.85, w: 400 },
  ketik: { n: "Typewriter", f: "'Special Elite',cursive", m: 0.9, w: 400 },
  majalah: { n: "Magazine", f: "'Playfair Display',cursive", m: 0.95, w: 900, i: 1 },
  pop: { n: "Pop Glam", f: "'Dafo',cursive", m: 0.8, w: 400 },
  centil: { n: "Flirty", f: "'Signatrue',cursive", m: 0.8, w: 400 },
  film: { n: "Movie Title", f: "'Bebas Neue',cursive", m: 1.15, w: 400 },
  pacifico: { n: "Sweetie", f: "'Pacifico',cursive", m: 0.9, w: 400 },
  lobster: { n: "Diner", f: "'Lobster',cursive", m: 1, w: 400 },
  dancing: { n: "Love Letter", f: "'Dancing Script',cursive", m: 1.15, w: 400 },
  vibes: { n: "Princess", f: "'Great Vibes',cursive", m: 1.25, w: 400 },
  sacra: { n: "Sugar", f: "'Sacramento',cursive", m: 1.35, w: 400 },
  satisfy: { n: "Lip Gloss", f: "'Satisfy',cursive", m: 1.05, w: 400 },
  paris: { n: "Paris", f: "'Parisienne',cursive", m: 1.15, w: 400 },
  caveat: { n: "Diary", f: "'Caveat',cursive", m: 1.2, w: 400 },
  indie: { n: "Schoolgirl", f: "'Indie Flower',cursive", m: 1.1, w: 400 },
  shadow: { n: "Note Pass", f: "'Shadows Into Light',cursive", m: 1.1, w: 400 },
  bubble: { n: "Bubblegum", f: "'Bubblegum Sans',cursive", m: 1.05, w: 400 },
  chewy: { n: "Chewy", f: "'Chewy',cursive", m: 1, w: 400 },
  sniglet: { n: "Marshmallow", f: "'Sniglet',cursive", m: 0.95, w: 400 },
  cherry: { n: "Cherry Bomb", f: "'Cherry Bomb One',cursive", m: 0.95, w: 400 },
  disco: { n: "Disco", f: "'Monoton',cursive", m: 0.85, w: 400 },
  pixel: { n: "Y2K Pixel", f: "'Press Start 2P',cursive", m: 0.6, w: 400 },
  ransom: { n: "Ransom Cutout", f: "Arial,sans-serif", m: .8, ransom: 1 }
};
const BB_FX = { n: "Plain", stabilo: "Highlighter", bayang: "Shadow", tepi: "White edge", neon: "Neon" };
const BB_PAPERS = {
  pink: { bg: "#FFE0F0" }, lav: { bg: "#EBDDFF" }, biru: { bg: "#D9EEFF" }, lemon: { bg: "#FFF9C4" }, putih: { bg: "#FFFFFF" },
  garis: { bg: "repeating-linear-gradient(180deg,transparent 0 6.5%,#A8D8FF 6.5% 7%),linear-gradient(90deg,transparent 11%,#FF8FC7 11% 11.8%,transparent 11.8%),#FFFFFF" },
  kotak: { bg: "linear-gradient(rgba(230,33,127,.2) 1px,transparent 1px) 0 0/5% 4%,linear-gradient(90deg,rgba(230,33,127,.2) 1px,transparent 1px) 0 0/5% 4%,#FFFFFF" },
  dot:   { bg: "radial-gradient(circle,#FF8FC7 22%,transparent 24%) 0 0/9% 7.2%,#FFF0F8" },
  koran: { bg: "repeating-linear-gradient(180deg,#EDE7DA 0 2.2%,#DDD5C4 2.2% 2.5%)" },
};
/* kertas lucu tambahan */
Object.assign(BB_PAPERS, {
  gingham: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3C%2Fsvg%3E') 0 0/12% auto,#ffffff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%23ff7fb8%27%20opacity%3D%27.35%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffffff" },
  bluegingham: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3C%2Fsvg%3E') 0 0/12% auto,#ffffff", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Crect%20width%3D%2710%27%20height%3D%2720%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2710%27%20fill%3D%27%235aa9ff%27%20opacity%3D%27.3%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#ffffff" },
  checker: { bg: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Cpath%20fill%3D%27%23ffa6d0%27%20d%3D%27M0%200H10V10H0ZM10%2010H20V20H10Z%27%2F%3E%3C%2Fsvg%3E') 0 0/18% auto,#fff0f8", th: "url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2780%27%20height%3D%2780%27%20viewBox%3D%270%200%2020%2020%27%3E%3Cpath%20fill%3D%27%23ffa6d0%27%20d%3D%27M0%200H10V10H0ZM10%2010H20V20H10Z%27%2F%3E%3C%2Fsvg%3E') 0 0/70% auto,#fff0f8" },
});
const BB_FRAMES = { polos: "Plain", putus: "Dashed", ganda: "Double line", glitter: "Gold glitter", pita: "Pink ribbon" };
const BB_MODES = { n: "Marker", neon: "Neon", dash: "Putus-putus", dot: "Glitter", rb: "Pelangi" };
const BB_PALET = ["#E6217F", "#FF8FC7", "#8A56E8", "#2E8BFF", "#2B1030", "#FFFFFF", "#E6A700", "#1FB57A", "#FF5A36", "#00C2E0"];
const BB_PENS = { pink: "#E6217F", ungu: "#8A56E8", biru: "#2E8BFF", hitam: "#2B1030", emas: "#E6A700" }; // nama lama
const BB_STK = {};
Object.keys(STKNEW).forEach(n => { BB_STK[n] = () => STKNEW[n].u; });
/* kunci lama tetap ada supaya halaman Burn Book yang sudah tersimpan tidak rusak */
Object.assign(BB_STK, {
  hati: () => IMAGES.hati, bintang: () => IMAGES.bintang, kupu: () => IMAGES.kupu, mahkota: () => IMAGES.mahkota,
  lipgloss: () => IMAGES.lipgloss, cd: () => IMAGES.cd, flip: () => IMAGES.flipphone, gembok: () => IMAGES.gembok, tape: () => IMAGES.tape,
  e1: "💖", e2: "✨", e3: "🌸", e4: "💋", e5: "🎀", e6: "💿", e7: "🍒", e8: "🦄"
});
["📀", "📱", "💾", "🌈", "🎧", "📸", "🪩", "💘", "💌", "😍", "🥰", "💕", "💞", "🌹", "💔", "😘", "🫶", "💄", "👑", "💅", "👠", "👛", "🕶️", "💎", "🛍️", "🪞", "🌸", "🎀", "✨", "🍒", "🍓", "🍭", "🧁", "🦄", "🐰", "🌟", "☁️", "🍀", "🐱", "🦋", "🧸", "💖", "💋"].forEach(k => { if (!(k in BB_STK)) BB_STK[k] = k; });
[["OMG!", "#FFF27A", "#E6217F"], ["ICONIC", "#E6217F", "#FFFFFF"], ["BFF", "#C9A7FF", "#2B1030"], ["KEPO!", "#A8D8FF", "#2B1030"], ["RAHASIA", "#2B1030", "#FFF27A"],
 ["CRUSH", "#FF8FC7", "#7D0B44"], ["LOL", "#FFFFFF", "#E6217F"], ["GENG PINK", "#FF5CB0", "#FFFFFF"], ["RABU PINK", "#FFE0F0", "#E6217F"], ["UPDATE!", "#FFF27A", "#2B1030"],
 ["SLAY", "#2B1030", "#FF8FC7"], ["MANIS", "#FFFFFF", "#8A56E8"]].forEach(c => { BB_STK["cap:" + c[0]] = { t: c[0], bg: c[1], fg: c[2] }; });
const BB_GRUP = {
  quote: { n: "Quotes", k: ["m01","m05","m06","m08","m09","m10","m12","m13","m14","m17","m18","m20","m22","m23","m25","m26","m27","m28","m29","m31","m32","m33","m35","m37","m38","m39","m42","m44","m46"] },
  pink:  { n: "Pink", k: ["m02","m03","m04","m07","m11","m15","m16","m19","m21","m24","m30","m34","m36","m40","m41","m43","m45","m47","m48","m49"] },
  y2k:   { n: "Y2K", k: ["burnbookcover", "magazines", "bratzcd", "clueless", "camera", "nokia", "dolls", "money", "regina"] },
  glam:  { n: "Glam", k: ["tiara", "heartshades", "bunny", "juicy", "dior", "leopardheart", "hibiscus", "lips", "bow", "star", "stars", "hellokitty"] },
  kata:  { n: "Words", k: ["kissme", "britney", "barbie", "babygirl", "y2000"] },
  emoji: { n: "Emoji", k: Object.keys(EMO) },
  cap:   { n: "Stamps", k: [] }
};
Object.keys(STK2).forEach(n => { BB_STK[n] = () => STK2[n].u; });
Object.keys(EMO).forEach(n => { BB_STK[n] = () => EMO[n].u; });
[["SO FETCH", "#E6217F", "#FFFFFF"], ["GROSS", "#2B1030", "#FFF27A"], ["WEAR PINK", "#FFE0F0", "#E6217F"], ["FER SHER", "#FF8FC7", "#2B1030"], ["GROOL", "#FFF27A", "#E6217F"],
 ["ONLY US", "#2B1030", "#FF8FC7"], ["BURN IT", "#FF4DA6", "#FFFFFF"], ["SHUT UP", "#FFFFFF", "#2B1030"], ["JUST SAYING", "#C9A7FF", "#2B1030"], ["SLAY", "#2B1030", "#FF8FC7"],
 ["ICONIC", "#E6217F", "#FFFFFF"], ["OMG!", "#FFF27A", "#E6217F"]].forEach(c => { const key = "cap:" + c[0]; BB_STK[key] = { t: c[0], bg: c[1], fg: c[2] }; BB_GRUP.cap.k.push(key); });
const bbHas = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const bbNum = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
const bbCol = (v, d) => bbHas(BB_PENS, v) ? BB_PENS[v] : (/^#[0-9a-f]{6}$/i.test(v) ? v : d);

function bbCleanExtra(o, isi) {
  o.nc = bbCol(isi.nc, "");
  o.hu = bbNum(isi.hu, 0, 360, 0);
  o.tx = (Array.isArray(isi.tx) ? isi.tx : []).slice(0, 15).map(t => ({
    t: String((t && t.t) || "").slice(0, 80), x: bbNum(t && t.x, 0, 100, 50), y: bbNum(t && t.y, 0, 125, 60),
    c: bbCol(t && t.c, "#2B1030"), s: bbNum(t && t.s, 3, 18, 7), r: bbNum(t && t.r, -180, 180, 0),
    f: bbHas(BB_FONTS, t && t.f) ? t.f : "hand" }));
  return o;
}
function bbTextHTML(t, i, sel, hu) {
  const F = BB_FONTS[t.f];
  return `<div class="bb-txt ${sel ? "sel" : ""}" data-t="${i}" style="left:${t.x}%;top:${t.y * 0.8}%;transform:translate(-50%,-50%) rotate(${t.r}deg);color:${t.c};font-family:${F.f};font-weight:${F.w || 700};${F.i ? "font-style:italic;" : ""}${F.u ? "text-transform:uppercase;" : ""}font-size:${t.s * F.m}cqw">${F.ransom && t.t ? `<span style="filter:hue-rotate(${hu}deg)">${bbRansom(t.t)}</span>` : escapeHTML(t.t || "type here…")}</div>`;
}
function bbClean(isi) {
  isi = isi || {};
  const o = {
    w: bbHas(BB_PAPERS, isi.w) ? isi.w : "pink",
    f: bbHas(BB_FONTS, isi.f) ? isi.f : (isi.f === "display" ? "film" : "hand"),
    tc: bbCol(isi.tc, "#2B1030"), ts: bbNum(isi.ts, 1, 3, 2), te: bbHas(BB_FX, isi.te) ? isi.te : "n",
    tr: bbNum(isi.tr, -8, 8, 0), b: bbHas(BB_FRAMES, isi.b) ? isi.b : "leo", st: [], sk: []
  };
  (Array.isArray(isi.st) ? isi.st : []).slice(0, 60).forEach(s => {
    if (!s || !Array.isArray(s.p)) return;
    const p = s.p.slice(0, 600).map((v, i) => bbNum(v, 0, i % 2 ? 125 : 100, 0));
    if (p.length >= 4) o.st.push({ c: bbCol(s.c, "#E6217F"), w: bbNum(s.w, .5, 4, 1.6), m: bbHas(BB_MODES, s.m) ? s.m : "n", p });
  });
  (Array.isArray(isi.sk) ? isi.sk : []).slice(0, 40).forEach(k => {
    if (k && bbHas(BB_STK, k.k)) o.sk.push({ k: k.k, x: bbNum(k.x, 0, 100, 50), y: bbNum(k.y, 0, 125, 60), s: bbNum(k.s, 8, 60, 20), r: bbNum(k.r, -180, 180, 0), fl: k.fl ? 1 : 0 });
  });
  const pos = (v, y, s) => ({ x: bbNum(v.x, 0, 100, 50), y: bbNum(v.y, 0, 125, y), c: bbCol(v.c, "#2B1030"), s: bbNum(v.s, 3, 18, s), r: bbNum(v.r, -180, 180, 0), f: bbHas(BB_FONTS, v.f) ? v.f : "hand" });
  if (isi.nm) o.nm = pos(isi.nm, 18, 10);
  if (isi.ms) o.ms = pos(isi.ms, 40, 6.6);
  return bbCleanExtra(o, isi);
}

function bbStrokesSVG(st) {
  const defs = '<defs><linearGradient id="bbrb" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="125"><stop offset="0" stop-color="#FF4DA6"/><stop offset=".25" stop-color="#FFF27A"/><stop offset=".5" stop-color="#7DFFB0"/><stop offset=".75" stop-color="#4DB8FF"/><stop offset="1" stop-color="#C9A7FF"/></linearGradient></defs>';
  return `<svg viewBox="0 0 100 125" preserveAspectRatio="none" class="bb-svg">${defs}${st.map(s => {
    const pts = []; for (let i = 0; i < s.p.length - 1; i += 2) pts.push(s.p[i] + "," + s.p[i + 1]);
    const w = s.m === "dot" ? s.w * 1.4 : s.w;
    const dash = s.m === "dash" ? ` stroke-dasharray="${w * 2.2} ${w * 1.8}"` : s.m === "dot" ? ` stroke-dasharray="0.01 ${w * 1.8}"` : "";
    const glow = s.m === "neon" ? ` style="filter:drop-shadow(0 0 1.4px ${s.c}) drop-shadow(0 0 3px ${s.c})"` : "";
    return `<polyline points="${pts.join(" ")}" fill="none" stroke="${s.m === "rb" ? "url(#bbrb)" : s.c}" stroke-width="${w}"${dash} stroke-linecap="round" stroke-linejoin="round"${glow}/>`;
  }).join("")}</svg>`;
}

/* Huruf potongan majalah: gaya tiap huruf diacak tapi selalu sama untuk teks yang sama */
function bbRansom(text) {
  const F = ["Times New Roman,serif", "Times New Roman,monospace", "Dafo,cursive", "Arial,sans-serif", "Milestone Script,cursive", "Signatrue,cursive"];
  const BG = ["#FFF27A", "#FFFFFF", "#FF8FC7", "#A8D8FF", "#E6D4FF", "#2B1030", "#FFE0F0"];
  const FG = ["#E6217F", "#2B1030", "#8A56E8", "#2E8BFF", "#FFFFFF"];
  let h = 7; for (const ch of text) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  const r = (i, n) => { let x = Math.imul(h ^ i, 2654435761); x ^= x >>> 15; x = Math.imul(x, 2246822519); x ^= x >>> 13; return (x >>> 0) % n; };
  let i = 0;
  return text.split(" ").map(w => `<span class="rw">${[...w].map(ch => {
    i++; const bg = BG[r(i, BG.length)]; let fg = FG[r(i + 99, FG.length)];
    if (bg === "#2B1030") fg = "#FFFFFF"; else if (fg === "#FFFFFF") fg = "#E6217F";
    return `<span class="rl" style="font-family:${F[r(i + 7, F.length)]};background:${bg};color:${fg};font-size:${(0.9 + r(i + 3, 5) * 0.13).toFixed(2)}em;transform:rotate(${r(i + 5, 13) - 6}deg)">${escapeHTML(ch)}</span>`;
  }).join("")}</span>`).join(" ");
}

function bbFxCss(te, tc) {
  return ({ n: "", stabilo: "background:linear-gradient(transparent 52%,rgba(255,242,122,.95) 52%);padding:0 .15em;",
    bayang: "text-shadow:.5cqw .5cqw 0 rgba(0,0,0,.22);", tepi: "-webkit-text-stroke:1.1cqw #fff;paint-order:stroke fill;",
    neon: `text-shadow:0 0 1cqw ${tc},0 0 2.6cqw ${tc};` })[te];
}

function bbStickerHTML(k, i, sel) {
  const v = BB_STK[k.k], tr = `translate(-50%,-50%) rotate(${k.r}deg)${k.fl ? " scaleX(-1)" : ""}`;
  const pos = `left:${k.x}%;top:${k.y * 0.8}%;transform:${tr};`;
  let inner, w = `width:${k.s}%`;
  if (typeof v === "function") inner = `<img src="${escapeHTML(v())}" alt="" draggable="false" style="width:100%;display:block">`;
  else if (v && v.t) { w = ""; inner = `<span class="bb-stamp" style="font-size:${k.s * 0.26}cqw;background:${v.bg};color:${v.fg}">${escapeHTML(v.t)}</span>`; }
  else inner = `<span style="font-size:${k.s * 0.8}cqw;line-height:1">${v}</span>`;
  return `<div class="bb-stk ${sel ? "sel" : ""}" data-i="${i}" style="${pos}${w}">${inner}</div>`;
}

function bbPageHTML(page, editable, selIdx, selT) {
  const c = bbClean(page.isi), F = BB_FONTS[c.f], P = BB_PAPERS[c.w];
  const sz = [0, 5.2, 6.6, 8.4][c.ts] * F.m, nz = 8 * Math.min(F.m, 1.1);
  const fam = `font-family:${F.f};font-weight:${F.w || 400};${F.i ? "font-style:italic;" : ""}${F.u ? "text-transform:uppercase;letter-spacing:.04em;" : ""}`;
  const teks = String(page.teks || "");
  const isiTeks = F.ransom ? `<span style="filter:hue-rotate(${c.hu}deg)">${bbRansom(teks)}</span>` : `<span style="${bbFxCss(c.te, c.tc)}">${escapeHTML(teks)}</span>`;
  const cls = k => `bb-txt ${editable && selT === k ? "sel" : ""}`;
  const obj = (k, o, isi, kosong) => {
    const G = BB_FONTS[o.f], t = isi || (editable ? kosong : "");
    if (!t) return "";
    const inner = G.ransom ? `<span style="filter:hue-rotate(${c.hu}deg)">${bbRansom(t)}</span>` : `<span style="${k === "ms" ? bbFxCss(c.te, o.c) : ""}">${escapeHTML(t)}</span>`;
    return `<div class="${cls(k)}" data-t="${k}" style="left:${o.x}%;top:${o.y * 0.8}%;transform:translate(-50%,-50%) rotate(${o.r}deg);color:${o.c};font-family:${G.f};font-weight:${G.w || 700};${G.i ? "font-style:italic;" : ""}font-size:${o.s * G.m}cqw">${inner}</div>`;
  };
  // halaman lama (tanpa nm/ms) tetap tampil dengan tata letak lama
  const head = c.nm ? "" : `<div class="bb-head" style="transform:rotate(${c.tr}deg)"><b style="${fam}font-size:${nz}cqw;color:${c.nc || (P.dark ? "#FF8FC7" : "#E6217F")}">${escapeHTML(page.nama || "")}</b>
      <p style="${fam}color:${c.tc};font-size:${sz}cqw">${isiTeks}</p></div>`;
  return `<div class="bb-paper bd-${c.b}" style="background:${P.bg}">
    ${head}${c.nm ? obj("nm", c.nm, String(page.nama || ""), "your name ♡") : ""}${c.ms ? obj("ms", c.ms, teks, "your message") : ""}
    ${bbStrokesSVG(c.st)}${c.sk.map((k, i) => bbStickerHTML(k, i, editable && i === selIdx)).join("")}${c.tx.map((t, i) => editable || t.t ? bbTextHTML(t, i, editable && i === selT, c.hu) : "").join("")}</div>`;
}

async function bbFetch(path, opts = {}) {
  const r = await fetch(BB_CONFIG.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" + path, {
    ...opts, headers: { apikey: BB_CONFIG.anonKey, ...(BB_CONFIG.anonKey.startsWith("sb_") ? {} : { Authorization: "Bearer " + BB_CONFIG.anonKey }), "Content-Type": "application/json", ...(opts.headers || {}) }
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.status === 204 || opts.method === "POST" ? null : r.json();
}

function renderBurnBookScreen(el) {
  const D = { nama: "", teks: "", isi: { w: "pink", f: "hand", tc: "#2B1030", ts: 2, te: "n", tr: 0, b: "leo", st: [], sk: [], tx: [], nc: "", hu: 0,
    nm: { x: 50, y: 22, c: "#E6217F", s: 10, r: -3, f: "pacifico" }, ms: { x: 50, y: 50, c: "#2B1030", s: 6.6, r: 0, f: "hand" } } };
  let selT = -1;
  let tab = "tulis", pen = { c: "#E6217F", w: 1.6, m: "n" }, grup = "bubble", sel = -1;
  const local = APP_STATE.burnBookEntries.filter(e => e.isi);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rot = (r, d) => ((((r + d + 180) % 360) + 360) % 360) - 180;
  const swatches = (attr) => BB_PALET.map(c => `<button type="button" class="bb-sw round" data-${attr}="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join("");
  const tabs = [["tulis", "✍️ Write"], ["gambar", "🖍️ Draw"], ["stiker", "🎀 Stickers"], ["kertas", "📄 Paper"]];

  el.innerHTML = `<div class="bb-wrap">
    <div class="bb-intro"><h2 class="chrome-title" style="font-size:1.8rem">Burn Book Scrapbook</h2>
      <p>Pick fonts, colours and paper, doodle, and stick on stickers. Your page goes straight onto the wall everyone can see. ${BB_ONLINE() ? "" : "<b>(Local mode: the database isn’t connected, so your page only shows on this device.)</b>"}</p>
      <p class="bb-rule">Sweet compliments and playful teasing only. No attacking people, sharing personal info, or insults.</p></div>
    <div class="bb-editor" id="bb-ed">
      <div class="bb-fields"><input id="bb-n" maxlength="24" placeholder="Nickname" aria-label="Nickname"><input id="bb-t" maxlength="140" placeholder="Write a compliment or sweet message (max 140)" aria-label="Message"></div>
      <div id="bb-live" class="bb-live"></div>
      <div class="bb-tabs" role="group" aria-label="Alat hias">${tabs.map(t => `<button type="button" class="glossy-btn small chrome" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>

      <div class="bb-panel" data-panel="tulis">
        <h4>♡ Name, message &amp; text</h4>
        <p class="bb-rule">Tap your name or message to select it, then drag it. Font, colour, size and tilt apply to whatever is selected. Tap an empty spot (or ➕) for more text.</p>
        <div class="bb-row"><button type="button" class="glossy-btn small" id="bb-addtx">➕ Add text</button></div>
        <div id="bb-txctl" hidden><input id="bb-txin" maxlength="80" placeholder="Type your text" aria-label="Selected text">
          <div class="bb-row">${[["big", "A＋"], ["small", "A－"], ["rotl", "↺"], ["rotr", "↻"], ["del", "🗑"]].map(x => `<button type="button" class="glossy-btn small chrome" data-tx="${x[0]}" aria-label="Text ${x[0]}">${x[1]}</button>`).join("")}</div></div>
        <h4>Font</h4><div class="bb-grid">${Object.keys(BB_FONTS).map(k => `<button type="button" class="bb-pick" data-font="${k}" style="font-family:${BB_FONTS[k].f};font-weight:${BB_FONTS[k].w || 400};${BB_FONTS[k].i ? "font-style:italic;" : ""}">${BB_FONTS[k].n}</button>`).join("")}</div>
        <h4>Text colour</h4><div class="bb-row">${swatches("tcol")}<input type="color" id="bb-tcustom" class="bb-custom" value="#E6217F" aria-label="Custom text colour"></div>
        <h4>Size</h4><div class="bb-row">${[["1", "Small"], ["2", "Medium"], ["3", "Large"]].map(x => `<button type="button" class="bb-pick" data-size="${x[0]}">${x[1]}</button>`).join("")}</div>
        <h4>Effect</h4><div class="bb-row">${Object.keys(BB_FX).map(k => `<button type="button" class="bb-pick" data-fx="${k}">${BB_FX[k]}</button>`).join("")}</div>
        <h4>Text tilt</h4><input type="range" id="bb-rot" class="bb-range" min="-8" max="8" step="1" value="0" aria-label="Text tilt">
      </div>

      <div class="bb-panel" data-panel="gambar" hidden>
        <h4>Pen colour</h4><div class="bb-row">${swatches("pcol")}<input type="color" id="bb-pcustom" class="bb-custom" value="#E6217F" aria-label="Custom pen colour"></div>
        <h4>Doodle style</h4><div class="bb-row">${Object.keys(BB_MODES).map(k => `<button type="button" class="bb-pick" data-mode="${k}">${BB_MODES[k]}</button>`).join("")}</div>
        <h4>Thickness</h4><div class="bb-row">${[["0.8", "Thin"], ["1.6", "Medium"], ["3", "Thick"]].map(x => `<button type="button" class="bb-pick" data-psize="${x[0]}">${x[1]}</button>`).join("")}</div>
        <div class="bb-row"><button type="button" class="glossy-btn small chrome" id="bb-clear">🧼 Erase all doodles</button></div>
      </div>

      <div class="bb-panel" data-panel="stiker" hidden>
        <div class="bb-row">${Object.keys(BB_GRUP).map(k => `<button type="button" class="bb-pick" data-grup="${k}">${BB_GRUP[k].n}</button>`).join("")}</div>
        <div class="bb-row" id="bb-stkpal"></div>
        <div class="bb-row" id="bb-stkctl" hidden>${[["big", "＋"], ["small", "－"], ["rotl", "↺"], ["rotr", "↻"], ["flip", "⇋"], ["dup", "⧉"], ["front", "⬆"], ["del", "🗑"]].map(x => `<button type="button" class="glossy-btn small chrome" data-ctl="${x[0]}" aria-label="${x[0]}">${x[1]}</button>`).join("")}</div>
        <p class="bb-rule" style="text-align:center">Drag stickers on the paper to move them.</p>
      </div>

      <div class="bb-panel" data-panel="kertas" hidden>
        <h4>Paper</h4><div class="bb-grid" style="grid-template-columns:repeat(auto-fill,minmax(56px,1fr))">${Object.keys(BB_PAPERS).map(k => `<button type="button" class="bb-papbtn" data-paper="${k}" title="${k}" style="background:${BB_PAPERS[k].th || BB_PAPERS[k].bg}" aria-label="Paper ${k}"></button>`).join("")}</div>
        <h4>Frame</h4><div class="bb-row">${Object.keys(BB_FRAMES).map(k => `<button type="button" class="bb-pick" data-frame="${k}">${BB_FRAMES[k]}</button>`).join("")}</div>
      </div>

      <div class="bb-row"><button type="button" class="glossy-btn small chrome" id="bb-undo">↩️ Undo</button><button type="button" class="glossy-btn small secondary" id="bb-rand">🎲 Randomize</button><button type="button" class="glossy-btn small" id="bb-shuf">🎨 Shuffle colours</button></div>
      <div id="bb-err" role="alert" style="min-height:1.2em;font-weight:700;color:var(--pink-hot)"></div>
      <button type="button" class="glossy-btn" id="bb-save">📌 Pin to the Wall</button></div>
    <h3 style="font-family:var(--font-display);text-align:center">The Burn Book Wall</h3>
    <div id="bb-wall" class="bb-wall"><p style="text-align:center">Loading...</p></div></div>`;

  const ed = el.querySelector("#bb-ed"), live = el.querySelector("#bb-live");
  const mark = (attr, val) => ed.querySelectorAll(`[data-${attr}]`).forEach(b => b.setAttribute("aria-pressed", String(b.dataset[attr] === String(val))));
  const palette = () => {
    el.querySelector("#bb-stkpal").innerHTML = BB_GRUP[grup].k.map(k => {
      const v = BB_STK[k], isi = typeof v === "function" ? `<img src="${escapeHTML(v())}" alt="">` : (v.t ? `<span class="bb-stamp" style="font-size:.62rem;background:${v.bg};color:${v.fg}">${escapeHTML(v.t)}</span>` : v);
      return `<button type="button" class="bb-pal ${EMO[k] ? "emoji-pal" : ""}" data-add="${escapeHTML(k)}" aria-label="Sticker ${escapeHTML(v.t || k)}" style="${v.t ? "width:auto;padding:0 6px" : ""}">${isi}</button>`;
    }).join("");
  };
  const obyek = k => k === "nm" ? D.isi.nm : k === "ms" ? D.isi.ms : D.isi.tx[k];
  const terpilih = () => (selT === -1 ? null : obyek(selT));
  const draw = () => {
    live.innerHTML = bbPageHTML(D, true, sel, selT);
    const T = terpilih();
    el.querySelector("#bb-txctl").hidden = !T;
    el.querySelector("#bb-rot").value = (T || D.isi.ms).r;
    live.classList.toggle("penmode", tab === "gambar");
    ed.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === tab)));
    ed.querySelectorAll("[data-panel]").forEach(p => { p.hidden = p.dataset.panel !== tab; });
    el.querySelector("#bb-stkctl").hidden = sel < 0;
    mark("font", (T || D.isi.ms).f); mark("size", D.isi.ts); mark("fx", D.isi.te); mark("tcol", (T || D.isi.ms).c); mark("paper", D.isi.w);
    mark("frame", D.isi.b); mark("pcol", pen.c); mark("mode", pen.m); mark("psize", pen.w); mark("grup", grup);
  };
  palette(); draw();

  const pt = (e) => { const r = live.firstElementChild.getBoundingClientRect(); return [Math.round(((e.clientX - r.left) / r.width) * 1000) / 10, Math.round(((e.clientY - r.top) / r.height) * 1250) / 10]; };
  let drag = null;
  const addText = (x, y) => {
    D.isi.tx = D.isi.tx.filter(t => t.t.trim());
    if (D.isi.tx.length >= 15) { el.querySelector("#bb-err").textContent = "That's enough text for one page."; return; }
    D.isi.tx.push({ t: "", x: bbNum(x, 4, 96, 50), y: bbNum(y, 4, 121, 60), c: BB_PAPERS[D.isi.w].dark ? "#FFFFFF" : "#2B1030", s: 7, r: 0, f: BB_FONTS[D.isi.f].ransom ? "hand" : D.isi.f });
    selT = D.isi.tx.length - 1; sel = -1; tab = "tulis";
    const input = el.querySelector("#bb-txin"); input.value = "";
    setTimeout(() => input.focus({ preventScroll: true }), 0);
  };
  const shuffleColours = (keepPaper) => {
    if (!keepPaper) D.isi.w = pick(Object.keys(BB_PAPERS).filter(k => k !== D.isi.w));
    const gelap = !!BB_PAPERS[D.isi.w].dark;
    const pool = gelap ? ["#FFFFFF", "#FF8FC7", "#FFF27A", "#A8D8FF", "#C9A7FF"] : ["#E6217F", "#8A56E8", "#2E8BFF", "#2B1030", "#B3135E", "#0F8A5F", "#D9480F"];
    const other = old => pick(pool.filter(c => c !== old));
    D.isi.tc = other(D.isi.tc); D.isi.nc = other(D.isi.tc); D.isi.hu = 40 + Math.floor(Math.random() * 300);
    [D.isi.nm, D.isi.ms, ...D.isi.tx].forEach(t => { t.c = other(t.c); });
  };
  live.addEventListener("pointerdown", (e) => {
    if (tab === "gambar") {
      if (D.isi.st.length >= 60) { el.querySelector("#bb-err").textContent = "Your doodles are full. Erase some first."; return; }
      const [x, y] = pt(e); D.isi.st.push({ c: pen.c, w: pen.w, m: pen.m, p: [x, y, x + 0.1, y + 0.1] }); drag = { type: "pen" };
    } else {
      const s = e.target.closest(".bb-stk"), t = e.target.closest(".bb-txt");
      if (t) {
        selT = /^\d+$/.test(t.dataset.t) ? Number(t.dataset.t) : t.dataset.t; sel = -1; tab = "tulis";
        const [x, y] = pt(e), T = terpilih();
        el.querySelector("#bb-txin").value = selT === "nm" ? D.nama : selT === "ms" ? D.teks : T.t;
        drag = { type: "txt", dx: T.x - x, dy: T.y - y };
      } else if (s) { sel = Number(s.dataset.i); selT = -1; drag = { type: "stk" }; }
      else {
        const blank = tab === "tulis" && sel < 0;
        sel = -1; selT = -1; D.isi.tx = D.isi.tx.filter(v => v.t.trim());
        if (blank) { e.preventDefault(); const [x, y] = pt(e); addText(x, y); }
      }
    }
    if (drag) { live.setPointerCapture(e.pointerId); e.preventDefault(); }
    draw();
  });
  live.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const [x, y] = pt(e);
    if (drag.type === "pen") {
      const s = D.isi.st[D.isi.st.length - 1], n = s.p.length;
      if (n < 600 && Math.hypot(x - s.p[n - 2], y - s.p[n - 1]) > 0.7) { s.p.push(x, y); live.querySelector(".bb-svg").outerHTML = bbStrokesSVG(D.isi.st); }
    } else if (drag.type === "txt") {
      const T = terpilih(); if (!T) return;
      T.x = bbNum(x + drag.dx, 0, 100, 50); T.y = bbNum(y + drag.dy, 0, 125, 60);
      const n = live.querySelector(`.bb-txt[data-t="${selT}"]`); n.style.left = T.x + "%"; n.style.top = T.y * 0.8 + "%";
    } else if (sel >= 0) {
      const k = D.isi.sk[sel]; k.x = bbNum(x, 0, 100, 50); k.y = bbNum(y, 0, 125, 60);
      const n = live.querySelector(`.bb-stk[data-i="${sel}"]`); n.style.left = k.x + "%"; n.style.top = k.y * 0.8 + "%";
    }
  });
  const end = () => { drag = null; };
  live.addEventListener("pointerup", end); live.addEventListener("pointercancel", end);

  ed.addEventListener("input", (e) => {
    const id = e.target.id;
    if (id === "bb-tcustom") (terpilih() || D.isi.ms).c = e.target.value;
    else if (id === "bb-n") D.nama = e.target.value;
    else if (id === "bb-t") D.teks = e.target.value;
    else if (id === "bb-rot") (terpilih() || D.isi.ms).r = Number(e.target.value);
    else if (id === "bb-pcustom") pen.c = e.target.value;
    else if (id === "bb-txin" && selT === "nm") { D.nama = e.target.value.slice(0, 24); el.querySelector("#bb-n").value = D.nama; }
    else if (id === "bb-txin" && selT === "ms") { D.teks = e.target.value.slice(0, 140); el.querySelector("#bb-t").value = D.teks; }
    else if (id === "bb-txin" && D.isi.tx[selT]) D.isi.tx[selT].t = e.target.value;
    else return;
    draw();
  });
  ed.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset, k = D.isi.sk[sel];
    const T = terpilih();
    if (b.id === "bb-addtx") addText(50, 55 + (D.isi.tx.length % 5) * 10);
    else if (d.tx) {
      if (!T) return;
      if (d.tx === "big") T.s = bbNum(T.s + 1.5, 3, 18, 7);
      if (d.tx === "small") T.s = bbNum(T.s - 1.5, 3, 18, 7);
      if (d.tx === "rotl") T.r = rot(T.r, -10);
      if (d.tx === "rotr") T.r = rot(T.r, 10);
      if (d.tx === "del") { if (typeof selT === "number") D.isi.tx.splice(selT, 1); selT = -1; }
    }
    else if (d.tab) { tab = d.tab; if (tab !== "tulis") selT = -1; }
    else if (d.font) (T || D.isi.ms).f = d.font;
    else if (d.tcol) (T || D.isi.ms).c = d.tcol;
    else if (d.size) { D.isi.ts = Number(d.size); (T || D.isi.ms).s = (selT === "nm" ? [0, 8, 10, 13] : [0, 5.2, 6.6, 8.4])[D.isi.ts]; }
    else if (d.fx) D.isi.te = d.fx;
    else if (d.paper) {
      D.isi.w = d.paper; const gelap = !!BB_PAPERS[d.paper].dark;
      if (gelap && D.isi.tc === "#2B1030") D.isi.tc = "#FFFFFF"; if (!gelap && D.isi.tc === "#FFFFFF") D.isi.tc = "#2B1030";
      [D.isi.nm, D.isi.ms, ...D.isi.tx].forEach(t => { if (gelap && t.c === "#2B1030") t.c = "#FFFFFF"; if (!gelap && t.c === "#FFFFFF") t.c = "#2B1030"; });
      D.isi.nc = "";
    }
    else if (d.frame) D.isi.b = d.frame;
    else if (d.pcol) pen.c = d.pcol;
    else if (d.psize) pen.w = Number(d.psize);
    else if (d.mode) pen.m = d.mode;
    else if (d.grup) { grup = d.grup; palette(); }
    else if (d.add) {
      if (D.isi.sk.length >= 40) return;
      D.isi.sk.push({ k: d.add, x: 30 + Math.random() * 40, y: 40 + Math.random() * 60, s: bbDefSize(d.add), r: Math.round(Math.random() * 24 - 12), fl: 0 });
      sel = D.isi.sk.length - 1;
    }
    else if (d.ctl) {
      if (!k) return;
      if (d.ctl === "big") k.s = bbNum(k.s + 4, 8, 60, 20);
      if (d.ctl === "small") k.s = bbNum(k.s - 4, 8, 60, 20);
      if (d.ctl === "rotr") k.r = rot(k.r, 15);
      if (d.ctl === "rotl") k.r = rot(k.r, -15);
      if (d.ctl === "flip") k.fl = k.fl ? 0 : 1;
      if (d.ctl === "dup" && D.isi.sk.length < 40) { D.isi.sk.push({ ...k, x: Math.min(95, k.x + 6), y: Math.min(120, k.y + 6) }); sel = D.isi.sk.length - 1; }
      if (d.ctl === "front") { D.isi.sk.push(D.isi.sk.splice(sel, 1)[0]); sel = D.isi.sk.length - 1; }
      if (d.ctl === "del") { D.isi.sk.splice(sel, 1); sel = -1; }
    }
    else if (b.id === "bb-undo") { if (tab === "gambar") D.isi.st.pop(); else if (tab === "tulis" && D.isi.tx.length) D.isi.tx.pop(); else D.isi.sk.pop(); sel = -1; selT = -1; }
    else if (b.id === "bb-shuf") shuffleColours();
    else if (b.id === "bb-clear") D.isi.st = [];
    else if (b.id === "bb-rand") {
      D.isi.w = pick(Object.keys(BB_PAPERS)); D.isi.f = pick(Object.keys(BB_FONTS)); D.isi.b = pick(Object.keys(BB_FRAMES));
      D.isi.te = pick(Object.keys(BB_FX)); D.isi.ts = 2; D.isi.nm.f = pick(Object.keys(BB_FONTS)); D.isi.ms.f = D.isi.f;
      shuffleColours(true);
    }
    else return;
    draw();
  });

  const wall = el.querySelector("#bb-wall");
  const renderWall = (rows) => {
    wall.innerHTML = rows.length ? rows.map(r => `<article class="bb-card">${bbPageHTML(r, false, -1)}${BB_ONLINE() && r.id ? `<button type="button" class="bb-report" data-report="${Number(r.id)}">🚩 Report</button>` : ""}</article>`).join("") : "<p style=\"text-align:center\">No pages yet. Be the first!</p>";
  };
  const loadWall = async () => {
    if (APP_STATE.layar !== "burnbook") return;
    if (!BB_ONLINE()) { renderWall(local); return; }
    try { renderWall(await bbFetch("burnbook_pages?select=id,nama,teks,isi&order=created_at.desc&limit=60")); }
    catch (e) { wall.innerHTML = "<p style=\"text-align:center\">The wall couldn’t load. Try again in a bit.</p>"; }
  };
  loadWall(); el._bbReload = loadWall;
  wall.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-report]");
    if (!b || b.disabled) return;
    const id = Number(b.dataset.report);
    let sudah = []; try { sudah = JSON.parse(localStorage.getItem("bbReported") || "[]"); } catch (x) {}
    if (!sudah.includes(id)) {
      try {
        await bbFetch("rpc/lapor_halaman", { method: "POST", body: JSON.stringify({ p_id: id }) });
        sudah.push(id); localStorage.setItem("bbReported", JSON.stringify(sudah.slice(-200)));
      } catch (x) { return; }
    }
    b.disabled = true; b.textContent = "Thanks, reported";
  });
  const poll = setInterval(() => { if (APP_STATE.layar !== "burnbook" || !document.body.contains(wall)) clearInterval(poll); else loadWall(); }, 30000);

  el.querySelector("#bb-save").onclick = async () => {
    const err = el.querySelector("#bb-err"), nama = D.nama.trim(), teks = D.teks.trim();
    D.isi.tx = D.isi.tx.filter(t => t.t.trim()); selT = -1; draw();
    if (!nama || !(teks || D.isi.tx.length)) { err.textContent = "Add a name and some text first."; return; }
    const salah = bbCekTeks(nama, teks, ...D.isi.tx.map(t => t.t)); if (salah) { err.textContent = salah; return; }
    let last = 0; try { last = Number(localStorage.getItem("bbLast")) || 0; } catch (e) {}
    if (Date.now() - last < 30000) { err.textContent = "Wait a moment before pinning another page."; return; }
    const body = { nama, teks, isi: bbClean(D.isi) };
    if (JSON.stringify(body).length > 55000) { err.textContent = "Too many doodles. Erase a few first."; return; }
    try {
      if (BB_ONLINE()) await bbFetch("burnbook_pages", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(body) });
      else APP_STATE.burnBookEntries.unshift({ ...body, rotasi: 0, stiker: "💖", tipe: "pujian" });
      try { localStorage.setItem("bbLast", String(Date.now())); } catch (e) {}
      if (BB_ONLINE()) APP_STATE.burnBookEntries.unshift({ nama, teks, rotasi: 0, stiker: "💖", tipe: "pujian" });
      err.textContent = ""; SoundFX.clickGloss(); renderBurnBookScreen(el);
    } catch (e) { err.textContent = "Couldn’t pin it. Keep it kind, no links, and wait a bit between pages."; }
  };
}
