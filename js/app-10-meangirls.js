/* ==========================================================================
   BAGIAN J: MEAN GIRLS CODED v2
   Ransom-note titles, stiker baru, Regina Text Inbox, Cady's Diary
   ========================================================================== */
Object.assign(IMAGES, {
  ikonGengKantin: STKNEW.dolls.u, ikonQueenBee: STKNEW.tiara.u, ikonPetaKantin: STKNEW.magazines.u,
  ikonBurnBook: STKNEW.burnbookcover.u, ikonHasilDoc: STKNEW.camera.u,
  hati: STKNEW.leopardheart.u, bintang: STKNEW.star.u, mahkota: STKNEW.tiara.u, lipgloss: STKNEW.lips.u,
  flipphone: STKNEW.nokia.u, flipphonePink: STKNEW.nokia.u, cd: CD_IMG
});

/* ---- Ransom-note letters (dari gambar Burn Book Font) ---- */
function ransomHTML(text) {
  text = String(text);
  let h = 7; for (const ch of text) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  const rnd = (i, n) => { let x = Math.imul(h ^ Math.imul(i, 2654435761), 2246822519); x ^= x >>> 13; x = Math.imul(x, 3266489917); x ^= x >>> 16; return (x >>> 0) % n; };
  let i = 0;
  const words = text.split(/\s+/).filter(Boolean);
  return `<span class="ransom" role="img" aria-label="${escapeHTML(text)}">` + words.map(w => `<span class="rz-word" aria-hidden="true">` + [...w].map(ch => {
    i++;
    const col = rnd(i, 100) < 52 ? "w" : "b";
    const key = /[a-z]/.test(ch) ? col + "_" + ch : /[A-Z]/.test(ch) ? col + "_U" + ch : /[1-9]/.test(ch) ? col + "_" + ch : null;
    const rot = rnd(i + 31, 13) - 6, dy = (rnd(i + 57, 7) - 3) * 0.02;
    const tr = `transform:translateY(${dy}em) rotate(${rot}deg)`;
    if (key && RANSOM_T[key]) return `<img class="rz-t" src="${RANSOM_T[key][0]}" alt="" style="height:${RANSOM_T[key][1].toFixed(2)}em;${tr}">`;
    return `<span class="rz-t rz-x rz-c${col}" style="${tr}">${escapeHTML(ch)}</span>`;
  }).join("") + `</span>`).join(" ") + `</span>`;
}

function ransomizeTitles(root) {
  (root || document).querySelectorAll(".chrome-title:not([data-rz])").forEach(el => {
    el.dataset.rz = "1";
    const t = el.textContent.trim();
    if (!t || t.length > 30) return;
    el.classList.add("is-ransom");
    el.innerHTML = ransomHTML(t);
  });
}

function bbDefSize(k) {
  if (EMO[k]) return 13;
  const m = STKNEW[k] || STK2[k] || STK3[k];
  if (!m) return (BB_STK[k] && BB_STK[k].t) ? 24 : 20;
  const a = m.w / m.h;
  return a > 1.9 ? 38 : a > 1.3 ? 30 : a > 0.85 ? 24 : 20;
}

function popToast(icon, title, text) {
  if (PREFS.tenang) return;
  const t = document.createElement("div");
  t.className = "badge-toast"; t.setAttribute("role", "status");
  t.innerHTML = `<span style="font-size:1.6rem">${icon}</span><div><b>${escapeHTML(title)}</b><br>${escapeHTML(text || "")}</div>`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4600);
  SoundFX.chatPing();
}

/* ---- iPhone emoji (dari sheet emoji kamu) ---- */
const EMO_CHARS = ["😀","😁","😂","🤣","😃","😄","😅","😆","😉","😊","😋","😎","😍","😘","😗","😙","😚","☺️","🙂","🤗","🤩","😏","🙄","😶","😑","😐","🤨","🤔","😣","😥","😮","🤐","😯","😪","😫","😴","😌","😛","😜","😝","🤤","😒","😓","😔","😕","🙃","🤑","😲","☹️","🙁","😖","😞","😟","😤","😢","😭","😦","😧","😨","😩","🤯","😬","😰","😱","😳","🤪","😵","😡","😠","😷","🤒","🤕","🤢","🤧","🤮","🤬","😇","🤠","🤡","🤥","🤫","🤭","🧐","🤓","😈","👿","👽","💩","🤖","😺","😸","😹","😻","😼","😽","🙀","😿","😾","🙈","🙉","🙊","🦄","🐵","🦊","🐶"];
const EMO_MAP = {};
EMO_CHARS.forEach((c, i) => { EMO_MAP[c.replace(/\uFE0F/g, "")] = "e" + String(i + 1).padStart(3, "0"); });
const EMO_RE = new RegExp("(" + Object.keys(EMO_MAP).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\uFE0F?", "g");
function emoImg(ch) { const k = EMO_MAP[ch.replace(/\uFE0F/g, "")]; return k && EMO[k] ? `<img class="emo" src="${EMO[k].u}" alt="${ch}">` : ch; }
function emoHTML(htmlSafe) { return String(htmlSafe).replace(EMO_RE, m => emoImg(m)); }
function emojify(root) {
  const w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null);
  const hits = [];
  while (w.nextNode()) { const n = w.currentNode; if (n.parentNode && !/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.parentNode.tagName) && EMO_RE.test(n.nodeValue)) hits.push(n); EMO_RE.lastIndex = 0; }
  hits.forEach(n => { const sp = document.createElement("span"); sp.innerHTML = emoHTML(escapeHTML(n.nodeValue)); n.parentNode.replaceChild(sp, n); });
}

/* ---- Phone layout (hp pink kamu, layar putih sudah dibolongin) ---- */
function phoneHTML(inner, cls) {
  return `<div class="ph ${cls || ""}"><div class="ph-screen">${inner}</div><img class="ph-body" src="${PHONE_IMG}" alt="" draggable="false"></div>`;
}

