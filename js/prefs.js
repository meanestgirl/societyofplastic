/* Preferensi pengunjung: mode gelap & mode tenang. Dimuat di <head> supaya tidak berkedip. */
(function () {
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const sistemGelap = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  const P = window.PREFS = {
    gelap: get("bbGelap") === null ? false : get("bbGelap") === "1",
    tenang: get("bbTenang") === "1"
  };
  const root = document.documentElement;
  const pasang = () => {
    root.dataset.theme = P.gelap ? "dark" : "light";
    root.classList.toggle("tenang", P.tenang);
    document.querySelectorAll("[data-pref]").forEach(b => b.setAttribute("aria-pressed", String(P[b.dataset.pref])));
  };
  pasang();
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-pref]"); if (!b) return;
    const k = b.dataset.pref; P[k] = !P[k];
    set(k === "gelap" ? "bbGelap" : "bbTenang", P[k] ? "1" : "0");
    pasang();
    document.dispatchEvent(new CustomEvent("prefs", { detail: k }));
  });
  document.addEventListener("DOMContentLoaded", pasang);
})();
