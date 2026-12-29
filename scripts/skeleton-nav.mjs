import {readFileSync as R,writeFileSync as W} from "node:fs";
const rd=f=>R(f,"utf8");
const swap=(s,a,x)=>{if(s.includes(x))return s;if(!s.includes(a))throw new Error("Cannot find: "+a.slice(0,70));return s.replace(a,()=>x)};
let b=rd("build.mjs");
if(!b.includes("extras.mjs"))throw new Error("Run scripts/go-live.mjs first.");
b=swap(b,'import {heroAttrs,heroPh,sz,liteVideo,videoLd} from "./extras.mjs";','import {heroAttrs,heroPh,sz,liteVideo,videoLd} from "./extras.mjs";\nimport {SKJS,SK} from "./skeleton.mjs";');
b=swap(b,'noindex=false,home=false,extra=""})=>{','noindex=false,home=false,extra="",sk="text"})=>{');
b=swap(b,'<link rel="stylesheet" href="/assets/style.css">','<link rel="stylesheet" href="/assets/style.css">${SKJS}');
b=swap(b,'<main id="main">${body}</main>','<div class="skl" aria-hidden="true">${SK[sk]||SK.text}</div><main id="main">${body}</main>');
b=swap(b,'<ul id="menu">${NAV.map(','<ul id="menu"><li class="dh"><b class="serif">Menu</b><button class="x" data-menu aria-label="Close menu">×</button></li>${NAV.map(');
b=swap(b,'<li class="tm"><button class="lk2" data-tt>Switch light or dark mode</button></li></ul>','<li class="dm"><a href="/search/">Search</a></li><li class="dm"><button class="btn" data-sub>Subscribe</button></li><li class="tm"><button class="lk2" data-tt>Switch light or dark mode</button></li></ul><div class="scrim" data-menu></div>');
b=swap(b,'body,home:!c&&i==1,json:','body,home:!c&&i==1,sk:"list",json:');
b=swap(b,'type:"article",json,extra:','type:"article",sk:"post",json,extra:');
b=swap(b,'page("/watch/",{title:','page("/watch/",{sk:"grid",title:');
b=swap(b,'page("/jobs/",{title:"Jobs",','page("/jobs/",{sk:"jobs",title:"Jobs",');
b=swap(b,'/* ---------- feeds and crawler files ---------- */','page("/offline/",{title:"You are offline",desc:"No internet connection.",noindex:true,body:`<section class="w page"><h1 class="serif">You are offline</h1><p class="lead">Check your connection and try again. Pages you have already opened still work.</p><button class="btn" onclick="location.reload()">Try again</button></section>`});\n/* ---------- feeds and crawler files ---------- */');
W("build.mjs",b);
let c=rd("assets/style.css");
if(!c.includes("/* skeleton and drawer v1 */")){
 c+=`
/* skeleton and drawer v1 */
@keyframes shimmer{0%{background-position:100% 0}100%{background-position:0 0}}
.sk,.ph.sh,.lite.sh{background:linear-gradient(90deg,var(--sand) 25%,var(--line) 37%,var(--sand) 63%);background-size:400% 100%;animation:shimmer 1.4s ease infinite}
.sk{border-radius:6px}.sl{height:14px;margin:10px 0;border-radius:4px}.sl.s{width:40%}.sl.m{width:70%}.sl.h{height:26px}.sl.hh{height:34px;width:80%}
.skl{display:none}html.skel .skl{display:block}html.skel main,html.skel>body>footer,html.skel #prog{display:none}
html.js .ph img:not(.ok),html.js .lite img:not(.ok){opacity:0}.ph img,.lite img{transition:opacity .35s}.ph img.bad,.lite img.bad{display:none}
#off{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:560px;margin:0 auto;z-index:55;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--ink);color:var(--bg);border-radius:10px;padding:12px 14px;font-size:14px;box-shadow:0 8px 30px rgba(0,0,0,.25)}#off[hidden]{display:none}#off span{flex:1;min-width:180px}#off .btn{padding:7px 12px}
@media(prefers-reduced-motion:reduce){.sk,.ph.sh,.lite.sh{animation:none}}
/* footer in two columns on phones, brand on top */
footer .g a,footer .g p{overflow-wrap:anywhere}
@media(max-width:560px){footer .g{grid-template-columns:1fr 1fr;gap:26px 18px}footer .g>div:first-child{grid-column:1/-1}}
/* menu: full-height drawer from the right, like an app */
.scrim,.dh,.dm{display:none}html.menu-open{overflow:hidden}
@media(max-width:980px){
 nav ul{display:flex;position:fixed;top:0;right:0;bottom:0;left:auto;width:min(86vw,340px);height:100dvh;margin:0;padding:0 0 calc(24px + env(safe-area-inset-bottom,0px));flex-direction:column;gap:0;background:var(--bg);border:0;border-left:1px solid var(--line);box-shadow:-12px 0 32px rgba(0,0,0,.18);transform:translateX(104%);visibility:hidden;transition:transform .28s ease,visibility 0s .28s;z-index:2;overflow-y:auto;overscroll-behavior:contain}
 nav ul.open{transform:none;visibility:visible;transition:transform .28s ease}
 nav ul li{border-bottom:1px solid var(--line);padding:0}
 nav li a{display:block;padding:16px 22px;font:500 17px var(--sans)}
 nav li.on{border-bottom:1px solid var(--line);padding-bottom:0}nav li.on a{color:var(--green);box-shadow:inset 3px 0 0 var(--green)}
 nav ul .dh{display:flex;justify-content:space-between;align-items:center;padding:calc(8px + env(safe-area-inset-top,0px)) 8px 8px 22px;font-size:20px}
 .dh .x{position:static;min-width:44px;min-height:44px;font-size:30px;line-height:1}
 nav ul .dm,nav ul .tm{display:block;padding:16px 22px}nav ul .tm{border-bottom:0}nav .dm a{padding:0}
 .scrim{display:block;position:fixed;inset:0;background:rgba(10,15,12,.5);opacity:0;visibility:hidden;transition:opacity .28s,visibility 0s .28s;z-index:1}
 nav ul.open~.scrim{opacity:1;visibility:visible;transition:opacity .28s}
}
html.menu-open #ck{display:none}
@media(prefers-reduced-motion:reduce){nav ul,.scrim{transition:none}}
`;
 W("assets/style.css",c);
}
let a=rd("assets/app.js");
if(!a.includes("/*skel*/")){
 a=swap(a,'else if("menu" in d){const o=$("#menu").classList.toggle("open");b.setAttribute("aria-expanded",o)}','else if("menu" in d)menu();');
 a=swap(a,'else if("sub" in d)$("#sub").showModal();','else if("sub" in d){menu(false);$("#sub").showModal()}');
 const i=a.lastIndexOf("})();");if(i<0)throw new Error("app.js layout changed");
 a=a.slice(0,i)+`/*skel*/
function menu(f){const o=$("#menu").classList.toggle("open",f);root.classList.toggle("menu-open",o);const m=$(".mb2");if(m)m.setAttribute("aria-expanded",o);if(o){const x=$("#menu .x");if(x)x.focus()}}
document.addEventListener("click",e=>{if(e.target.closest("#menu a"))menu(false)});
addEventListener("keydown",e=>{if(e.key=="Escape")menu(false)});
matchMedia("(min-width:981px)").addEventListener("change",e=>{if(e.matches)menu(false)});
let off;const reveal=()=>root.classList.remove("skel");
function offline(on){
 if(on&&!off){off=document.createElement("div");off.id="off";off.setAttribute("role","status");off.innerHTML='<span>You are offline. Some pictures and pages may not load.</span><button class="btn alt" data-retry>Retry</button>'+(root.classList.contains("skel")?'<button class="btn alt" data-saved>Show saved page</button>':"");document.body.appendChild(off)}
 if(off)off.hidden=!on;
}
document.addEventListener("click",e=>{if(e.target.closest("[data-retry]"))location.reload();if(e.target.closest("[data-saved]")){reveal();const s=$("[data-saved]");if(s)s.remove()}});
if(root.classList.contains("skel")){
 const t0=performance.now(),go=()=>setTimeout(()=>{if(navigator.onLine)reveal()},Math.max(0,500-(performance.now()-t0)));
 document.readyState=="complete"?go():addEventListener("load",go);
 setTimeout(()=>{if(navigator.onLine)reveal()},6000);
}
if(!navigator.onLine)offline(true);
addEventListener("offline",()=>offline(true));
addEventListener("online",()=>{offline(false);if(root.classList.contains("off"))location.reload()});
const stamp=()=>ls.set("m-last",Date.now());addEventListener("load",stamp);addEventListener("pagehide",stamp);
$$(".ph img,.lite img").forEach(i=>{const p=i.parentElement;if(i.complete&&i.naturalWidth){i.classList.add("ok");return}p.classList.add("sh");i.addEventListener("load",()=>{i.classList.add("ok");p.classList.remove("sh")});i.addEventListener("error",()=>{i.classList.add("bad");if(navigator.onLine)p.classList.remove("sh")})});
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
`+a.slice(i);
 W("assets/app.js",a);
}
console.log("Skeleton loading, offline support, footer columns and the side menu are in.");