/* ---- Text Inbox v5: group chat + DM satu-satu dari tiap Plastic. Kamu = Cady. Balasan nyambung per scene ---- */
const MG_CHARS = {
  R: { name: "Regina_xoxo", av: () => IMAGES.fotoKontakRegina },
  G: { name: "Gretchen<3", av: () => IMAGES.gretchen },
  K: { name: "Karen_NotDumb", av: () => IMAGES.karen }
};
const SL = (f, t) => ({ f, t });
const OP = (me, ...her) => ({ me, her });
const SC = (id, type, lines, opts) => ({ id, type, lines, opts });
const MG_ALL = [
  /* ===== GROUP CHAT ===== */
  SC("g1", "group", [SL("G", "OMG OMG OMG"), SL("G", "cady are u sitting down"), SL("K", "im sitting. i think. is this a chair"), SL("G", "ok so i have tea. like a LOT of tea. like a whole tea shop"), SL("K", "is it iced tea"), SL("G", "...it's about a haircut"), SL("K", "oh. i thought it was a real emergency"), SL("G", "IT IS. it's SO short")], [
    OP("wait, how short? bangs short or buzz cut short?", ["G", "BANGS. but like. aggressive bangs."], ["K", "aggressive bangs sounds so cool!!"]),
    OP("statistically hair grows 1.25cm a month. it's fine in 3 months", ["K", "cady is a calendar!!"], ["G", "THAT'S NOT HELPING. but ily"]),
    OP("tell her it looks 'brave.' that's the meanest compliment", ["G", "OH MY GOD. cady?!"], ["K", "brave is mean??"])]),
  SC("g2", "group", [SL("K", "guys what day is it"), SL("G", "wednesday karen"), SL("K", "ok good im wearing pink"), SL("G", "u wear pink every day"), SL("K", "that's why im always right"), SL("R", "Karen. It's Wednesday. Why are you wearing GREEN?"), SL("K", "it's a dark pink"), SL("R", "It's a tree.")], [
    OP("karen, it's a nice tree color though!", ["K", "THANK YOU cady!!"], ["R", "Cady. Don't encourage her."]),
    OP("technically green is pink's complementary color. so it's an opposite pink", ["K", "SEE REGINA. OPPOSITE PINK"], ["R", "That's not a thing. ...Is it?"]),
    OP("karen, go change. we can't be seen with a tree", ["K", "ok :("], ["R", "Finally. Someone with standards. Cady, I'm watching you."])]),
  SC("g3", "group", [SL("G", "ok so regina's party is friday"), SL("K", "is it the one with the pool"), SL("G", "karen it's january"), SL("K", "so the pool is cold"), SL("G", "she said to bring cady"), SL("K", "YAYYY cady's coming!!"), SL("R", "Everyone's invited. Wear shoes. Matching ones.")], [
    OP("ok!! what shoes match a party?", ["R", "Ones that match each other. Cady. Basic."], ["G", "she's SO new i love it"]),
    OP("friday at 7? I'll bring a calculator for the bill", ["G", "...why would u bring a calculator to a party"], ["K", "to count the cupcakes!!"]),
    OP("can I bring a plus one? (my reflection)", ["R", "...Fine. Bring her. She's on the list."], ["G", "SCREAMING"])]),
  SC("g4", "group", [SL("K", "i can't find my phone"), SL("G", "karen u are literally texting us"), SL("K", "oh. so then where is it"), SL("G", "IN YOUR HAND"), SL("K", "OH MY GOD"), SL("K", "u guys are psychic"), SL("G", "no bc how")], [
    OP("karen, check your pocket!", ["K", "OH MY GOD cady IT WAS IN MY POCKET"], ["G", "she's literally psychic"]),
    OP("probability says it's in the last place you looked", ["K", "the last place i looked was my phone"], ["G", "...that's a loop"]),
    OP("we can't be friends with someone who loses her phone. kidding. ...unless?", ["K", "WHAT"], ["G", "CADY NO. we need her"])]),
  SC("g5", "group", [SL("G", "someone wrote in the burn book about my hair"), SL("K", "what did it say"), SL("G", "'nice hair'"), SL("K", "that's... a compliment?"), SL("G", "THAT'S WHAT MAKES IT SO SUSPICIOUS"), SL("K", "ur hair is so pretty tho"), SL("G", "SEE?? THAT'S HOW THEY GET YOU")], [
    OP("that's sweet though? maybe it's a real compliment", ["G", "a REAL compliment?? from who"], ["K", "someone who loves hair!!"]),
    OP("I analyzed the handwriting. it's 83% Karen", ["K", "WHAT. I only wrote 'nice hair'!"], ["G", "KAREN. WHY."]),
    OP("gretchen, if it's in the burn book, it's true. embrace it.", ["G", "...oh my god she's right"], ["K", "cady is so wise now"])]),
  SC("g6", "group", [SL("R", "Center table. Now."), SL("G", "omw!!"), SL("K", "which one is the center table"), SL("G", "the one with regina"), SL("K", "ohhh the pink one"), SL("R", "Karen."), SL("K", "yes?"), SL("R", "...Never mind. Bring snacks.")], [
    OP("what kind of snacks? sour or sweet?", ["R", "Obviously sweet. Pink. Not the weird kind."], ["K", "pink snacks!! ok!!"]),
    OP("I can bring a list of macronutrients", ["R", "Cady. Snacks. Not a spreadsheet."], ["G", "lol the face she makes"]),
    OP("bringing 3 kinds. I'm picking where we sit.", ["R", "Ha. Don't push it."], ["G", "OH SHE'S GOOD"])]),
  SC("g7", "group", [SL("K", "i just learned butter comes from milk"), SL("G", "KAREN"), SL("K", "so it's a dairy?? not a carb??"), SL("G", "WHOA"), SL("G", "is butter a carb or not"), SL("R", "Stop texting about butter."), SL("K", "sorry regina")], [
    OP("I looked it up. butter has almost no carbs!", ["K", "SEE?! not a carb!!"], ["R", "Why does everyone suddenly know things."]),
    OP("butter is mostly fat. carbs are 0.1g per tablespoon", ["G", "ok nerd"], ["K", "i don't know what that means but i trust u"]),
    OP("butter is whatever Regina says it is", ["R", "Finally. A smart one."], ["G", "SHE'S THE NEW ME"])]),
  SC("g8", "group", [SL("G", "ok be honest. is my outfit giving?"), SL("K", "giving what"), SL("G", "idk. giving something"), SL("K", "giving me hungry"), SL("G", "THAT'S NOT AN ANSWER"), SL("R", "It's giving 'try harder,' Gretchen."), SL("G", "...noted 😭")], [
    OP("gretchen, your outfit is cute!!", ["G", "CADY ur so nice"], ["R", "Don't be nice to her. It makes her weak."]),
    OP("it's giving 78% on a scale of cute", ["G", "78?? WHAT'S THE OTHER 22"], ["K", "that's like an A-!!"]),
    OP("it's giving 'try harder' with extra steps", ["R", "...Okay that's actually mine."], ["G", "😭😭😭"])]),
  SC("g9", "group", [SL("K", "my horoscope says today is a good day for lip gloss"), SL("G", "every day is a good day for lip gloss"), SL("K", "that's what the stars said!!"), SL("G", "the stars are so smart"), SL("R", "The stars are not smart. But I am. Wear lip gloss.")], [
    OP("ok I'll wear lip gloss! which flavor?", ["R", "Strawberry. Obviously."], ["K", "mine is cupcake!!"]),
    OP("horoscopes aren't science, but lip gloss is chemistry", ["K", "SO IT'S SCIENCE!!"], ["G", "cady made lip gloss a stem subject"]),
    OP("the stars wish they were this glossy", ["R", "Good. Keep that energy."], ["G", "SKSKSK"])]),
  SC("g10", "group", [SL("G", "who wore it better 👀"), SL("K", "me"), SL("G", "karen u weren't in the picture"), SL("K", "i'm in spirit"), SL("R", "I wore it better."), SL("G", "OBVIOUSLY"), SL("K", "lowkey i'm crying")], [
    OP("karen, why are you crying?? are you okay?", ["K", "i'm fine!! i cry at everything"], ["G", "she cried at a commercial yesterday"]),
    OP("if karen wasn't in the picture, then regina by default", ["R", "Math. Finally someone gets it."], ["K", "that's not nice cady"]),
    OP("I wore it better. but I'm not in the photo.", ["R", "...Hm."], ["G", "SHE'S NOT WRONG"])]),
  SC("g11", "group", [SL("K", "can we get froyo"), SL("G", "it's 8am"), SL("K", "froyo doesn't have a time"), SL("G", "ugh fine. but only pink flavors"), SL("K", "it's all pink to me"), SL("G", "that's the point 😭"), SL("R", "I'm in. Strawberry. Don't ask me again.")], [
    OP("yay! I'll get the same!", ["R", "Don't copy me."], ["K", "COPY!! twins!!"]),
    OP("froyo has 23g of sugar per cup, FYI", ["G", "WHY WOULD YOU TELL US"], ["K", "ignorance is bliss!!"]),
    OP("I'll get 3 flavors. I'm iconic.", ["R", "...Fine. Don't tell anyone."], ["G", "CADY WHO ARE YOU"])]),
  SC("g12", "group", [SL("R", "I need a vote. Is the new lip gloss 'Baby Bubblegum' or 'Bratty Barbie'?"), SL("G", "bubblegum!!"), SL("K", "can i vote for both"), SL("R", "No."), SL("K", "bubblegum then"), SL("G", "they're literally the same pink tho"), SL("R", "Excuse me?"), SL("G", "BUBBLEGUM. I MEAN BUBBLEGUM.")], [
    OP("I think I like Baby Bubblegum more?", ["R", "Good. Correct."], ["G", "SEE?? I SAID"]),
    OP("the pinks differ by 2 shades on the hex scale", ["R", "Cady. Nobody asked."], ["K", "...which hex?"]),
    OP("Regina, you decide. we'll all agree anyway", ["R", "Smart. Barbie."], ["G", "WAIT I SAID BUBBLEGUM"])]),
  SC("g13", "group", [SL("G", "i tried to pinky promise myself and now i don't trust me"), SL("K", "that's deep"), SL("G", "i KNOW"), SL("K", "group hug?? 🤗"), SL("R", "No hugs. Wednesday is for shopping."), SL("K", "shopping hug?")], [
    OP("shopping hug sounds nice!!", ["K", "YAY CADY!!"], ["R", "No hugs. Credit cards only."]),
    OP("a hug at the mall? I'll bring tissues", ["G", "she cares 🥺"], ["R", "Don't be weird."]),
    OP("shopping hug. but Regina pays.", ["R", "...Fine. Once."], ["K", "REGINA IS PAYING!!"])]),
  SC("g14", "group", [SL("K", "guys i learned a new word"), SL("G", "what is it"), SL("K", "fetch"), SL("G", "KAREN NO"), SL("K", "it's so fetch!!"), SL("R", "Stop trying to make fetch happen."), SL("K", "what's fetch")], [
    OP("karen, I think it's a made-up word?", ["K", "OHHH. like 'brunch'?"], ["G", "KAREN NO"]),
    OP("fetch is a verb: to go get something and return it", ["K", "so we're dogs?"], ["R", "I will end this chat."]),
    OP("it's not happening, karen. sorry.", ["R", "She's learning."], ["K", "ok :("])]),
  SC("g15", "group", [SL("G", "can we talk about how karen's hair is SO shiny today"), SL("K", "i put glitter in it"), SL("G", "is that why it's falling out"), SL("K", "no it's SPARKLE"), SL("G", "it's iconic"), SL("R", "It's a fire hazard. Iconic though.")], [
    OP("I think it looks pretty! just be careful near candles?", ["K", "I WILL NOT. thx cady!!"], ["G", "lol she's mom now"]),
    OP("glitter is mostly plastic. so... Plastics?", ["R", "...That's actually good."], ["G", "OMG LITERALLY PLASTICS"]),
    OP("iconic and flammable. my favorite combo", ["R", "Cady."], ["G", "SHE'S UNHINGED I LOVE IT"])]),
  SC("g16", "group", [SL("G", "ok who's doing the dance at the talent show"), SL("K", "me!! i'm going to do my dance"), SL("G", "what dance"), SL("K", "the one in my head"), SL("R", "Practice. Quietly. In your room."), SL("K", "ok but what if it's SO good"), SL("R", "Then I'll take credit.")], [
    OP("karen, I'll watch you practice!", ["K", "YAYYY cady is my first audience"], ["G", "can I be second?"]),
    OP("I can time the routine. 2 min 40s max", ["R", "Perfect. Karen, listen to the girl with numbers."], ["K", "ok i'll listen to numbers"]),
    OP("whoever's dance is best, I'll tell everyone it's mine", ["R", "Finally. Someone who gets it."], ["G", "CADY"])]),
  SC("g17", "group", [SL("K", "guys is it bad that i love lunch more than school"), SL("G", "no that's normal"), SL("K", "ok good. do u love me"), SL("G", "karen what"), SL("K", "just checking"), SL("G", "of course i love u!! (regina's reading this)"), SL("R", "I'm reading this.")], [
    OP("I love you guys too!", ["K", "AWWW"], ["R", "...Tolerable."]),
    OP("lunch is 1/7 of the school day. mathematically fair", ["K", "OH THAT'S WHY I LOVE IT"], ["R", "I'm leaving this chat."]),
    OP("I love lunch. and Regina. in that order.", ["R", "Wrong order."], ["G", "THE ORDER MATTERS CADY"])]),
  /* ===== DM: REGINA (jarang) ===== */
  SC("dR1", "dm", [SL("R", "Cady."), SL("R", "It's Wednesday. Pink. Do I have to remind you every week?"), SL("R", "Also your hair is down. Again.")], [
    OP("sorry!! I'll do a ponytail Thursday", ["R", "Ponytail ONCE a week. Do not waste it on Thursday."]),
    OP("Rule #8 says once a week. Today isn't the day.", ["R", "...You read the rules? Impressive. Terrifying."]),
    OP("my hair, my rules. (please don't hurt me)", ["R", "Cute. Keep that energy. Out loud, preferably not."])]),
  SC("dR2", "dm", [SL("R", "I'm making a list of who's allowed at the party."), SL("R", "You're on it. Don't make me regret it.")], [
    OP("omg thank you!! I won't!", ["R", "Say it again with less excitement. You look desperate."]),
    OP("how many people are on the list?", ["R", "Enough. Not too many. It's called exclusive."]),
    OP("put 'Cady + 1' ", ["R", "No."], ["R", "...Fine. Yes. Don't tell anyone."])]),
  SC("dR3", "dm", [SL("R", "Quick question."), SL("R", "Gretchen says you said something about my skirt."), SL("R", "Did you?")], [
    OP("NO! I love your skirt!!", ["R", "Good. Correct. Keep loving it."]),
    OP("I said it was 'well-structured.' that's a compliment", ["R", "Hm. 'Well-structured.' Okay. I'll allow it."]),
    OP("I said it's 2 inches too long. (kidding)", ["R", "CADY."], ["R", "...It IS 2 inches too long. How did you know."])]),
  /* ===== DM: GRETCHEN ===== */
  SC("dG1", "dm", [SL("G", "cady omg"), SL("G", "i think i accidentally wore the same shoes as regina yesterday"), SL("G", "do u think she noticed"), SL("G", "DO YOU")], [
    OP("I'm sure she didn't notice!", ["G", "she noticed. she ALWAYS notices."]),
    OP("what % of people notice shoes? 12%?", ["G", "regina IS the 12%. she is the whole 12%."]),
    OP("she noticed. she's judging you right now", ["G", "CADY. WHY WOULD U SAY THAT"], ["G", "(is she?)"])]),
  SC("dG2", "dm", [SL("G", "i have a secret. a BIG one."), SL("G", "i can't say it over text"), SL("G", "meet me by my locker. ok i'm telling u here. ok i can't")], [
    OP("it's okay, you can tell me!", ["G", "ok. ok. i... can't ride a bike."]),
    OP("secrets leak 90% of the time. don't", ["G", "THAT'S WHY I'M TELLING U. u r the 10%"]),
    OP("tell me. I'll put it in the Burn Book. kidding", ["G", "NOT FUNNY. (is it funny?)"])]),
  SC("dG3", "dm", [SL("G", "ok so u know how i said regina was mad"), SL("G", "she's NOT mad. i just wanted attention"), SL("G", "pls validate me")], [
    OP("I'm here for you! you're not annoying", ["G", "ily!!! ur my favorite plastic"]),
    OP("your attention-to-drama ratio is very high", ["G", "i'm putting that on a mug"]),
    OP("validation costs one lip gloss", ["G", "TAKE IT. TAKE ALL OF IT."])]),
  SC("dG4", "dm", [SL("G", "my hair is flat today"), SL("G", "cady is my hair flat"), SL("G", "send a pic of ur hair. for comparison")], [
    OP("it's not flat, it's resting", ["G", "RESTING. i love that. i'm using that"]),
    OP("humidity is 85%. flat is normal", ["G", "that's the nicest science thing anyone's said to me"]),
    OP("it's flat. but you're still iconic", ["G", "i'm going to cry. but also thank u"])]),
  /* ===== DM: KAREN ===== */
  SC("dK1", "dm", [SL("K", "cady!!"), SL("K", "i think i made a new word"), SL("K", "'smartful'"), SL("K", "like smart and beautiful")], [
    OP("karen, that's actually a really good word", ["K", "I KNOW?? i'm putting it on my wall"]),
    OP("technically it's not a word. but it should be", ["K", "SEE?? u get it. u r smartful"]),
    OP("I'll make it trend. everyone will say it", ["K", "OMG THAT'S SO FETCH. wait. is it?"])]),
  SC("dK2", "dm", [SL("K", "i just ate 3 lunches"), SL("K", "is that bad"), SL("K", "asking for a stomach")], [
    OP("drink some water and take a walk!", ["K", "OK!! walking!! to the vending machine"]),
    OP("3 lunches is 3x the calories. you'll be fine", ["K", "i love how u talk about food"]),
    OP("iconic. never tell Regina", ["K", "i would never!! (i told her)"])]),
  SC("dK3", "dm", [SL("K", "do u ever wonder why the sky is blue"), SL("K", "i think it's the ocean"), SL("K", "no wait, the ocean is blue because of the sky")], [
    OP("it's how sunlight scatters in the air", ["K", "OHHH like a disco ball??"]),
    OP("Rayleigh scattering. short wavelengths scatter more", ["K", "i understood 0% but i trust u"]),
    OP("the sky is blue because Regina said so", ["K", "OHHH that's so smart"])]),
  SC("dK4", "dm", [SL("K", "gretchen told me a secret"), SL("K", "i forgot it"), SL("K", "but it was about u i think"), SL("K", "or someone with ur hair")], [
    OP("it's probably nothing, don't worry", ["K", "ok!! but it sounded important"]),
    OP("retrace your thoughts. what was the context?", ["K", "context: i was eating"]),
    OP("tell me everything you remember. I'll pay in candy", ["K", "OK. i think it was 'pink'?"])]),
  /* ===== EVENT ===== */
  SC("quiz", "group", [SL("G", "WAIT. cady took the quiz?? tell us ur result NOW"), SL("K", "i got a result too! it had colors"), SL("G", "SCREAMING"), SL("R", "Results are in. Don't make it weird.")], [
    OP("I think I'm a Gretchen?? (I don't know what that means)", ["G", "SCREAMING. same. SAME."], ["R", "Don't be a Gretchen."]),
    OP("I'm 62% Regina apparently, which is a statistic", ["R", "...Obviously."], ["K", "cady is a math Regina!!"]),
    OP("I got Queen Bee. move over.", ["R", "Excuse me?"], ["G", "OH NO"])]),
  SC("burn", "group", [SL("G", "saw ur burn book page cady. the stickers are cute"), SL("G", "i didn't look. (i looked)"), SL("K", "i put a sticker on it. it's a star. or an elephant."), SL("R", "Sit down. It's tasteful. Barely.")], [
    OP("thanks!! I tried to make it cute", ["G", "it IS cute"], ["R", "Don't get excited."]),
    OP("karen, the elephant is a good choice", ["K", "I KNEW IT WAS AN ELEPHANT"], ["G", "it was a star karen"]),
    OP("my page, my rules. enjoy.", ["R", "Cute. Don't get cocky."], ["G", "OH SHE'S COCKY"])])
];
const MG_SCENE_BY_ID = {}; MG_ALL.forEach(s => { MG_SCENE_BY_ID[s.id] = s; });
const MG_WRAP = ["ttyl 💅", "gtg, shopping (I mean homework)", "love u guys 💖", "brb, doing my hair"];
const MG_CLOSERS = {
  R: ["Don't say 'ttyl.' Nobody says that. Bye.", "Fine. Go. Be fabulous.", "Noted. Disappear."],
  G: ["byeee ily!!", "ok ttyl!! (i'll text u in 2 min)", "wait don't go. ok go. ok bye"],
  K: ["bye cady!! 🎀", "ok byeee!!", "wait where r u going"]
};
const INBOX = { threads: [], timer: null, toastT: null, open: null, reads: 0, lastScenes: [] };

