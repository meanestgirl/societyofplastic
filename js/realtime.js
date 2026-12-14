/* Realtime Burn Book tanpa SDK: Supabase Realtime (protokol Phoenix lewat WebSocket).
   Dinding otomatis refresh saat ada halaman baru / dihapus / disembunyikan oleh moderasi. */
(function () {
  let ws = null, hb = null, retry = 0, closing = false, timer = null;
  const wallEl = () => document.getElementById("window-content");
  const badge = (on) => {
    let b = document.getElementById("bb-rt");
    const wall = document.getElementById("bb-wall"); if (!wall) return;
    if (!b) { b = document.createElement("div"); b.id = "bb-rt"; b.className = "bb-rt"; wall.parentNode.insertBefore(b, wall); }
    b.textContent = on ? "🔴 LIVE · halaman baru muncul otomatis" : "⚪ offline · refresh tiap 30 detik";
    b.dataset.on = on ? "1" : "0";
  };
  const reload = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { const el = wallEl(); if (APP_STATE.layar === "burnbook" && el && el._bbReload) el._bbReload(); }, 700);
  };
  function stop() { closing = true; clearInterval(hb); if (ws) { try { ws.close(); } catch (e) {} } ws = null; }
  function start() {
    if (!BB_ONLINE() || ws) return;
    closing = false;
    const u = BB_CONFIG.supabaseUrl.replace(/\/$/, "").replace(/^http/, "ws") + "/realtime/v1/websocket?apikey=" + encodeURIComponent(BB_CONFIG.anonKey) + "&vsn=1.0.0";
    try { ws = new WebSocket(u); } catch (e) { return; }
    let ref = 1;
    const send = (topic, event, payload) => ws && ws.readyState === 1 && ws.send(JSON.stringify({ topic, event, payload, ref: String(ref++), join_ref: "1" }));
    ws.onopen = () => {
      send("realtime:burnbook", "phx_join", { config: { broadcast: { ack: false, self: false }, presence: { key: "" }, postgres_changes: [{ event: "*", schema: "public", table: "burnbook_pages" }], private_channel: false }, ...(BB_CONFIG.anonKey.startsWith("sb_") ? {} : { access_token: BB_CONFIG.anonKey }) });
      hb = setInterval(() => { if (APP_STATE.layar !== "burnbook") { stop(); return; } send("phoenix", "heartbeat", {}); }, 25000);
    };
    ws.onmessage = (m) => {
      let d; try { d = JSON.parse(m.data); } catch (e) { return; }
      if (d.event === "phx_reply" && d.payload && d.payload.status === "ok" && d.topic === "realtime:burnbook") { retry = 0; badge(true); }
      if (d.event === "postgres_changes") { const t = d.payload && d.payload.data && d.payload.data.type; if (t === "INSERT" || t === "DELETE" || t === "UPDATE") reload(); }
    };
    ws.onclose = () => { clearInterval(hb); ws = null; badge(false); if (!closing && APP_STATE.layar === "burnbook") setTimeout(start, Math.min(30000, 2000 * ++retry)); };
    ws.onerror = () => { try { ws.close(); } catch (e) {} };
  }
  const prev = renderBurnBookScreen;
  renderBurnBookScreen = function (el) { prev(el); if (BB_ONLINE()) { badge(false); start(); } };
  /* hentikan koneksi saat pindah layar */
  setInterval(() => { if (ws && APP_STATE.layar !== "burnbook") stop(); }, 5000);
})();
