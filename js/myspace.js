(()=>{
const BOOK="assets/img/79b368c31c.webp";
const host=document.getElementById("window-content"),label=document.getElementById("window-title-label");
const av=k=>k==="grup"?'<img alt="The Plastics" src="'+IMAGES.fotoGeng+'">':mgAvatar(k);
const WHO={grup:["The Plastics","on wednesdays we wear pink","group chat"],R:["Regina","do not disturb. i'm thriving","queen bee"],G:["Gretchen","ask me anything. i know everything","knows everything"],K:["Karen","is it wednesday yet?","the sweet one"]};
/* MySpace: network bar + kolom profil di home */
const net=document.createElement("div");net.id="ix-net";net.textContent="Secrets of Burnbook is in your extended network ♡";
const side=document.createElement("aside");side.id="ix-side";side.setAttribute("aria-label","Profile");
host.before(net,side);
const paintSide=()=>{side.innerHTML='<div class="ix-box"><div class="ix-in"><img class="ix-book" alt="Burn Book" src="'+BOOK+'"><div class="ix-on"><i></i>Online now!</div></div></div>'
+'<div class="ix-box"><h3>Profile</h3><div class="ix-in"><dl><dt>Mood</dt><dd>fetch (still trying)</dd><dt>Dress code</dt><dd>Pink on Wednesdays</dd><dt>Table</dt><dd>Center, 12:10</dd></dl></div></div>'
+'<div class="ix-box"><h3>Contacting Cady</h3><div class="ix-in ix-act"><button type="button" data-action="open-inbox">💌 Send Message</button><button type="button" data-action="open-burnbook">📔 Sign Burn Book</button></div></div>'
+'<div class="ix-box"><h3>Top 4 Friends</h3><div class="ix-in ix-top">'+["R","G","K","grup"].map(k=>'<button type="button" data-action="open-plastics"><span class="ix-av">'+av(k)+'</span>'+WHO[k][0]+'</button>').join("")+'</div></div>';};
const route=()=>{const home=/secrets.of.burnbook/i.test(label.textContent);if(home&&!document.body.classList.contains("ix-home"))paintSide();document.body.classList.toggle("ix-home",home);};
new MutationObserver(route).observe(label,{childList:true,characterData:true,subtree:true});route();
/* inbox: buddy list + HP */
const draw=function(){
 if(APP_STATE.layar!=="inbox")return;const k=ROOM_OPEN;
 if(k)ROOMS[k].seen=ROOMS[k].msgs.length;inboxRefreshPill();
 const R=k&&ROOMS[k],ch=k?rmChips(k):[],esc=t=>emoHTML(escapeHTML(t));
 const rows=ROOM_KEYS.map(x=>{const r=ROOMS[x],n=Math.max(0,r.msgs.length-r.seen);return '<button type="button" class="ix-bd'+(x===k?" on":"")+'" data-room="'+x+'"><span class="ix-av">'+av(x)+'</span><span class="ix-meta"><span class="ix-nm"><i></i>'+WHO[x][0]+'</span><span class="ix-as">'+WHO[x][1]+'</span></span><span class="ix-role'+(n?" ix-new":"")+'">'+(n?n+" new":WHO[x][2])+'</span></button>';}).join("");
 const time=new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}).replace(/ [AP]M/,"");
 const screen=k?'<div class="ix-pname">'+WHO[k][0]+' · '+WHO[k][2]+'</div><div class="ix-msgs">'+R.msgs.map(m=>'<div class="ix-b'+(m.f==="me"?" me":"")+'"><small>'+(m.f==="me"?"You (Cady)":escapeHTML(MG_CHARS[m.f].name))+'</small>'+esc(m.t)+'</div>').join("")+(R.busy?'<div class="ix-b">typing…</div>':"")+'</div>'+(ch.length?'<div class="ix-menu">'+ch.map((c,i)=>'<button type="button" data-ci="'+i+'">'+esc(c.me)+'</button>').join("")+'</div>':"")
  :'<div class="ix-idle"><span style="font-size:1.8rem">💌</span>Tap a name<br>to start texting</div>';
 const old=host.querySelector(".ix-menu"),top=old?old.scrollTop:0;
 host.innerHTML='<div class="ix-strip">On Wednesdays we wear pink ♡</div><div class="ix-aim"><div class="ix-list"><div class="ix-head"><b>Text Inbox</b>The Plastics · 4 of 4 online 💗</div><div class="ix-grp">PLASTICS (4/4)</div>'+rows+'</div><div class="ix-phone"><div class="ix-scr"><div class="ix-stat"><span>▂▄▆ ♡</span><span>'+(k?WHO[k][0].toUpperCase():"STANDBY")+'</span><span>'+time+'</span></div>'+screen+'</div></div></div><div style="text-align:center;margin-top:12px"><button type="button" class="glossy-btn small" data-action="open-home">🏠 Back</button></div>';
 const box=host.querySelector(".ix-msgs");if(box)box.scrollTop=box.scrollHeight;
 const menu=host.querySelector(".ix-menu");if(menu&&old)menu.scrollTop=top;
 host.querySelectorAll("[data-room]").forEach(b=>b.onclick=()=>{SoundFX.clickGloss();rmOpen(b.dataset.room);if(innerWidth<=760)host.querySelector(".ix-phone").scrollIntoView({block:"center"});});
 host.querySelectorAll("[data-ci]").forEach(b=>b.onclick=()=>{SoundFX.phoneBeep();ch[+b.dataset.ci].fn();});
};
rmRender=draw;
})();