function inboxLoad() {
  try {
    const j = JSON.parse(localStorage.getItem("mgInbox5") || "[]");
    if (Array.isArray(j)) INBOX.threads = j.filter(t => t && Array.isArray(t.msgs)).slice(0, 25).map(t => ({
      id: String(t.id || Math.random()), sid: String(t.sid || ""), ts: Number(t.ts) || Date.now(), seen: Math.max(0, Number(t.seen) || 0),
      msgs: t.msgs.filter(m => m && MG_CHARS[m.from] && typeof m.text === "string").slice(0, 20),
      replies: Array.isArray(t.replies) ? t.replies.slice(0, 2).map(r => ({ me: String(r.me || ""), her: Array.isArray(r.her) ? r.her.filter(m => m && MG_CHARS[m.from]).slice(0, 3) : [] })) : []
    })).filter(t => t.msgs.length);
  } catch (e) {}
}


function inboxUnread() { return roomsUnread(); }


function inboxRefreshPill() {
  const p = document.getElementById("inbox-pill"); if (!p) return;
  const n = inboxUnread();
  p.textContent = n ? `📱 Texts (${n})` : "📱 Texts";
  p.classList.toggle("has-new", n > 0);
}

function mgAvatar(from) { const src = MG_CHARS[from].av(); return src ? `<img src="${escapeHTML(src)}" alt="">` : "💗"; }



function reginaSend(kind) { return; }


function scheduleReginaText(first) { return; }


