// Skeleton (loading placeholder) markup and the tiny script that decides when to show it.
const L=(n=3,c="")=>Array.from({length:n},(_,i)=>`<div class="sk sl ${i==n-1?"m":""} ${c}"></div>`).join("");
const pill=`<div class="sk" style="height:34px;width:96px;border-radius:999px;flex:none"></div>`;
const row=`<div class="post"><div class="sk" style="height:150px"></div><div><div class="sk sl s"></div><div class="sk sl hh"></div>${L(2)}</div></div>`;
const pop=`<div class="pop"><div class="sk" style="height:68px"></div><div>${L(2)}</div></div>`;
const card=`<div><div class="sk" style="aspect-ratio:16/9;border-radius:10px"></div>${L(2)}</div>`;
const job=`<div class="job"><div style="flex:1"><div class="sk sl hh" style="width:50%"></div>${L(2)}</div><div class="sk" style="width:120px;height:40px"></div></div>`;
const foot=`<footer><div class="w"><div class="g">${[0,1,2,3].map(()=>`<div><div class="sk sl h"></div>${L(4)}</div>`).join("")}</div></div></footer>`;
const title=`<div class="sk sl hh" style="height:46px;width:min(320px,70%)"></div>`;
export const SK={
 list:`<div class="hero"><div class="w"><div><div class="sk sl s"></div><div class="sk sl hh" style="height:56px"></div>${L(3)}</div><div class="sk" style="height:260px"></div></div></div><section class="filters"><div class="w">${pill.repeat(6)}</div></section><div class="main"><div class="w"><div>${row.repeat(4)}</div><aside><div class="sk sl hh"></div>${L(5)}<div class="sk sl hh" style="margin-top:24px"></div>${pop.repeat(3)}<div class="sk" style="height:200px;margin-top:24px"></div></aside></div></div>${foot}`,
 post:`<div class="story w"><div class="sk sl s"></div><div class="sk sl s" style="width:90px"></div><div class="sk sl hh" style="height:48px"></div><div class="sk sl hh" style="height:48px;width:60%"></div><div class="sk sl s"></div><div class="sk" style="height:clamp(200px,40vw,440px);margin:24px 0"></div>${L(5)}<div style="height:18px"></div>${L(5)}<div style="height:18px"></div>${L(4)}</div>${foot}`,
 grid:`<section class="w page">${title}<div class="chips">${pill.repeat(5)}</div><div class="vg">${card.repeat(8)}</div></section>${foot}`,
 jobs:`<section class="w page">${title}${job.repeat(4)}</section>${foot}`,
 text:`<section class="w page">${title}${L(3)}<div style="height:20px"></div>${L(6)}</section>${foot}`};
// Shows the skeleton: first visit, 2+ hours since the last visit, any story page, any reload, or when offline.
export const SKJS=`<script>(function(){try{var d=document.documentElement,n=0,L=+localStorage.getItem("m-last")||0,e=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];d.classList.add("js");if(!L||Date.now()-L>72e5)n=1;if(location.pathname.indexOf("/posts/")==0)n=1;if(e&&e.type=="reload")n=1;if(navigator.onLine===false){n=1;d.classList.add("off")}if(n)d.classList.add("skel")}catch(x){}})()</script>`;
