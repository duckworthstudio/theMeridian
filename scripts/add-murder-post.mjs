import {readFileSync as R,writeFileSync as W} from "node:fs";
const swap=(s,a,x)=>{if(s.includes(x))return s;if(!s.includes(a))throw new Error("Cannot find: "+a.slice(0,70));return s.replace(a,()=>x)};
/* 1. teach the build the richer formatting (lists, tables, images, notes) */
let b=R("build.mjs","utf8");
b=swap(b,'import {SKJS,SK} from "./skeleton.mjs";','import {SKJS,SK} from "./skeleton.mjs";\nimport {makeMd} from "./richmd.mjs";');
if(!b.includes("makeMd(esc,link)")){const n=b.replace(/^const mdBody=.*$/m,()=>"const mdBody=makeMd(esc,link);");if(n===b)throw new Error("mdBody line not found");b=n}
W("build.mjs",b);
let c=R("assets/style.css","utf8");
if(!c.includes("/* article extras v1 */"))W("assets/style.css",c+`
/* article extras v1 */
.tw{overflow-x:auto;margin:1.4em 0}.tw table{width:100%;border-collapse:collapse;font:400 15px var(--sans)}.tw th,.tw td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left}.tw th{background:var(--sand);font-weight:600}
.body figure video{width:100%;height:auto;border-radius:4px;background:#000}.body ul li{margin-bottom:.5em}.body .note{font:400 15px/1.6 var(--sans)}
`);
/* 2. the story */
const I=(seed,alt,cap)=>`!img|https://picsum.photos/seed/${seed}/1200/800|${alt}|${cap}`;
const post={
 title:"Murder in 2026: What the Numbers Say in the US and Kenya",
 slug:"murder-in-2026-what-the-numbers-say",
 category:"politics",
 excerpt:"Killings are falling to historic lows in the US, while Kenya sees a mixed picture and a femicide crisis. Here is what the 2026 data shows.",
 author:{name:"Editorial Team",bio:"The Meridian editorial team."},
 publishedAt:"2026-12-28T08:00:00Z",readTime:9,
 image:"https://picsum.photos/seed/murder-2026-cover/1200/800",imageAlt:"Illustrative image for a story about crime statistics",
 faq:[
  {q:"Is murder rising or falling in 2026?",a:"It depends on the place. In the United States, homicides in big cities fell 18% in the first half of 2026 and are on track for a historic low. In Kenya, police recorded fewer murders in 2025 than in 2024, but a later national security report said murder increased in the year to August 2026."},
  {q:"What is femicide?",a:"Femicide is the intentional killing of a woman or girl because of her gender. In many cases the killer is a partner or someone the victim knew."},
  {q:"Why do police and studies sometimes report different numbers?",a:"They may count different time periods, use different definitions of a crime, or cover different cities. Police can also revise figures after investigations."},
  {q:"Where can I get help in Kenya?",a:"In an emergency call 999 or 112. The national gender-based violence helpline is 1195."}],
 body:[
 "@note Content note: this story discusses violent crime and the killing of women. It uses statistics and does not describe individual cases.",
 "Murder is the crime we fear most, and the numbers behind it are often misunderstood. As 2026 closes, the data tells two different stories. In the United States, killings are heading for a historic low. In Kenya, the picture is mixed, and the killing of women has become a national emergency. This guide explains what the statistics say, where they disagree and why they matter.",
 "#Key points",
 "- **United States:** homicides in 30 big cities fell 18% in the first half of 2026 compared with the same period of 2025, according to the Council on Criminal Justice.",
 "- **United States:** murders fell 21% in 2025, the sharpest one-year drop ever tracked, according to the same group’s year-end report as reported by Axios.",
 "- **Kenya:** police recorded 2,711 murder cases in 2025, down from 3,015 in 2024, according to Kenya National Bureau of Statistics figures reported by The Star.",
 "- **Kenya:** the national security report for September 2025 to August 2026 says murder was among the crimes that increased, as reported by the Nation.",
 "- **Femicide:** a presidential working group counted 1,639 women killed in gender-linked circumstances between 2022 and 2024, and found that Kenyan law has no standalone offence of femicide.",
 "- **Justice gap:** fewer than 10% of femicide cases filed between 2016 and 2024 had reached judgment, according to a national equality commission report.",
 I("crime-data-cover","A city street at dusk","Illustrative image only. It does not show any real case or person."),
 "#Why the numbers matter",
 "Crime statistics shape budgets, laws and how safe people feel. A fall in killings is good news, but it can hide pockets where things are getting worse. A rise can be real, or it can reflect better reporting. Reading the numbers carefully is the first step to useful debate.",
 "#United States: killings fall to historic lows",
 "The Council on Criminal Justice (CCJ) is an independent think tank that tracks crime in large US cities. Its mid-year report, released on 23 July 2026, found that the homicide rate across 30 cities fell 18% in the first six months of 2026 compared with the same period in 2025. That is roughly 215 fewer killings, according to the Associated Press.",
 "If the trend continues to the end of the year, reports say the annual rate would be the lowest in more than a century. It follows 2025, which saw the largest single-year drop and likely the lowest murder rate since 1900, pending the final FBI figures.",
 I("courthouse-steps","The steps of a public building","Illustrative image only."),
 "##Not every city is improving",
 "The national trend hides big differences. About a third of the 30 cities saw more killings in the first half of 2026 than a year earlier.",
 "- Norfolk, Virginia saw a 64% jump, and San Francisco a 55% increase in the study’s measure.",
 "- Police in San Francisco and Dallas disputed the study’s figures for their cities and said their own data did not show the same rises.",
 "- Only four cities, Norfolk, Austin, Pittsburgh and Minneapolis, had more homicides than in the same period of 2019.",
 "##What happened to other crimes?",
 "A wider CCJ analysis of 13 crime types found that nine fell in the first half of 2026. Carjackings dropped the most, by 47%, and residential burglaries fell 13% year on year. Reported shoplifting rose 5%. The CCJ said there is no single explanation, pointing to possible influences such as changes in criminal justice operations, technology and wider shifts in society.",
 "@note Data caveat: the study uses police data from selected cities, not the whole country. Final national figures come later from the FBI.",
 I("night-city-lights","City lights at night","Illustrative image only."),
 "#Kenya: a mixed picture",
 "Official figures show recorded murder cases in Kenya falling for four years in a row.",
 "|Year|Murder cases recorded",
 "|2021|3,281",
 "|2022|3,056",
 "|2023|3,031",
 "|2024|3,015",
 "|2025|2,711",
 "Source: Kenya National Bureau of Statistics, as reported by The Star. Total crimes reported to police also fell 5.1% in 2025, to 96,038.",
 "A newer picture is less clear. The Annual Report on the State of National Security, covering September 2025 to August 2026, shows 97,946 crimes reported, up slightly from 97,366 a year earlier, and lists murder among the offences that increased, according to the Nation. The two sets of figures cover different periods, so they cannot be compared directly. That is exactly why one number should never settle a debate.",
 "In the courts, registered murder cases at the High Court rose 25.4% to 914 in 2025, and murder convictions rose 37.4% to 514.",
 "##Where people are worried",
 "Residents in parts of the South Rift have raised concerns about murder and femicide. In Kirinyaga, residents point to land disputes, domestic violence and alcohol abuse. Kenya’s top detective warned in December 2025 that killings were spiking, mainly because of domestic violence.",
 I("community-gathering","A community gathering outdoors","Illustrative image only."),
 "#Femicide: the crisis behind the headline",
 "Femicide means the intentional killing of a woman or girl because of her gender. It is the part of Kenya’s murder figures that has drawn the most public anger in 2026, with marches in Nairobi and demands for action.",
 "- **Police figures (May 2026):** 125 reported femicide cases, with 98 (78.4%) before the courts and 27 still under investigation. Central region led with 31 cases, followed by Western with 30 and Nairobi with 17.",
 "- **Weekly toll:** Amnesty International Kenya data for April shows at least eight femicide cases a week, roughly one woman or girl a day, as reported by the Nation.",
 "- **Who is affected:** women aged 18 to 35 account for 59% of cases, and most victims are students in universities and colleges, according to figures cited by the Nation.",
 "- **Where it happens:** in most cases the killer is known to the victim, and about 60% of cases happen at home, according to data from the National Crime Research Centre.",
 "- **Ten-year view:** at least 1,069 women were killed in Kenya between 2016 and 2025, according to a National Gender and Equality Commission report.",
 "##Justice is slow",
 "The same commission found that femicide cases take four to six years to conclude, and fewer than 10% of cases filed between 2016 and 2024 reached judgment. The presidential working group added that there is no centralised database to track gender-based violence, and that police, magistrates and health workers lack standard training on trauma-informed approaches.",
 "##Beyond Kenya",
 "The problem is regional. South African police statistics for April to June 2026 show 569 women murdered in three months, with 1,052 more surviving attempted murder.",
 I("hands-support","Two people supporting each other","Illustrative image only."),
 "#What experts and campaigners are calling for",
 "- A standalone offence of femicide in Kenyan law, as recommended by the presidential working group.",
 "- A central database to track gender-based violence and femicide cases.",
 "- Gender-justice courts in every county to speed up cases, a proposal from the National Police Service’s legal head.",
 "- Better police investigations, enforcement of protection orders and more access to shelters, according to campaigners.",
 "- Standard training on trauma-informed handling of cases for police, magistrates and health workers.",
 "#How to read crime statistics",
 "- **Counts or rates?** A rate per 100,000 people lets you compare places of different sizes. A raw count does not.",
 "- **Reported or real?** Statistics show crimes that were recorded. Changes in reporting can look like changes in crime.",
 "- **Check the dates.** Calendar years, financial years and mid-year reports are not the same.",
 "- **Check the definitions.** Murder, homicide and femicide are not the same thing.",
 "- **Look for the source.** Police, courts, researchers and campaigners can all be right and still report different numbers.",
 "#If you need help",
 "@note If you or someone you know is in danger in Kenya, call 999 or 112. The national gender-based violence helpline is 1195. Elsewhere, contact your local emergency services.",
 "#Sources",
 "- [Council on Criminal Justice mid-year report, via the Associated Press](https://www.nbcnewyork.com/news/national-international/us-historically-low-number-homicides-2026-report-says/6529601/)",
 "- [CBS News: national homicide rate continues its decline](https://www.cbsnews.com/news/murder-rate-homicides-crime-rate-study/)",
 "- [Axios: US murder rate hits lowest level since 1900](https://www.axios.com/2026/01/22/murder-rate-century-low)",
 "- [Jurist: crime trends report](https://www.jurist.org/news/2026/07/latest-crime-trends-report-projects-historic-low-for-us-homicide-cases/)",
 "- [The Star: murder incidents recorded in 2025](https://www.the-star.co.ke/news/2026-05-05-at-least-2711-murder-incidents-recorded-in-2025-as-crime-incidents-reduced-to-96000)",
 "- [Nation: Kenya’s battle with rising crime](https://nation.africa/kenya/news/living-in-fear-kenya-s-battle-with-rising-crime-5681630)",
 "- [The Standard: femicide cases by region](https://www.standardmedia.co.ke/national/article/2001548547/kenya-grapples-with-rising-femicide-as-central-leads-in-cases)",
 "- [The Standard: working group on femicide](https://www.standardmedia.co.ke/business/amp/national/article/2001539415/report-kenya-lacks-standalone-femicide-law-despite-10-pc-rise-in-killings)",
 "- [Nation: rights groups’ 40-day ultimatum](https://www.nation.africa/kenya/news/gender/rights-groups-issue-40-day-ultimatum-over-rising-femicide-and-gbv-crisis-in-kenya-5469530)",
 "- [Kenyans.co.ke: femicide report, 2016 to 2025](https://www.kenyans.co.ke/news/120746-least-1069-women-killed-kenya-over-10-years-new-femicide-report-reveals?page=2)",
 "- [Al Jazeera: Kenya’s femicide crisis](https://aljazeera.com/news/2026/12/11/kenyas-femicide-crisis-when-home-is-no-longer-safe)",
 "- [The Standard: Africa’s femicide figures](https://www.standardmedia.co.ke/business/amp/health-science/article/2001559421/africas-broken-promise-to-women-as-femicide-claims-more-lives)"]};
if(post.excerpt.length>160)throw new Error("excerpt too long");
const j=JSON.parse(R("content/sample.json","utf8"));
j.posts=j.posts.filter(p=>p.slug!==post.slug);j.posts.unshift(post);
W("content/sample.json",JSON.stringify(j,null,1));
console.log("Added: "+post.title);