/* ===================== v6: ID card North Shore, result image, chat rooms, rule check, stickers ===================== */
const SPRITE_SRC = "assets/img/9922e758c3.webp";
document.documentElement.style.setProperty("--spr", `url(${SPRITE_SRC})`);
/* Ganti foto ID card: isi dengan path/data URI fotomu. Kosong = pakai avatar karakter di IMAGES */
const IDPHOTO = { R: "", G: "", K: "", C: "" };
const IDN = { R: "Regina George", G: "Gretchen Wieners", K: "Karen Smith", C: "Cady Heron" };
const SPR = new Image(); SPR.src = SPRITE_SRC;
const PRETTY_STK = ["bow","heartshades","kissme","tiara","hellokitty","lips","leopardheart","barbie","babygirl","hibiscus","star","bunny","burnbookcover","camera"];
const stk = (i, s, r) => { const o = STKNEW[PRETTY_STK[((i % PRETTY_STK.length) + PRETTY_STK.length) % PRETTY_STK.length]]; const k = s / Math.max(o.w, o.h); return `<img class="stk-pretty" src="${o.u}" alt="" draggable="false" style="width:${Math.round(o.w * k)}px;height:${Math.round(o.h * k)}px;transform:rotate(${r || 0}deg);filter:drop-shadow(0 3px 3px rgba(150,20,90,.28))">`; };
const loadImg = src => new Promise(r => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
async function fontsReady() { try { await Promise.all(['64px "Milestone Script"', '900 40px Arial', '40px Milestone Script', '30px Times New Roman', '500 30px Arial', '700 40px Oswald', '40px Milestone Script'].map(f => document.fonts.load(f))); } catch (e) {} }
function cSticker(c, i, x, y, s, rot) { if (!SPR.complete) return; c.save(); c.translate(x, y); c.rotate((rot || 0) * Math.PI / 180); c.drawImage(SPR, (i % 7) * 150, Math.floor(i / 7) * 150, 150, 150, -s / 2, -s / 2, s, s); c.restore(); }
function coverImg(c, im, x, y, w, h) { const k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(im, x + (w - dw) / 2, y + (h - dh) * .25, dw, dh); c.restore(); }
function wrapT(c, t, x, y, mw, lh, max) { const w = t.split(" "); let l = "", n = 0; for (const s of w) { const tt = l ? l + " " + s : s; if (c.measureText(tt).width > mw && l) { c.fillText(l, x, y); y += lh; l = s; if (++n >= max) return y; } else l = tt; } c.fillText(l, x, y); return y + lh; }
function lion(c, x, y, s) { c.save(); c.translate(x, y); c.fillStyle = "#151515"; c.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = (i % 2 ? .66 : 1) * s; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.beginPath(); c.arc(-s * .5, -s * .62, s * .2, 0, 7); c.arc(s * .5, -s * .62, s * .2, 0, 7); c.fill(); c.fillStyle = "#f6779f"; c.beginPath(); c.ellipse(-s * .2, -s * .08, s * .09, s * .06, .3, 0, 7); c.ellipse(s * .2, -s * .08, s * .09, s * .06, -.3, 0, 7); c.fill(); c.beginPath(); c.moveTo(-s * .1, s * .1); c.lineTo(s * .1, s * .1); c.lineTo(0, s * .22); c.fill(); c.restore(); }
function photoFor(k) { return IDPHOTO[k] || IMAGES[{ R: "regina", G: "gretchen", K: "karen", C: "cady" }[k]]; }
const LV2 = { 1: "C", 2: "K", 3: "G", 4: "R", 5: "R" }, Q3C = { G: "R", B: "G", P: "C", S: "C", O: "C", A: "K" };
function resInfo() {
  const h = APP_STATE.hasilTerakhir; if (!h) return null;
  if (h.jenis.includes("Kuis 1")) { const d = h.data, ch = DATA_KARAKTER[d.topKode]; return { k: d.topKode, title: "WHICH PLASTIC ARE YOU?", big: ch.nama, sub: ch.julukan, quote: ch.roast, bars: d.sorted.map(s => [DATA_KARAKTER[s.kode].nama, s.persen]), tag: d.top1.persen + "%", n: d.top1.persen }; }
  if (h.jenis.includes("Kuis 2")) { const r = h.data.hasil; return { k: LV2[r.level] || "R", title: "HOW QUEEN BEE ARE YOU?", big: "Level " + r.level, sub: r.julukan, quote: r.teks, bars: [["Queen Bee", Math.round(APP_STATE.q2Total / 20 * 100)]], tag: APP_STATE.q2Total + "/20", n: Math.round(APP_STATE.q2Total / 20 * 100) }; }
  const m = h.data; return { k: Q3C[m.kode] || "C", title: "WHERE DO YOU SIT?", big: m.nama, sub: "Official Seat", quote: m.deskripsi, bars: [], tag: "", n: 0 };
}
async function drawIdCard(k, sub) {
  await fontsReady(); const W = 620, H = 940, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  const star = (cx, cy, r, col) => { x.save(); x.fillStyle = col; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? r * .3 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.closePath(); x.fill(); x.restore(); };
  const nm0 = userName() || IDN[k];
  const lg = x.createLinearGradient(246, 0, 374, 0); lg.addColorStop(0, "#e6217f"); lg.addColorStop(.5, "#ff9ccf"); lg.addColorStop(1, "#e6217f");
  x.fillStyle = lg; x.fillRect(246, 0, 128, 112); x.fillStyle = "rgba(255,255,255,.9)"; x.font = "700 12px Arial,Arial"; x.textAlign = "center";
  for (let y = 16; y < 108; y += 24) x.fillText("♥ NORTH SHORE ♥", 310, y);
  const mg = x.createLinearGradient(270, 0, 350, 0); mg.addColorStop(0, "#9a9aa6"); mg.addColorStop(.5, "#fafafa"); mg.addColorStop(1, "#8d8d99");
  x.fillStyle = mg; rr(x, 272, 98, 76, 54, 14); x.fill(); x.strokeStyle = "#7c7c88"; x.lineWidth = 3; x.stroke();
  x.fillStyle = "#fff"; x.beginPath(); x.arc(310, 124, 12, 0, 7); x.fill(); x.stroke();
  x.save(); x.shadowColor = "rgba(150,20,90,.35)"; x.shadowBlur = 26; x.shadowOffsetY = 10;
  const cg = x.createLinearGradient(0, 128, 0, 918); cg.addColorStop(0, "#fffafd"); cg.addColorStop(1, "#ffdceb");
  x.fillStyle = cg; rr(x, 40, 136, 540, 780, 36); x.fill(); x.restore();
  x.save(); rr(x, 40, 136, 540, 780, 36); x.clip();
  const hg = x.createLinearGradient(40, 136, 580, 290); hg.addColorStop(0, "#ff8fc7"); hg.addColorStop(1, "#e6217f"); x.fillStyle = hg; x.fillRect(40, 136, 540, 150);
  x.fillStyle = "#fff5fa"; for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(56 + i * 32, 294, 17, 0, 7); x.fill(); }
  star(92, 168, 9, "rgba(255,255,255,.85)"); star(526, 172, 12, "rgba(255,255,255,.85)"); star(476, 262, 7, "rgba(255,255,255,.7)"); star(160, 150, 6, "rgba(255,255,255,.7)");
  x.restore(); x.strokeStyle = "#f4a6cc"; x.lineWidth = 4; rr(x, 40, 136, 540, 780, 36); x.stroke();
  x.fillStyle = "#fff"; x.beginPath(); x.arc(128, 214, 52, 0, 7); x.fill(); x.strokeStyle = "#ffd1e8"; x.lineWidth = 4; x.stroke(); lion(x, 128, 216, 38);
  x.textAlign = "left"; x.fillStyle = "#fff"; x.shadowColor = "rgba(120,10,70,.45)"; x.shadowBlur = 6; x.shadowOffsetY = 2; x.font = "900 36px Arial,'Arial Black',sans-serif"; x.fillText("NORTH SHORE", 200, 206); x.fillText("HIGH SCHOOL", 200, 250);
  x.shadowColor = "transparent"; x.font = "700 15px Arial,Arial"; x.fillStyle = "#ffe4f1"; x.fillText("★ STUDENT ID · CLASS OF 2004 ★", 202, 272);
  x.textAlign = "center"; x.fillStyle = "#c21a6d"; let f = 60; do { x.font = `${f}px "Milestone Script",Signatrue,cursive`; f -= 2; } while (x.measureText(nm0).width > 440 && f > 22); x.fillText(nm0, 310, 372);
  x.fillStyle = "#f06aa8"; x.fillRect(110, 392, 170, 3); x.fillRect(340, 392, 170, 3); x.font = "22px Arial,Arial"; x.fillText("♥", 310, 400);
  const px = 176, py = 424, pw = 268, ph = 296;
  x.save(); x.shadowColor = "rgba(120,20,80,.3)"; x.shadowBlur = 14; x.shadowOffsetY = 6; x.fillStyle = "#fff"; rr(x, px - 12, py - 12, pw + 24, ph + 24, 26); x.fill(); x.restore();
  x.save(); rr(x, px, py, pw, ph, 16); x.clip(); x.fillStyle = "#e9c9da"; x.fillRect(px, py, pw, ph); const im = await loadImg(photoFor(k)); if (im) coverImg(x, im, px, py, pw, ph); x.restore();
  x.strokeStyle = "#ff77be"; x.lineWidth = 4; rr(x, px, py, pw, ph, 16); x.stroke();
  x.save(); x.translate(310, py - 14); x.rotate(-.05); x.fillStyle = "rgba(255,242,122,.9)"; x.fillRect(-52, -13, 104, 26); x.restore();
  x.fillStyle = "#e6217f"; rr(x, 190, 746, 240, 52, 26); x.fill(); x.fillStyle = "#fff"; x.font = "900 28px Arial,'Arial Black',sans-serif"; x.fillText("STUDENT", 310, 783);
  let sd = 0; for (const ch of nm0) sd = (sd * 31 + ch.charCodeAt(0)) >>> 0; let bx = 106; x.fillStyle = "#5a1b3d";
  while (bx < 440) { sd = (sd * 1664525 + 1013904223) >>> 0; const w = 2 + (sd >>> 28) % 4; x.fillRect(bx, 814, w, 46); bx += w + 2 + (sd >>> 24) % 3; }
  x.fillStyle = "#7d0b44"; x.font = "700 18px Arial,Arial"; x.fillText((sub || "").toUpperCase().slice(0, 30), 270, 886);
  x.fillStyle = "#c21a6d"; x.font = "700 12px Arial,Arial"; x.fillText("ON WEDNESDAYS WE WEAR PINK", 270, 904);
  cSticker(x, 5, 522, 842, 120, 10); cSticker(x, 33, 168, 410, 72, -14); cSticker(x, 19, 560, 350, 66, 14);
  return cv;
}
function dlCanvas(cv, name) { cv.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }); }
function ransomLine(c, text, cx, y, sz) {
  const F = ['900 SZpx Arial', 'SZpx Times New Roman', 'SZpx Milestone Script', '700 SZpx Georgia,serif', '900 SZpx Impact,sans-serif'], B = [["#fff", "#111"], ["#111", "#fff"], ["#f6779f", "#fff"], ["#ffe3f1", "#b3135e"], ["#ffe14d", "#111"]];
  let sd = 7; text.split("").forEach(ch => { sd = (sd * 1103515245 + 12345 + ch.charCodeAt(0)) >>> 0; }); const r = n => { sd = (sd * 1664525 + 1013904223) >>> 0; return (sd >>> 8) % n; };
  const items = text.split("").map(ch => { const f = F[r(5)].replace(/SZ/g, sz), b = B[r(5)]; c.font = f; return { ch, f, b, w: ch === " " ? sz * .4 : c.measureText(ch).width + sz * .36, rot: r(9) - 4 }; });
  let x0 = cx - items.reduce((a, i) => a + i.w + 3, 0) / 2; items.forEach(i => { if (i.ch !== " ") { c.save(); c.translate(x0 + i.w / 2, y); c.rotate(i.rot * Math.PI / 180); c.fillStyle = i.b[0]; c.shadowColor = "rgba(0,0,0,.25)"; c.shadowBlur = 4; c.fillRect(-i.w / 2, -sz * .82, i.w, sz * 1.1); c.shadowColor = "transparent"; c.fillStyle = i.b[1]; c.font = i.f; c.textAlign = "center"; c.fillText(i.ch, 0, 0); c.restore(); } x0 += i.w + 3; });
}
async function drawResultImage() {
  const I = resInfo(); if (!I) return null; await fontsReady(); const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#ffc2e2"); bg.addColorStop(.5, "#ff8fc7"); bg.addColorStop(1, "#e6217f"); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(255,255,255,.16)"; for (let y = 0; y < H; y += 36) for (let x = (y / 36 % 2) * 18; x < W; x += 36) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
  [[12, 90, 130, -12], [44, 990, 150, 10], [27, 80, 1230, 8], [6, 980, 1240, -8], [35, 520, 90, 6]].forEach(s => cSticker(c, s[0], s[1], s[2], s[3] > 0 ? s[2] / 8 + 70 : 150, s[3]));
  c.save(); c.translate(W / 2, 700); c.rotate(-.012); c.shadowColor = "rgba(90,10,50,.4)"; c.shadowBlur = 40; c.shadowOffsetY = 16; c.fillStyle = "#fffafc"; rr(c, -450, -520, 900, 1040, 22); c.fill(); c.restore();
  c.fillStyle = "rgba(255,243,120,.85)"; c.save(); c.translate(W / 2 - 300, 190); c.rotate(-.12); c.fillRect(-70, -18, 140, 36); c.restore();
  const t = I.title.split(" "), m = Math.ceil(t.length / 2); ransomLine(c, t.slice(0, m).join(" "), W / 2, 270, 58); ransomLine(c, t.slice(m).join(" "), W / 2, 350, 58);
  c.save(); c.translate(210, 400); c.rotate(-.07); c.shadowColor = "rgba(0,0,0,.3)"; c.shadowBlur = 20; c.fillStyle = "#fff"; c.fillRect(0, 0, 350, 440); c.shadowColor = "transparent";
  const im = await loadImg(photoFor(I.k)); c.fillStyle = "#e9c9da"; c.fillRect(18, 18, 314, 350); if (im) coverImg(c, im, 18, 18, 314, 350);
  c.fillStyle = "#b3135e"; c.font = "34px 'Milestone Script',cursive"; c.textAlign = "center"; c.fillText(IDN[I.k].split(" ")[0] + " xoxo", 175, 413); c.restore();
  c.textAlign = "left"; c.fillStyle = "#5c2c66"; c.font = "700 30px Arial"; c.fillText(userName() ? userName() + " got" : "you got", 600, 450, 400);
  let fs = 150; c.font = `${fs}px 'Milestone Script',cursive`; while (c.measureText(I.big).width > 400 && fs > 50) { fs -= 6; c.font = `${fs}px 'Milestone Script',cursive`; }
  c.fillStyle = "#e6217f"; c.fillText(I.big, 600, 450 + fs * .8); if (I.tag) { c.fillStyle = "#111"; c.font = "74px Milestone Script,cursive"; c.fillText(I.tag, 600, 450 + fs * .8 + 90); }
  c.fillStyle = "#2b1030"; c.font = "700 30px Arial"; wrapT(c, I.sub, 600, 450 + fs * .8 + (I.tag ? 150 : 70), 340, 38, 3);
  let by = 880; c.textAlign = "left"; I.bars.slice(0, 4).forEach(b => { c.fillStyle = "#2b1030"; c.font = "700 26px Arial"; c.fillText(b[0], 160, by); c.fillStyle = "#ffd6ec"; rr(c, 340, by - 24, 480, 28, 14); c.fill(); c.fillStyle = "#e6217f"; rr(c, 340, by - 24, Math.max(28, 480 * b[1] / 100), 28, 14); c.fill(); c.fillStyle = "#2b1030"; c.fillText(b[1] + "%", 840, by); by += 42; });
  c.textAlign = "center"; c.fillStyle = "#5c2c66"; c.font = "26px Times New Roman,monospace"; wrapT(c, "“" + I.quote + "”", W / 2, by + 26, 720, 36, 2);
  c.fillStyle = "#e6217f"; c.font = "58px 'Milestone Script',cursive"; c.fillText("On Wednesdays we wear pink", W / 2, 1240);
  c.fillStyle = "#fff"; c.font = "700 24px Arial"; c.fillText("SECRETS OF BURNBOOK · PLASTICS EDITION", W / 2, 1310);
  [[18, 88, 1010, 100, 9], [0, 975, 1150, 130, -6], [40, 990, 540, 100, 12], [13, 100, 740, 110, -10]].forEach(s => cSticker(c, s[0], s[1], s[2], s[3], s[4]));
  return cv;
}
const userName = () => { try { return (APP_STATE.userName ?? localStorage.getItem("mgName") ?? "").trim(); } catch (e) { return (APP_STATE.userName || "").trim(); } };
function setUserName(v) { APP_STATE.userName = v.slice(0, 22); try { localStorage.setItem("mgName", APP_STATE.userName); } catch (e) {} }
function fitText(c, text, x, y, max, size, font) { let f = size; do { c.font = font.replace("SZ", f); f -= 2; } while (c.measureText(text).width > max && f > 10); c.fillText(text, x, y); }
const today = () => new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, " / ");

