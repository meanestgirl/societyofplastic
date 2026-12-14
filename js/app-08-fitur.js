/* ==========================================================================
   BAGIAN H: FITUR TAMBAHAN — KARTU UNDUH, LENCANA, KUIS RAHASIA, MINI GAME, HITUNG MUNDUR RABU
   ========================================================================== */
const EXTRA = { done: new Set(), badges: new Set(), caught: 0, burnAwal: 0 };
const BADGES = {
  rabu: { ikon: "🎀", nama: "Pink on Wednesdays", desk: "You turned on Wednesday mode." },
  semua: { ikon: "👑", nama: "Quiz Queen", desk: "Three quizzes done. The Plastics bow." },
  burn: { ikon: "📔", nama: "Caught in the Burn Book", desk: "Your name made the scrapbook page." },
  inbox: { ikon: "📱", nama: "Left on Read", desk: "Opened 5 texts from the girls." },
  plastic: { ikon: "💅", nama: "Fully Plastic", desk: "Cady's diary hit 100% plastic." },
  rahasia: { ikon: "👑", nama: "Survived Regina’s Initiation", desk: "Finished the secret quiz." }
};

function giveBadge(key) {
  if (EXTRA.badges.has(key)) return;
  EXTRA.badges.add(key);
  if (PREFS.tenang) return;
  const b = BADGES[key];
  const t = document.createElement("div");
  t.className = "badge-toast";
  t.setAttribute("role", "status");
  t.innerHTML = `<span style="font-size:1.6rem">${b.ikon}</span><div><b>New badge!</b><br>${b.nama}</div>`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4200);
  if (typeof SoundFX !== "undefined") SoundFX.chatPing();
}

/* ---- ID card (download PNG) ---- */




/* ---- Kuis rahasia: Regina’s Initiation ---- */
const RAHASIA = [
  { q: "Regina catches you wearing sweatpants on a Monday. You…", a: ["Say they’re ‘ironic’", "Hide behind Gretchen", "Blame Karen"] },
  { q: "Regina asks: “Is butter a carb?” You…", a: ["Say yes. Confidently.", "Say no. Even more confidently.", "Ask Karen. She’ll know."] },
  { q: "Regina says: “You can’t sit with us.” You…", a: ["Smile and sit anyway", "Say you’re just stretching your legs", "Pretend you didn’t hear it"] }
];
function renderSecretQuiz(el, i = 0) {
  if (i >= RAHASIA.length) {
    giveBadge("rahasia");
    if (!EXTRA.secretDone) { EXTRA.secretDone = true; diaryBump(); }
    el.innerHTML = `<div class="holo-card" style="text-align:center"><div style="width:130px;height:174px;margin:0 auto">${renderSlotHTML(IMAGES.regina, "regina")}</div>
      <h2 class="chrome-title" style="font-size:1.7rem">You Survived Regina’s Initiation</h2>
      <p>Regina looks you up and down and says: <b>“You can sit with us. Today.”</b></p>
      <button type="button" class="glossy-btn small" data-action="open-home">Back to the Cafeteria</button></div>`;
    return;
  }
  const r = RAHASIA[i];
  el.innerHTML = `<div class="secret-quiz"><p class="pill-badge">🔒 SECRET QUIZ ${i + 1}/${RAHASIA.length}</p><h3 style="font-family:var(--font-display)">${r.q}</h3>
    ${r.a.map(t => `<button type="button" class="glossy-btn secondary small secret-ans" style="display:flex;width:100%;margin:8px 0">${t}</button>`).join("")}</div>`;
  el.querySelectorAll(".secret-ans").forEach(b => b.onclick = () => renderSecretQuiz(el, i + 1));
}

/* ---- Hitung mundur Rabu + lencana ---- */
function updateRabuCountdown() {
  const pill = document.getElementById("rabu-countdown");
  if (!pill) return;
  const hari = new Date().getDay();
  const sisa = (3 - hari + 7) % 7;
  pill.textContent = sisa === 0 ? "🎀 IT'S WEDNESDAY!" : `🎀 Next Wednesday: ${sisa} ${sisa === 1 ? "day" : "days"}`;
}

function enhanceScreens() {
  const el = document.getElementById("window-content");
  if (!el) return;
  const layar = APP_STATE.layar;
  ransomizeTitles();
  emojify(el);
  const refKey = false ? APP_STATE.bestieP2Result : (/^result[123]$/.test(layar) ? APP_STATE.hasilTerakhir : null);
  if (refKey && typeof refKey === "object" && !DIARY.seen.has(refKey)) { DIARY.seen.add(refKey); diaryBump(); }
  if (/^result[123]$/.test(layar)) EXTRA.done.add(layar);
  if (EXTRA.done.size >= 3) giveBadge("semua");
  if (isWednesdayActive()) giveBadge("rabu");
  if (APP_STATE.burnBookEntries && APP_STATE.burnBookEntries.length > EXTRA.burnAwal) giveBadge("burn");

  if (/^result[123]$/.test(layar) && !el.querySelector("#card-dl-btn")) {
    const d = document.createElement("div");
    d.style.cssText = "margin-top:16px";
    d.innerHTML = resExtrasHTML();
    el.appendChild(d);
    resExtrasInit(d);
  }
  if (layar === "home" && !el.querySelector("#extras-panel")) {
    const p = document.createElement("div");
    p.id = "extras-panel";
    const unlocked = EXTRA.done.size >= 3;
    p.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px">
      <button type="button" class="glossy-btn small ${unlocked ? "" : "locked"}" id="secret-btn" ${unlocked ? "" : "aria-disabled='true'"}>${unlocked ? "👑 Regina's Secret Quiz" : "🔒 Secret Quiz (finish 3 quizzes)"}</button></div>
      `;
    el.appendChild(p);
    p.querySelector("#secret-btn").onclick = () => { if (EXTRA.done.size >= 3) { APP_STATE.layar = "secret"; renderSecretQuiz(el); } };
  }
}

function initExtras() {
  EXTRA.burnAwal = (APP_STATE.burnBookEntries || []).length;
  const left = document.querySelector(".taskbar-left");
  const pill = document.createElement("span");
  pill.id = "rabu-countdown"; pill.className = "taskbar-pill";
  left.appendChild(pill);
  updateRabuCountdown(); setInterval(updateRabuCountdown, 60000);
  initMeanGirlsV2();
  new MutationObserver(() => enhanceScreens()).observe(document.getElementById("window-content"), { childList: true });
  document.getElementById("wednesday-toggle-btn").addEventListener("click", () => setTimeout(enhanceScreens, 50));
  enhanceScreens();
}
