import {readFileSync as R,writeFileSync as W} from "node:fs";
const rd=f=>R(f,"utf8");
let b=rd("build.mjs");
if(!b.includes("extras.mjs"))throw new Error("Run scripts/go-live.mjs first (it adds the image helpers this step needs).");
const swap=(s,a,x)=>{if(s.includes(x))return s;if(!s.includes(a))throw new Error("Cannot find: "+a.slice(0,70));return s.replace(a,()=>x)};
/* 1. fonts: Playfair Display (headlines), Source Serif 4 (articles), Inter (menus and small text) */
b=swap(b,"family=Cormorant+Garamond:wght@500;600&family=Jost:wght@400;500&display=swap","family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap");
/* 2. Popular: use the same pictures as the main stories */
b=swap(b,'<a class="pop" href="/posts/${p.slug}/"><span class="ph" style="--c:${col(p.cat)}"></span>','<a class="pop" href="/posts/${p.slug}/"><span class="ph" style="--c:${col(p.cat)}">${p.image?`<img src="${esc(sz(p.image,160,110))}" alt="" loading="lazy" width="160" height="110">`:""}</span>');
W("build.mjs",b);
/* 3. CSS */
let c=rd("assets/style.css");
if(!c.includes("/* typography v1 */")){
 c=c.replaceAll('"Cormorant Garamond",Georgia,serif','var(--serif)').replaceAll("Jost,system-ui,sans-serif","var(--sans)").replaceAll("Jost,sans-serif","var(--sans)").replaceAll("font:9px Jost","font:9px var(--sans)");
 c+=`
/* typography v1 */
:root{--serif:"Playfair Display",Georgia,"Times New Roman",serif;--read:"Source Serif 4",Georgia,"Times New Roman",serif;--sans:Inter,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
body{font-family:var(--sans);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
::selection{background:var(--green);color:#fff}
.serif,h1,h2,h3{font-family:var(--serif);font-optical-sizing:auto}
h1,h2,h3{letter-spacing:-.012em;text-wrap:balance}
.logo{font-size:24px;font-weight:700;letter-spacing:-.01em}.logo small{font:600 9px var(--sans);letter-spacing:.28em}
nav li a{font:500 14px var(--sans)}.btn{font:500 14px var(--sans)}
.hero h1{font-size:clamp(34px,5vw,64px);line-height:1.08;font-weight:700;letter-spacing:-.022em}
.hero p{font-size:clamp(16px,1.6vw,19px);line-height:1.55}.hero small{font:600 12px var(--sans);letter-spacing:.14em;text-transform:uppercase}
.cat{font:600 11px/1 var(--sans);letter-spacing:.14em}.cat a{color:var(--green)}
.post h2{font-size:clamp(22px,2.3vw,30px);line-height:1.2;font-weight:700}
.post p{font:400 16px/1.6 var(--read);color:var(--mute)}
.meta{font:400 13px/1.4 var(--sans)}
aside h3,.more,#cm h3{font-weight:700;font-size:24px}
.pop{grid-template-columns:92px 1fr;gap:14px;align-items:start;margin-bottom:18px}
.pop .ph{height:68px;border-radius:6px}.pop>span:last-child{font:600 15px/1.3 var(--serif)}.pop small{font:400 12px var(--sans);margin-top:4px}
.story h1{font-size:clamp(30px,4.8vw,54px);line-height:1.1;font-weight:700;letter-spacing:-.02em}
.dek{font:400 clamp(18px,2vw,22px)/1.5 var(--read);color:var(--mute)}
.body{font-family:var(--read);font-size:clamp(18px,.5vw + 16px,20px);line-height:1.75;font-weight:400;max-width:68ch}
.body p{margin:0 0 1.3em;text-wrap:pretty}
.body>p:first-child::first-letter{float:left;font:700 3.5em/.82 var(--serif);padding:.06em .12em 0 0;color:var(--green)}
.body h2{font:700 clamp(24px,3vw,32px)/1.25 var(--serif);margin:1.9em 0 .5em}.body h3{font:600 clamp(20px,2.4vw,26px)/1.3 var(--serif);margin:1.6em 0 .4em}
.body blockquote{font-size:1.1em}
.legal p,.legal li{font:400 17px/1.75 var(--read)}.legal h2{font-weight:700}
.page h1,.page .c{font-weight:700}.lead{font:400 18px/1.6 var(--read)}
.share a,.share button,.pill,.pl button,.cr,.search input{font-family:var(--sans)}
/* category buttons: space below the hero, one scrollable line on small screens */
.filters{padding-top:clamp(22px,3.2vw,38px)}
.filters .w{gap:10px;padding-bottom:26px}
.filters .pill{padding:9px 18px;border-radius:999px;font:500 13px/1 var(--sans);transition:background .15s,color .15s}
.filters .pill:hover{background:var(--sand)}.filters .pill.on:hover{background:var(--green)}
@media(max-width:860px){
 .filters .w{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;scroll-snap-type:x proximity;padding-bottom:20px}
 .filters .w::-webkit-scrollbar{display:none}
 .filters .pill{flex:none;white-space:nowrap;scroll-snap-align:center}
}
`;
 W("assets/style.css",c);
}
/* 4. keep the active category button in view on small screens */
let a=rd("assets/app.js");
if(!a.includes("/*pills*/")){const i=a.lastIndexOf("})();");if(i<0)throw new Error("app.js layout changed");
 a=a.slice(0,i)+`/*pills*/
const on=$(".filters .on");if(on){const w=on.parentElement;w.scrollLeft=on.offsetLeft-w.clientWidth/2+on.offsetWidth/2}
`+a.slice(i);W("assets/app.js",a)}
console.log("Typography, category buttons and Popular images updated.");