/* Kuis 2: kartu lisensi pink */
async function drawLicense() {
  const I = resInfo(); await fontsReady();
  const W = 1480, H = 940, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  c.fillStyle = "#f6cfdc"; rr(c, 0, 0, W, H, 70); c.fill(); c.save(); rr(c, 0, 0, W, H, 70); c.clip();
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() > .5 ? "rgba(255,255,255,.28)" : "rgba(160,80,110,.10)"; c.fillRect(rnd() * W, rnd() * H, 3, 3); }
  c.restore();
  c.fillStyle = "#17121a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "46px Arial";
  for (let x = 62; x < W; x += 104.3) { c.fillText("★", x, 52); c.fillText("★", x, H - 50); }
  for (let y = 154; y < H - 100; y += 105) { c.fillText("★", 62, y); c.fillText("★", W - 58, y); }
  c.textBaseline = "alphabetic";
  c.fillStyle = "#fff"; c.shadowColor = "rgba(80,20,50,.35)"; c.shadowBlur = 18; c.shadowOffsetY = 8; c.fillRect(120, 170, 500, 570); c.shadowColor = "transparent";
  const im = await loadImg(photoFor(I.k)); if (im) coverImg(c, im, 138, 188, 464, 534);
  c.fillStyle = "#2b1030"; c.font = "24px Times New Roman,monospace"; c.fillText("Photograph of authorized Queen Bee", 370, 785);
  const mono = "SZpx Times New Roman,Times New Roman,monospace", hand = "SZpx Milestone Script,Milestone Script,cursive", cx = 1020, name = userName() || "New Girl";
  c.fillStyle = "#17121a"; fitText(c, "PERMANENT LICENSE OF QUEEN BEE", cx, 142, 700, 40, mono);
  fitText(c, "NO. QB" + String(APP_STATE.q2Total).padStart(2, "0") + "-" + today().replace(/\D/g, ""), cx, 196, 700, 40, "900 SZpx Arial,sans-serif");
  [["Issued to", name], ["Rank", I.sub], ["Level", I.big.replace("Level ", "") + " of 5  (" + I.tag + ")"], ["Date of issue", today()]].forEach((row, i) => {
    const y = 268 + i * 66; c.textAlign = "left"; c.font = mono.replace("SZ", 30); c.fillStyle = "#17121a"; c.fillText(row[0], 670, y);
    c.setLineDash([3, 7]); c.strokeStyle = "#17121a"; c.lineWidth = 3; c.beginPath(); c.moveTo(900, y + 6); c.lineTo(1370, y + 6); c.stroke(); c.setLineDash([]);
    c.textAlign = "center"; fitText(c, row[1], 1135, y - 3, 460, 50, hand);
  });
  c.textAlign = "center"; c.font = mono.replace("SZ", 32); c.fillText("LICENSE TO SIT", cx, 552);
  c.font = mono.replace("SZ", 27); wrapT(c, "This certifies that the person named above may rule the lunch table until Regina says otherwise.", cx, 596, 690, 36, 3);
  c.save(); c.translate(1030, 635); c.rotate(-.13); c.globalAlpha = .4; c.strokeStyle = c.fillStyle = "#2f9e5f"; c.lineWidth = 9; rr(c, -290, -66, 580, 132, 66); c.stroke(); fitText(c, "YOU CAN SIT WITH US", 0, 18, 520, 54, "900 SZpx Arial,sans-serif"); c.restore();
  c.fillStyle = "#17121a"; fitText(c, name, cx, 806, 600, 66, hand); c.fillRect(730, 820, 580, 3); c.font = mono.replace("SZ", 22); c.fillText("Signature of authorized Queen Bee", cx, 850);
  cSticker(c, 40, 590, 190, 150, 14); cSticker(c, 26, 150, 730, 120, -14);
  return cv;
}

/* Kuis 3: poster karakter ala film */
async function drawMoviePoster() {
  const I = resInfo(); await fontsReady();
  const W = 1000, H = 1450, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  c.fillStyle = "#e3e0d6"; c.fillRect(0, 0, W, H);
  const im = await loadImg(photoFor(I.k)); c.fillStyle = "#cfc9bd"; c.fillRect(60, 60, 880, 920); if (im) coverImg(c, im, 60, 60, 880, 920);
  const cond = "SZpx 'Oswald',Arial,Impact,sans-serif";
  c.textAlign = "left"; c.fillStyle = "#111";
  fitText(c, (userName() || "New Girl").toUpperCase(), 60, 1095, 880, 122, "900 " + cond);
  const line = (label, value, y) => { c.font = "500 32px Arial,sans-serif"; c.fillText(label, 62, y); fitText(c, value.toUpperCase(), 250, y, 690, 36, "700 " + cond); };
  line("starring as", "The " + IDN[I.k].split(" ")[0] + " type", 1152);
  line("in", "Secrets of Burnbook", 1198);
  line("seat", I.big, 1244);
  c.textAlign = "center"; c.font = "500 30px Arial,sans-serif"; wrapT(c, "“" + I.quote.toUpperCase() + "”", W / 2, 1310, 860, 40, 4);
  return cv;
}

const RES_STYLE = {
  1: { title: "your North Shore ID", draw: () => { const I = resInfo(); return drawIdCard(I.k, I.big + " · " + I.tag); }, file: "north-shore-id.png", label: "🪪 Save ID card", cls: "tall" },
  2: { title: "your Queen Bee license", draw: drawLicense, file: "queen-bee-license.png", label: "💾 Save my license", cls: "wide" },
  3: { title: "your movie poster", draw: drawMoviePoster, file: "my-movie-poster.png", label: "💾 Save my poster", cls: "tall" }
};
const quizNo = () => { const j = APP_STATE.hasilTerakhir.jenis; return j.includes("Kuis 1") ? 1 : j.includes("Kuis 2") ? 2 : 3; };
function resExtrasHTML() {
  if (!APP_STATE.hasilTerakhir) return "";
  const n = quizNo(), S = RES_STYLE[n];
  return `<h3 class="script-h">${S.title}</h3>
    <label class="name-box">Put your name on it ✍️<input id="res-name" maxlength="22" placeholder="Type your name" value="${escapeHTML(userName())}" autocomplete="off"></label>
    <div id="res-prev" class="idc-wrap"><div class="fp-empty">printing…</div></div>
    <div class="btn-row"><button type="button" class="glossy-btn" id="card-dl-btn">${S.label}</button>${n === 1 ? `<button type="button" class="glossy-btn chrome" id="img-dl-btn">💾 Save result image</button>` : ""}</div>
    <div id="img-prev" class="img-prev"></div>`;
}
function resExtrasInit(d) {
  if (!resInfo()) return;
  const S = RES_STYLE[quizNo()];
  let ticket = 0, timer = 0;
  const paint = async () => {
    const mine = ++ticket, cv = await S.draw(), w = d.querySelector("#res-prev");
    if (mine !== ticket || !w) return;
    w.innerHTML = `<img class="res-card ${S.cls}" src="${cv.toDataURL("image/png")}" alt="${S.title}"><small>Long-press / right-click the picture if the download doesn't start.</small>`;
  };
  paint();
  d.querySelector("#res-name").addEventListener("input", e => { setUserName(e.target.value); d.querySelector("#img-prev").innerHTML = ""; clearTimeout(timer); timer = setTimeout(paint, 250); });
  d.querySelector("#card-dl-btn").onclick = async () => { SoundFX.clickGloss(); dlCanvas(await S.draw(), S.file); };
  const img = d.querySelector("#img-dl-btn");
  if (img) img.onclick = async () => { SoundFX.clickGloss(); const cv = await drawResultImage(); if (!cv) return; d.querySelector("#img-prev").innerHTML = `<img src="${cv.toDataURL("image/png")}" alt="Your result image"><small>Long-press / right-click to save if the download doesn't start.</small>`; dlCanvas(cv, "burnbook-result.png"); };
}
const saveResultImage = () => { const b = document.getElementById("img-dl-btn") || document.getElementById("card-dl-btn"); if (b) { b.scrollIntoView({ behavior: "smooth", block: "center" }); b.click(); } };
const V6_SEEN = new WeakSet();
function v6Hooks() {
  const el = document.getElementById("window-content"), l = APP_STATE.layar; if (!el) return;
  const h = APP_STATE.hasilTerakhir; if (/^result[123]$/.test(l) && h && !V6_SEEN.has(h)) { V6_SEEN.add(h); setTimeout(() => roomsQuizPing(), 2600); }
}
const enhanceScreens_old = enhanceScreens;
enhanceScreens = function () { enhanceScreens_old(); v6Hooks(); };

