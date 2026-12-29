// Tells Bing, Yandex, Naver, Seznam and others about your pages. Run after each deploy: npm run indexnow
import {readFileSync as R} from "node:fs";
const C=JSON.parse(R("site.config.json","utf8"));
if(!C.indexnowKey){console.log("Set indexnowKey in site.config.json first.");process.exit(0)}
const urls=[...R("dist/sitemap.xml","utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const r=await fetch("https://api.indexnow.org/indexnow",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({host:new URL(C.url).host,key:C.indexnowKey,keyLocation:`${C.url}/${C.indexnowKey}.txt`,urlList:urls})});
console.log("IndexNow status",r.status,"for",urls.length,"URLs");
