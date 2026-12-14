/* ===== v8: bahasa EN/ID, kuis lebih centil + mean, chat in-character ===== */
const MG_TXT = {
 en: {
  q1: [
   ["omg. HOT gossip just dropped about a girl in ur class. r u pretending u didn't see it or did u already forward it to 12 people 💅",
    ["Forward it. With sparkle. Obviously.","Call my bestie: “don't tell anyone, okay?”","Hear it out, but low-key wonder if it's even true","Make a joke about it, but never pass it on"]],
   ["ok EMERGENCY. surprise party friday and u have NOTHING to wear. what's the plan",
    ["Arrive last so every head turns","Ask who's going and what everyone's wearing. Strategy.","No plan!! It'll be fun!!","Skip it. I'll throw my own party. Or study.","Cancel everything and watch Clueless in bed"]],
   ["someone shows up in the EXACT same outfit as u. 😳 ur move?",
    ["Smile, then sweetly mention I wore it first","Panic and go 'change' in the bathroom","Scream-laugh and demand a twin photo","Coincidence. Moving on with my life."]],
   ["group project. what role do u take? (be honest, we'll know)",
    ["Delegate everything. Keep the best part.","Do it all myself so the grade is safe","The look, the concept, the presentation. Obviously.","Follow along asking “what page are we on?”","Hide in the bathroom until it's over"]],
   ["lunch bell. where r u sitting? choose carefully, people are watching",
    ["Center table. They have to see me.","As close to the popular table as legally allowed","The corner, with the weird-taste crew","I rotate. No permanent seat. Mysterious."]],
   ["ur friend is sobbing in the bathroom. what do u do?",
    ["Tissues first, questions later","Big hug: “everything will be okay”","Call in more girls so she's not alone","Tell her she's being dramatic. But stay.","Go get froyo. She'll be fine."]],
   ["it's wednesday morning. what are u wearing? (the right answer exists)",
    ["Pink. Zero negotiations.","Whatever the girls agreed on last night","Something I made/customized myself","A neat uniform, ready on time"]],
   ["if u had ONE superpower at school, which one?",
    ["Everyone obeys me. No arguments.","Know every secret each table is hiding","Predict tomorrow's weather. (Karen, is that you?)","Understand how every clique thinks"]]],
  q2: [
   ["Someone wore your color on a Wednesday. You…",["Find a jacket and change, immediately","Pretend not to see her and walk fast","Casually mention I wore it first","Smile sweetly, then drop one tiny insult"]],
   ["Your friend's birthday. You forgot. Totally forgot.",["Long message, lots of apologizing","Stay quiet and hope she forgot too","Say with confidence the “surprise” is tomorrow","Throw an even bigger party. I'm the host."]],
   ["Two amazing parties, same night.",["Neither. Bed.","Wherever my crush is","The most popular one","Both. And I leave last."]],
   ["Someone whispers that your outfit is tacky today.",["Cry quietly in a bathroom stall","Say nothing, hold the grudge for a week","Laugh it off and clap back","Turn it into next week's trend"]],
   ["Who gets a seat at your lunch table?",["Anyone, as long as it's fun","People I currently need","Just me. For peace.","Only girls who pass the outfit-and-aura check"]]],
  r2: [["Not in the gossip. Safe, loved, and a little invisible. Cute, but the cafeteria never learns your name.","Your calm keeps you out of exhausting drama. Don't confuse that with being boring."],
   ["You memorized every center-table rule. Nobody asked you to. Girl.","Read the room and you'll land in the right circle, in time."],
   ["You have a seat. Nobody dares say you're just following.","You know when to shine and when to keep it classy."],
   ["So close to the crown you're still straightening the clip. Adorable.","Your charisma is real. Stop comparing yourself to Regina."],
   ["Everyone pretends not to look. Congrats, you're the center of the solar system.","Use your power to lift your girls up. (Or don't. I'm not your mom.)"]],
  s: {
   dR1:[["R","Cady."],["R","It's Wednesday. Pink. Do I have to say it every single week?"],["R","Also your hair is down. Again."]],
   dR1o:[["sorry!! ponytail thursday, promise",["R","Ponytail is once a week. Do NOT waste it on a Thursday."]],["rule #8 says once a week, and today isn't the day",["R","...You read the rules? Impressive. A little terrifying."]],["my hair, my rules (please don't hurt me)",["R","Cute. Keep that energy. In your head, preferably."]]],
   dR2:[["R","I'm doing the list for my party."],["R","You're on it. Don't make me regret it."]],
   dR2o:[["omg thank you!! I won't!!",["R","Say it again with less enthusiasm. You look desperate."]],["how many people are on the list?",["R","Enough to be fun, few enough to be exclusive. It's called taste."]],["put me down as Cady +1",["R","No."],["R","...Fine. Who."]]],
   dR3:[["R","Quick question."],["R","Gretchen says you said something about my skirt."],["R","Did you?"]],
   dR3o:[["NO. I love your skirt!!",["R","Good. Correct answer."]],["I said it was “well-structured.” That's a compliment",["R","Hm. “Well-structured.” I'll allow it."]],["I said it was an inch too long (kidding)",["R","...Cady."],["R","It IS an inch too long. Who told you."]]],
   quiz:[["G","WAIT. cady took the quiz?? what did u get tell us NOW"],["K","i got a result too! it had colors"],["R","Results are in. Don't make it weird."]],
   quizo:[["I got Gretchen?? (is that good?)",["G","SCREAMING. omg we match"],["R","Don't be a Gretchen."]],["apparently I'm 62% Regina",["R","...Obviously."],["K","cady is a math regina!!"]],["I got Queen Bee. move over.",["R","Excuse me?"],["G","OH NO."]]],
   burn:[["G","saw ur burn book page cady. the stickers are so cute"],["G","i didn't look. (i looked)"],["K","i added a sticker. it's a star. or an elephant."],["R","Sit down. It's tasteful. Barely."]],
   burno:[["thanks!! I tried to make it cute",["G","it IS cute"],["R","Don't get excited."]],["karen, the elephant was a good choice",["K","I KNEW it was an elephant"],["G","it was a star karen"]],["my page, my rules. enjoy",["R","Cute. Don't get cocky."],["G","oh she's COCKY"]]]
  }
 }
};
 let MG_LANG = "en";
function mgApplyLang() {
  const T = MG_TXT[MG_LANG]; document.documentElement.lang = MG_LANG;
  DATA_KUIS_1.forEach((q, i) => { const t = T.q1[i]; if (!t) return; q.teks = t[0]; (APP_STATE.q1Urutan || []).forEach(x => { if (x.id === q.id) x.teks = q.teks; }); q.opsi.forEach((o, j) => { if (t[1][j]) o.teks = t[1][j]; }); });
  DATA_KUIS_2.forEach((q, i) => { const t = T.q2[i]; if (!t) return; q.teks = t[0]; q.opsi.forEach((o, j) => { if (t[1][j]) o.teks = t[1][j]; }); });
  HASIL_KUIS_2.forEach((r, i) => { if (T.r2[i]) { r.teks = T.r2[i][0]; r.penguat = T.r2[i][1]; } });
  Object.keys(T.s).filter(k => !k.endsWith("o")).forEach(id => {
    const sc = MG_SCENE_BY_ID[id]; if (!sc) return;
    sc.lines = T.s[id].map(x => SL(x[0], x[1]));
    sc.opts = (T.s[id + "o"] || []).map(o => OP(o[0], ...o.slice(1)));
  });
}
mgApplyLang();