/* ---------- Chat rooms: 1 room per karakter + grup. Kamu = Cady ---------- */
const QN = () => { const I = resInfo(); return I && APP_STATE.hasilTerakhir.jenis.includes("Kuis 1") ? I : null; };

const RM = {"grup": {"t": "The Plastics 💅", "cast": "RGK", "intro": ["G|cady is here!! hi babe 🎀", "K|hiii cady", "R|Good. We're planning the week. Pick something."], "topics": [{"q": 1}, {"c": "What's the plan for Wednesday?", "a": ["R|Pink. All of us. No exceptions.", "G|i already picked my top. and my backup top"], "o": [["I'm wearing a pink cardigan", ["R|Cardigan is acceptable. Button it nicely.", "G|cute!! we'll look so good together"]], ["Can someone help me choose?", ["G|ME. send me two options tonight", "R|And then ask me which one is right."]], ["What if I forget?", ["R|Then you sit somewhere else.", "K|i'll text you in the morning so you don't 💗"]]]}, {"c": "Lunch together today?", "a": ["R|Center table, 12:10.", "G|i'm saving you the seat next to me", "K|i'm bringing strawberries"], "o": [["Yay, I'll be there", ["G|yesss", "R|Don't be late."]], ["Should I bring anything?", ["K|napkins! strawberries are messy", "R|And something without crumbs."]], ["I might be a little late", ["R|Five minutes. Not six.", "G|it's okay, i'll guard your chair"]]]}, {"c": "Movie night on Friday?", "a": ["G|OMG yes. pajamas and face masks", "K|i have the pink popcorn bowl", "R|Fine. My house, 7 PM."], "o": [["I'll bring the snacks", ["R|Good. Something sweet.", "K|and something salty for balance!"]], ["Which movie are we watching?", ["R|A romantic comedy. I choose.", "G|she always chooses. it's always good though"]], ["Can we do nails too?", ["G|YES. i'm bringing all my pinks", "R|Nude pink for me. Obviously."]]]}], "out": "R|Great. It's settled. See you Wednesday. 💋"}, "R": {"t": "Regina_xoxo", "cast": "R", "intro": ["Hi, Cady.", "I have a few minutes. Ask me nicely."], "topics": [{"q": 1}, {"c": "How do I look more put together?", "a": ["Start simple. One pink piece, clean shoes, neat hair.", "Confidence does the rest."], "o": [["What about accessories?", ["One cute thing. A bow or a necklace. Not both."]], ["I don't feel confident yet", ["Then stand up straight and pretend. It works faster than you think."]], ["Thank you, that helps", ["Obviously. You're welcome."]]]}, {"c": "Can I sit with you at lunch?", "a": ["You can. Today.", "Wear pink and don't bring anything that smells like onions."], "o": [["Deal. What time?", ["12:10. I'll keep the seat for exactly two minutes."]], ["Why today?", ["You've been nice and you haven't annoyed me. Keep it up."]], ["Can I bring a friend?", ["Ask me about the friend first. Then we'll see."]]]}, {"c": "Are we friends?", "a": ["You're growing on me.", "Don't make a big thing out of it."], "o": [["I'm glad. I like you too", ["...That was sweet. I'm pretending I didn't see it."]], ["What would make us closer?", ["Honesty. If my outfit is wrong, tell me. Quietly."]], ["I'll take that as a yes", ["Take it. It's a limited edition."]]]}], "out": "That's all for now. Sleep well, wear pink. 💋"}, "G": {"t": "Gretchen<3", "cast": "G", "intro": ["cady!! hi 💗", "i've been waiting to talk to you. how are you?"], "topics": [{"q": 1}, {"c": "I'm good! How are you?", "a": ["honestly? a little nervous", "i got regina a birthday present and i don't know if she'll like it"], "o": [["What did you get her?", ["a pink hair clip with tiny pearls. i picked it myself"]], ["I'm sure she'll love it", ["you think so?? okay. i feel so much better. thank you"]], ["Want help wrapping it?", ["yes please!! pink paper and a big ribbon. you're the best"]]]}, {"c": "Got any gossip?", "a": ["only the nice kind today", "the drama club needs help painting the set, and everyone says it's so fun"], "o": [["Should we go?", ["yes!! wear something you don't mind getting paint on"]], ["Nice gossip? From you?", ["i'm growing as a person. since like monday"]], ["Is Regina going?", ["she said she'll supervise. which means sit and look pretty"]]]}, {"c": "What should I wear tomorrow?", "a": ["ooh my favorite question", "pink top, white skirt, little bow in your hair"], "o": [["I don't have a bow", ["i have four. i'll bring you one in the morning"]], ["Is that too much?", ["not at all. it's cute, not loud"]], ["Love it, thank you", ["yay!! send me a picture when you're ready"]]]}], "out": "ok i have to do my homework. byee, love u 💕"}, "K": {"t": "Karen_NotDumb", "cast": "K", "intro": ["hi cady!! 🌸", "i'm eating a cupcake and thinking about you"], "topics": [{"q": 1}, {"c": "What flavor is your cupcake?", "a": ["strawberry, with pink frosting", "it has a little sugar heart on top"], "o": [["Save me one!", ["i already did! it's in a box with your name"]], ["Did you make it?", ["me and my mom did. i was in charge of sprinkles"]], ["That sounds so cute", ["it IS. i almost didn't want to eat it"]]]}, {"c": "How was your day?", "a": ["really nice! i got a gold star in art", "i painted a flower"], "o": [["Congrats, Karen!", ["thank you!! i'm putting it on my fridge"]], ["Can I see the painting?", ["yes! i'll bring it at lunch. careful, it's glittery"]], ["What color is the flower?", ["pink, with a yellow middle. like a happy egg"]]]}, {"c": "Want to study together?", "a": ["yes please", "math is hard when the numbers are all together"], "o": [["We'll go one at a time", ["oh that's smart. one number is very friendly"]], ["After school in the library?", ["okay! i'll bring my pink pencils"]], ["Let's bring snacks too", ["cupcakes! studying just got so much better"]]]}], "out": "bye cady!! have the sweetest night 🎀"}};
const ROOMS = {}, ROOM_KEYS = ["grup", "R", "G", "K"]; let ROOM_OPEN = null;
function roomsLoad() { let j = {}; try { j = JSON.parse(localStorage.getItem("mgRooms8") || "{}"); } catch (e) {} ROOM_KEYS.forEach(k => { const s = j[k] || {}; ROOMS[k] = { msgs: Array.isArray(s.msgs) ? s.msgs.filter(m => m && typeof m.t === "string").slice(-80) : [], seen: s.seen | 0, stage: s.stage || "init", cur: s.cur | 0, done: Array.isArray(s.done) ? s.done : [], busy: false }; ROOMS[k].seen = Math.min(ROOMS[k].seen, ROOMS[k].msgs.length); }); }
function roomsSave() { try { localStorage.setItem("mgRooms8", JSON.stringify(Object.fromEntries(ROOM_KEYS.map(k => [k, { msgs: ROOMS[k].msgs.slice(-80), seen: ROOMS[k].seen, stage: ROOMS[k].stage, cur: ROOMS[k].cur, done: ROOMS[k].done }])))); } catch (e) {} }
function roomsUnread() { return ROOM_KEYS.reduce((n, k) => n + (ROOMS[k] ? Math.max(0, ROOMS[k].msgs.length - ROOMS[k].seen) : 0), 0); }
const rmFill = s => { const q = QN(); return s.replace(/\{P\}/g, q ? q.n + "%" : ""); };
const rmParse = (k, s) => { s = rmFill(s); return s[1] === "|" ? { f: s[0], t: s.slice(2) } : { f: k, t: s }; };
function rmSay(k, lines, then) {
  const R = ROOMS[k]; R.busy = true; let i = 0;
  const step = () => {
    const m = rmParse(k, lines[i]); R.msgs.push(m); i++; if (ROOM_OPEN === k && APP_STATE.layar === "inbox") R.seen = R.msgs.length; roomsSave(); inboxRefreshPill(); SoundFX.chatPing();
    if (ROOM_OPEN !== k) rmToast(k, m); if (APP_STATE.layar === "inbox") rmRender();
    if (i < lines.length) setTimeout(step, 1000 + Math.random() * 700); else { R.busy = false; if (then) then(); if (APP_STATE.layar === "inbox") rmRender(); roomsSave(); }
  };
  setTimeout(step, 500);
}
function rmToast(k, m) {
  const el = document.getElementById("sms-toast"); if (!el || !bolehPopup()) return;
  el.innerHTML = `<div class="sms-head"><span>📱 ${roomsUnread()} NEW</span><button type="button" class="close-x" aria-label="Dismiss">×</button></div><div class="sms-from"><span class="fp-av sm">${mgAvatar(m.f)}</span>${escapeHTML(RM[k].t)}</div><div class="sms-body">${emoHTML(escapeHTML(m.t))}</div><button type="button" class="sms-open">Read</button>`;
  el.classList.add("show"); clearTimeout(INBOX.toastT); INBOX.toastT = setTimeout(() => el.classList.remove("show"), 6000);
  el.querySelector(".close-x").onclick = () => el.classList.remove("show"); el.querySelector(".sms-open").onclick = () => { el.classList.remove("show"); ROOM_OPEN = k; navigateWithDiary("inbox", "Text_Inbox.exe", "📱"); };
}
function rmQuiz(k) {
  const I = resInfo(), grp = k === "grup";
  if (!I) return { c: "Which quiz should I take?", a: grp ? ["G|start with Which Plastic Are You!", "R|Then come back and tell us."] : [{ R: "Which Plastic Are You. Then report back.", G: "Which Plastic Are You!! i need to know yours", K: "the Which Plastic one! it's fun" }[k]], o: [["Okay, taking it now", [grp ? "K|yay!! good luck" : { R: "Good.", G: "eee tell me after!!", K: "yay!! good luck" }[k]], "open-quiz1"], ["Maybe later", [grp ? "G|okay, we'll wait 💗" : { R: "Don't keep me waiting.", G: "okay, i'll wait 💗", K: "okay! i'll be here" }[k]]]] };
  const n = quizNo(), x = n === 1 ? I.big : n === 2 ? I.big + ", " + I.sub : I.big;
  const got = n === 1 ? "you got " + x : n === 2 ? "your Queen Bee result is " + x : "your lunch table is " + x;
  const a = grp ? ["G|WAIT. " + got + "?? tell us how you feel", "K|i saw it too!! so exciting", "R|Well? We're listening."]
    : [{ R: "I saw. " + got[0].toUpperCase() + got.slice(1) + ". How do you feel about it?", G: "omg " + got + "!! do you like it?", K: "i saw! " + got + " 🌸 are you happy?" }[k]];
  const say = (R, G, K) => grp ? ["R|" + R, "G|" + G, "K|" + K] : [{ R, G, K }[k]];
  return { c: "Did you see my quiz result? 👀", a, o: [
    ["I love it!", say("Good. Own it.", "yesss it's so you", "me too! i love it for you")],
    ["I'm not so sure", say("Then make it look intentional. Chin up.", "aw, it's okay. we still love you", "you can have a cupcake while you think")],
    ["What do you think?", say("It suits you. Don't make me repeat that.", "i think it fits you really well", "i think it's pretty. like you")]] };
}
const qSig = () => { const I = resInfo(); return I ? I.title + I.big : ""; };

