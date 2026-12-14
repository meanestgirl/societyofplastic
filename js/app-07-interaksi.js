/* ==========================================================================
   BAGIAN G: INTERAKSI GLOBAL, KURSOR GLITTER, NOTIFIKASI GOSIP, & INISIALISASI
   ========================================================================== */
function attachHoloTiltListeners() {
  document.querySelectorAll(".holo-card, .holo-sticker").forEach(card => {
    card.onmousemove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", x + "%");
      card.style.setProperty("--my", y + "%");
    };
  });
}

function spawnGlitterAt(x, y) {
  if (isReducedMotion()) return;
  const layer = document.getElementById("fx-layer");
  const existing = layer.querySelectorAll(".glitter-spark");
  if (existing.length >= 12) {
    existing[0].remove();
  }
  const spark = document.createElement("div");
  spark.className = "glitter-spark";
  spark.style.left = x + "px";
  spark.style.top = y + "px";
  layer.appendChild(spark);
  setTimeout(() => {
    if (spark.parentNode) spark.parentNode.removeChild(spark);
  }, 600);
}

function initPointerEffects() {
  let lastSparkTime = 0;
  document.addEventListener("mousemove", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    const now = Date.now();
    if (now - lastSparkTime > 55) {
      lastSparkTime = now;
      spawnGlitterAt(e.clientX, e.clientY);
    }
  });

  document.addEventListener("touchstart", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    const t = e.touches[0];
    if (t) {
      spawnGlitterAt(t.clientX - 8, t.clientY - 8);
      spawnGlitterAt(t.clientX + 8, t.clientY + 6);
    }
  }, { passive: true });
}

/* Satu pop-up pada satu waktu, dan tidak ada sama sekali di mode tenang */
function bolehPopup() {
  if (window.PREFS && PREFS.tenang) return false;
  const million = document.getElementById("million-popup");
  return !(million && million.style.display === "block") && !document.querySelector("#gossip-toast.show, #sms-toast.show, .badge-toast");
}

function scheduleNextGossipToast() {
  if (APP_STATE.gossipCount >= 4) return;
  const delay = 25000 + Math.random() * 20000;
  APP_STATE.gossipTimer = setTimeout(() => {
    const allowedScreens = ["home", "result1", "result2", "result3", "burnbook"];
    if (allowedScreens.includes(APP_STATE.layar) && APP_STATE.gossipCount < 4 && bolehPopup()) {
      APP_STATE.gossipCount += 1;
      const toast = document.getElementById("gossip-toast");
      const textEl = document.getElementById("gossip-toast-text");
      textEl.textContent = GOSIP_POJOK[(APP_STATE.gossipCount - 1) % GOSIP_POJOK.length];
      toast.classList.add("show");
      SoundFX.chatPing();
      setTimeout(() => {
        toast.classList.remove("show");
      }, 4000);
    }
    scheduleNextGossipToast();
  }, delay);
}

