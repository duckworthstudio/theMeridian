import {readFileSync as R,writeFileSync as W} from "node:fs";
const patch=(f,pairs)=>{let s=R(f,"utf8");for(const [a,b] of pairs){if(s.includes(b))continue;if(!s.includes(a))throw new Error(f+": cannot find "+a.slice(0,70));s=s.replace(a,()=>b)}W(f,s)};
patch("build.mjs",[
 ['import {legal} from "./legal.mjs";','import {legal} from "./legal.mjs";\nimport {heroAttrs,heroPh,sz,liteVideo,videoLd} from "./extras.mjs";'],
 ['<header class="hero">','<header ${heroAttrs(C)}>'],
 ['<div class="ph" aria-hidden="true"></div></div></header>','${heroPh(C)}</div></header>'],
 ['${esc(p.image)}?w=${w}&auto=format','${esc(sz(p.image,w))}'],
 ['${esc(p.image)}?w=400&auto=format','${esc(sz(p.image,400))}'],
 ['${esc(p.image)}?w=1200&auto=format" alt="${esc(p.imageAlt||p.title)}"','${esc(sz(p.image,1200))}" alt="${esc(p.imageAlt||p.title)}"'],
 ['${p.image}?w=1200&h=630&fit=crop&auto=format','${sz(p.image,1200,630)}'],
 ['const lite=v=>v.youtubeId?','const lite=v=>v.videoUrl?liteVideo(v,esc,col):v.youtubeId?'],
 ['...videos.filter(v=>v.youtubeId).map(v=>({"@type":"VideoObject",name:v.title,description:v.description,thumbnailUrl:`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`,uploadDate:new Date(v.publishedAt||NOW).toISOString(),embedUrl:`https://www.youtube.com/embed/${v.youtubeId}`}))','...videos.filter(v=>v.youtubeId||v.videoUrl).map(v=>videoLd(v,NOW))'],
 ['youtubeId,category,description','youtubeId,videoUrl,category,description']]);
patch("studio/schemaTypes/index.js",[['defineField({name:"youtubeId",','defineField({name:"videoUrl",title:"Direct video file link (.mp4)",type:"url"}),\n defineField({name:"youtubeId",']]);
let css=R("assets/style.css","utf8");
if(!css.includes(".hero.bg"))W("assets/style.css",css+`
/* hero with background photo, and direct video files */
.hero.bg{background:linear-gradient(rgba(18,28,22,.62),rgba(18,28,22,.74)),var(--hero) center/cover no-repeat;color:#fff}
.hero.bg .w{grid-template-columns:1fr;padding-top:clamp(60px,10vw,130px);padding-bottom:clamp(60px,10vw,130px)}
.hero.bg small,.hero.bg p{color:rgba(255,255,255,.88)}.hero.bg p{max-width:560px}
.lite video{width:100%;height:100%;object-fit:cover;background:#000;display:block}
`);
const j=JSON.parse(R("content/sample.json","utf8"));
const V="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/";
const files=["BigBuckBunny","ElephantsDream","ForBiggerBlazes","ForBiggerEscapes","ForBiggerFun","ForBiggerJoyrides","ForBiggerMeltdowns","Sintel"];
j.posts.forEach(p=>{p.image??=`https://picsum.photos/seed/${p.slug}/1200/800`;p.imageAlt??=p.title});
j.videos.forEach((v,i)=>{v.videoUrl??=`${V}${files[i%files.length]}.mp4`;v.poster??=`https://picsum.photos/seed/v-${v.slug}/800/450`});
W("content/sample.json",JSON.stringify(j,null,1));
const c=JSON.parse(R("site.config.json","utf8"));
c.heroImage??="https://picsum.photos/seed/meridian-hero/1920/900";
W("site.config.json",JSON.stringify(c,null,1));
console.log("Patched. Hero image, story images and videos are now online links.");