function rmTopic(k, t) { return t.q ? rmQuiz(k) : t; }
function roomsQuizPing() {
  const R = ROOMS.grup; if (!R || R.busy) return; const idx = RM.grup.topics.findIndex(t => t.q); R.cur = idx; R.stage = "reply"; if (!R.done.includes(idx)) R.done = R.done.filter(x => x !== idx);
  const tp = rmQuiz("grup"); rmSay("grup", tp.a); roomsSave();
}
function rmChips(k) {
  const R = ROOMS[k], D = RM[k]; if (R.busy) return [];
  let seenQ = ""; try { seenQ = localStorage.getItem("mgQuizSeen_" + k) || ""; } catch (e) {}
  if (R.stage === "menu" && qSig() !== seenQ) R.done = R.done.filter(x => x !== 0);
  if (R.stage === "menu") { const left = D.topics.map((t, i) => [t, i]).filter(x => !R.done.includes(x[1])); return left.length ? left.map(([t, i]) => ({ me: rmTopic(k, t).c, fn: () => rmPick(k, i) })) : [{ me: "↺ Restart this chat", fn: () => { Object.assign(R, { msgs: [], seen: 0, stage: "init", cur: 0, done: [] }); roomsSave(); rmOpen(k); } }]; }
  if (R.stage === "reply") { const tp = rmTopic(k, D.topics[R.cur]); return tp.o.map(o => ({ me: o[0], fn: () => rmReply(k, o) })); }
  return [];
}
function rmPick(k, i) { const R = ROOMS[k], tp = rmTopic(k, RM[k].topics[i]); R.msgs.push({ f: "me", t: tp.c }); if (RM[k].topics[i].q) { try { localStorage.setItem("mgQuizSeen_" + k, qSig()); } catch (e) {} } R.cur = i; R.stage = "reply"; roomsSave(); rmRender(); setTimeout(() => rmSay(k, tp.a), 400); }
function rmReply(k, o) { const R = ROOMS[k]; R.msgs.push({ f: "me", t: o[0] }); R.done.push(R.cur); const d = RM[k].topics.length; R.stage = "menu"; roomsSave(); rmRender(); setTimeout(() => rmSay(k, o[1], () => { if (o[2]) { R.stage = "menu"; } if (R.done.length >= d) setTimeout(() => rmSay(k, [RM[k].out]), 700); }), 400); if (o[2]) setTimeout(() => handleGlobalAction(o[2]), 2600); }
function rmOpen(k) { ROOM_OPEN = k; const R = ROOMS[k]; if (R.stage === "init") { R.stage = "menu"; rmSay(k, RM[k].intro); } R.seen = R.msgs.length; roomsSave(); inboxRefreshPill(); rmRender(); }
function rmRender() {}

function renderInboxScreen(el) { if (!Object.keys(ROOMS).length) roomsLoad(); rmRender(); if (ROOM_OPEN) { const R = ROOMS[ROOM_OPEN]; if (R.stage === "init") rmOpen(ROOM_OPEN); } }

/* ---- CD Player mini (8 lagu; taruh mp3 di assets/music/) ---- */
const MUSIC_TRACKS = [
  { title: "Milkshake", src: "assets/audio/d0d902c10f.mp3" },
  { title: "If U Seek Amy", src: "assets/audio/c27d22e8ef.mp3" },
  { title: "Kamseupay", src: "assets/audio/8d04e51015.mp3" },
  { title: "Jingle Bell Rock", src: "assets/audio/65cdd983f8.mp3" },
  { title: "Rich Girl", src: "assets/audio/e8bd14a9f4.mp3" },
  { title: "Rude", src: "assets/audio/2a972f81f9.mp3" },
  { title: "Built This Way (Slow Remix)", src: "assets/audio/01130c20d5.mp3" },
  { title: "Human Nature", src: "assets/audio/2e983ac952.mp3" }
];
const CDP = { i: 0, playing: false, audio: null, open: false, err: false };
function cdpRender() {
  const el = document.getElementById("cd-player"); if (!el) return;
  const t = MUSIC_TRACKS[CDP.i];
  el.classList.toggle("playing", CDP.playing && !CDP.err);
  el.querySelector(".cdp-lab").textContent = (CDP.playing ? (CDS.on ? "NOW PLAYING · DEMO" : "NOW PLAYING") : "PAUSED") + " · " + String(CDP.i + 1).padStart(2, "0") + "/" + String(MUSIC_TRACKS.length).padStart(2, "0");
  el.querySelector(".cdp-title span").textContent = t.title + (CDP.err ? " (audio not supported here)" : "");
  el.querySelector("#cdp-play").textContent = CDP.playing ? "⏸" : "▶";
  el.querySelector("#cdp-play").setAttribute("aria-label", CDP.playing ? "Pause" : "Play");
  el.querySelectorAll(".cdp-list li").forEach((li, k) => li.classList.toggle("on", k === CDP.i));
  el.querySelector(".cdp-list").hidden = !CDP.open;
}
/* v8: kalau mp3 tidak ada, lagu dimainkan sebagai instrumen sintetis (WebAudio) supaya SEMUA track tetap bunyi */
const CDS = { ctx: null, timer: null, step: 0, next: 0, on: false, local: {} };
const CDS_CFG = [
  { bpm: 112, root: 57, sc: [0,3,5,7,10], w: "sawtooth" }, { bpm: 98, root: 60, sc: [0,2,4,7,9], w: "triangle" },
  { bpm: 124, root: 55, sc: [0,2,3,7,8], w: "square" }, { bpm: 120, root: 62, sc: [0,2,4,5,7,9,11], w: "triangle" },
  { bpm: 104, root: 59, sc: [0,2,4,7,9], w: "sine" }, { bpm: 92, root: 53, sc: [0,3,5,7,10], w: "sawtooth" },
  { bpm: 76, root: 57, sc: [0,2,3,5,7,8,10], w: "triangle" }, { bpm: 86, root: 60, sc: [0,4,7,9,11], w: "sine" }
];
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function cdsNote(t, f, d, type, vol) {
  const o = CDS.ctx.createOscillator(), g = CDS.ctx.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(CDS.ctx.destination); o.start(t); o.stop(t + d + 0.03);
}
function cdsTick() {
  const c = CDS_CFG[CDP.i % CDS_CFG.length], sp = 60 / c.bpm / 2;
  while (CDS.next < CDS.ctx.currentTime + 0.25) {
    const n = CDS.step, bar = Math.floor(n / 16), p = n % 16, off = [0, 3, 5, 2][bar % 4];
    const deg = c.sc[(off + (p * 3 + bar) % c.sc.length) % c.sc.length];
    if (p % 4 === 0) cdsNote(CDS.next, mtof(c.root - 24 + c.sc[off % c.sc.length]), sp * 3.2, "triangle", 0.16);
    if (p % 2 === 0 || p % 5 === 3) cdsNote(CDS.next, mtof(c.root + 12 + deg), sp * 1.7, c.w, 0.05);
    if (p % 4 === 2) cdsNote(CDS.next, 8000, 0.03, "square", 0.012);
    CDS.next += sp; CDS.step++;
    if (CDS.step >= 16 * 12) { cdsStop(); cdpLoad(CDP.i + 1, true); return; }
  }
}
function cdsStart() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { CDP.err = true; return cdpRender(); }
  if (!CDS.ctx) CDS.ctx = new AC(); if (CDS.ctx.state === "suspended") CDS.ctx.resume();
  CDS.on = true; CDS.step = 0; CDS.next = CDS.ctx.currentTime + 0.05; clearInterval(CDS.timer); CDS.timer = setInterval(cdsTick, 80); CDP.err = false; CDP.playing = true; cdpRender();
}
function cdsStop() { CDS.on = false; clearInterval(CDS.timer); }
function cdpSrc() { return CDS.local[CDP.i] || MUSIC_TRACKS[CDP.i].src; }
function cdpTryAudio() {
  cdsStop(); const a = CDP.audio; a.onerror = null; a.src = cdpSrc(); CDP.playing = true; CDP.err = false;
  a.onerror = () => { if (CDP.playing) cdsStart(); };
  const p = a.play(); if (p && p.catch) p.catch(() => { if (CDP.playing && !CDS.on) cdsStart(); });
  cdpRender();
}
function cdpLoad(i, autoplay) {
  CDP.i = (i + MUSIC_TRACKS.length) % MUSIC_TRACKS.length; CDP.audio.pause(); cdsStop();
  if (autoplay) cdpTryAudio(); else { CDP.playing = false; cdpRender(); }
}
function cdpToggle() {
  if (CDP.playing) { CDP.playing = false; CDP.audio.pause(); cdsStop(); cdpRender(); } else cdpTryAudio();
}
function cdpPickFile() {
  const f = document.createElement("input"); f.type = "file"; f.accept = "audio/*";
  f.onchange = () => { if (f.files[0]) { CDS.local[CDP.i] = URL.createObjectURL(f.files[0]); cdpLoad(CDP.i, true); } };
  f.click();
}
function initCdPlayer() {
  CDP.audio = new Audio(); CDP.audio.preload = "none";
  CDP.audio.addEventListener("ended", () => cdpLoad(CDP.i + 1, true));
  CDP.audio.addEventListener("ended", () => {});
  const el = document.createElement("section");
  el.id = "cd-player"; el.className = "cdp"; el.setAttribute("aria-label", "CD player");
  el.innerHTML = `<ol class="cdp-list" hidden>${MUSIC_TRACKS.map((t, k) => `<li><button type="button" data-k="${k}"><b>${String(k + 1).padStart(2, "0")}</b> ${escapeHTML(t.title)}</button></li>`).join("")}</ol>
    <div class="cdp-row">
      <button type="button" class="cdp-disc" id="cdp-disc" aria-label="Play or pause the CD"><img src="${CD_IMG}" alt=""></button>
      <div class="cdp-info"><span class="cdp-lab"></span><div class="cdp-title"><span></span></div></div>
      <div class="cdp-ctl">
        <button type="button" id="cdp-prev" aria-label="Previous track">⏮</button>
        <button type="button" id="cdp-play" aria-label="Play">▶</button>
        <button type="button" id="cdp-next" aria-label="Next track">⏭</button>
        <button type="button" id="cdp-list" aria-label="Track list">☰</button>
        <button type="button" id="cdp-file" aria-label="Load my own mp3 for this track" title="Load your own mp3 for this track">📁</button>
      </div></div>`;
  document.body.appendChild(el);
  el.querySelector("#cdp-file").onclick = cdpPickFile; el.querySelector("#cdp-play").onclick = cdpToggle; el.querySelector("#cdp-disc").onclick = cdpToggle;
  el.querySelector("#cdp-prev").onclick = () => cdpLoad(CDP.i - 1, CDP.playing);
  el.querySelector("#cdp-next").onclick = () => cdpLoad(CDP.i + 1, CDP.playing);
  el.querySelector("#cdp-list").onclick = () => { CDP.open = !CDP.open; cdpRender(); };
  el.querySelectorAll(".cdp-list button").forEach(b => b.onclick = () => { cdpLoad(Number(b.dataset.k), true); CDP.open = false; cdpRender(); });
  cdpRender();
}

