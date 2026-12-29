(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],M=window.M||{},root=document.documentElement;
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2600)};
const load=(src,o={})=>{const s=document.createElement("script");s.async=true;s.src=src;Object.assign(s,o);document.head.appendChild(s)};
/* theme */
const tt=$("#tt");
function theme(t){root.dataset.theme=t;if(tt){tt.textContent=t=="dark"?"☀":"☾";tt.setAttribute("aria-label",t=="dark"?"Switch to light mode":"Switch to dark mode")}ls.set("m-theme",t)}
theme(ls.get("m-theme")||"light");
/* consent, analytics and ads (nothing loads until the visitor agrees) */
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
const useG=M.ga4||(M.ads&&M.ads.client);
if(useG)gtag("consent","default",{ad_storage:"denied",analytics_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});
function ads(){
 const A=M.ads;if(!A)return;
 if(A.client){load("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+A.client,{crossOrigin:"anonymous"});
  $$(".ad[data-ad]").forEach(d=>{const s=A.slots&&A.slots[d.dataset.ad];if(!s)return;d.classList.add("on");d.innerHTML=`<ins class="adsbygoogle" style="display:block" data-ad-client="${esc(A.client)}" data-ad-slot="${esc(s)}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;(window.adsbygoogle=window.adsbygoogle||[]).push({})})}
 (A.scripts||[]).forEach(u=>load(u));$$(".ad[data-ad]").forEach(d=>d.classList.add("on"));
}
function apply(c){
 if(M.ga4&&c.a&&!window._ga){window._ga=1;load("https://www.googletagmanager.com/gtag/js?id="+M.ga4);gtag("js",new Date());gtag("config",M.ga4)}
 if(useG){const g=c.d?"granted":"denied";gtag("consent","update",{analytics_storage:c.a?"granted":"denied",ad_storage:g,ad_user_data:g,ad_personalization:g})}
 if(c.d&&!window._ads){window._ads=1;ads()}
}
function banner(open){
 let b=$("#ck");
 if(!b){b=document.createElement("div");b.id="ck";b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookie consent");
  b.innerHTML=`<p><b>Your privacy.</b> We use cookies to run the site and, only with your permission, to measure traffic and show ads. <a href="/privacy/">Privacy policy</a></p><div class="ckp" hidden><label><input type="checkbox" checked disabled> Necessary</label><label><input type="checkbox" id="ck-a"> Analytics</label><label><input type="checkbox" id="ck-d"> Advertising</label></div><div class="ckb"><button class="btn" data-ck="all">Accept all</button><button class="btn alt" data-ck="none">Reject all</button><button class="btn alt" data-ck="more">Customise</button></div>`;document.body.appendChild(b)}
 b.hidden=!open;
}
function save(c){ls.set("m-consent",JSON.stringify(c));banner(false);apply(c)}
let cs=null;try{cs=JSON.parse(ls.get("m-consent"))}catch(e){}
cs?apply(cs):banner(true);
/* clicks */
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-tt],[data-menu],[data-sub],[data-copy],[data-share],[data-ck],[data-cookies],.lite button");
 if(e.target.id=="sub")e.target.close();
 if(!b)return;const d=b.dataset;
 if("tt" in d)theme(root.dataset.theme=="dark"?"light":"dark");
 else if("menu" in d)menu();
 else if("sub" in d){menu(false);$("#sub").showModal()}
 else if("copy" in d){(navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.reject()).then(()=>toast("Link copied"),()=>toast("Copy the link from your address bar"))}
 else if("share" in d)navigator.share({title:document.title,url:location.href}).catch(()=>{});
 else if("cookies" in d){e.preventDefault();banner(true)}
 else if("ck" in d){const k=d.ck;
  if(k=="all")save({a:1,d:1});else if(k=="none")save({a:0,d:0});
  else if(k=="more"){$(".ckp").hidden=false;b.textContent="Save choices";d.ck="save"}
  else if(k=="save")save({a:$("#ck-a").checked?1:0,d:$("#ck-d").checked?1:0})}
 else{const l=b.parentElement,id=l.dataset.yt;l.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`}
});
if(navigator.share)$$("[data-share]").forEach(b=>b.hidden=false);
/* newsletter forms */
document.addEventListener("submit",e=>{const f=e.target;if(!(f.hasAttribute("data-nl")||f.hasAttribute("data-ct")))return;e.preventDefault();
 if(f.hasAttribute("data-nl")&&f.dataset.ok!="1"){toast("Newsletter is not connected yet. Add your form link in site.config.json.");return}
 const btn=f.querySelector("button");if(btn)btn.disabled=true;
 fetch(f.action,{method:"POST",headers:{accept:"application/json"},body:new FormData(f)}).then(r=>r.json().catch(()=>({}))).then(d=>{if(d.ok){f.reset();const dl=f.closest("dialog");if(dl)dl.close();toast(d.message||"Done. Thank you!")}else toast(d.error||"Something went wrong. Please try again.")}).catch(()=>toast("No connection. Please try again.")).finally(()=>{if(btn)btn.disabled=false})});
/* scroll: nav shadow and reading progress */
const nav=$("nav"),pg=$("#prog"),art=$(".story");
addEventListener("scroll",()=>{nav.classList.toggle("sc",scrollY>4);if(art){const m=document.documentElement.scrollHeight-innerHeight;pg.style.width=m>0?scrollY/m*100+"%":"0"}},{passive:true});
/* search page */
const sq=$("#sq");
if(sq)fetch("/search.json").then(r=>r.json()).then(D=>{
 const go=()=>{const q=sq.value.trim().toLowerCase(),L=(q?D.filter(x=>(x.t+" "+x.x+" "+x.c).toLowerCase().includes(q)):D).slice(0,20);$("#sr").innerHTML=L.map(x=>`<a class="sr" href="${x.u}"><b>${esc(x.t)}</b><small>${esc(x.c)}</small></a>`).join("")||'<p class="empty">Nothing found. Try another word.</p>'};
 sq.addEventListener("input",go);sq.value=new URLSearchParams(location.search).get("q")||"";go();
});
/*pills*/
const on=$(".filters .on");if(on){const w=on.parentElement;w.scrollLeft=on.offsetLeft-w.clientWidth/2+on.offsetWidth/2}
/*skel*/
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

const showVidErr=(el,why)=>{el.classList.remove("is-loading");el.dataset.failed="1";el.innerHTML=`<div class="vid-err"><div>${why}</div><div>Video embed may be restricted or unavailable — <a href="${el.dataset.raw}" target="_blank" rel="noopener">open the video directly</a>.</div></div>`;};const armTimeout=(el,why)=>{clearTimeout(el._vt);el._vt=setTimeout(()=>{if(el.classList.contains("is-loading"))showVidErr(el,why);},5000);};const renderThumb=el=>{delete el.dataset.playing;if(el.dataset.failed)return;el.classList.add("is-loading");armTimeout(el,"Video preview took too long to respond.");if(el.dataset.thumb){el.innerHTML=`<img src="${el.dataset.thumb}" alt=""><span class="vid-play">&#9654;</span>`;const im=el.querySelector("img");im.onload=()=>{clearTimeout(el._vt);el.classList.remove("is-loading");};im.onerror=()=>showVidErr(el,"Video thumbnail could not be loaded.");}else if(el.dataset.src){el.innerHTML=`<video src="${el.dataset.src}#t=0.5" preload="metadata" muted playsinline></video><span class="vid-play">&#9654;</span>`;const vd=el.querySelector("video");vd.onloadeddata=()=>{clearTimeout(el._vt);el.classList.remove("is-loading");};vd.onerror=()=>showVidErr(el,"This video file could not be loaded.");}else if(el.dataset.vimeo){fetch("https://noembed.com"+el.dataset.vimeo).then(r=>r.json()).then(d=>{if(d.thumbnail_url){el.dataset.thumb=d.thumbnail_url;renderThumb(el);}else showVidErr(el,"Vimeo preview unavailable.");}).catch(()=>showVidErr(el,"Could not reach Vimeo."));}};const playVid=el=>{if(!el||el.dataset.playing||el.dataset.failed)return;el.dataset.playing="1";el.classList.add("is-loading");armTimeout(el,"Video player took more than 5 seconds to load.");if(el.dataset.embed){el.innerHTML=`<iframe src="${el.dataset.embed}" allow="autoplay;encrypted-media;picture-in-picture;fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;const fr=el.querySelector("iframe");fr.onload=()=>{clearTimeout(el._vt);el.classList.remove("is-loading");};}else if(el.dataset.src){el.innerHTML=`<video src="${el.dataset.src}" autoplay muted loop controls playsinline></video>`;const vd=el.querySelector("video");vd.onplaying=vd.oncanplay=()=>{clearTimeout(el._vt);el.classList.remove("is-loading");};vd.onerror=()=>showVidErr(el,"This video could not be played.");}};const io=new IntersectionObserver(es=>{es.forEach(e=>{const f=e.target.querySelector(".vid-item.is-featured")||(e.target.classList.contains("vid-item")?e.target:null);if(!f)return;if(e.isIntersecting)playVid(f);else if(f.dataset.playing)renderThumb(f);});},{threshold:.55});document.querySelectorAll(".vid-single,.vid-grid").forEach(g=>{g.querySelectorAll(".vid-item").forEach(it=>{renderThumb(it);it.addEventListener("click",()=>{if(it.dataset.failed)return;if(it.classList.contains("is-featured")){playVid(it);return;}const cur=g.querySelector(".vid-item.is-featured");if(cur){cur.classList.remove("is-featured");cur.classList.add("is-side");renderThumb(cur);}it.classList.remove("is-side");it.classList.add("is-featured");g.querySelectorAll(".vid-item.is-side").forEach(s=>renderThumb(s));playVid(it);});});io.observe(g);});
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
})();
