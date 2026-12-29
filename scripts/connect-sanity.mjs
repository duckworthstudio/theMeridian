import {readFileSync as R,writeFileSync as W} from "node:fs";
const swap=(s,a,x)=>{if(s.includes(x))return s;if(!s.includes(a))throw new Error("Cannot find: "+a.slice(0,70));return s.replace(a,()=>x)};
let b=R("build.mjs","utf8");
b=swap(b,'<form class="af" action="${esc(C.forms.contact)}" method="post">','<form class="af" data-ct action="${esc(C.forms.contact)}" method="post">');
b=swap(b,'source="sanity";console.log("Content from Sanity:"','if(!posts.length)throw new Error("no stories published in Sanity yet");source="sanity";console.log("Content from Sanity:"');
W("build.mjs",b);
let a=R("assets/app.js","utf8");
a=swap(a,'document.addEventListener("submit",e=>{const f=e.target;if(f.hasAttribute("data-nl")&&f.dataset.ok!="1"){e.preventDefault();toast("Newsletter is not connected yet. Add your form link in site.config.json.")}});',
`document.addEventListener("submit",e=>{const f=e.target;if(!(f.hasAttribute("data-nl")||f.hasAttribute("data-ct")))return;e.preventDefault();
 if(f.hasAttribute("data-nl")&&f.dataset.ok!="1"){toast("Newsletter is not connected yet. Add your form link in site.config.json.");return}
 const btn=f.querySelector("button");if(btn)btn.disabled=true;
 fetch(f.action,{method:"POST",headers:{accept:"application/json"},body:new FormData(f)}).then(r=>r.json().catch(()=>({}))).then(d=>{if(d.ok){f.reset();const dl=f.closest("dialog");if(dl)dl.close();toast(d.message||"Done. Thank you!")}else toast(d.error||"Something went wrong. Please try again.")}).catch(()=>toast("No connection. Please try again.")).finally(()=>{if(btn)btn.disabled=false})});`);
W("assets/app.js",a);
const c=JSON.parse(R("site.config.json","utf8"));
c.forms={...c.forms,newsletter:"/api/subscribe",contact:"/api/contact"};
W("site.config.json",JSON.stringify(c,null,1));
console.log("Forms now save to Sanity through /api/subscribe and /api/contact.");
