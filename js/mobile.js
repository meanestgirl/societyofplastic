/* ===== HP: peta kantin geser, player ringkas ===== */
(function () {
  /* ---------- HP: peta kantin bisa digeser, label kebaca ---------- */
  const prevR3 = renderResult3Screen;
  renderResult3Screen = function (el) {
    prevR3(el);
    const st = el.querySelector("#canteen-map-stage"); if (!st || st.parentNode.classList.contains("cm-scroll")) return;
    const w = document.createElement("div"); w.className = "cm-scroll"; st.parentNode.insertBefore(w, st); w.appendChild(st);
    const h = document.createElement("p"); h.className = "cm-hint"; h.textContent = "🗺️ Swipe the map to see every table →"; w.parentNode.insertBefore(h, w.nextSibling);
    const act = st.querySelector(".active-table");
    if (act) requestAnimationFrame(() => { const x = parseFloat(act.style.left) / 100; w.scrollLeft = Math.max(0, x * st.offsetWidth - w.clientWidth / 2); });
  };

  /* ---------- HP: player ringkas (disc saja, ketuk ♪ buat buka) ---------- */
  function injectPlayerToggle() {
    const row = document.querySelector("#cd-player .cdp-row"); if (!row || row.querySelector(".cdp-more")) return !!row;
    const b = document.createElement("button"); b.type = "button"; b.className = "cdp-more"; b.textContent = "♪"; b.setAttribute("aria-label", "Show or hide player controls"); b.setAttribute("aria-expanded", "false");
    b.onclick = () => { const e = document.getElementById("cd-player").classList.toggle("exp"); b.setAttribute("aria-expanded", String(e)); };
    row.appendChild(b); return true;
  }
  let tries = 0; const tm = setInterval(() => { if (injectPlayerToggle() || ++tries > 40) clearInterval(tm); }, 150);
})();