/* ---- Cady's Diary ---- */
const DIARY = { completions: 0, max: 7, seen: new WeakSet() };
const DIARY_MOODS = ["Sweet & nervous", "Curious & hopeful", "Learning the rules", "Getting the hang of it", "Chic and unbothered", "Frankly iconic", "Practically a Plastic", "100% Plastic"];
/* {asli|plastik}: kata asli akan dicoret dan diganti versi plastik begitu entri berikutnya terbuka */
const DIARY_ENTRIES = [
  { d: "Day 1", t: "Dear Diary, first day at a real school. I've been homeschooled forever, so a hallway with {hundreds|too many} of people is a lot. I ate lunch in a bathroom stall. I'm told that's {a thing people do.|tragic.} Three girls in pink waved at me. {I waved back like a total dork.|I waved back. Elegantly.}" },
  { d: "Day 3", t: "Dear Diary, the pink girls asked me to sit with them! Regina has {a laugh like a bell|a laugh she practices}, Gretchen knows everyone's secrets, and Karen is {sweet|a loose cannon}. They have rules about shoes. {Shoes!|Shoes. Noted.} I'm writing it all down so I can {be a good friend.|win.}" },
  { d: "Day 9", t: "Dear Diary, Wednesday. I wore pink. {It felt silly.|It felt like power.} People moved when I walked by, which has never happened to me. {I told Gretchen her hair looked nice and I meant it.|I told Gretchen her hair looked nice. I meant nothing.} I think I'm {learning.|winning.}" },
  { d: "Day 14", t: "Dear Diary, I skipped study group today for lip gloss. {I felt a little bad.|I felt nothing, which is great.} The rules are getting easy: no tank top two days in a row, ponytail once a week. {My mom says I sound different.|My mom says I sound like someone else. Good.}" },
  { d: "Day 22", t: "Dear Diary, someone asked to borrow a pen and I said, 'Ew, no.' {I felt awful all night.|It was iconic.} I practice my smile in the mirror now. {It's mostly real.|It's 90% real. The rest is technique.}" },
  { d: "Day 31", t: "Dear Diary, I rated my classmates' outfits today. {In my head.|Out loud. With numbers.} I used to think rankings were mean. Now I think they're {efficient.|math.} {I miss my old shoes.|My old shoes are in the trash. Good riddance.}" },
  { d: "Day 45", t: "Dear Diary, I can't remember who I was in that bathroom stall on day one. I smile at people I don't like and they thank me. Regina {is my friend.|is my competition.} {Friends are nice.|Friends are a resource.}" },
  { d: "Day ??", t: "DEAR DIARY. I AM PINK. I AM FETCH. Wednesday is every day now. I own the center table. Nobody asks how I'm doing and honestly, I'd lie anyway. There was someone else here once. She's in the Burn Book now. — C. (plastic: 100%)" }
];
function diaryLoad() { try { const n = Number(localStorage.getItem("mgDiary")); if (Number.isFinite(n)) DIARY.completions = Math.max(0, Math.min(60, Math.floor(n))); } catch (e) {} }
function diarySave() { try { localStorage.setItem("mgDiary", String(DIARY.completions)); } catch (e) {} }
function diaryLevel() { return Math.min(DIARY.max, DIARY.completions); }
function diaryBump() {
  const before = diaryLevel();
  DIARY.completions++; diarySave();
  const lvl = diaryLevel();
  if (lvl > before) popToast("📓", "Cady's Diary updated", "New entry. She's getting more plastic.");
  if (lvl >= DIARY.max) giveBadge("plastic");
  setTimeout(() => reginaSend("quiz"), 5200);
}
function diaryText(e, idx, lvl) {
  return escapeHTML(e.t).replace(/\{([^|}]+)\|([^}]+)\}/g, (m, a, b) => lvl > idx ? `<s class="dy-x">${a}</s> <span class="dy-p">${b}</span>` : a);
}
function renderDiaryScreen(el) {
  const lvl = diaryLevel(), tier = lvl >= 5 ? 2 : lvl >= 2 ? 1 : 0, pct = Math.round(lvl / DIARY.max * 100);
  const shown = DIARY_ENTRIES.slice(0, lvl + 1).map((e, i) => ({ e, i })).reverse();
  el.innerHTML = `<div style="text-align:center">
      <span class="pill-badge">📓 PRIVATE · KEEP OUT</span>
      <h2 class="chrome-title">Cady's Diary</h2>
      <div class="dy-meter"><div class="score-bar-track"><div class="score-bar-fill" style="width:${pct}%"></div></div>
        <small style="font-weight:800">Plastic-o-meter: ${pct}% · ${escapeHTML(DIARY_MOODS[lvl])}</small></div></div>
    <div class="dy-book t${tier}">
      ${tier >= 1 ? `<img class="dy-deco a stk-die" src="${STKNEW[tier >= 2 ? "tiara" : "bow"].u}" alt="">` : ""}
      ${tier >= 2 ? `<img class="dy-deco b stk-die" src="${STKNEW.lips.u}" alt="">` : ""}
      ${shown.map(({ e, i }) => `<article class="dy-entry">${i === lvl && lvl > 0 ? `<span class="dy-new">NEW</span>` : ""}
        <div class="dy-date">${tier >= 2 ? ransomHTML(e.d) : escapeHTML(e.d)}</div><p>${diaryText(e, i, lvl)}</p></article>`).join("")}
      ${lvl < DIARY.max ? `<div class="dy-locked">🔒 The next entry unlocks when you finish another quiz.<br>The more you finish, the more Cady changes.</div>` : `<div class="dy-locked">That's all of it. She's fully plastic now. You did that.</div>`}
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:10px">
      <button type="button" class="glossy-btn small" data-action="open-quiz1">💬 Which Plastic?</button>
      <button type="button" class="glossy-btn small secondary" data-action="open-quiz2">📱 Queen Bee</button>
      <button type="button" class="glossy-btn small secondary" data-action="open-quiz3">🗺️ Lunch Map</button>
      <button type="button" class="glossy-btn small chrome" id="dy-reset">↺ Reset Cady</button></div>`;
  el.querySelector("#dy-reset").onclick = () => { DIARY.completions = 0; diarySave(); renderDiaryScreen(el); };
}

/* ---- init Bagian J ---- */
function initMeanGirlsV2() {
  inboxLoad(); roomsLoad(); diaryLoad();
  const toast = document.createElement("aside");
  toast.id = "sms-toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  const left = document.querySelector(".taskbar-left");
  const pill = document.createElement("button");
  pill.type = "button"; pill.id = "inbox-pill"; pill.className = "taskbar-pill"; pill.dataset.action = "open-inbox";
  left.insertBefore(pill, document.getElementById("rabu-countdown"));
  inboxRefreshPill();
  document.getElementById("icon-slot-inbox").innerHTML = renderSlotHTML(STKNEW.nokia.u, "Text Inbox");
  document.getElementById("icon-slot-diary").innerHTML = renderSlotHTML(STKNEW.leopardheart.u, "Cady Diary");
  const logo = document.getElementById("dialup-logo-slot");
  if (logo && !logo.innerHTML.trim()) logo.innerHTML = `<img class="loader-stk" src="${STKNEW.burnbookcover.u}" alt="">`;
  ransomizeTitles();
  initCdPlayer();
}

document.addEventListener("prefs", (e) => {
  if (e.detail !== "tenang" || !PREFS.tenang) return;
  if (CDP.playing) cdpToggle();
  document.getElementById("million-popup").style.display = "none";
  document.querySelectorAll("#gossip-toast, #sms-toast").forEach(n => n.classList.remove("show"));
  document.querySelectorAll(".badge-toast, .rx-float, #fx-layer > *").forEach(n => n.remove());
});

document.addEventListener("DOMContentLoaded", () => { bootstrapApp(); initExtras(); });