function handleGlobalAction(action) {
  document.getElementById("start-menu-popup").classList.remove("open");
  document.getElementById("start-btn").setAttribute("aria-expanded", "false");

  switch (action) {
    case "open-home":
      navigateWithDiary("home", "Secrets_of_Burnbook.exe", "💖");
      break;
    case "open-quiz1":
      navigateWithDiary("gate1", "Can_You_Sit_With_Us.exe", "👑");
      break;
    case "open-quiz2":
      APP_STATE.q2Index = 0;
      APP_STATE.q2Total = 0;
      navigateWithDiary("quiz2", "Texts_From_Regina.exe", "📱");
      break;
    case "open-quiz3":
      APP_STATE.q3Index = 0;
      APP_STATE.q3Skor = { A: 0, O: 0, S: 0, P: 0, G: 0, B: 0 };
      navigateWithDiary("quiz3", "Teen_Mag_2004.exe", "🗺️");
      break;
    case "open-plastics":
      navigateWithDiary("plastics", "The_Plastics.exe", "💅");
      break;
    case "open-burnbook":
      navigateWithDiary("burnbook", "Burn_Book_Scrapbook.exe", "📔");
      break;
    case "open-inbox":
      INBOX.open = null; ROOM_OPEN = null;
      navigateWithDiary("inbox", "Regina_Inbox.exe", "📱");
      break;
    case "open-diary":
      navigateWithDiary("diary", "Cady_Diary.exe", "📓");
      break;
    case "open-last-result":
      if (!APP_STATE.hasilTerakhir) {
        APP_STATE.layar = "misc";
        updateWindowHeader("Quiz_Results.doc", "📄");
        document.getElementById("window-content").innerHTML = `
          <div style="text-align:center; padding:18px;">
            <h3 style="font-family:var(--font-display);">No Quiz Results Yet</h3>
            <p>You haven’t finished any quiz this session. Pick one first!</p>
            <button type="button" class="glossy-btn small" data-action="open-home">Back Home</button>
          </div>
        `;
      } else if (APP_STATE.hasilTerakhir.jenis.includes("Kuis 1")) {
        navigateWithDiary("result1", "Your_Clique.doc", "👑");
      } else if (APP_STATE.hasilTerakhir.jenis.includes("Kuis 2")) {
        navigateWithDiary("result2", "Last_Text_Regina.exe", "👑");
      } else {
        navigateWithDiary("result3", "Cafeteria_Seating.exe", "🗺️");
      }
      break;
  }
}

function tampilkanHadiah() {
  let sudah = false; try { sudah = sessionStorage.getItem("bbHadiah") === "1"; } catch (e) {}
  if (sudah) return;
  setTimeout(function coba() {
    if (PREFS.tenang) return;
    if (!bolehPopup()) { setTimeout(coba, 3000); return; }
    const el = document.getElementById("million-popup");
    el.style.display = "block";
    try { sessionStorage.setItem("bbHadiah", "1"); } catch (e) {}
    setTimeout(() => { el.style.display = "none"; }, 9000);
  }, 12000);
}

function startDialupLoader() {
  const screen = document.getElementById("dialup-screen");
  const fill = document.getElementById("dialup-bar-fill");
  const status = document.getElementById("dialup-status-text");
  const progressbar = document.getElementById("dialup-progressbar");

  document.getElementById("dialup-logo-slot").innerHTML = IMAGES.logoJudul
    ? `<div style="max-width:220px;margin:0 auto;">${renderSlotHTML(IMAGES.logoJudul, "logoJudul")}</div>`
    : "";

  const messages = [
    "Dialing the Plastics...",
    "Checking your shoes...",
    "Counting everything pink..."
  ];

  let pct = 0;
  const finishLoader = () => {
    clearInterval(timer);
    screen.style.display = "none";
    applyWednesdayTheme(true);
    scheduleNextGossipToast();
    scheduleReginaText(true);
    try { sessionStorage.setItem("bbLoaded", "1"); } catch (e) {}
    tampilkanHadiah();
    setTimeout(() => document.body.classList.add("banner-selesai"), 6000);
  };

  document.getElementById("skip-dialup-btn").onclick = finishLoader;

  /* loading cukup sekali per sesi, dan dilewati di mode tenang */
  let sudah = false; try { sudah = sessionStorage.getItem("bbLoaded") === "1"; } catch (e) {}
  let timer = null;
  if (sudah || PREFS.tenang) { finishLoader(); return; }

  timer = setInterval(() => {
    pct += 10;
    fill.style.width = pct + "%";
    progressbar.setAttribute("aria-valuenow", String(pct));
    if (pct === 30) status.textContent = messages[1];
    if (pct === 70) status.textContent = messages[2];
    if (pct >= 100) {
      finishLoader();
    }
  }, 280);
}

