const $ = s => document.querySelector(s);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const path = (id,key) => `assets/${id}/${key}.webp`;
const index = Object.fromEntries(projects.map(p=>[p.id,p]));
const dialog = $('#viewer');
const gallery = $('#projects');
const home = $('#home');
const detail = $('#detail');
const body = $('#viewerBody');
let active, collections=[], lastOpener, imageInfo, calloutTimer, loaded=false;
function art(p,fast=false){
 const screens=p.cover.map((key,i)=>`<div class="phone ph${i}"><img ${fast?'loading="eager"':'loading="lazy"'} decoding="async" width="390" height="${p.id==='grocery'?780:p.id==='spare'?812:844}" src="${path(p.id,key)}" alt=""></div>`).join('');
 return `<div aria-hidden="true" class="art ${p.id}"><div class="pattern"></div><div class="devices">${screens}</div></div>`;
}
function type(p){return p.team?'Group project':p.type==='case'?'Case study':'UI design'}
// Card copy describes the decision each project is designed to support.
const highlights = {
 ralla:['Helping people avoid paying the same bill twice.','I reviewed finance apps and designed the wallet, payment states and interactive prototype.','52 apps · 83 public reviews · 164 Figma frames'],
 pickme:['Making pickup time and trip duration easy to tell apart.','I mapped two pickup scenarios and designed the ride comparison, review and recovery flows.','Two routes · Colombo and Galle'],
 mobitel:['Comparing prepaid plans and handling a balance shortfall.','I designed plan comparison and activation, including what happens when the balance falls short.','Package selection · Balance recovery'],
 grocery:['Pack sizes, prices and a clearer checkout.','I designed a grocery shopping flow and its reusable UI kit.','Product list · Cart · UI kit'],
 ticket:['From showtime to seat selection and a mobile ticket.','I designed the visual flow from choosing a screening to getting a ticket.','Cinema booking · Mobile screens'],
 gym:['Booking a class by trainer or by time.','I explored class discovery, trainer profiles and session scheduling.','Scheduling · Mobile screens'],
 spare:['Group project · Finding, saving and comparing vehicle parts.','This is a group project. The screens and design decisions shown here belong to the team.','Shared design credit']
};
const otherGallery = $('#otherProjects');
const cards = [];
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
let reduce=false;
try {reduce = localStorage.getItem('am-reduce')==='true'} catch {}
const motionSwitch=$('.motionSwitch');
function setMotion(){
 const off=systemMotion.matches||reduce;
 document.documentElement.classList.toggle('quiet',off);
 motionSwitch.setAttribute('aria-pressed',String(off));
 motionSwitch.textContent=off?'Motion reduced':'Reduce motion';
 motionSwitch.hidden=systemMotion.matches;
}
motionSwitch.onclick=()=>{reduce=!reduce;setMotion();try{localStorage.setItem('am-reduce',String(reduce))}catch{}};
systemMotion.addEventListener('change',setMotion);
setMotion();
function motion(){return document.documentElement.classList.contains('quiet')?'instant':'smooth'}
function card(p,i){
 const featured=!!p.demo;
 const extra=p.id==='mobitel'?' wide':'';
 return `<div class="entry${extra}" data-type="${p.type}">
   <a class="project" href="#work/${p.id}">${art(p,i<2)}<div class="cardtext"><div><h3>${p.name}</h3><p>${highlights[p.id][0]}</p></div><span class="label">${type(p)}</span></div></a>
   ${featured?`<button class="quick" type="button" data-quick="${p.id}" aria-label="Try ${p.name} prototype">${icon('play')}Try prototype</button>`:''}
 </div>`;
}
for (const [i,project] of projects.entries()){
 const host=project.type==='case'?gallery:otherGallery;
 host.insertAdjacentHTML('beforeend',card(project,i));cards.push(host.lastElementChild);
}
let selection='all';
function filter(selected,notify=true){
 selection=selected;
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===selected)));
 const count=cards.filter(card=>selected==='all'||card.dataset.type===selected).length;
 gallery.hidden=selected==='ui';$('#otherGroup').hidden=selected==='case';
 $('#otherHeading').hidden=selected==='ui';
 $('#otherGroup').classList.toggle('alone',selected==='ui');
 if(notify)$('#count').textContent=`${count} projects`;
}
$('.filters').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 filter(b.dataset.filter);remember();
};
for (const btn of document.querySelectorAll('[data-quick]')){
 btn.onclick=()=>prototype(btn.dataset.quick,btn);
}
for(const d of document.querySelectorAll('.steps details')){
 d.addEventListener('toggle',()=>{
  if(!d.open)return;
  for(const el of document.querySelectorAll('.steps details'))if(el!==d)el.open=false;
  const target=$('#processScreen');
  target.src=path('ralla',d.dataset.screen);
  if(motion()!=='instant' && target.animate)target.animate([{opacity:.5,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:240});
 });
}
function strip(id,items,boards=false){
 let set=collections.push({id,items,boards})-1;
 return `<div class="strip ${boards?'boards':''} ${items.length===2?'two':''}">`+items.map(([k,title],i)=>`<button data-set="${set}" data-i="${i}" class="preview" aria-label="Enlarge ${title}"><span class="screen"><img loading="lazy" src="${path(id,k)}" alt="${title}"></span><span class="caption">${title}${icon('magnify')}</span></button>`).join('')+'</div>';
}
function play(id){return `<button data-demo="${id}" class="btn dark">${icon('play')}${id==='galle'?'Try the Galle route':'Try prototype'}</button>`}
function showProject(p){
 collections=[];
 const pool=projects.filter(x=>!lastList||lastList.selection==='all'||lastList.selection!==p.type||x.type===p.type);
 let next=pool[(pool.indexOf(p)+1)%pool.length];
 const label=p.team?'Team project · Shared design credit':(p.type==='case'?'Independent case study':'Mobile UI design');
 detail.innerHTML=`<div class="wrap">
  <a class="return" href="#work">${icon('grid')}${lastList?.selection==='case'?'Back to case studies':lastList?.selection==='ui'?'Back to UI designs':'All projects'}</a>
  <section class="summary">
   <div><div class="eyebrow">${label}</div><h1 tabindex="-1">${p.name}</h1><p>${p.intro}</p>
   <div class="actions">${p.demo?play(p.id):'<a href="#screens" class="btn dark">'+icon('grid')+'View screens</a>'}
   ${p.link?`<a target="_blank" rel="noopener" href="${p.link}" class="btn light"><svg class="fig" aria-hidden="true"><use href="#figma"/></svg>Open in Figma</a>`:''}</div>
   </div>${art(p,true)}
  </section>
  <div class="credits"><div><h3>${p.team?'Team contribution':'My role'}</h3><p>${highlights[p.id][1]}</p></div><div><h3>Scope</h3><p>${highlights[p.id][2]}</p></div></div>
  <section class="story"><div class="ask"><h2>${p.question}</h2><p>${p.context}</p></div>
  <div class="choices">${p.choices.map(([t,s])=>`<div><h3>${t}</h3><p>${s}</p></div>`).join('')}</div></section>
  <section id="screens" class="slides"><h2>Screen gallery</h2><p>Select a screen to see it in detail.</p>${strip(p.id,p.gallery)}</section>
  ${p.alt?.map(a=>`<section class="slides"><h2>${a.title}</h2>${a.intro?`<p>${a.intro}</p>`:''}${a.demo?play(a.id):''}${strip(a.id||p.id,a.items,a.boards)}</section>`).join('')||''}
  <section class="testing"><h2>What I’d test</h2><div><p>${p.test}</p>${p.note?`<p class="small">${p.note}</p>`:''}</div></section>
  <div class="next"><a href="#work" class="return">${icon('grid')}${lastList?.selection==='case'?'Back to case studies':lastList?.selection==='ui'?'Back to UI designs':'All projects'}</a><a href="#work/${next.id}"><span>Next project</span>${next.name}</a></div>
 </div>`;
 detail.querySelector('a[href="#screens"]')?.addEventListener('click',e=>{e.preventDefault();$('#screens').scrollIntoView({behavior:motion()});});
}
// Give each history entry its own filter, position and focus target.
if('scrollRestoration' in history) history.scrollRestoration='manual';
let lastList=null;
function snapshot(){
 const focused=document.activeElement.closest('a.project');
 return {selection,y:Math.max(0,scrollY),from:focused?.getAttribute('href')||null};
}
function remember(){
 const here={...history.state,...snapshot(),lastList};
 try{history.replaceState(here,'')}catch{}
}
function restore(saved){
 filter(saved.selection||'all',false);
 window.scrollTo({top:saved.y,behavior:'instant'});
 const prev=Array.from(document.querySelectorAll('a.project')).find(el=>el.getAttribute('href')===saved.from);
 if(prev && prev.getClientRects().length)prev.focus({preventScroll:true});
}
function route(back=false){
 if(dialog.open)dialog.close();
 const study=location.hash==='#test/ralla';
 const hash=study?'work/ralla':location.hash.slice(1);
 const was=active;
 active=projects.find(p=>'work/'+p.id===hash);
 const state=history.state;
 if(back && state)lastList=state.lastList||null;
 home.hidden=!!active;detail.hidden=!active;
 document.body.classList.toggle('studying',!!active);
 if(active){
  showProject(active);
  document.title=active.name+' — Anusha Manujaya';
  window.scrollTo({top:back&&state?state.y||0:0,behavior:'instant'});
  if(loaded)detail.querySelector('h1').focus({preventScroll:true});
  if(study)prototype('ralla',detail.querySelector('[data-demo]'),true);
 }else{
  if(was)detail.replaceChildren();
  document.title='Anusha Manujaya — UI/UX Designer';
  if(back&&state&&typeof state.y==='number')restore(state);
  else if(was&&hash==='work'&&lastList)restore(lastList);
  else{
   if(hash==='top')filter('all');
   const el=document.getElementById(['about','process','experience','contact','work','main'].includes(hash)?hash:'top');
   el.scrollIntoView({behavior:!loaded||was||back?'instant':motion()});
   if(loaded && !back && el.id!=='top') {
    el.setAttribute('tabindex','-1');el.focus({preventScroll:true});
   }
  }
 }
 loaded=true;
}
window.addEventListener('popstate',()=>route(true));
window.addEventListener('pagehide',remember);
window.addEventListener('hashchange',()=>{
 if(location.hash==='#test/ralla')return;
 const id=location.hash.slice(6);
 if((location.hash.startsWith('#work/') && active?.id!==id)||(!location.hash.startsWith('#work/')&&active))route(true);
});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 const hash=a.getAttribute('href');
 if(hash==='#screens')return;
 e.preventDefault();
 if(active&&hash==='#contact'){
  const foot=$('#contact');foot.scrollIntoView({behavior:motion()});foot.setAttribute('tabindex','-1');foot.focus({preventScroll:true});return;
 }
 if(!active&&hash.startsWith('#work/')){
  const workEl=$('#work');
  const fromCard=a.classList.contains('project');
  lastList={...snapshot(),from:fromCard?hash:null};
  if(!fromCard){lastList.y=workEl.offsetTop-25;lastList.selection='all'}
 }
 remember();
 if(location.hash!==hash){try{history.pushState({lastList,selection},'',hash)}catch{location.hash=hash;return}}
 route();
});
function openViewer(title,kind,source){
 lastOpener=source;
 $('#viewerTitle').textContent=title;
 dialog.className=kind;
 document.body.classList.add('modalOpen');
 dialog.showModal();
}
function showImage(set,i,source){
 const {id,items,boards}=collections[set];
 const idx=(i+items.length)%items.length;
 imageInfo={set,i:idx};
 const [key,title]=items[idx];
 const image=path(id,key);
 body.innerHTML=`<div class="picture ${boards?'board':''}"><button id="zoom" aria-label="Enlarge screen image"><img src="${image}" alt="${title}"></button></div><div class="viewerControls"><button data-step="-1">Previous</button><button id="zoomBtn">Zoom in</button><span>${idx+1} / ${items.length}</span><button data-step="1">Next</button></div>`;
 if(!dialog.open)openViewer(title,'imageView',source);else $('#viewerTitle').textContent=title;
 const zoom=()=>{let big=$('.picture').classList.toggle('zoomed');$('#zoomBtn').textContent=big?'Fit screen':'Zoom in';$('#zoom').setAttribute('aria-label',big?'Reduce screen image':'Enlarge screen image');$('.picture').scrollTo(0,0)};
 $('#zoom').onclick=zoom;$('#zoomBtn').onclick=zoom;
 body.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)));
}
function step(dir){
 if(!imageInfo)return;
 showImage(imageInfo.set,imageInfo.i+dir);
 body.querySelector('[data-step="'+dir+'"]').focus({preventScroll:true});
}
function prototype(id,source,study=false){
 const spec=id==='galle'?index.pickme.alt[0].demo:index[id].demo;
 const data=window.flows[id];
 let key=spec.start, stack=[],timer, matchTimer, highlights=false;
 body.innerHTML=`<div class="run"><div class="demoDevice"><div id="live" tabindex="-1" role="group"></div></div>
 <div class="demoSide"><div class="how"><span>Interactive prototype</span><h3>${spec.title}</h3><p>${spec.task}</p></div>
 <details class="mobileTask"><summary>Task</summary><p>${spec.task}</p></details><div class="utilities"><button id="hints" aria-pressed="false">Show hotspots</button><button id="previous">Back</button><button id="restart">Restart</button></div>
 <p class="safe">Simulation only. All details are examples.</p><div id="announcement" class="sr" aria-live="polite"></div></div></div>`;
 if(study){
  body.querySelector('.mobileTask').remove();
  body.querySelector('.how h3').textContent='Ralla';
  body.querySelector('.how p').textContent='Use the wallet as you normally would. All details are examples.';
  body.querySelector('#hints').hidden=true;
 }
 openViewer((id==='galle'?'PickMe Rides · Galle':index[id].name)+' prototype','demoView',source);
 const live=$('#live'), back=$('#previous'),hints=$('#hints');
 if(window.imported[id])return playImported(id,spec,live,back,hints,flash);
 function flash(){if(study)return;clearTimeout(timer);live.classList.add('flash');timer=setTimeout(()=>live.classList.remove('flash'),1050)}
 function render(moveFocus=false){
  clearTimeout(matchTimer);
  $('#simulateCancel')?.remove();
  if(id==='galle'&&key.startsWith('driver')){
   const cancel=document.createElement('button');
   cancel.id='simulateCancel'; cancel.textContent='Simulate driver cancellation';
   cancel.onclick=()=>{stack.push(key);key=key.replace('driver','retry');render(true)};
   $('.utilities').append(cancel);
  }
  const [title,links]=data[key];
  const description=title||({home:'Home',option:'Compare rides',review:'Review ride',driver:'Driver arrival',payment:'Payment method',fare:'Fare details',choose:'Choose ride',plan:'Pickup spot',start:'Where to?',match:'Driver search'}[key.replace(/[0-9]+c?$/,'')]||key.replace(/[0-9]/g,''));
  live.setAttribute('aria-label',description);
  $('#announcement').textContent=description;
  back.disabled=stack.length===0;
  live.classList.remove('flash');
  const img=new Image();img.src=path(id,key);img.alt=description;img.draggable=false;
  live.replaceChildren(img);
  for(let [name,to,x,y,w,h] of links){
   if(id==='galle'&&key.startsWith('match')&&name==='Driver matched'){
    matchTimer=setTimeout(()=>{if(dialog.open&&live.isConnected){key=to;render(true)}},2300);
    continue;
   }
   const b=document.createElement('button');
   const title=name.replace(/ token$/,'').replace(/^./,a=>a.toUpperCase());
   b.title=title;b.setAttribute('aria-label',title);
   b.style.cssText=`left:${x/3.9}%;top:${y/8.44}%;width:${w/3.9}%;height:${h/8.44}%`;
   b.onclick=()=>{if(to===key){flash();return}stack.push(key);key=to;render(true)};
   live.append(b);
  }
  if(moveFocus)live.focus({preventScroll:true});
 }
 live.onclick=e=>{if(!e.target.closest('button'))flash()};
 hints.onclick=()=>{highlights=!highlights;hints.setAttribute('aria-pressed',highlights);hints.textContent=highlights?'Hide hotspots':'Show hotspots';live.classList.toggle('show',highlights)};
 back.onclick=()=>{if(stack.length){key=stack.pop();render(true)}};
 $('#restart').onclick=()=>{stack=[];key=spec.start;render(true)};
 render();flash();
}
detail.onclick=e=>{
 const btn=e.target.closest('button');
 if(!btn)return;
 if(btn.hasAttribute('data-set'))showImage(Number(btn.dataset.set),Number(btn.dataset.i),btn);
 if(btn.dataset.demo)prototype(btn.dataset.demo,btn);
};
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{if(!imageInfo||$('.zoomed'))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
dialog.onclose=()=>{
 if(location.hash==='#test/ralla'){
  try{history.replaceState(history.state,'','#work/ralla')}catch{}
 }
 imageInfo=null;body.replaceChildren();document.body.classList.remove('modalOpen');if(lastOpener?.isConnected)lastOpener.focus({preventScroll:true})};
$('#copyEmail').onclick=async()=>{
 let prompt=$('#copied');clearTimeout(calloutTimer);
 try{await navigator.clipboard.writeText('anushmanuja@gmail.com');prompt.textContent='Email copied'}
 catch{const r=document.createRange();r.selectNodeContents($('.email a'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);prompt.textContent='Email selected. Use Copy.'}
 calloutTimer=setTimeout(()=>prompt.textContent='',2600);
};
route();

// Phone covers use a perspective stage, with a separate depth for each device.
const canHover = matchMedia('(hover:hover) and (pointer:fine)');
for(const entry of cards){
 const artboard=entry.querySelector('.art');
 const phones=artboard.querySelector('.devices');
 function reset(){
  phones.style.removeProperty('--rx');phones.style.removeProperty('--ry');
 }
 entry.onpointermove=(event)=>{
  if(!canHover.matches||motion()==='instant'){reset();return}
  const box=artboard.getBoundingClientRect();
  const x=(event.clientX-box.left)/box.width-.5;
  const y=(event.clientY-box.top)/box.height-.5;
  if(Math.abs(y)>.5){reset();return}
  phones.style.setProperty('--rx',(-y*13).toFixed(2)+'deg');
  phones.style.setProperty('--ry',(x*18).toFixed(2)+'deg');
 };
 entry.onpointerleave=reset;
}
if('IntersectionObserver' in window && motion()!=='instant'){
 const arrive=new IntersectionObserver((items,watcher)=>{
  for(const {target,isIntersecting} of items)if(isIntersecting){
   target.classList.add('introduce');watcher.unobserve(target);
  }
 },{threshold:.04});
 cards.forEach(c=>arrive.observe(c));
}
