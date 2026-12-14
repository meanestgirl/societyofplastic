(()=>{
const WHO={R:MG_CHARS.R.name,G:MG_CHARS.G.name,K:MG_CHARS.K.name,C:"Cady"};
let saved={};try{saved=JSON.parse(localStorage.getItem("mgHasil"))||{};}catch(e){}
const root=document.getElementById("window-content");
new MutationObserver(()=>{const m=/^result([123])$/.exec(APP_STATE.layar),h=APP_STATE.hasilTerakhir;
if(!m||!h||root.querySelector(".who"))return;const card=root.querySelector(".holo-card"),I=resInfo();if(!card||!I)return;
if(!h.jenis.includes("Kuis "+m[1]))return;
saved[m[1]]={h,q2:APP_STATE.q2Total,q3:APP_STATE.q3Skor,q3a:APP_STATE.q3MejaQ1};try{localStorage.setItem("mgHasil",JSON.stringify(saved));}catch(e){}
card.insertAdjacentHTML("afterbegin",'<div class="who"><img alt="" src="'+photoFor(I.k)+'"><div>You got<b>'+escapeHTML(WHO[I.k])+'</b></div></div>');
if(m[1]==="2")card.querySelectorAll("div:not(.who)").forEach(d=>{if(!d.children.length&&d.textContent.includes("Last Text from"))d.textContent=I.k==="C"?"📝 Cady’s note to self:":"📩 Last Text from "+WHO[I.k]+":";});
}).observe(root,{childList:true,subtree:true});
const load=x=>{APP_STATE.hasilTerakhir=x.h;APP_STATE.q2Total=x.q2;APP_STATE.q3Skor=x.q3;APP_STATE.q3MejaQ1=x.q3a;};
document.addEventListener("click",e=>{if(!e.target.closest('[data-action="open-last-result"]')||!Object.keys(saved).length)return;
e.stopImmediatePropagation();e.preventDefault();APP_STATE.layar="misc";updateWindowHeader("Quiz_Results.doc","📄");
const keep=APP_STATE.hasilTerakhir,q2=APP_STATE.q2Total;root.innerHTML='<h3 style="text-align:center">Your Quiz Results</h3>';
for(const n of Object.keys(saved).sort()){load(saved[n]);const I=resInfo(),b=document.createElement("button");b.type="button";b.className="res-card";
b.innerHTML='<img alt="" src="'+photoFor(I.k)+'"><span><small>'+escapeHTML(I.title)+'</small><br><b>'+escapeHTML(WHO[I.k])+'</b><br>'+escapeHTML(I.big)+'</span>';
b.onclick=()=>{load(saved[n]);navigateWithDiary("result"+n,["Your_Clique.doc","Last_Text.exe","Cafeteria_Seating.exe"][n-1],"👑");};root.appendChild(b);}
APP_STATE.hasilTerakhir=keep;APP_STATE.q2Total=q2;},true);
})();
