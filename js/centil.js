(()=>{
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const css=document.createElement("style");css.textContent=".ix-phone{background-image:url("+PHONE_IMG+")!important;aspect-ratio:560/996!important;max-width:380px}.ix-scr{left:10.4%!important;top:13.2%!important;width:79.7%!important;height:34.6%!important;border-radius:6px}";document.head.appendChild(css);
/* paper selalu berframe leopard kecuali pilih frame lain */
delete BB_FRAMES.polos;
const side=document.getElementById("ix-side"),net=document.getElementById("ix-net");
if(net)net.textContent="♡ xoXo ur crush is in ur extended network ;) ♡";
const box=(t,h)=>'<div class="ix-box"><h3>'+t+'</h3>'+h+'</div>';
const NO=["stop trying to make fetch happen 🙄","Gretchen.","it’s STILL not happening","ok that was kinda cute… no.","u can’t sit with us now 💅"];let n=0;
const extra=()=>{if(!side||!side.firstChild||side.querySelector(".ix-rules"))return;
side.insertAdjacentHTML("beforeend",
box("About Me",'<div class="ix-in">new girl, big eyes, bigger secrets ;) i don’t bite… unless it’s Wednesday</div>')+
box("Plastic Rules",'<ol class="ix-rules"><li>Wednesdays = pink. no excuses.</li><li>ponytail? once a week, babe</li><li>ur ex is OUR ex to judge</li></ol>')+
box("Fetch-o-Meter",'<div class="ix-in"><button type="button" class="ix-fetch">say “fetch” 🎀</button><p aria-live="polite">go on, try it ;)</p></div>')+
box("Blinkies",'<div class="ix-blinks"><span>♡ 2 FETCH 4 U ♡</span><span>U WISH U WERE ME</span><span>FLIRT MODE: ON ;*</span><span>NO BOYS JUST DRAMA</span></div>'));
const f=side.querySelector(".ix-fetch");f.onclick=()=>{f.nextElementSibling.textContent="Regina_xoxo: "+NO[n++%NO.length];};};
if(side){new MutationObserver(extra).observe(side,{childList:true});extra();}
/* chat: ngetik, hapus, ngetik ulang */
const TYP={},wait=ms=>new Promise(r=>setTimeout(r,ms));
const NAME={R:MG_CHARS.R.name,G:MG_CHARS.G.name,K:MG_CHARS.K.name};
/* obrolan yang nyambung: topik tambahan + draft sesuai pesannya */
const T=(c,a,...o)=>({c,a,o});
RM.grup.topics.push(
T("Can you rate my outfit?",["R|Sure. What are you wearing?","G|send a pic!!"],["A pink top and jeans",["R|Good. Add a necklace and you're done.","G|that's so cute, wear it"]],["Just sweatpants today",["R|It's fine for home. Not for school.","G|i'll help you pick something for tomorrow"]]),
T("Did I miss anything today?",["G|a little! we picked a table for friday","K|and i brought cookies"],["Is there a seat for me?",["R|Obviously. Next to Gretchen.","G|yay!!"]],["Are there cookies left?",["K|yes, i saved you two 🍪"]]));
RM.R.topics.push(T("Do you like my new haircut?",["Let me see.","It suits you."],["Really? Thank you",["Really. I wouldn't say it if it didn't."]],["I was nervous about it",["Don't be. It frames your face nicely."]]));
RM.G.topics.push(T("Can I tell you a secret?",["of course","i won't tell anyone, i promise"],["I'm nervous about the math test",["aw, that's okay. want to study together after school?"]],["I really like being your friend",["cady!! i like being your friend too 💗"]]));
RM.K.topics.push(T("Are you busy this weekend?",["not really!","i might bake cookies on saturday"],["Can I help?",["yes!! come at 2, i have an extra apron"]],["Save me some",["okay, i'll bring them on monday 🍪"]]));
const ALT={grup:["G|cady!! hi 🎀","K|hi cady, how was class?","R|We're talking about this week. Join in."],R:["Hi, Cady.","What's up?"],G:["hii cady 💗","how's your day going?"],K:["hi cady! 🌸","how are you today?"]};
const DRAFT={
"Good. We're planning the week. Pick something.":"Finally. We've been waiting.",
"Pink. All of us. No exceptions.":"Pink. Don't make me repeat it.",
"i already picked my top. and my backup top":"i already picked like five tops",
"Center table, 12:10.":"Center table. Don't be late.",
"OMG yes. pajamas and face masks":"OMG yes i love movie night",
"Fine. My house, 7 PM.":"Fine, but I pick the movie.",
"Start simple. One pink piece, clean shoes, neat hair.":"Start by copying me.",
"You can. Today.":"Maybe.",
"You're growing on me.":"Yes, we're friends.",
"It suits you.":"It's not bad.",
"honestly? a little nervous":"i'm totally fine!!",
"only the nice kind today":"ok so don't tell anyone but",
"ooh my favorite question":"ok i have SO many ideas",
"strawberry, with pink frosting":"vanilla… no wait",
"really nice! i got a gold star in art":"good! i had art class",
"yes please":"yes i need help so bad",
"i won't tell anyone, i promise":"i'll only tell regina"};
function vary(k,lines){const d=RM[k];return lines===d.intro&&Math.random()<.5?ALT[k]:lines;}
function paintTyping(){const k=ROOM_OPEN,s=TYP[k],list=document.querySelector(".ix-msgs");if(APP_STATE.layar!=="inbox"||!list)return;
[...list.children].forEach(c=>{if(!c.querySelector("small")&&!c.classList.contains("ix-typing"))c.remove();});
let el=list.querySelector(".ix-typing");if(!s){if(el)el.remove();return;}
if(!el){el=document.createElement("div");el.className="ix-b ix-typing";el.innerHTML="<small></small><span></span><em></em>";list.appendChild(el);}
el.children[0].textContent=NAME[s.f]||"…";el.children[1].textContent=s.text;el.children[2].textContent=s.note;list.scrollTop=list.scrollHeight;}
const oldRender=rmRender;rmRender=function(){oldRender();paintTyping();};
async function type(k,f,text,note){const c=Array.from(text),step=Math.max(1,Math.ceil(c.length/45));
for(let i=step;i<c.length+step;i+=step){TYP[k]={f,text:c.slice(0,i).join(""),note};paintTyping();await wait(38);}}
async function erase(k,f){const c=Array.from(TYP[k].text);while(c.length){c.splice(-2);TYP[k]={f,text:c.join(""),note:"deleting…"};paintTyping();await wait(30);}}
rmSay=async function(k,lines,then){const R=ROOMS[k];lines=vary(k,lines);R.busy=true;rmRender();
for(let i=0;i<lines.length;i++){const m=rmParse(k,lines[i]);
if(!still&&NAME[m.f]){await wait(350);
const d=DRAFT[m.t];if(d){await type(k,m.f,d,"is typing…");await wait(600);await erase(k,m.f);await wait(400);}
await type(k,m.f,m.t,"is typing…");await wait(300);}else await wait(800);
delete TYP[k];if(ROOMS[k]!==R)return;R.msgs.push(m);if(ROOM_OPEN===k&&APP_STATE.layar==="inbox")R.seen=R.msgs.length;roomsSave();inboxRefreshPill();SoundFX.chatPing();
if(ROOM_OPEN!==k)rmToast(k,m);rmRender();}
R.busy=false;if(then)then();rmRender();roomsSave();};
if(!still){let last=0;addEventListener("pointermove",e=>{const now=Date.now();if(now-last<70)return;last=now;
const i=document.createElement("i");i.className="ix-spark";i.textContent=["✦","♡","💋","★"][now%4];i.style.left=e.clientX+8+"px";i.style.top=e.clientY+10+"px";document.body.appendChild(i);setTimeout(()=>i.remove(),700);});}
})();
