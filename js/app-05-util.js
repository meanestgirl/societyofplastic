/* ==========================================================================
   BAGIAN E: UTILITAS RENDER SLOT GAMBAR, EFEK PARTIKEL, & KALKULASI
   ========================================================================== */
const FOTO_SLOTS = new Set(["regina", "fotoKontakRegina", "karen", "gretchen", "cady"]);

function renderSlotHTML(slotPath, labelNama, extraClass = "") {
  if (slotPath && slotPath.trim() !== "") {
    return `<div class="img-slot-box ${extraClass}${FOTO_SLOTS.has(labelNama) ? " foto" : ""}"><img src="${escapeHTML(slotPath)}" alt="${escapeHTML(labelNama)}"></div>`;
  }
  const labelRapi = String(labelNama).replace(/^ikon/, "").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return `
    <div class="img-slot-box ${extraClass}" aria-label="Placeholder ${escapeHTML(labelRapi)}">
      <div class="img-slot-placeholder">
        <span>✨</span>
        <span class="ph-label">${escapeHTML(labelRapi)}</span>
      </div>
    </div>
  `;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isReducedMotion() {
  if (window.PREFS && PREFS.tenang) return true;
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isWednesdayActive() {
  if (APP_STATE.modeRabuOverride !== null) return APP_STATE.modeRabuOverride;
  return new Date().getDay() === 3;
}

function applyWednesdayTheme(triggerInitialConfetti = false) {
  const active = isWednesdayActive();
  document.body.classList.toggle("wednesday-hyper", active);
  const btn = document.getElementById("wednesday-toggle-btn");
  if (btn) {
    btn.textContent = active ? "🎀 Pink mode: ON" : "🎀 Pink mode: OFF";
    btn.setAttribute("aria-pressed", String(active));
  }
  if (active && triggerInitialConfetti) {
    spawnConfettiBurst(55, 8000);
  }
}

function spawnConfettiBurst(count = 50, maxDurationMs = 8000) {
  if (!isWednesdayActive() || isReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  const colors = ["#FF3B9A", "#FF8FC7", "#C9A7FF", "#FFF27A"];
  const safeCount = Math.min(count, 80);

  for (let i = 0; i < safeCount; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    el.style.left = Math.random() * 100 + "vw";
    el.style.background = colors[i % colors.length];
    const dur = 2.6 + Math.random() * 2.8;
    el.style.animationDuration = dur + "s";
    el.style.animationDelay = Math.random() * 0.9 + "s";
    layer.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, maxDurationMs);
  }
}

function spawnFlyingBurnBookPages() {
  if (isReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  const quotes = shuffleArray(GOSIP_KERTAS_TERBANG).slice(0, 10);
  const bgSlots = [IMAGES.lembarBurnBook1, IMAGES.lembarBurnBook2, IMAGES.lembarBurnBook3, IMAGES.teksturKertasScrapbook].filter(Boolean);

  quotes.forEach((quote, idx) => {
    const page = document.createElement("div");
    page.className = "flying-burn-page";
    page.style.left = (4 + (idx * 9) + Math.random() * 4) + "vw";
    page.style.setProperty("--rot-start", (-16 + Math.random() * 12) + "deg");
    page.style.setProperty("--rot-end", (8 + Math.random() * 22) + "deg");
    page.style.animationDelay = (idx * 0.14) + "s";
    if (bgSlots.length > 0) {
      page.style.backgroundImage = `url('${bgSlots[idx % bgSlots.length]}')`;
      page.style.backgroundSize = "cover";
    }
    page.innerHTML = `<strong style="color:#E6217F;font-size:0.8rem;">BURN BOOK ★</strong><br>“${escapeHTML(quote)}”`;
    layer.appendChild(page);
    setTimeout(() => {
      if (page.parentNode) page.parentNode.removeChild(page);
    }, 3900);
  });
}

function calculateLargestRemainderPercentages(scoreObj) {
  const keys = Object.keys(scoreObj);
  const total = keys.reduce((acc, k) => acc + scoreObj[k], 0);
  if (total <= 0) {
    return { R: 15, G: 15, K: 14, C: 14, J: 14, D: 14, N: 14 };
  }
  const exacts = keys.map(k => {
    const raw = (scoreObj[k] / total) * 100;
    const floored = Math.floor(raw);
    return { key: k, floored, remainder: raw - floored };
  });
  let sumFloored = exacts.reduce((acc, item) => acc + item.floored, 0);
  exacts.sort((a, b) => b.remainder - a.remainder);
  let idx = 0;
  while (sumFloored < 100 && idx < exacts.length) {
    exacts[idx].floored += 1;
    sumFloored += 1;
    idx++;
  }
  const result = {};
  exacts.forEach(item => { result[item.key] = item.floored; });
  return result;
}

function navigateWithDiary(nextScreen, titleText, iconText, callback) {
  SoundFX.clickGloss();
  const overlay = document.getElementById("diary-transition");
  if (isReducedMotion()) {
    APP_STATE.layar = nextScreen;
    updateWindowHeader(titleText, iconText);
    if (callback) callback();
    renderCurrentScreen();
    return;
  }
  overlay.classList.add("active");
  requestAnimationFrame(() => {
    overlay.classList.add("closed");
  });
  setTimeout(() => {
    APP_STATE.layar = nextScreen;
    updateWindowHeader(titleText, iconText);
    if (callback) callback();
    renderCurrentScreen();
    const win = document.getElementById("main-window");
    win.classList.remove("minimized");
  }, 460);
  setTimeout(() => {
    overlay.classList.remove("closed");
  }, 620);
  setTimeout(() => {
    overlay.classList.remove("active");
  }, 1120);
}

function updateWindowHeader(title, icon = "💖") {
  document.getElementById("window-title-label").textContent = title;
  document.getElementById("window-title-icon").textContent = icon;
}
