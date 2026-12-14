/* ===== v12: Cady's Diary hidup ===== */
(function () {
  const LS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const SS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = escapeHTML;
  const rng = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  let seed = LS("mgDiarySeed", 0); if (!seed) { seed = 1 + Math.floor(Math.random() * 1e6); SS("mgDiarySeed", seed); }

  /* ---- tangkap hasil kuis & halaman Burn Book buat diary ---- */
  const _bump = diaryBump;
  diaryBump = function () {
    try {
      const h = APP_STATE.hasilTerakhir;
      if (h && h.data) {
        const c = LS("mgDiaryCtx", {});
        if (h.jenis.includes("Kuis 1")) c.q1 = { k: h.data.topKode };
        else if (h.jenis.includes("Kuis 2")) c.q2 = { lv: h.data.hasil.level };
        else if (h.data.kode) c.q3 = { k: h.data.kode };
        SS("mgDiaryCtx", c);
      }
    } catch (e) {}
    return _bump.apply(this, arguments);
  };
  const _bf = bbFetch;
  bbFetch = function (path, opt) {
    try { if (/burnbook_pages/.test(path) && opt && opt.method === "POST") { const b = JSON.parse(opt.body); if (b.isi) SS("mgDiaryBB", b.isi); } } catch (e) {}
    return _bf.apply(this, arguments);
  };
  try {
    const arr = APP_STATE.burnBookEntries, _un = arr.unshift;
    arr.unshift = function (x) { try { if (x && x.isi) SS("mgDiaryBB", x.isi); } catch (e) {} return _un.apply(this, arguments); };
  } catch (e) {}

  /* ---- teks ---- */
  const NOTES = [
    ["lockers are loud. the cafeteria is louder.", "note to self: nobody noticed my shoes. good.", "found the library. a safe place. for now.", "learned today: “fetch” is not a thing yet.", "mom packed lunch. I threw nothing away. winning?", "everyone here has a plan. I have a pencil."],
    ["new lip gloss. flavor: watermelon. confidence: 40%.", "Gretchen told me a secret. I told no one. basically a vault.", "today I laughed at the right time. growth.", "Karen asked if Tuesdays count as Wednesdays. I said maybe.", "I own three pink things now. it's not a phase.", "rule of the week: never look surprised."],
    ["made a list of who sits where. don't ask why.", "smile, nod, repeat. works every time.", "Regina asked my opinion. I gave a short one. very chic.", "someone copied my hair. flattering. suspicious.", "ranked the lunch table. I'm third. working on it.", "compliments are free. I hand them out like coupons."],
    ["I don't text first. I let them wonder.", "new rule: if it's not pink, it's not happening.", "Regina's old seat looks comfy. just saying.", "my favorites list got shorter. my burn list got longer.", "they call it gossip. I call it research.", "nobody has met the old me. I buried her. politely."]
  ];
  const BONUS = {
    q1: {
      R: "Quiz day. Apparently I'm basically Regina. {I'm flattered and a little scared.|I'm flattered. Mostly ready.} She'd say “obviously.” I'm saying it too now.",
      G: "Quiz day. I got Gretchen. {Everyone's secrets sound so loud in my head now.|I know everything now. I'm using it.} I'm bringing snacks to the next meeting.",
      K: "Quiz day. Karen. {It's kind of sweet. I'd love to be that unbothered.|Unbothered is a strategy, actually.} I'll cry at a commercial later, on purpose.",
      C: "Quiz day. They put me down as “Cady.” {Just me. I don't know what that means yet.|Just me. A blank page. Perfect for rewriting.}"
    },
    q2: {
      1: "The Queen Bee quiz says “Loyal Audience.” {Someone has to clap. I clap well.|Clapping is a power move if you do it first.}",
      2: "The quiz says “Wannabe.” {Rude. Also true.|Rude. I'll fix that by Friday.}",
      3: "The quiz says “Official Member.” {I got a seat! Not the best one, but a seat.|Official. I'm ordering the matching bracelet.}",
      4: "The quiz says “Vice Queen.” {One step from the crown. I'm scared of the stairs.|One step from the crown. Stairs are for walking up.}",
      5: "The quiz says “Queen Bee.” {That's too much. I'll quietly hide the sash.|The sash looks good on me. I'm not giving it back.}"
    },
    q3: {
      A: "The lunch map put me with the Jocks. {I can't catch. I can cheer.|I can't catch. I can recruit.}",
      O: "The map says Brainiacs. {Finally, a table with a calculator.|A table with a calculator is a table with power.}",
      S: "Art Freaks table. {Glue everywhere. I'm home.|Glue everywhere. I'll make it a trend.}",
      P: "Cool Kids Corner. {Quiet, cool, no drama. Nice.|Quiet, cool, and they all know my name.}",
      G: "The Plastics' table. {I'm sitting where I swore I wouldn't.|My chair. My table. Don't touch.}",
      B: "I'm a Floater. {I can sit anywhere. Which is also nowhere.|I can sit anywhere. It's called leverage.}"
    }
  };
  const NOW = ["I eat lunch at a table now. In the open. With rules.", "I eat lunch at the table. Other people watch.", "I eat lunch at the center table. Bathrooms are for lip gloss."];
  const SECRET = { d: "Page 0 · secret", t: "If you found this: hi. The truth is I like it here. The pink, the rules, the table. {I also like being myself, a little.|I also like winning. A lot.} Don't tell Regina. Don't tell anyone. Tell Karen, she'll forget." };
  const POOLS = [["i_heart", "i_smile", "b_hello", "l_star", "bow", "i_note", "b_yes"], ["lips", "tiara", "heartshades", "b_iluv", "l_glit", "l_straw", "star", "b_xoxo", "t_pink"], ["b_wtf", "l_disco", "b_omg", "t_tiger", "leopardheart", "juicy", "b_lol"]];
  const WHO = { R: "Regina_xoxo", G: "Gretchen<3", K: "Karen_NotDumb" };

  const tierOf = l => l >= 6 ? 3 : l >= 4 ? 2 : l >= 2 ? 1 : 0;
  const okStk = k => bbHas(BB_STK, k) && typeof BB_STK[k] === "function";
  const bonusText = (t, idx, lvl) => diaryText({ t }, idx, lvl);
  const TY = { t: 0, lvl: -1 };

  function typeInto(p, e0, idx, lvl) {
    const final = diaryText(e0, idx, lvl);
    const parts = e0.t.split(/(\{[^|}]+\|[^}]+\})/).filter(Boolean), seq = [];
    parts.forEach(s => { const m = s.match(/^\{([^|}]+)\|([^}]+)\}$/); if (m) seq.push({ add: m[1] }, { wait: 380 }, { del: m[1].length }, { add: m[2] }); else seq.push({ add: s }); });
    p.innerHTML = final; p.style.minHeight = p.offsetHeight + "px";
    let buf = "", oi = 0, ci = 0;
    const finish = () => { clearTimeout(TY.t); p.innerHTML = final; p.style.minHeight = ""; p.onclick = null; p.classList.remove("typing"); };
    p.onclick = finish; p.classList.add("typing");
    (function step() {
      if (!p.isConnected) return;
      const op = seq[oi]; if (!op) { finish(); return; }
      if (op.wait) { oi++; TY.t = setTimeout(step, op.wait); return; }
      if (op.del != null) { buf = buf.slice(0, -1); op.del--; if (op.del <= 0) oi++; p.innerHTML = esc(buf) + '<span class="dy-caret">|</span>'; TY.t = setTimeout(step, 16); return; }
      buf += op.add.slice(ci, ci + 2); ci += 2; if (ci >= op.add.length) { oi++; ci = 0; }
      p.innerHTML = esc(buf) + '<span class="dy-caret">|</span>'; TY.t = setTimeout(step, 22);
    })();
  }

  function decorHTML(tier) {
    if (!tier) return "";
    const n = [0, 3, 6, 9][tier], pool = POOLS.slice(0, tier).flat().filter(okStk), r = rng(seed + tier * 101);
    if (!pool.length) return "";
    let h = "";
    for (let i = 0; i < n; i++) {
      const k = pool[Math.floor(r() * pool.length)], right = i % 2, top = Math.round(((i + .5) / n * 100) + (r() * 6 - 3)), w = 40 + Math.round(r() * 22), rot = Math.round(r() * 40 - 20);
      h += `<img class="dy-deco" src="${esc(BB_STK[k]())}" alt="" style="${right ? "right" : "left"}:-12px;top:${top}%;width:${w}px;transform:rotate(${rot}deg)">`;
    }
    return h;
  }

  function noteHTML(i, tier) {
    const r = rng(seed + i * 977 + 5); if (r() > .75) return "";
    const pool = NOTES[tier]; return `<div class="dy-note" style="transform:rotate(${Math.round(r() * 6 - 3)}deg)"><span class="dy-tape"></span>${esc(pool[Math.floor(r() * pool.length)])}</div>`;
  }

  function pinnedHTML() {
    let h = "";
    const rooms = ["grup", "R", "G", "K"]; let best = null;
    rooms.forEach(k => { const m = (ROOMS[k] && ROOMS[k].msgs) || []; for (let i = m.length - 1; i >= 0; i--) { if (WHO[m[i].f] && m[i].t) { if (!best) best = m[i]; break; } } });
    if (best) h += `<div class="dy-clip"><span class="dy-tape"></span><small>copied from my texts</small><b>${esc(WHO[best.f])}</b><span>${emoHTML(esc(best.t))}</span></div>`;
    const bb = LS("mgDiaryBB", null);
    if (bb) { try { h += `<div class="dy-polaroid"><span class="dy-tape"></span>${bbPageHTML({ isi: bb }, false, -1)}<small>my page on the wall</small></div>`; } catch (e) {} }
    return h ? `<div class="dy-pinned">${h}</div>` : "";
  }

  let ST = LS("mgDiaryStk", []), sel = -1, grp = "bubble", trayOpen = false;
  ST = ST.filter(s => s && okStk(s.k));

  renderDiaryScreen = function (el) {
    clearTimeout(TY.t); sel = -1;
    const lvl = diaryLevel(), tier = tierOf(lvl), pct = Math.round(lvl / DIARY.max * 100), ctx = LS("mgDiaryCtx", {}), secret = LS("mgDiarySecret", 0);
    const main = DIARY_ENTRIES.slice(0, lvl + 1).map((x, i) => ({ x, i })).reverse();
    const bonus = [];
    if (ctx.q1 && BONUS.q1[ctx.q1.k]) bonus.push(BONUS.q1[ctx.q1.k]);
    if (ctx.q2 && BONUS.q2[ctx.q2.lv]) bonus.push(BONUS.q2[ctx.q2.lv]);
    if (ctx.q3 && BONUS.q3[ctx.q3.k]) bonus.push(BONUS.q3[ctx.q3.k]);
    const entry = ({ x, i }) => `<article class="dy-entry${tier >= 3 && i < 2 ? " old" : ""}">${i === lvl && lvl > 0 ? `<span class="dy-new">NEW</span>` : ""}
      <div class="dy-date">${tier >= 3 ? ransomHTML(x.d) : esc(x.d)}</div><p data-i="${i}">${diaryText(x, i, lvl)}</p>${noteHTML(i, tierOf(Math.max(i, 0)))}</article>`;
    const first = main[0], rest = main.slice(1);
    const bonusHTML = bonus.map(t => `<article class="dy-entry dy-bonus"><div class="dy-date">📎 Quiz note</div><p>${bonusText(t, 3, lvl)}</p></article>`).join("");
    const nowHTML = lvl >= 3 ? `<div class="dy-then"><div><small>DAY 1 ME</small>“I ate lunch in a bathroom stall.”</div><div class="now"><small>ME NOW</small>“${esc(NOW[Math.min(2, tier - 1)] || NOW[0])}”</div></div>` : "";
    el.innerHTML = `<div style="text-align:center">
      <span class="pill-badge">📓 PRIVATE · KEEP OUT</span>
      <h2 class="chrome-title" id="dy-title">Cady's Diary</h2>
      <div class="dy-meter"><div class="score-bar-track"><div class="score-bar-fill" style="width:${pct}%"></div></div>
        <small style="font-weight:800">Plastic-o-meter: ${pct}% · ${esc(DIARY_MOODS[lvl])}</small></div></div>
    <div class="dy-book t${tier}" id="dy-book">
      ${decorHTML(tier)}
      ${first ? entry(first) : ""}
      ${bonusHTML}${pinnedHTML()}${nowHTML}
      ${rest.map(entry).join("")}
      ${secret ? `<article class="dy-entry dy-secret"><div class="dy-date">${esc(SECRET.d)}</div><p>${diaryText(SECRET, 3, lvl)}</p></article>` : ""}
      ${lvl < DIARY.max ? `<div class="dy-locked">🔒 The next entry unlocks when you finish another quiz.<br>The more you finish, the more Cady changes.</div>` : `<div class="dy-locked">That's all of it. She's fully plastic now. You did that.</div>`}
      <div id="dy-ust"></div>
    </div>
    ${lvl >= 4 && !secret ? `<p class="dy-psst">psst. try tapping her name.</p>` : ""}
    <div class="dy-tools"><button type="button" class="glossy-btn small" id="dy-stk-btn">🎀 Stickers</button><span id="dy-ctl" hidden>
      <button type="button" class="glossy-btn small chrome" data-c="m" aria-label="Smaller">−</button><button type="button" class="glossy-btn small chrome" data-c="p" aria-label="Bigger">+</button><button type="button" class="glossy-btn small chrome" data-c="r" aria-label="Rotate">⟳</button><button type="button" class="glossy-btn small chrome" data-c="d" aria-label="Remove">🗑</button></span></div>
    <div class="dy-tray" id="dy-tray" hidden></div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:10px">
      <button type="button" class="glossy-btn small" data-action="open-quiz1">💬 Which Plastic?</button>
      <button type="button" class="glossy-btn small secondary" data-action="open-quiz2">📱 Queen Bee</button>
      <button type="button" class="glossy-btn small secondary" data-action="open-quiz3">🗺️ Lunch Map</button>
      <button type="button" class="glossy-btn small chrome" id="dy-reset">↺ Reset Cady</button></div>`;
    el.querySelector("#dy-reset").onclick = () => { DIARY.completions = 0; diarySave(); TY.lvl = -1; try { localStorage.removeItem("mgDiaryCtx"); } catch (e) {} renderDiaryScreen(el); };
    bindTitle(el); bindStickers(el);
    if (first && !REDUCE && TY.lvl !== lvl) { TY.lvl = lvl; const p = el.querySelector(`.dy-entry p[data-i="${first.i}"]`); if (p) typeInto(p, first.x, first.i, lvl); }
    else TY.lvl = lvl;
  };

  function bindTitle(el) {
    const t = el.querySelector("#dy-title"); let n = 0, tm = 0;
    t.style.cursor = "pointer";
    t.onclick = () => {
      n++; clearTimeout(tm); tm = setTimeout(() => { n = 0; }, 3000);
      if (n >= 5 && !LS("mgDiarySecret", 0)) { SS("mgDiarySecret", 1); try { SoundFX.clickGloss(); } catch (e) {} popToast("📓", "Secret page", "You found a hidden page in the diary."); renderDiaryScreen(el); }
    };
  }

  function bindStickers(el) {
    const book = el.querySelector("#dy-book"), layer = el.querySelector("#dy-ust"), tray = el.querySelector("#dy-tray"), ctl = el.querySelector("#dy-ctl");
    const save = () => SS("mgDiaryStk", ST);
    const style = (s, i) => `left:${s.x}%;top:${s.y}px;width:${s.s}px;transform:translate(-50%,-50%) rotate(${s.r}deg)`;
    const paint = () => { layer.innerHTML = ST.map((s, i) => `<img class="dy-ust${i === sel ? " sel" : ""}" data-i="${i}" src="${esc(BB_STK[s.k]())}" style="${style(s, i)}" alt="" draggable="false">`).join(""); ctl.hidden = sel < 0; };
    const drawTray = () => {
      tray.hidden = !trayOpen; if (!trayOpen) return;
      const gs = Object.keys(BB_GRUP).filter(g => g !== "cap" && g !== "emoji" && BB_GRUP[g].k.some(okStk));
      if (!gs.includes(grp)) grp = gs[0];
      tray.innerHTML = `<div class="dy-gtabs">${gs.map(g => `<button type="button" class="bb-pick${g === grp ? " on" : ""}" data-g="${g}">${esc(BB_GRUP[g].n)}</button>`).join("")}</div>
        <div class="dy-pal">${BB_GRUP[grp].k.filter(okStk).map(k => `<button type="button" data-k="${k}" aria-label="Add sticker"><img src="${esc(BB_STK[k]())}" alt=""></button>`).join("")}</div>
        <small>Tap a sticker to add it, then drag it onto the page. Tap one on the page to resize or remove it.</small>`;
      tray.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { grp = b.dataset.g; drawTray(); });
      tray.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        if (ST.length >= 30) return;
        const h = book.offsetHeight; ST.push({ k: b.dataset.k, x: 40 + Math.round(Math.random() * 20), y: Math.round(Math.min(h - 40, 120 + Math.random() * 100)), s: bbDefSize(b.dataset.k) * 3, r: Math.round(Math.random() * 24 - 12) });
        sel = ST.length - 1; save(); paint();
      });
    };
    el.querySelector("#dy-stk-btn").onclick = () => { trayOpen = !trayOpen; drawTray(); };
    ctl.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
      const s = ST[sel]; if (!s) return; const c = b.dataset.c;
      if (c === "m") s.s = Math.max(24, s.s - 8); else if (c === "p") s.s = Math.min(200, s.s + 8); else if (c === "r") s.r = (s.r + 15) % 360;
      else { ST.splice(sel, 1); sel = -1; }
      save(); paint();
    });
    let drag = null;
    layer.addEventListener("pointerdown", ev => {
      const im = ev.target.closest(".dy-ust"); if (!im) return; ev.preventDefault();
      sel = +im.dataset.i; drag = { i: sel, id: ev.pointerId }; try { im.setPointerCapture(ev.pointerId); } catch (e) {} paint();
    });
    layer.addEventListener("pointermove", ev => {
      if (!drag) return; const r = book.getBoundingClientRect(), s = ST[drag.i]; if (!s) return;
      s.x = Math.max(2, Math.min(98, Math.round((ev.clientX - r.left) / r.width * 1000) / 10)); s.y = Math.max(10, Math.min(r.height - 10, Math.round(ev.clientY - r.top)));
      const im = layer.querySelector(`[data-i="${drag.i}"]`); if (im) im.style.cssText = style(s, drag.i);
    });
    const end = () => { if (drag) { drag = null; save(); paint(); } };
    layer.addEventListener("pointerup", end); layer.addEventListener("pointercancel", end);
    book.addEventListener("pointerdown", ev => { if (!ev.target.closest(".dy-ust") && sel >= 0) { sel = -1; paint(); } });
    paint(); drawTray();
  }
})();
