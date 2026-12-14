/* ===== v9: Kuis 3, sisa chat, UI Indonesia gaul ===== */
const MG9 = { en: {}, id: {} };
MG9.en.q3 = [
 ["lunch bell!! where do u hang out? (we'll know if u lie)", ["The field, watching practice","The library. Cool, quiet, no one bothers me","The art room, paint everywhere","A secret spot teachers don't know about","Bathroom mirror. Lip gloss emergency."]],
 ["what are u secretly SO proud of?", ["Sports. Trophies. Winning.","Science Olympiad or debate","My art, my collages, my chaos","My playlist (it's elite)","My outfits. Obviously."]],
 ["surprise!! u're in the talent show. ur move?", ["Ready. Confident. Don't look at me like that.","Panic first, win anyway","Go full flamboyant in my own style","Wear the sparkliest costume in the building","Ask every table what they want to see first"]],
 ["what's in ur Discman right now?", ["Top 40, loud","Movie soundtracks, the classy kind","A weird band nobody's heard of","The hit everyone knows by heart","Songs I wrote. Don't ask."]],
 ["new girl in class today. u immediately…", ["Invite her to my table","Give her a school tour so she won't get lost","Pretend to be busy but watch her","Check her outfit and shoes, head to toe","Invite her to my after-school club"]]
];
const MEJA_EN = { A:["You know every score and exactly who hasn't paid for the team shirts.","Your team spirit brings any squad to life."], O:["You calculate everything, including the odds of getting invited to a weekend party.","Your brain is the coolest weapon in the building. It never expires."], S:["Your bedroom wall is all sketches. Nobody gets it. That's the point.","Your imagination adds color to a world that's way too uniform."], P:["You know every secret hangout at school and you'd never tell. Very mysterious. Very you.","Your taste and chill energy give you a charm nobody can explain."], G:["You wake up before the sun for perfectly glossy hair. We respect it.","Your eye for detail and your confidence always steal the spotlight."], B:["You're welcome everywhere and tied to no table. Not a problem. A superpower.","Connecting with all kinds of people is a rare talent. Don't let anyone call it weak."] };
/* EN: ganti opsi Cady yang kaku/nerd jadi lebih natural (index opsi, pesan, balasan...) */
MG9.en.p = {
 g1:{1:["it'll grow back, babe. hair always does",["K","cady is wise!!"],["G","THAT'S NOT HELPING. but ily"]]},
 g3:{1:["friday at 7, right? should I bring anything?",["G","just bring yourself. nothing weird"],["K","bring cupcakes!!"]]},
 g4:{1:["it's usually wherever you looked last, karen",["K","the last place i looked was my phone"],["G","...that's a loop"]]},
 g5:{1:["that handwriting looks like karen's",["K","WHAT. i only wrote 'nice hair'!"],["G","KAREN. WHY."]]},
 g6:{1:["I'll bring whatever, just nothing weird",["R","Cady. Snacks. Not an exam."],["G","lol her face"]]},
 g7:{1:["butter is fat, not a carb. done.",["G","ok smarty"],["K","i don't get it but i trust u"]]},
 g8:{1:["cute, but it's missing one accessory",["G","WHAT?? MISSING WHAT??"],["K","i have clips!!"]]},
 g9:{1:["horoscopes are fake, but lip gloss is real",["K","SO IT'S SCIENCE!!"],["G","cady made lip gloss a school subject"]]},
 g11:{1:["froyo is basically just sugar tho",["G","WHY WOULD YOU SAY THAT"],["K","ignorance is bliss!!"]]},
 g12:{1:["isn't it like two shades of pink apart?",["R","Cady. Nobody asked."],["K","...which two shades?"]]},
 g14:{1:["fetch is something a dog does, karen",["K","so we're dogs?"],["R","I'm closing this chat."]]},
 g15:{1:["glitter is plastic. so… Plastics?",["R","...That's actually good."],["G","OMG LITERALLY PLASTICS"]]},
 g16:{1:["I'll keep time for you. 3 minutes max",["R","Good. Karen, listen to her."],["K","ok i'm listening"]]},
 g17:{1:["lunch is one-seventh of school. totally fair",["K","OH THAT'S WHY I LOVE IT"],["R","I'm leaving this chat."]]},
 dG1:{1:["what percent of people even notice shoes? 12%?",["G","regina IS the 12%. she is the whole 12%."]]},
 dG2:{1:["secrets leak. maybe don't tell",["G","THAT'S WHY I'M TELLING U. u don't leak"]]},
 dG4:{1:["it's humid out. everyone's hair is flat",["G","that's the nicest thing anyone's said to me"]]},
 dK2:{1:["3 lunches. iconic. don't tell Regina",["K","i would never!! (i told her)"]]},
 dK3:{0:["it's how sunlight bounces around in the air",["K","OHHH like a disco ball??"]],1:["ask Regina, she'll know",["K","OHHH that's so smart"]]}
};
MG9.ui = {};
MG9.uiParts = [["PLASTIC #","PLASTIC #"],["Plastic-o-meter:","Plastic-o-meter:"]];
/* ===== pasang bahasa ===== */
const MG_SNAP = {};
function mg9Snap() {
  const was = MG_LANG; MG_LANG = "en"; mgApplyLang();
  MG_SNAP.q3 = DATA_KUIS_3.map(q => ({ t: q.teks, o: q.opsi.map(o => o.teks) }));
  MG_SNAP.meja = Object.keys(DATA_MEJA_KUIS_3).map(k => [k, DATA_MEJA_KUIS_3[k].deskripsi, DATA_MEJA_KUIS_3[k].penguat]);
  MG_SNAP.gp = GOSIP_POJOK.slice(); MG_SNAP.gk = GOSIP_KERTAS_TERBANG.slice();
  MG_SNAP.wrap = MG_WRAP.slice(); MG_SNAP.cl = JSON.parse(JSON.stringify(MG_CLOSERS));
  MG_SNAP.sc = MG_ALL.map(s => ({ lines: s.lines, opts: s.opts }));
  MG_LANG = was;
}
function mg9Apply() {
  const id = MG_LANG === "id", S = MG_SNAP;
  DATA_KUIS_3.forEach((q, i) => { const t = id ? MG9.id.q3[i] : MG9.en.q3[i]; q.teks = t[0]; q.opsi.forEach((o, j) => o.teks = t[1][j] || S.q3[i].o[j]); });
  S.meja.forEach((m, n) => { const k = m[0], d = DATA_MEJA_KUIS_3[k], t = id ? MG9.id.meja[k] : MEJA_EN[k]; d.deskripsi = t[0]; d.penguat = t[1]; });
  S.gp.forEach((x, i) => GOSIP_POJOK[i] = id ? MG9.id.gossip[i] : x);
  S.gk.forEach((x, i) => GOSIP_KERTAS_TERBANG[i] = id ? MG9.id.kertas[i] : x);
  S.wrap.forEach((x, i) => MG_WRAP[i] = id ? MG9.id.wrap[i] : x);
  ["R", "G", "K"].forEach(c => { MG_CLOSERS[c] = id ? MG9.id.closers[c] : S.cl[c]; });
  MG_ALL.forEach((sc, n) => {
    const sn = S.sc[n], idv = id && MG9.id.s[sc.id];
    if (idv) { sc.lines = idv[0].map(x => SL(x[0], x[1])); sc.opts = idv[1].map(o => OP(o[0], ...o.slice(1))); }
    else if (!id) { sc.lines = sn.lines; sc.opts = sn.opts.slice(); const p = !id && MG9.en.p[sc.id]; if (p) Object.keys(p).forEach(j => { sc.opts[j] = OP(p[j][0], ...p[j].slice(1)); }); }
  });
}
const mg9Orig = new WeakMap();
function mg9Text(root) {
  const id = MG_LANG === "id", w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) {
    const p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) continue;
    let r = mg9Orig.get(n);
    if (r && n.nodeValue !== r.o && n.nodeValue !== r.t) r = null;
    if (!r) { if (!id) continue; r = { o: n.nodeValue, t: n.nodeValue }; }
    const key = r.o.trim(), tr = id ? MG9.ui[key] : null;
    r.t = tr ? r.o.replace(key, tr) : r.o;
    mg9Orig.set(n, r);
    if (n.nodeValue !== r.t) n.nodeValue = r.t;
  }
}
function mg9Run() { mg9Text(document.body); }
let mg9Busy = false;
new MutationObserver(() => { if (mg9Busy) return; mg9Busy = true; setTimeout(() => { try { mg9Run(); } catch (e) {} mg9Busy = false; }, 30); }).observe(document.body, { childList: true, subtree: true, characterData: true });
mgApplyLang = (function (base) { return function () { base(); if (MG_SNAP.q3) mg9Apply(); const b = document.getElementById("lang-toggle-btn"); if (b) b.textContent = MG_LANG === "en" ? "🌐 Bahasa: EN → ID" : "🌐 Bahasa: ID → EN"; try { mg9Run(); } catch (e) {} }; })(mgApplyLang);
mg9Snap(); mgApplyLang();
