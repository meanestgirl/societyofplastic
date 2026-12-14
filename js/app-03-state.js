/* ==========================================================================
   BAGIAN C: STATE APLIKASI (TANPA LOCALSTORAGE / SESSIONSTORAGE)
   ========================================================================== */
const APP_STATE = {
  layar: "home",
  suaraAktif: false,
  modeRabuOverride: null,
  gossipCount: 0,
  gossipTimer: null,
  hasilTerakhir: null,
  q1Urutan: [],
  q1Index: 0,
  q1Skor: { R: 0, G: 0, K: 0, C: 0 },
  q1AwayMsg: "Sitting at the center table. Do not disturb~",
  q1TabHasil: "surat",
  q2Index: 0,
  q2Total: 0,
  q3Index: 0,
  q3Skor: { A: 0, O: 0, S: 0, P: 0, G: 0, B: 0 },
  q3MejaQ1: "G",
  burnBookRoastMode: false,
  burnBookEntries: [
    {
      nama: "Center Table",
      teks: "Your hair today looks like a 2004 shampoo ad. I’m honestly jealous.",
      tipe: "pujian",
      rotasi: -3,
      stiker: "💖"
    },
    {
      nama: "Corner Kid",
      teks: "Your music taste is weird but cool. You make lunch less boring.",
      tipe: "pujian",
      rotasi: 4,
      stiker: "⭐"
    }
  ]
};
