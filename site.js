{
const P=[
 {t:"Ledgr",k:"ledgr",h:"a3f9c21",c:"Personal, financial budget app",y:"26",tag:"See where every dollar goes, without the clutter.",m:"money",
  b:"Built because the budgeting apps I paid for were, ironically, part of my spending problem. Agents work its Jira board one ticket at a time, and I approve the ideas between questioning my purchases.",
  r:"Solo. Design, build, ship",s:"Plaid, Supabase, AWS Amplify, Jira, agents"},
 {t:"options-trader",k:"options-trader",h:"7c0e4b8",c:"Research, options trading agent",y:"26",tag:"A SPY options agent that has to earn trust before it trades.",m:"candles",
  b:"It doesn't touch real money until it survives paper trading. Research, not a money printer, no matter how nicely I ask.",
  r:"Solo. ML and backend",s:"Python, machine learning, paper trading"},
 {t:"Chess Day",k:"chess-day",h:"e51d7a2",c:"Personal, chess improvement platform",y:"26",tag:"Daily drills for openings, middlegames, and mates.",m:"knight",
  b:"Stockfish in the browser, Lichess positions on tap, and one goal: break 1000 Elo before my next blunder.",
  r:"Solo. Design and build",s:"Svelte, Stockfish, Lichess data, AWS Amplify"},
 {t:"Agent Ecosystem",k:"agent-ecosystem",h:"b42f0d9",c:"Work and home, agentic workflows",y:"26",tag:"Agent workflows built to stay lean, focused, and clean on context.",m:"net",
  b:"Fewer tokens, sharper context, zero clutter. It runs my workday at Sysco and, honestly, most of my evenings too.",
  r:"Design and engineering",s:"Agent definitions, skills, context management"}
];
const N=[
 {d:"Post idea",h:"Letting agents work my Jira board, one ticket at a time",p:"How Ledgr gets built: the loop, the guardrails, and where I still step in."},
 {d:"Post idea",h:"Making a trading agent earn trust before it trades",p:"What options-trader's paper-trading gates check and why most of the work lives there."},
 {d:"Post idea",h:"Keeping agents lean: tokens, context, and purity",p:"How I design agent workflows that stay focused, at work and at home."}
];
const C=[
 {r:"Software Engineer",c:"Sysco",y:"Mar 2025 to now"},
 {r:"Independent builder",c:"Ledgr, options-trader, Chess Day",y:"2026"}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=seed=>{let s=seed;return()=>(s=s*16807%2147483647)/2147483647};
function art(m,seed,n){
  const r=rnd(seed*977+13),I="var(--ink)",A="var(--acc)";let g="";
  if(m==="money"){const h=[70,110,90,150,120,190];h.forEach((v,i)=>{g+=`<rect x="${30+i*32}" y="${250-v}" width="22" height="${v}" rx="4" fill="${i===5?A:I}" opacity="${i===5?1:.75}"/>`});g+=`<path d="M24 252H226" stroke="${I}" stroke-width="1.4"/><text x="70" y="92" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="72" fill="${A}">$</text>`}
  if(m==="candles"){let y=190;for(let i=0;i<12;i++){const d=(r()-.4)*40,o=y,c=Math.max(80,Math.min(240,y-d)),top=Math.min(o,c),bot=Math.max(o,c),x=22+i*17,up=c<o;g+=`<line x1="${x+5}" y1="${top-6-r()*14}" x2="${x+5}" y2="${bot+6+r()*14}" stroke="${I}" stroke-width="1.2"/><rect x="${x}" y="${top}" width="10" height="${Math.max(3,bot-top)}" fill="${up?A:I}" opacity="${up?1:.7}"/>`;y=c}}
  if(m==="net"){const n=9,cx=120,cy=150,pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,rr=70+r()*30;pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}pts.forEach(([x,y],i)=>{const [x2,y2]=pts[(i+1)%n];g+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${I}" stroke-width="1.2" opacity=".5"/><line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${I}" stroke-width="1" opacity=".25"/>`});pts.forEach(([x,y])=>{g+=`<circle cx="${x}" cy="${y}" r="7" fill="${I}"/>`});g+=`<circle cx="${cx}" cy="${cy}" r="16" fill="${A}"/>`}
  if(m==="knight"){for(let y=0;y<8;y++)for(let x=0;x<8;x++){if((x+y)%2)g+=`<rect x="${24+x*24}" y="${42+y*24}" width="24" height="24" fill="${I}" opacity=".12"/>`}g+=`<rect x="144" y="90" width="24" height="24" fill="${A}"/><text x="112" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="160" fill="${I}">♞︎</text>`}
  return `<svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}<text x="18" y="290" font-family="Inter Tight,sans-serif" font-size="13" fill="var(--mute)">${esc(n)}</text></svg>`;
}
{const tw=document.getElementById("tw"),W=["projects/ledgr","projects/options-trader","projects/chess-day","projects/agent-ecosystem","documents/resume","documents/about-me","documents/github","contacts/linkedin","contacts/github","contacts/email"];
if(matchMedia("(prefers-reduced-motion: reduce)").matches){tw.textContent=W[0]}else{let wi=0,ci=0,del=false;const tick=()=>{const w=W[wi];if(!del){ci++;tw.textContent=w.slice(0,ci);if(ci===w.length){del=true;return setTimeout(tick,1600)}return setTimeout(tick,70)}const nw=W[(wi+1)%W.length],f=w.split("/")[0],keep=nw.split("/")[0]===f?f.length+1:0;ci--;tw.textContent=w.slice(0,ci);if(ci<=keep){del=false;wi=(wi+1)%W.length;return setTimeout(tick,350)}setTimeout(tick,35)};setTimeout(tick,2600)}}
const list=document.getElementById("list"),work=document.getElementById("work"),det=document.getElementById("detail"),others=["notes"].map(id=>document.getElementById(id)),ab=document.getElementById("about");
document.getElementById("count").textContent=`${P.length} branches, 2026`;
/* git tree: main runs down the left; each project branches off, gets its commit, and merges back */
const lanes=[56,84,112];
const refRow=(lbl,top,bottom)=>`<div class="gref" aria-hidden="true"><svg viewBox="0 0 120 44" preserveAspectRatio="none">${top?'<line class="trunk" x1="20" y1="0" x2="20" y2="22"/>':''}${bottom?'<line class="trunk" x1="20" y1="22" x2="20" y2="44"/>':''}<circle class="tdot" cx="20" cy="22" r="5"/></svg><div class="lbl">${lbl}</div></div>`;
list.innerHTML=refRow('<span class="hd">HEAD -&gt; main</span><span>merge: ship all four</span>',false,true)+
 P.map((p,i)=>{const x=lanes[Math.min(i,lanes.length-1)];
  return `<button class="gc" type="button" data-i="${i}" aria-label="Check out ${esc(p.t)}"><svg viewBox="0 0 120 104" preserveAspectRatio="none" aria-hidden="true"><line class="trunk" x1="20" y1="0" x2="20" y2="104"/><path class="lane" d="M20 6 C20 34 ${x} 22 ${x} 52 C${x} 82 20 70 20 98"/><circle class="tdot" cx="20" cy="6" r="3"/><circle class="tdot" cx="20" cy="98" r="3"/><circle class="node" cx="${x}" cy="52" r="7"/></svg><div class="body"><div class="meta"><span class="hash">${p.h}</span><span class="br">feat/${esc(p.k)}</span><span>${esc(p.c)}</span></div><div class="tt">${esc(p.t)}</div><div class="cap">${esc(p.tag)}</div><div class="co">git checkout ${esc(p.k)} →</div></div></button>`}).join("")+
 refRow('<span>init: maqBook</span>',true,false);
list.querySelectorAll(".gc").forEach(g=>g.addEventListener("click",()=>{location.hash="p"+g.dataset.i}));
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const route=()=>{const m=location.hash.match(/^#p(\d+)$/);const p=m&&P[+m[1]];
  if(p){const i=+m[1];document.getElementById("dArt").innerHTML=art(p.m,i+1,`feat/${p.k}`);
    document.getElementById("dC").textContent=`${p.h} · ${p.c}, 20${p.y}`;document.getElementById("dT").textContent=p.t;document.getElementById("dTag").textContent=p.tag;
    document.getElementById("dB").textContent=p.b;document.getElementById("dR").textContent=p.r;const ST={"ledgr":["APIs","Databases","AWS","Claude","Git"],"options-trader":["AI/ML","APIs","Databases","Claude","Git"],"chess-day":["APIs","AWS","Claude","Git"],"agent-ecosystem":["Claude","Copilot","Git","CI/CD"]},pm={};document.querySelectorAll("#stk .pill").forEach(x=>{pm[x.textContent.trim()]=x.outerHTML});document.getElementById("dS").innerHTML=(ST[p.k]||[]).map(n=>pm[n]||"").join("")||esc(p.s);
    work.hidden=true;others.forEach(o=>o.hidden=true);ab.hidden=true;det.hidden=false;document.querySelector(".hero").hidden=true;scrollTo(0,0);document.getElementById("backBtn").focus()}
  else if(location.hash==="#about"){work.hidden=true;others.forEach(o=>o.hidden=true);det.hidden=true;ab.hidden=false;document.querySelector(".hero").hidden=true;scrollTo(0,0)}
  else{const wasAb=!ab.hidden;work.hidden=false;others.forEach(o=>o.hidden=false);det.hidden=true;ab.hidden=true;document.querySelector(".hero").hidden=false;const t=location.hash&&document.getElementById(location.hash.slice(1));if(t)requestAnimationFrame(()=>t.scrollIntoView());else if(wasAb)scrollTo(0,0)}};
addEventListener("hashchange",route);route();
{const hb=document.getElementById("helloBtn"),hm=document.getElementById("hmenu");const set=o=>{hm.hidden=!o;hb.setAttribute("aria-expanded",o)};hb.addEventListener("click",e=>{e.preventDefault();set(hm.hidden)});document.addEventListener("click",e=>{if(!e.target.closest(".hello"))set(false)});document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false)})}
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;const id=a.getAttribute("href").slice(1);if(!id)return;e.preventDefault();if(location.hash==="#"+id)route();else location.hash=id});
document.getElementById("backBtn").addEventListener("click",()=>{location.hash="work"});
document.getElementById("notesList").innerHTML=N.map(n=>`<article><time>${esc(n.d)}</time><h3>${esc(n.h)}</h3><p>${esc(n.p)}</p></article>`).join("");
document.getElementById("cv").innerHTML=C.map(c=>`<li><b style="font-weight:500">${esc(c.r)}</b><span class="y">${esc(c.y)}</span><span>${esc(c.c)}</span></li>`).join("");
if(0){const lap=document.querySelector(".hero .lap"),term=lap.querySelector(".term"),dock=document.getElementById("dock"),termNav=document.getElementById("termNav");
const collapse=()=>{const r=term.getBoundingClientRect();term.style.transform=still?"":`translateX(${innerWidth-r.left}px) scale(.3)`;term.style.opacity="0";setTimeout(()=>{lap.style.display="none";dock.hidden=false;dock.focus({preventScroll:true})},still?0:350)};
const expand=()=>{if(lap.style.display!=="none")return;dock.hidden=true;termNav.classList.remove("off");lap.style.display="";void term.offsetWidth;requestAnimationFrame(()=>{term.style.transform="";term.style.opacity=""})};
const closeWin=()=>{const r=term.getBoundingClientRect();let tg=termNav.getBoundingClientRect();if(!tg.width){tg=document.getElementById("menuBtn").getBoundingClientRect()}
const dx=tg.left+tg.width/2-(r.left+r.width/2),dy=tg.top+tg.height/2-(r.top+r.height/2);
term.classList.add("closing");term.style.transformOrigin="50% 50%";term.style.transform=still?"":`translate(${dx}px,${dy}px) scale(.06)`;term.style.opacity="0";
setTimeout(()=>{term.classList.remove("closing");lap.style.display="none";termNav.classList.add("off");termNav.classList.remove("ping");void termNav.offsetWidth;termNav.classList.add("ping")},still?0:440)};
document.querySelectorAll("[data-term]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();if(document.querySelector(".hero").hidden){const y=scrollY;location.hash="top";requestAnimationFrame(()=>scrollTo(0,y))}setTimeout(expand,30)}));
const out2=document.getElementById("tout");new MutationObserver(()=>{out2.scrollTop=out2.scrollHeight}).observe(out2,{childList:true,subtree:true,characterData:true});
const zoom=()=>{const on=term.classList.toggle("tall");term.querySelector(".zm").setAttribute("aria-pressed",on)};
[[".mn",collapse],[".cl",closeWin],[".zm",zoom]].forEach(([s,f])=>{const b=term.querySelector(s);b.addEventListener("click",f);b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})});
let dx0=null;dock.addEventListener("pointerdown",e=>{dx0=e.clientX});dock.addEventListener("pointermove",e=>{if(dx0!==null&&dx0-e.clientX>40){dx0=null;expand()}});dock.addEventListener("pointerup",()=>{dx0=null});dock.addEventListener("click",expand);}
{const bt=document.getElementById("boot");if(bt){setTimeout(()=>{bt.classList.add("done");setTimeout(()=>bt.remove(),650)},still?500:2200)}}
const sheet=document.getElementById("sheet"),mb=document.getElementById("menuBtn");
const setMenu=o=>{sheet.classList.toggle("on",o);mb.setAttribute("aria-expanded",o)};
mb.addEventListener("click",()=>setMenu(true));
document.getElementById("closeBtn").addEventListener("click",()=>setMenu(false));
sheet.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
{const seg=document.getElementById("seg"),ind=document.getElementById("ind"),items=[...seg.querySelectorAll("a,.tnav")];let act=null;
const go=el=>{if(!el||!el.offsetWidth){ind.style.opacity="0";return}ind.style.width=el.offsetWidth+"px";ind.style.transform=`translateX(${el.offsetLeft}px)`;ind.style.opacity="1"};
const setAct=el=>{act=el;items.forEach(i=>i.classList.toggle("cur-on",i===el));go(el)};
items.forEach(i=>{i.addEventListener("mouseenter",()=>go(i));i.addEventListener("focus",()=>go(i));i.addEventListener("click",()=>{if(i.hash)setAct(i)})});
seg.addEventListener("mouseleave",()=>go(act));seg.addEventListener("focusout",e=>{if(!seg.contains(e.relatedTarget))go(act)});
const secs=["work","notes","about"].map(id=>document.getElementById(id));
const onScroll=()=>{const el=items.find(i=>i.hash===(location.hash==="#about"?"#about":"#work"));if(el!==act&&!seg.matches(":hover"))setAct(el)};addEventListener("hashchange",onScroll);
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",()=>go(act));document.fonts&&document.fonts.ready.then(()=>go(act));onScroll()}
}
