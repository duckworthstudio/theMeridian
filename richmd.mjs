// Richer article formatting for posts in content/sample.json (and the same markers work in any local post).
// Lines: "#Heading", "##Subheading", "- bullet", "> quote", "@note text", "|a|b|c" table rows,
// "!img|url|alt|caption", "!video|url|poster|caption", plus **bold** and [link](https://...).
export const makeMd=(esc,link)=>{
 const inl=t=>esc(t).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,(m,a,u)=>link(u.replace(/&amp;/g,"&"),a));
 return b=>{let h="",mode=null,rows=[];
  const flush=()=>{if(mode=="ul")h+="</ul>";if(mode=="table"){const [hd,...r]=rows;h+=`<div class="tw"><table><thead><tr>${hd.map(c=>`<th>${inl(c)}</th>`).join("")}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(c=>`<td>${inl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;rows=[]}mode=null};
  for(const t of b){
   if(t.startsWith("- ")){if(mode!="ul"){flush();h+="<ul>";mode="ul"}h+=`<li>${inl(t.slice(2))}</li>`;continue}
   if(t[0]=="|"){if(mode!="table"){flush();mode="table"}rows.push(t.replace(/^\||\|$/g,"").split("|").map(s=>s.trim()));continue}
   flush();
   if(t.startsWith("##"))h+=`<h3>${esc(t.slice(2).trim())}</h3>`;
   else if(t[0]=="#")h+=`<h2>${esc(t.slice(1).trim())}</h2>`;
   else if(t.startsWith("> "))h+=`<blockquote>${inl(t.slice(2))}</blockquote>`;
   else if(t.startsWith("@note "))h+=`<p class="note">${inl(t.slice(6))}</p>`;
   else if(t.startsWith("!img|")){const [,u,alt,cap]=t.split("|");h+=`<figure><img src="${esc(u)}" alt="${esc(alt||"")}" loading="lazy" width="1200" height="800">${cap?`<figcaption>${esc(cap)}</figcaption>`:""}</figure>`}
   else if(t.startsWith("!video|")){const [,u,poster,cap]=t.split("|");h+=`<figure><video controls preload="none" playsinline poster="${esc(poster||"")}" src="${esc(u)}"></video>${cap?`<figcaption>${esc(cap)}</figcaption>`:""}</figure>`}
   else h+=`<p>${inl(t)}</p>`}
  flush();return h}};
