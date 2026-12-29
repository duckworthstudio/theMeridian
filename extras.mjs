// Helpers for the hero background, remote images and direct video files.
export const heroAttrs=C=>C.heroImage?`class="hero bg" style="--hero:url('${encodeURI(C.heroImage).replace(/'/g,"%27").replace(/\(/g,"%28").replace(/\)/g,"%29")}')"`:'class="hero"';
export const heroPh=C=>C.heroImage?"":'<div class="ph" aria-hidden="true"></div>';
export const sz=(u,w,h)=>{
  if(/picsum\.photos/.test(u))return u.replace(/\/\d+\/\d+(\?.*)?$/,`/${w}/${h||Math.round(w*2/3)}`);
  if(/cdn\.sanity\.io/.test(u))return `${u}?w=${w}${h?`&h=${h}&fit=crop`:""}&auto=format`;
  return u;
};
export const liteVideo=(v,esc,col)=>`<div class="lite" style="--c:${col(v.category)}"><video controls preload="none" playsinline poster="${esc(v.poster||"")}" src="${esc(v.videoUrl)}"></video></div>`;
export const videoLd=(v,NOW)=>({"@type":"VideoObject",name:v.title,description:v.description,thumbnailUrl:v.youtubeId?`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`:v.poster,uploadDate:new Date(v.publishedAt||NOW).toISOString(),...(v.youtubeId?{embedUrl:`https://www.youtube.com/embed/${v.youtubeId}`}:{contentUrl:v.videoUrl})});
