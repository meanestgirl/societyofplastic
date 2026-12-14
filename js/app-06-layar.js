/* ==========================================================================
   BAGIAN F: RENDER SEMUA LAYAR APLIKASI
   ========================================================================== */
function renderCurrentScreen() {
  const container = document.getElementById("window-content");
  switch (APP_STATE.layar) {
    case "home":
      renderHomeScreen(container);
      break;
    case "gate1":
      renderGate1Screen(container);
      break;
    case "quiz1":
      renderQuiz1Screen(container);
      break;
    case "result1":
      renderResult1Screen(container);
      break;
    case "quiz2":
      renderQuiz2Screen(container);
      break;
    case "result2":
      renderResult2Screen(container);
      break;
    case "quiz3":
      renderQuiz3Screen(container);
      break;
    case "result3":
      renderResult3Screen(container);
      break;
    case "plastics":
      renderPlasticsScreen(container);
      break;
    case "burnbook":
      renderBurnBookScreen(container);
      break;
    case "inbox":
      renderInboxScreen(container);
      break;
    case "diary":
      renderDiaryScreen(container);
      break;
  }
  attachHoloTiltListeners();
}

const PLASTIC_QUOTES = [
  "Wednesdays we wear pink. Thursdays we wear opinions.",
  "Stop trying to make fetch happen. It's not going to happen.",
  "You can't sit with us. (The seat is emotionally reserved.)",
  "Get in, loser. We're going shopping for lip gloss.",
  "The limit does not exist. Neither does my patience.",
  "Is butter a carb? Asking for Karen.",
  "Four for you, Glen Coco. None for the rest of you.",
  "Fer sher. Grool. Fetch. Repeat."
];
const PLASTICS = [
  { k: "R", tag: "Queen Bee • Center Table", line: "She doesn't hate you. She just ranks you.", rule: "Wednesdays = pink. No negotiation.", meter: 100 },
  { k: "G", tag: "Chief of Hot Gossip", line: "Her hair is so big because it's full of secrets.", rule: "Keeps trying to make fetch happen. It's not happening.", meter: 88 },
  { k: "K", tag: "Sunshine • Weather Girl", line: "I'm a mouse, duh. Every Halloween. Every year.", rule: "Is butter a carb? Ask Karen.", meter: 76 }
];
function plasticStripHTML() {
  return `<div class="plastics-strip">${PLASTICS.map((p, i) => {
    const c = DATA_KARAKTER[p.k];
    return `<button type="button" class="plastic-mini" data-action="open-plastics"><span class="plastic-badge">PLASTIC #${i + 1}</span><div class="plastic-photo">${renderSlotHTML(IMAGES[c.slot], c.slot)}</div><b>${escapeHTML(c.nama)}</b></button>`;
  }).join("")}</div>`;
}
function renderHomeScreen(el) {
  const q = PLASTIC_QUOTES[Math.floor(Math.random() * PLASTIC_QUOTES.length)];
  el.innerHTML = `
    <div style="text-align:center; padding:8px 4px;">
      <span class="pill-badge">★ THE PLASTICS EDITION ★</span>
      <h2 class="chrome-title">Secrets of Burnbook</h2>
      <p style="font-size:1.05rem; max-width:560px; margin:8px auto 14px; line-height:1.5;">
        Hi, new girl. 💅 Welcome to the only page in school with a seat chart <em>and</em> a grudge list. Take a quiz, find your table, and don't wear sweatpants on a Monday.
      </p>
      <button type="button" class="glossy-btn cta-utama" data-action="open-quiz1">👑 Which Plastic are you? Take the quiz</button>
      <div class="plastics-banner">
        <div class="plastics-marquee-title">💗 MEET THE PLASTICS 💗</div>
        <figure class="cast-photo"><div class="tape-strip"></div><img src="assets/img/6c49ce3172.jpg" alt="The Plastics and the new girl"></figure>
        ${plasticStripHTML()}
        <p class="plastic-quote">“${escapeHTML(q)}”</p>
        <button type="button" class="glossy-btn small" data-action="open-plastics">💅 Open The Plastics.exe</button>
      </div>
      ${IMAGES.fotoGeng ? `<figure class="geng-foto"><div class="tape-strip"></div><img src="${escapeHTML(IMAGES.fotoGeng)}" alt="The girls say shh"><figcaption>Don't tell anyone, okay? ♡</figcaption></figure>` : ""}
      <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:12px; margin-bottom:18px;">
        <div class="holo-card hero-card" style="text-align:left;">
          <div style="font-family:var(--font-hand); color:var(--pink-hot); font-size:1.35rem; transform:rotate(-3deg); display:inline-block;">start here, bestie ♡</div>
          <div class="card-stk" aria-hidden="true">${stk(27, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(43, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0; font-size:1.4rem;">1. Which Plastic Are You?</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            An AIM chat with Regina_xoxo &amp; the girls. Includes an acceptance letter and a mix CD. You're welcome.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-quiz1">Enter The Chat</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(48, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(22, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">2. How Queen Bee Are You?</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            Reply to 5 flip-phone texts before the bell. Choose wisely. Or don't. Fetch.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-quiz2">Open Flip Phone</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(29, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(16, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">3. Where Do You Sit?</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            A teen-mag quiz that drops your pawn on a lunch table. Spoiler: you can't sit with us.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-quiz3">Check The Map</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(35, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(0, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">4. The Plastics</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            The handbook, the rules, the rankings. Plus Cady, the wannabe who learned too fast.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-plastics">Read The Handbook</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(1, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(46, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">5. Text Inbox</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            One chat room per Plastic, plus the group chat that discusses your quiz result. Reply at your own risk.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-inbox">Open Inbox</button>
        </div>
        <div class="holo-card" style="text-align:left;">
          <div class="card-stk" aria-hidden="true">${stk(37, 92, -7)}</div><div class="card-stk corner" aria-hidden="true">${stk(42, 70, 11)}</div>
          <h3 style="font-family:var(--font-display); margin:4px 0;">6. Cady's Diary</h3>
          <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 12px;">
            Her entries get more plastic every time you finish a quiz. You did this to her.
          </p>
          <button type="button" class="glossy-btn small" data-action="open-diary">Read Diary</button>
        </div>
        
      </div>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; border-top:2px dashed var(--pink-bubblegum); padding-top:14px;">
        <button type="button" class="glossy-btn secondary small" data-action="open-burnbook">📔 Burn Book Scrapbook</button>
      </div>
    </div>
  `;
}

function renderPlasticsScreen(el) {
  const cady = DATA_KARAKTER.C;
  el.innerHTML = `
    <div style="text-align:center;">
      <span class="pill-badge">💅 THE PLASTICS 💅</span>
      <h2 class="chrome-title">The Plastics</h2>
      <p style="margin:6px auto 14px; max-width:520px;">Three girls. One table. Zero chill. If you're reading this, you're not one of them (yet).</p>
      <figure class="cast-photo wide"><div class="tape-strip"></div><img src="assets/img/3a0ea0310c.jpg" alt="The girls, mid-gossip"><figcaption>caught staring. rude.</figcaption></figure>
    </div>
    <div class="plastics-grid">
      ${PLASTICS.map((p, i) => {
        const c = DATA_KARAKTER[p.k];
        return `<article class="holo-card plastic-card">
          <span class="plastic-badge">PLASTIC #${i + 1}</span>
          <div class="plastic-photo big">${renderSlotHTML(IMAGES[c.slot], c.slot)}</div>
          <h3 style="font-family:var(--font-display); margin:6px 0 0;">${escapeHTML(c.nama)}</h3>
          <p class="pl-tag">${escapeHTML(p.tag)}</p>
          <p style="font-size:0.9rem; margin:4px 0;">“${escapeHTML(p.line)}”</p>
          <p class="pl-rule">📜 ${escapeHTML(p.rule)}</p>
          <div class="score-bar-track"><div class="score-bar-fill" style="width:${p.meter}%"></div></div>
          <small style="font-weight:700;">Plastic-o-meter: ${p.meter}%</small>
        </article>`;
      }).join("")}
    </div>
    <div class="holo-card" style="margin-top:14px; display:flex; gap:14px; align-items:center;">
      <div class="plastic-photo" style="width:86px; height:110px; flex-shrink:0;">${renderSlotHTML(IMAGES.cady, "cady")}</div>
      <div>
        <span class="plastic-badge" style="background:#C9A7FF;">WANNABE PLASTIC</span>
        <h3 style="font-family:var(--font-display); margin:4px 0 2px;">Cady</h3>
        <p style="margin:0; font-size:0.9rem;">${escapeHTML(cady.roast)}</p>
      </div>
    </div>
    <section class="rules-poster" aria-label="Mean Girls Rules">
      <h3 class="rules-title">Mean Girls</h3>
      <div class="rules-head"><span class="dots"></span><h3 class="rules-title">Rules</h3><span class="dots"></span></div>
      <ol class="rules-list">
        <li>On Mondays, wear coloured shoes.</li>
        <li>On Tuesdays, wear shirts with slogans on them.</li>
        <li>On Wednesdays, wear pink.</li>
        <li>On Fridays, wear jeans or track pants.</li>
        <li>Never wear hoop earrings, they are Regina's thing.</li>
        <li>Always match your shoes to your skirt colour, unless they are boots.</li>
        <li>Never wear a tank top two days in a row.</li>
        <li>Only wear your hair in a ponytail once a week.</li>
      </ol>
      <p class="rules-foot">Rules are subject to Regina's mood. You can't sit with us.</p>
    </section>
    <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px;">
      <button type="button" class="glossy-btn small" data-action="open-quiz1">💬 Which Plastic Are You?</button>
      <button type="button" class="glossy-btn secondary small" data-action="open-burnbook">📔 Burn Book</button>
    </div>
  `;
}

function renderGate1Screen(el) {
  el.innerHTML = `
    <div style="text-align:center; padding:16px 8px;">
      <div style="width:90px;height:90px;margin:0 auto 10px;">
        ${renderSlotHTML(IMAGES.mahkota, "mahkota")}
      </div>
      <h2 class="chrome-title" style="font-size:2rem;">Hold Up, Sweetie.</h2>
      <p style="font-size:1.1rem; font-weight:700; margin:10px 0 18px;">
        “Are you sure you can sit with us?”
      </p>
      <div id="gate-reply-area" style="min-height:36px; margin-bottom:14px;"></div>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">
        <button type="button" class="glossy-btn" id="gate-yes-btn">Duh. Obviously.</button>
        <button type="button" class="glossy-btn secondary" id="gate-shy-btn">Yes, but I’m pretending to be shy</button>
      </div>
    </div>
  `;

  document.getElementById("gate-yes-btn").onclick = () => {
    SoundFX.chatPing();
    document.getElementById("gate-reply-area").innerHTML =
      `<span class="pill-badge">Regina_xoxo: “So confident. Cute. We’ll see.”</span>`;
    setTimeout(() => startQuiz1Session("quiz1"), 850);
  };

  document.getElementById("gate-shy-btn").onclick = () => {
    SoundFX.chatPing();
    document.getElementById("gate-reply-area").innerHTML =
      `<span class="pill-badge">Gretchen&lt;3: “Aww, so humble! Come sit!”</span>`;
    setTimeout(() => startQuiz1Session("quiz1"), 850);
  };
}

function startQuiz1Session(mode) {
  APP_STATE.q1Urutan = shuffleArray(DATA_KUIS_1).map(q => ({
    ...q,
    opsiAcak: shuffleArray(q.opsi)
  }));
  APP_STATE.q1Index = 0;
  APP_STATE.q1Skor = { R: 0, G: 0, K: 0, C: 0 };
  navigateWithDiary(mode, mode === "quiz1" ? "AIM_Chat_Plastics.exe" : "BFF_Test.exe", "💬");
}

function renderQuiz1Screen(el) {
  const q = APP_STATE.q1Urutan[APP_STATE.q1Index];
  const progressPct = Math.round(((APP_STATE.q1Index + 1) / APP_STATE.q1Urutan.length) * 100);
  const playerLabel = "Cafeteria Chat";

  el.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px;">
      <span class="pill-badge">${playerLabel} • Message ${APP_STATE.q1Index + 1} of ${APP_STATE.q1Urutan.length}</span>
      <span style="font-size:0.82rem; font-weight:700;">${progressPct}%</span>
    </div>

    <div class="ym-chat-box">
      <div class="ym-sender-row">
        <div class="ym-avatar">${renderSlotHTML(IMAGES[q.avatarSlot], q.avatarSlot)}</div>
        <div>
          <strong style="color:var(--pink-hot); font-size:0.98rem;">${escapeHTML(q.pengirim)}</strong>
          <div style="font-size:0.76rem; color:var(--text-muted);" id="ym-typing-status">
            typing<span class="typing-dots"><span></span><span></span><span></span></span>
          </div>
        </div>
      </div>
      <div class="ym-bubble" id="ym-question-bubble" style="opacity:0.45;">
        <em>Menunggu pesan masuk...</em>
      </div>
    </div>

    <div class="options-stack" id="ym-options-area" style="opacity:0.35; pointer-events:none;">
      ${q.opsiAcak.map((opt, idx) => `
        <button type="button" class="option-choice-btn" data-opt-idx="${idx}">
          💌 ${escapeHTML(opt.teks)}
        </button>
      `).join("")}
    </div>
  `;

  const revealDelay = isReducedMotion() ? 50 : 750;
  setTimeout(() => {
    const bubble = document.getElementById("ym-question-bubble");
    const status = document.getElementById("ym-typing-status");
    const opts = document.getElementById("ym-options-area");
    if (!bubble) return;
    bubble.style.opacity = "1";
    bubble.textContent = `“${q.teks}”`;
    status.textContent = "Online • Just now";
    opts.style.opacity = "1";
    opts.style.pointerEvents = "auto";
    SoundFX.chatPing();
    if (q.buzz && !isReducedMotion()) {
      const win = document.getElementById("main-window");
      win.classList.remove("buzz-anim");
      void win.offsetWidth;
      win.classList.add("buzz-anim");
    }
  }, revealDelay);

  el.querySelectorAll(".option-choice-btn").forEach(btn => {
    btn.onclick = () => {
      SoundFX.clickGloss();
      const chosen = q.opsiAcak[Number(btn.dataset.optIdx)];
      Object.keys(chosen.skor).forEach(k => {
        APP_STATE.q1Skor[k] = (APP_STATE.q1Skor[k] || 0) + chosen.skor[k];
      });

      if (APP_STATE.q1Index + 1 < APP_STATE.q1Urutan.length) {
        APP_STATE.q1Index += 1;
        renderQuiz1Screen(el);
      } else {
        const computed = computeQuiz1Result();
        {
          APP_STATE.hasilTerakhir = { jenis: "Kuis 1: Geng Kantin", data: computed };
          navigateWithDiary("result1", "Your_Clique.doc", "👑", () => {
            spawnConfettiBurst(60, 8000);
            spawnFlyingBurnBookPages();
          });
        }
      }
    };
  });
}

function computeQuiz1Result() {
  const pct = calculateLargestRemainderPercentages(APP_STATE.q1Skor);
  const sorted = Object.keys(pct)
    .map(k => ({ kode: k, persen: pct[k] }))
    .sort((a, b) => b.persen - a.persen);

  const top1 = sorted[0];
  const top2 = sorted[1];
  let tipeKhusus = "normal";
  let gelarKhusus = "";
  let topKode = top1.kode;

  if (top1.persen >= 55) {
    tipeKhusus = "queen_mutlak";
    gelarKhusus = "👑 ABSOLUTE QUEEN BEE — The Center Table Is Officially Yours!";
  } else if (top1.persen < 24) {
    tipeKhusus = "plastik_gagal";
    gelarKhusus = "Not Plastic Enough for Any Table, But Still Loved.";
  } else if (top1.persen - top2.persen < 8) {
    tipeKhusus = "campuran";
    gelarKhusus = `${DATA_KARAKTER[top1.kode].nama} undercover as ${DATA_KARAKTER[top2.kode].nama}`;
  }

  return {
    pct,
    sorted,
    top1,
    top2,
    topKode,
    tipeKhusus,
    gelarKhusus,
    nomorAnggota: "PLK-" + Math.floor(1000 + Math.random() * 9000)
  };
}

const INSPO = {
 R:{aw:["Queen of the Center Table","Ratu Meja Tengah"],why:["for making the whole cafeteria pretend not to stare","karena bikin sekantin pura-pura nggak ngelirik"],dest:["Center Table","Meja Tengah"],rc:[["Lip gloss","Lip gloss","$120"],["“Do not disturb” aura","Aura “jangan ganggu”","FREE"],["Apologies","Maaf","SOLD OUT"]]},
 G:{aw:["Hot Gossip Correspondent","Reporter Gosip Terpanas"],why:["for knowing everything before the bell even rings","karena tau segalanya sebelum bel bunyi"],dest:["Wherever the Drama Is","Ke Mana Pun Ada Dramanya"],rc:[["Secrets (big hair)","Rahasia (rambut gede)","$0"],["“Don’t tell anyone”","“Jangan bilang siapa-siapa”","x12"],["Spare comb","Sisir cadangan","$3"]]},
 K:{aw:["Sunshine Hall of Fame","Hall of Fame Si Ceria"],why:["for predicting rain with her hair tips","karena bisa nebak hujan dari ujung rambut"],dest:["Candy Land (wrong turn)","Negeri Permen (kesasar)"],rc:[["Strawberry candy","Permen stroberi","$1"],["Brain cells","Sel otak","?"],["Good vibes","Good vibes","UNLIMITED"]]},
 C:{aw:["Fastest Learner Ever","Murid Baru Paling Cepet Adaptasi"],why:["for going from plain tees to full pink in 2 weeks","karena dari kaos polos jadi pink semua cuma 2 minggu"],dest:["Every Table (Floater Pass)","Semua Meja (Tiket Floater)"],rc:[["Pink top","Atasan pink","$25"],["Math skills (hidden)","Skill matematika (disembunyiin)","$0"],["Real self","Diri sendiri","LOST?"]]}
};
function inspoCardsHTML(c, res) {
  const id = MG_LANG === "id" ? 1 : 0, I = INSPO[c.kode]; if (!I) return "";
  const nm = escapeHTML(((typeof userName === "function" && userName()) || "Cady")), no = escapeHTML(res.nomorAnggota), pct = res.top1.persen;
  const L = (en, idn) => id ? idn : en;
  return `<div class="insp-row" aria-label="${L("Your goodies", "Koleksi hasil lo")}">
   <div class="insp-cert"><small>${L("ACHIEVEMENT", "PENGHARGAAN")}</small><h4>${escapeHTML(I.aw[id])}</h4><p>${L("presented to", "diberikan ke")} <b>${nm}</b><br>${escapeHTML(I.why[id])}</p><b class="seal">wow!</b></div>
   <div class="insp-pass"><small>✈ PLASTIC AIRLINES · VIP</small><h4>${escapeHTML(I.dest[id])}</h4><p>${L("Passenger", "Penumpang")}: <b>${nm}</b><br>${L("Flight", "Penerbangan")} ${no} · ${L("Seat", "Kursi")} ${pct}A<br>${L("Regret only. No refunds.", "Nyesel doang. Nggak ada refund.")}</p><div class="insp-bar"></div></div>
   <div class="insp-rcpt"><b>${L("PLASTIC RECEIPT", "STRUK PLASTIC")}</b>${I.rc.map(r => `<p><span>${escapeHTML(r[id])}</span><span>${escapeHTML(r[2])}</span></p>`).join("")}<p><b>${L("PLASTIC LEVEL", "LEVEL PLASTIK")}</b><b>${pct}%</b></p><div class="insp-bar"></div></div>
   <div class="insp-id"><h4>Pretty Girl Ave.</h4><p>${L("Issued to", "Atas nama")}: <b>${nm}</b><br>${L("Place of birth", "Tempat lahir")}: ${escapeHTML(I.dest[id])}<br>ID: ${no}<br><i>${L("Use of the back entrance may result in sanctions.", "Lewat pintu belakang bisa kena sanksi.")}</i></p></div>
  </div>`;
}
function renderResult1Screen(el) {
  const res = APP_STATE.hasilTerakhir && APP_STATE.hasilTerakhir.data ? APP_STATE.hasilTerakhir.data : computeQuiz1Result();
  const charMain = DATA_KARAKTER[res.topKode];
  const charSecond = DATA_KARAKTER[res.top2.kode];


  el.innerHTML = `
    <div class="holo-card">
      <div style="display:flex; flex-wrap:wrap; gap:16px; align-items:center; justify-content:space-between;">
        <div style="display:flex; gap:14px; align-items:center; flex:1; min-width:240px;">
          <div style="width:110px; height:146px; flex-shrink:0;">
            ${renderSlotHTML(IMAGES[charMain.slot], charMain.slot)}
          </div>
          <div>
            ${res.gelarKhusus ? `<span class="pill-badge" style="margin-bottom:6px;">${escapeHTML(res.gelarKhusus)}</span>` : ""}
            ${["R","G","K"].includes(charMain.kode) ? `<span class="plastic-badge" style="margin-bottom:6px;">💅 OFFICIAL PLASTIC</span><br>` : ""}<h2 class="chrome-title" style="font-size:1.95rem;">
              ${escapeHTML(charMain.nama)} (${res.top1.persen}%)
            </h2>
            <p style="font-weight:700; color:var(--pink-hot); margin:2px 0 6px;">${escapeHTML(charMain.julukan)}</p>
            <p style="margin:0 0 6px; font-size:0.94rem;">“${escapeHTML(charMain.roast)}”</p>
            <p style="margin:0; font-size:0.9rem;">${escapeHTML(charMain.deskripsi)}</p>
            ${res.tipeKhusus === "campuran" ? `
              <p style="margin:6px 0 0; font-size:0.86rem; background:var(--pink-soft); padding:6px 10px; border-radius:10px;">
                <strong>Your Second Side (${escapeHTML(charSecond.nama)} ${res.top2.persen}%):</strong> ${escapeHTML(charSecond.deskripsi)}
              </p>
            ` : ""}
            <p style="margin:8px 0 0; font-weight:700; color:var(--pink-hot); font-size:0.9rem;">
              💖 ${escapeHTML(charMain.penguat)}
            </p>
          </div>
        </div>
      </div>

      <div style="margin-top:16px; padding-top:12px; border-top:2px dashed var(--pink-bubblegum);">
        <strong style="display:block; margin-bottom:8px; font-size:0.9rem;">Your Cafeteria DNA (Total 100%):</strong>
        ${res.sorted.map(item => `
          <div class="score-bar-row">
            <div class="score-bar-label">
              <span>${escapeHTML(DATA_KARAKTER[item.kode].nama)}</span>
              <span>${item.persen}%</span>
            </div>
            <div class="score-bar-track">
              <div class="score-bar-fill" style="width:${item.persen}%;"></div>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="tab-strip" role="tablist">
        <button type="button" class="glossy-btn small ${APP_STATE.q1TabHasil === "surat" ? "" : "chrome"}" data-q1tab="surat">💌 A. Acceptance Letter</button>
        <button type="button" class="glossy-btn small ${APP_STATE.q1TabHasil === "kartu" ? "" : "chrome"}" data-q1tab="kartu">🪪 B. Member Card</button>
        <button type="button" class="glossy-btn small ${APP_STATE.q1TabHasil === "cd" ? "" : "chrome"}" data-q1tab="cd">💿 C. Mix CD &amp; Away Message</button>
      </div>

      <div id="q1-tab-panel" style="background:var(--input-bg); border:2px solid var(--pink-bubblegum); border-radius:16px; padding:14px;"></div>
      ${inspoCardsHTML(charMain, res)}

      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;" id="q1-share-area">
        <button type="button" class="glossy-btn small" id="copy-q1-btn">💾 Save my result image</button>
        <button type="button" class="glossy-btn secondary small" data-action="open-quiz1">🔄 Retake it, I’m not done</button>
      </div>
    </div>

    ${renderCrossPromoFooter("quiz1")}
  `;

  renderQ1TabContent(charMain, res);

  el.querySelectorAll("[data-q1tab]").forEach(btn => {
    btn.onclick = () => {
      SoundFX.clickGloss();
      APP_STATE.q1TabHasil = btn.dataset.q1tab;
      renderResult1Screen(el);
    };
  });

  document.getElementById("copy-q1-btn").onclick = () => {
    SoundFX.clickGloss(); saveResultImage();
  };
}

function renderQ1TabContent(charMain, res) {
  const panel = document.getElementById("q1-tab-panel");
  if (!panel) return;

  if (APP_STATE.q1TabHasil === "surat") {
    panel.innerHTML = `
      <div style="border:2px dashed var(--pink-hot); padding:14px; border-radius:12px; background:var(--card-bg);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong>OFFICIAL PLASTICS ACCEPTANCE LETTER</strong>
          <span class="pill-badge">No. ${escapeHTML(res.nomorAnggota)}</span>
        </div>
        <p style="margin:10px 0;">
          “You are hereby <strong>ACCEPTED</strong> at our table. Terms and conditions apply, and we reserve the right to change our minds at any time.”
        </p>
        <p style="font-size:0.84rem; color:var(--text-muted); margin:0 0 8px;">
          Special terms: bring spare lip gloss, be ready for sudden drama, and never leak the contents of this letter to the next table.
        </p>
        <div class="sig-line"><span>Signed,</span><span class="sig">${escapeHTML(charMain.nama)}</span><span style="color:var(--pink-hot)">♥</span></div>
      </div>
    `;
  } else if (APP_STATE.q1TabHasil === "kartu") {
    panel.innerHTML = `
      <div style="max-width:360px; margin:0 auto; border:3px solid var(--pink-hot); border-radius:16px; padding:12px; background:linear-gradient(135deg, #FFD6EC, #E6D6FF); color:#2B1030;">
        <div style="display:flex; justify-content:space-between; font-weight:700; font-size:0.78rem; border-bottom:1.5px solid #E6217F; padding-bottom:4px; margin-bottom:8px;">
          <span>LAMINATED MEMBER CARD</span>
          <span>${escapeHTML(res.nomorAnggota)}</span>
        </div>
        <div style="display:flex; gap:12px; align-items:center;">
          <div style="width:74px; height:96px; flex-shrink:0;">
            ${renderSlotHTML(IMAGES[charMain.slot], charMain.slot)}
          </div>
          <div>
            <div style="font-family:var(--font-display); font-size:1.15rem;">${escapeHTML(charMain.nama)}</div>
            <div style="font-size:0.8rem; font-weight:700;">${escapeHTML(charMain.julukan)}</div>
            <div style="margin-top:8px; font-size:0.74rem; background:#FFF27A; padding:3px 8px; border-radius:8px; display:inline-block; font-weight:700;">
              “Valid until someone more interesting shows up.”
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <div>
        <div class="cd-case">
          <div class="cd-disc">${IMAGES.cd ? `<img src="${escapeHTML(IMAGES.cd)}" alt="">` : "💿"}</div>
          <div class="cd-sleeve">
            <strong class="cd-title">${escapeHTML(charMain.nama)}’s Burn Mix CD</strong>
            <ul class="cd-tracks">${charMain.lagu.map(l => `<li>${escapeHTML(l)}</li>`).join("")}</ul>
          </div>
        </div>
        <strong style="font-size:0.86rem;">3 Clique Rules:</strong>
        <ol style="margin:4px 0 10px; padding-left:18px; font-size:0.84rem;">
          ${charMain.aturan.map(a => `<li>${escapeHTML(a)}</li>`).join("")}
        </ol>
        <strong style="font-size:0.86rem;">3 Hot Rumors:</strong>
        <ul style="margin:4px 0 10px; padding-left:18px; font-size:0.84rem;">
          ${charMain.gosip.map(g => `<li>“${escapeHTML(g)}”</li>`).join("")}
        </ul>
        <label for="aim-away-input" style="display:block; font-size:0.82rem; font-weight:700; margin-bottom:4px;">
          Your AIM away message (AOL Instant Messenger status, max 60 characters):
        </label>
        <input id="aim-away-input" type="text" maxlength="60" value="${escapeHTML(APP_STATE.q1AwayMsg)}"
          style="width:100%; padding:8px 12px; border-radius:12px; border:2px solid var(--pink-hot); background:var(--card-bg); color:var(--text-main); font-family:var(--font-body);">
      </div>
    `;
    const input = document.getElementById("aim-away-input");
    input.oninput = () => {
      APP_STATE.q1AwayMsg = input.value;
    };
  }
}

function renderQuiz2Screen(el) {
  const q = DATA_KUIS_2[APP_STATE.q2Index];
  const screen = `<div class="ph-ui"><div class="ph-bar"><span>✉ New Message</span><span>2004</span></div>
    <div class="ph-sms"><div class="sms-header"><span class="fp-av sm" style="width:30px;height:30px">${IMAGES.fotoKontakRegina ? `<img src="${escapeHTML(IMAGES.fotoKontakRegina)}" alt="">` : "💗"}</span><span>Regina_xoxo</span></div>
      <p>“${escapeHTML(q.teks)}”</p></div></div>`;
  el.innerHTML = `
    <div style="text-align:center; margin-bottom:6px;">
      <span class="pill-badge">TEXT ${APP_STATE.q2Index + 1} OF ${DATA_KUIS_2.length}</span>
    </div>
    ${phoneHTML(screen)}
    <div class="options-stack" style="max-width:520px;margin:0 auto;">
      <div style="font-size:0.78rem; color:#683A73; text-align:center; font-weight:700;">Pick your reply ▼</div>
      ${q.opsi.map((opt, idx) => `
        <button type="button" class="option-choice-btn" style="padding:10px 12px; font-size:0.9rem;" data-q2idx="${idx}">
          📲 ${escapeHTML(opt.teks)}
        </button>
      `).join("")}
    </div>
  `;
  el.querySelectorAll("[data-q2idx]").forEach(btn => {
    btn.onclick = () => {
      SoundFX.phoneBeep();
      const chosen = q.opsi[Number(btn.dataset.q2idx)];
      APP_STATE.q2Total += chosen.poin;
      if (APP_STATE.q2Index + 1 < DATA_KUIS_2.length) {
        APP_STATE.q2Index += 1;
        renderQuiz2Screen(el);
      } else {
        const hasil = HASIL_KUIS_2.find(h => APP_STATE.q2Total >= h.min && APP_STATE.q2Total <= h.max) || HASIL_KUIS_2[0];
        APP_STATE.hasilTerakhir = {
          jenis: "Kuis 2: Seberapa Queen Bee",
          data: { skor: APP_STATE.q2Total, hasil }
        };
        navigateWithDiary("result2", "Last_Text_Regina.exe", "👑", () => {
          spawnConfettiBurst(55, 8000);
          spawnFlyingBurnBookPages();
        });
      }
    };
  });
}

function inspoRowHTML(o) {
  const id = MG_LANG === "id" ? 1 : 0, L = (a, b) => id ? b : a, e = escapeHTML;
  const nm = e((typeof userName === "function" && userName()) || "Cady");
  return `<div class="insp-collage" aria-hidden="true"></div><div class="insp-row">
   <div class="insp-cert"><small>${L("ACHIEVEMENT", "PENGHARGAAN")}</small><h4>${e(o.aw[id])}</h4><p>${L("presented to", "diberikan ke")} <b>${nm}</b><br>${e(o.why[id])}</p><b class="seal">wow!</b></div>
   <div class="insp-pass"><small>✈ PLASTIC AIRLINES · VIP</small><h4>${e(o.dest[id])}</h4><p>${L("Passenger", "Penumpang")}: <b>${nm}</b><br>${L("Flight", "Penerbangan")} ${e(o.flight)} · ${L("Seat", "Kursi")} ${e(o.seat)}<br>${L("Regret only. No refunds.", "Nyesel doang. Nggak ada refund.")}</p><div class="insp-bar"></div></div>
   <div class="insp-rcpt"><b>${L("PLASTIC RECEIPT", "STRUK PLASTIC")}</b>${o.rc.map(r => `<p><span>${e(r[id])}</span><span>${e(r[2])}</span></p>`).join("")}<p><b>${e(o.tot[id])}</b><b>${e(o.tot[2])}</b></p><div class="insp-bar"></div></div>
   <div class="insp-id"><h4>Pretty Girl Ave.</h4><p>${L("Issued to", "Atas nama")}: <b>${nm}</b><br>${L("Resident of", "Warga")}: ${e(o.dest[id])}<br>ID: ${e(o.flight)}<br><i>${L("Use of the back entrance may result in sanctions.", "Lewat pintu belakang bisa kena sanksi.")}</i></p></div></div>`;
}
const Q2D = [
 { aw: ["Loyal Audience Award", "Penghargaan Penonton Setia"], why: ["for enjoying the drama from a safe distance", "karena nikmatin dramanya dari jarak aman"], dest: ["The Bleachers", "Bangku Penonton"] },
 { aw: ["Wannabe of the Month", "Wannabe Bulan Ini"], why: ["for memorizing every rule nobody asked about", "karena hafal semua aturan yang nggak ada yang nanya"], dest: ["Edge of the Center Table", "Pinggir Meja Tengah"] },
 { aw: ["Official Member Badge", "Lencana Anggota Resmi"], why: ["for having a seat nobody dares question", "karena punya kursi yang nggak ada yang berani protes"], dest: ["Seat 4, Center Table", "Kursi 4, Meja Tengah"] },
 { aw: ["Vice Queen Honors", "Gelar Wakil Ratu"], why: ["for being one clip away from the crown", "karena tinggal satu jepitan lagi dari mahkota"], dest: ["Right Hand of the Queen", "Tangan Kanan Sang Ratu"] },
 { aw: ["Queen Bee Diploma", "Ijazah Queen Bee"], why: ["for making the cafeteria pretend not to look", "karena bikin sekantin pura-pura nggak ngelirik"], dest: ["The Throne", "Takhta"] }];
function inspoQ2HTML(h, skor) {
  const d = Q2D[Math.min(4, Math.max(0, h.level - 1))];
  return inspoRowHTML({ ...d, flight: "QB-" + String(skor).padStart(2, "0") + h.level, seat: h.level + "A",
    rc: [["Sweet smile", "Senyum manis", "x" + h.level], ["Passive-aggression", "Sindiran halus", skor * 5 + "%"], ["Wednesday pink", "Pink hari Rabu", skor >= 9 ? "PASS" : "RISKY"]],
    tot: ["QUEEN BEE SCORE", "SKOR QUEEN BEE", skor + "/20"] });
}
const Q3D = {
 A: { aw: ["MVP of the Cafeteria", "MVP Kantin"], why: ["for knowing every score by heart", "karena hafal semua skor"], rc: [["Team shirt (unpaid)", "Kaos tim (belum bayar)", "$0"], ["Energy drink", "Minuman energi", "$2"], ["Trophy shelf", "Rak piala", "FULL"]] },
 O: { aw: ["Certified Brainiac", "Otak Tersertifikasi"], why: ["for calculating the odds of a weekend invite", "karena ngitung peluang diundang pesta"], rc: [["Calculator", "Kalkulator", "$15"], ["Weekend plans", "Rencana akhir pekan", "0%"], ["Extra credit", "Nilai tambahan", "+10"]] },
 S: { aw: ["Art Freak of the Year", "Seniman Nyeleneh Tahun Ini"], why: ["for a bedroom wall nobody gets, on purpose", "karena dinding kamar penuh sketsa, sengaja nggak ada yang ngerti"], rc: [["Glitter glue", "Lem glitter", "$4"], ["Sketchbook", "Buku sketsa", "$9"], ["Being understood", "Dimengerti orang", "N/A"]] },
 P: { aw: ["Keeper of Secret Spots", "Penjaga Tempat Rahasia"], why: ["for knowing every hangout and telling no one", "karena tau semua tempat nongkrong dan nggak bilang siapa-siapa"], rc: [["Secret spot map", "Peta tempat rahasia", "CLASSIFIED"], ["Indie playlist", "Playlist indie", "$0"], ["Chill", "Santai", "MAX"]] },
 G: { aw: ["Official Plastic Resident", "Warga Resmi The Plastics"], why: ["for waking up before the sun for glossy hair", "karena bangun sebelum matahari demi rambut kinclong"], rc: [["Lip gloss", "Lip gloss", "$120"], ["Mirror time", "Waktu ngaca", "2h"], ["Pink (Wed)", "Pink (Rabu)", "MUST"]] },
 B: { aw: ["Floater Pass Holder", "Pemegang Tiket Floater"], why: ["for being welcome at every table", "karena diterima di semua meja"], rc: [["Table-hopping", "Pindah-pindah meja", "UNLIMITED"], ["Fixed seat", "Kursi tetap", "VOID"], ["Friends", "Teman", "ALL"]] }
};
function inspoQ3HTML(m) {
  const d = Q3D[m.kode]; if (!d) return "";
  return inspoRowHTML({ aw: d.aw, why: d.why, dest: [m.nama, m.nama], flight: "TB-" + m.kode + "07", seat: m.kode + "1", rc: d.rc, tot: ["SEAT STATUS", "STATUS KURSI", "RESERVED"] });
}
function renderResult2Screen(el) {
  const skor = APP_STATE.q2Total;
  const hasil = HASIL_KUIS_2.find(h => skor >= h.min && skor <= h.max) || HASIL_KUIS_2[0];
  let crownsHTML = "";
  for (let i = 1; i <= 5; i++) {
    crownsHTML += `<span style="font-size:1.6rem; opacity:${i <= hasil.level ? "1" : "0.25"};">👑</span>`;
  }

  el.innerHTML = `
    <div class="holo-card" style="max-width:520px; margin:0 auto; text-align:center;">
      <span class="pill-badge">QUEEN BEE SCORE: ${skor} / 20</span>
      <div style="margin:8px 0;">${crownsHTML}</div>
      <h2 class="chrome-title" style="font-size:1.95rem;">Level ${hasil.level}: ${escapeHTML(hasil.julukan)}</h2>

      <div style="background:#E9F7FF; color:#1D1024; border:2.5px solid var(--pink-hot); border-radius:18px; padding:14px; text-align:left; margin:12px 0;">
        <div style="font-size:0.78rem; font-weight:700; color:#E6217F; margin-bottom:4px;">
          📩 Last Text from Regina_xoxo:
        </div>
        <p style="margin:0 0 8px; font-weight:700;">“${escapeHTML(hasil.teks)}”</p>
        <p style="margin:0; font-size:0.88rem; color:#4A1F5C;">💖 ${escapeHTML(hasil.penguat)}</p>
      </div>

      ${inspoQ2HTML(hasil, skor)}
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;" id="q2-share-area">
        <button type="button" class="glossy-btn secondary small" data-action="open-quiz2">🔄 Retake</button>
        <button type="button" class="glossy-btn small" id="copy-q2-btn">💾 Save my result image</button>
        <button type="button" class="glossy-btn chrome small" data-action="open-home">✨ Try another quiz</button>
      </div>
    </div>
    ${renderCrossPromoFooter("quiz2")}
  `;
  document.getElementById("copy-q2-btn").onclick = () => { SoundFX.clickGloss(); saveResultImage(); };

}

function renderQuiz3Screen(el) {
  const q = DATA_KUIS_3[APP_STATE.q3Index];
  el.innerHTML = `
    <div class="mag-quiz-card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span class="pill-badge">★ TEEN MAG QUIZ 2004 ★</span>
        <span style="font-weight:700; font-size:0.85rem;">Question ${APP_STATE.q3Index + 1} / ${DATA_KUIS_3.length}</span>
      </div>
      <h3 style="font-family:var(--font-display); font-size:1.25rem; margin:6px 0 14px;">
        ${APP_STATE.q3Index + 1}. ${escapeHTML(q.teks)}
      </h3>
      <div class="options-stack">
        ${q.opsi.map((opt, idx) => `
          <button type="button" class="option-choice-btn" data-q3idx="${idx}">
            💗 ${escapeHTML(opt.teks)}
          </button>
        `).join("")}
      </div>
    </div>
  `;

  el.querySelectorAll("[data-q3idx]").forEach(btn => {
    btn.onclick = () => {
      SoundFX.clickGloss();
      const chosen = q.opsi[Number(btn.dataset.q3idx)];
      if (APP_STATE.q3Index === 0 && chosen.meja) {
        APP_STATE.q3MejaQ1 = chosen.meja;
      }
      Object.keys(chosen.skor).forEach(k => {
        APP_STATE.q3Skor[k] = (APP_STATE.q3Skor[k] || 0) + chosen.skor[k];
      });

      if (APP_STATE.q3Index + 1 < DATA_KUIS_3.length) {
        APP_STATE.q3Index += 1;
        renderQuiz3Screen(el);
      } else {
        const mejaMenang = computeQuiz3Table();
        APP_STATE.hasilTerakhir = {
          jenis: "Kuis 3: Peta Kantin",
          data: mejaMenang
        };
        navigateWithDiary("result3", "Cafeteria_Seating.exe", "🗺️", () => {
          spawnConfettiBurst(55, 8000);
          spawnFlyingBurnBookPages();
        });
      }
    };
  });
}

function computeQuiz3Table() {
  const keys = Object.keys(APP_STATE.q3Skor);
  let bestKey = APP_STATE.q3MejaQ1 || "G";
  let bestVal = -1;
  keys.forEach(k => {
    const val = APP_STATE.q3Skor[k];
    if (val > bestVal || (val === bestVal && k === APP_STATE.q3MejaQ1)) {
      bestVal = val;
      bestKey = k;
    }
  });
  return DATA_MEJA_KUIS_3[bestKey];
}

function renderResult3Screen(el) {
  const meja = computeQuiz3Table();
  const semuaMeja = Object.values(DATA_MEJA_KUIS_3);

  el.innerHTML = `
    <div class="holo-card">
      <div style="text-align:center;">
        <span class="pill-badge">OFFICIAL CAFETERIA SEATING</span>
        <h2 class="chrome-title" style="font-size:1.95rem;">${escapeHTML(meja.nama)}</h2>
      </div>

      <div class="canteen-map-stage" id="canteen-map-stage" role="img" aria-label="Cafeteria map, you sit at ${escapeHTML(meja.nama)}">
        ${IMAGES.denahKantin
          ? `<img src="${escapeHTML(IMAGES.denahKantin)}" alt="School cafeteria map" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;">`
          : `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0.25;font-family:var(--font-display);font-size:1.4rem;color:#E6217F;">LUNCH TABLE MAP</div>`
        }
        ${semuaMeja.map(m => `
          <div class="canteen-table-node ${m.kode === meja.kode ? "active-table" : ""}" style="left:${m.x}%; top:${m.y}%;" aria-label="${escapeHTML(m.nama)}${m.kode === meja.kode ? " (mejamu)" : ""}"></div>
        `).join("")}
        <div class="canteen-glow-ring" style="left:${meja.x}%; top:${meja.y}%;" aria-hidden="true"></div>
        <div class="canteen-pawn" id="canteen-pawn" style="left:50%; top:12%;">
          ${renderSlotHTML(IMAGES.pionPemain, "pionPemain")}
        </div>
      </div>

      <div style="display:flex; gap:14px; align-items:center; background:var(--input-bg); padding:12px; border-radius:16px; border:2px solid var(--pink-bubblegum);">
        <div class="holo-sticker" style="width:78px; height:78px; flex-shrink:0;">
          ${renderSlotHTML(IMAGES[meja.stikerSlot], meja.stikerSlot)}
        </div>
        <div>
          <p style="margin:0 0 6px; font-weight:700;">“${escapeHTML(meja.deskripsi)}”</p>
          <p style="margin:0; font-size:0.9rem; color:var(--pink-hot); font-weight:700;">💖 ${escapeHTML(meja.penguat)}</p>
        </div>
      </div>

      ${inspoQ3HTML(meja)}
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:14px;" id="q3-share-area">
        <button type="button" class="glossy-btn small" id="copy-q3-btn">💾 Save my result image</button>
        <button type="button" class="glossy-btn secondary small" data-action="open-quiz3">🔄 Retake the map quiz</button>
      </div>
    </div>
    ${renderCrossPromoFooter("quiz3")}
  `;

  setTimeout(() => {
    const pawn = document.getElementById("canteen-pawn");
    if (pawn) {
      pawn.style.left = meja.x + "%";
      pawn.style.top = (meja.y - 9) + "%";
    }
  }, 180);

  document.getElementById("copy-q3-btn").onclick = () => {
    SoundFX.clickGloss(); saveResultImage();
  };
}

function renderCrossPromoFooter(currentQuiz) {
  return `
    <div style="margin-top:18px; padding:14px; border-radius:18px; background:var(--pink-pale); border:2px dashed var(--pink-hot); text-align:center;">
      <p style="font-family:var(--font-display); font-size:1.05rem; margin:0 0 10px;">
        “Want another quiz? The gossip never ends.”
      </p>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px;">
        <button type="button" class="glossy-btn small" data-action="open-plastics">💅 The Plastics</button>
        ${currentQuiz !== "quiz1" ? `<button type="button" class="glossy-btn small" data-action="open-quiz1">💬 Quiz 1: Which Plastic</button>` : ""}
        ${currentQuiz !== "quiz2" ? `<button type="button" class="glossy-btn small" data-action="open-quiz2">📱 Quiz 2: Queen Bee</button>` : ""}
        ${currentQuiz !== "quiz3" ? `<button type="button" class="glossy-btn small" data-action="open-quiz3">🗺️ Quiz 3: Lunch Map</button>` : ""}
        <button type="button" class="glossy-btn secondary small" data-action="open-burnbook">📔 Burn Book</button>
      </div>
    </div>
  `;
}