function bootstrapApp() {
  if (IMAGES.wallpaper) {
    document.getElementById("desktop-wallpaper").style.backgroundImage = `url('${IMAGES.wallpaper}')`;
  }

  if (IMAGES.kursorJepit) {
    document.body.style.cursor = `url('${IMAGES.kursorJepit}') 16 16, auto`;
  }

  document.getElementById("icon-slot-quiz1").innerHTML = renderSlotHTML(IMAGES.ikonGengKantin, "ikonGengKantin");
  document.getElementById("icon-slot-quiz2").innerHTML = renderSlotHTML(IMAGES.ikonQueenBee, "ikonQueenBee");
  document.getElementById("icon-slot-quiz3").innerHTML = renderSlotHTML(IMAGES.ikonPetaKantin, "ikonPetaKantin");
  document.getElementById("icon-slot-burnbook").innerHTML = renderSlotHTML(IMAGES.ikonBurnBook, "ikonBurnBook");
  document.getElementById("icon-slot-results").innerHTML = renderSlotHTML(IMAGES.ikonHasilDoc, "ikonHasilDoc");

  const twinkleLayer = document.getElementById("twinkle-layer");
  const symbols = ["✦", "✧", "★"];
  const deco = ["bow", "star", "stars", "tiara", "lips", "leopardheart", "hibiscus", "heartshades"];
  for (let i = 0; i < 18; i++) {
    const sp = document.createElement("span");
    sp.className = "twinkle-item";
    if (i % 2 === 0) { sp.classList.add("twk-img"); sp.innerHTML = `<img src="${STKNEW[deco[(i / 2) % deco.length]].u}" alt="">`; }
    else sp.textContent = symbols[i % symbols.length];
    sp.style.left = (Math.random() * 96) + "%";
    sp.style.top = (Math.random() * 92) + "%";
    sp.style.animationDelay = (Math.random() * 4) + "s";
    twinkleLayer.appendChild(sp);
  }

  const updateClock = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("taskbar-clock").textContent = `${hh}:${mm}`;
  };
  updateClock();
  setInterval(updateClock, 15000);

  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      handleGlobalAction(actionBtn.dataset.action);
    }
  });

  const startBtn = document.getElementById("start-btn");
  const startPopup = document.getElementById("start-menu-popup");
  startBtn.onclick = () => {
    SoundFX.clickGloss();
    const open = startPopup.classList.toggle("open");
    startBtn.setAttribute("aria-expanded", String(open));
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !startPopup.classList.contains("open")) return;
    startPopup.classList.remove("open"); startBtn.setAttribute("aria-expanded", "false"); startBtn.focus();
  });

  const soundBtn = document.getElementById("sound-toggle-btn");
  soundBtn.onclick = () => {
    APP_STATE.suaraAktif = !APP_STATE.suaraAktif;
    soundBtn.setAttribute("aria-pressed", String(APP_STATE.suaraAktif));
    soundBtn.textContent = APP_STATE.suaraAktif ? "🔊 Sound: On" : "🔇 Sound: Off";
    if (APP_STATE.suaraAktif) SoundFX.dialupChirp();
  };

  document.getElementById("wednesday-toggle-btn").onclick = () => {
    SoundFX.clickGloss();
    const current = isWednesdayActive();
    APP_STATE.modeRabuOverride = !current;
    applyWednesdayTheme(!current);
  };

  const mainWin = document.getElementById("main-window");
  document.getElementById("win-min-btn").onclick = () => {
    SoundFX.clickGloss();
    mainWin.classList.toggle("minimized");
  };
  document.getElementById("win-max-btn").onclick = () => {
    SoundFX.clickGloss();
    mainWin.classList.toggle("maximized");
  };
  document.getElementById("win-close-btn").onclick = () => {
    handleGlobalAction("open-home");
  };

  document.getElementById("close-million-btn").onclick = () => {
    SoundFX.clickGloss();
    document.getElementById("million-popup").style.display = "none";
  };
  document.getElementById("close-gossip-btn").onclick = () => {
    SoundFX.clickGloss();
    document.getElementById("gossip-toast").classList.remove("show");
  };

    initPointerEffects();
  renderHomeScreen(document.getElementById("window-content"));
  startDialupLoader();
}
