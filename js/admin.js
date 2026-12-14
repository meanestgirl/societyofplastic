/* Admin Burn Book: login Supabase Auth, hapus & pulihkan halaman.
   Keamanan ada di database (RLS, lihat supabase/schema.sql). Tombol di sini hanya antarmuka.
   Buka lewat alamat situs + #admin */
(function () {
  const KEY = "bbAdmin";
  let sesi = null; try { sesi = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  const simpan = s => { sesi = s; try { s ? sessionStorage.setItem(KEY, JSON.stringify(s)) : sessionStorage.removeItem(KEY); } catch (e) {} };
  const base = () => BB_CONFIG.supabaseUrl.replace(/\/$/, "");

  async function token(grant, body) {
    const r = await fetch(`${base()}/auth/v1/token?grant_type=${grant}`, { method: "POST", headers: { apikey: BB_CONFIG.anonKey, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    simpan({ akses: j.access_token, segar: j.refresh_token });
  }
  async function api(path, opts = {}, ulang = true) {
    const r = await fetch(`${base()}/rest/v1/${path}`, { ...opts, headers: { apikey: BB_CONFIG.anonKey, Authorization: "Bearer " + sesi.akses, "Content-Type": "application/json", ...(opts.headers || {}) } });
    if (r.status === 401 && ulang) {
      try { await token("refresh_token", { refresh_token: sesi.segar }); }
      catch (e) { simpan(null); segarkan(); throw e; }
      return api(path, opts, false);
    }
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.status === 204 ? null : r.json();
  }

  const segarkan = () => { const el = document.getElementById("window-content"); if (APP_STATE.layar === "burnbook" && el) renderBurnBookScreen(el); };
  const muatUlang = () => { const el = document.getElementById("window-content"); if (el._bbReload) el._bbReload(); tersembunyi(); };

  async function hapus(id, tombol) {
    if (!confirm("Hapus halaman ini permanen? Tidak bisa dibatalkan.")) return;
    tombol.disabled = true;
    try {
      const baris = await api(`burnbook_pages?id=eq.${id}`, { method: "DELETE", headers: { Prefer: "return=representation" } });
      if (!baris || !baris.length) throw new Error("tidak ada hak");
      tombol.closest(".bb-card").remove();
      muatUlang();
    } catch (e) { tombol.disabled = false; alert("Gagal menghapus. Pastikan akun ini terdaftar sebagai admin."); }
  }

  const tombol = (teks, aksi) => { const b = document.createElement("button"); b.type = "button"; b.className = "bb-report bb-admin-btn"; b.textContent = teks; b.onclick = () => aksi(b); return b; };

  function pasangHapus(wall) {
    if (!sesi) return;
    wall.querySelectorAll(".bb-card").forEach(card => {
      if (card.querySelector(".bb-admin-btn")) return;
      const lapor = card.querySelector("[data-report]"); if (!lapor) return;
      const id = Number(lapor.dataset.report);
      card.appendChild(tombol("🗑 Hapus (admin)", b => hapus(id, b)));
    });
  }

  async function tersembunyi() {
    const box = document.getElementById("bb-hidden"); if (!box || !sesi) return;
    try {
      const rows = await api("burnbook_pages?select=id,nama,teks,isi&hidden=eq.true&order=created_at.desc&limit=60");
      box.innerHTML = rows.length ? "<h4>Disembunyikan karena dilaporkan</h4>" : "";
      const grid = document.createElement("div"); grid.className = "bb-wall"; box.appendChild(grid);
      rows.forEach(r => {
        const card = document.createElement("article"); card.className = "bb-card"; card.innerHTML = bbPageHTML(r, false, -1);
        card.append(
          tombol("👁 Tampilkan lagi", async b => { b.disabled = true; try { await api("rpc/pulihkan_halaman", { method: "POST", body: JSON.stringify({ p_id: Number(r.id) }) }); muatUlang(); } catch (e) { b.disabled = false; alert("Gagal memulihkan."); } }),
          tombol("🗑 Hapus (admin)", b => hapus(Number(r.id), b)));
        grid.appendChild(card);
      });
    } catch (e) { box.textContent = "Gagal memuat halaman tersembunyi."; }
  }

  function panel(el) {
    const wall = el.querySelector("#bb-wall");
    if (!wall || !BB_ONLINE() || (!sesi && location.hash !== "#admin")) return;
    const p = document.createElement("div"); p.className = "bb-admin";
    if (sesi) {
      p.innerHTML = `<b>🔑 Mode admin aktif</b> <button type="button" class="glossy-btn small chrome">Keluar</button><div id="bb-hidden"></div>`;
      p.querySelector("button").onclick = () => { simpan(null); history.replaceState(null, "", location.pathname + location.search); segarkan(); };
    } else {
      p.innerHTML = `<form><b>🔑 Login admin</b>
        <input type="email" name="email" placeholder="Email" aria-label="Email admin" autocomplete="username" required>
        <input type="password" name="password" placeholder="Password" aria-label="Password admin" autocomplete="current-password" required>
        <button type="submit" class="glossy-btn small">Masuk</button><p role="alert"></p></form>`;
      p.querySelector("form").onsubmit = async e => {
        e.preventDefault();
        const f = e.target;
        try {
          await token("password", { email: f.email.value.trim(), password: f.password.value });
          if (!(await api("rpc/is_burnbook_admin", { method: "POST", body: "{}" }))) { simpan(null); throw new Error("bukan admin"); }
          segarkan();
        } catch (x) { f.querySelector("[role=alert]").textContent = "Login gagal, atau akun ini bukan admin."; }
      };
    }
    wall.parentNode.insertBefore(p, wall.previousElementSibling);
    tersembunyi();
    new MutationObserver(() => pasangHapus(wall)).observe(wall, { childList: true });
    pasangHapus(wall);
  }

  const sebelumnya = renderBurnBookScreen;
  renderBurnBookScreen = function (el) { sebelumnya(el); panel(el); };
  const keAdmin = () => { if (location.hash === "#admin") handleGlobalAction("open-burnbook"); };
  window.addEventListener("hashchange", keAdmin);
  document.addEventListener("DOMContentLoaded", keAdmin);
})();
