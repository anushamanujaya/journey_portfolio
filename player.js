const importedSpecs={
 gym:[10,'Book a session','Choose a session or find a trainer, then confirm the booking.',{10:'Dashboard',0:'Log in',5:'Find a trainer',7:'Sessions',3:'Profile'}],
 grocery:[1,'Shop for tomatoes','Open the tomato photo and add the pack to your cart.',{1:'Home',2:'Tomatoes',3:'My cart'}],
 ticket:[0,'Book two seats','Select The Dark Knight, choose Saturday 23 at 18:00 and reserve seats 9 and 10. Swipe the ticket to see the next pass.',{0:'Movies',1:'Locations',3:'Showtimes',7:'Seats',10:'Mobile tickets',14:'Welcome'}],
 spare:[3,'Choose a part','Open the first product and try Buy now, or explore the cart and wishlist. This is a group project.',{3:'Home',175:'Registration',176:'Login',2:'Search',138:'Wishlist',142:'Cart',151:'Profile',159:'Purchase history'}]
};
for(const p of projects)if(importedSpecs[p.id]){
 const [start,title,task,jumps]=importedSpecs[p.id];
 p.demo={start,title,task,jumps};
}
function playImported(id,spec,live,back,hints,flash){
 const frames=window.imported[id],history=[];
 const jump=document.createElement('select');
 jump.className='stageJump';jump.setAttribute('aria-label','Jump to a screen');
 jump.add(new Option('Jump to screen…',''));
 for(const [k,title] of Object.entries(spec.jumps))jump.add(new Option(title,k));
 $('.utilities').before(jump);
 let state={base:spec.start},timer;
 const title=k=>spec.jumps[k]||({
 ticket:{4:'Film details',5:'Choose 18:00',6:'Reserve seats',8:'Select seat 9',9:'Select seat 10',11:'Next ticket',12:'Last ticket'},
 gym:{1:'Log in',2:'Demo credentials',6:'Trainer profile',8:'Booking confirmed',9:'Training confirmed',19:'Training'}
 }[id]?.[k])||frames[k][0].trim().replace(/Whishlist/i,'Wishlist').replace(/^payment popup.*/i,'Buy now').replace(/^Payment done pop.*/i,'Payment confirmation').replace(/^payment .+/i,'Review payment').replace(/^cart pop.*/i,'Add to cart').replace(/^Share .*/i,'Share').replace(/^Review [0-9].*/i,'Read reviews');
 function move(next,auto=false){
  clearTimeout(timer);
  if(!auto){
   state.scroll=live.querySelector('.scroller')?.scrollTop||0;
   history.push(state);
  }
  state=next;render(!auto);
 }
 function previous(){
  if(history.length){state=history.pop();render(true)}
  else if(state.base!==spec.start)move({base:spec.start});
 }
 function layer(k,parent){
  const [,W,H,links,file,,long]=frames[k];
  const img=new Image();img.src=path(id,file);img.alt=title(k);img.draggable=false;
  parent.append(img);
  let inner;
  if(long){
   const sc=document.createElement('div');sc.className='scroller';
   inner=document.createElement('div');inner.className='long';
   const more=new Image();more.src=path(id,'scroll'+k);more.alt='Product details and reviews';more.draggable=false;
   inner.append(more);sc.append(inner);parent.append(sc);sc.scrollTop=state.scroll||0;
  }
  if(parent.inert)return;
  for(const [name,to,x,y,w,h,trigger,op] of links){
   if(trigger==='AFTER_TIMEOUT'){
    if(motion()!=='instant')timer=setTimeout(()=>{
     if(dialog.open&&live.isConnected&&!live.contains(document.activeElement)&&!live.classList.contains('show'))move({base:to},true)
    },3500);
    continue
   }
   const btn=document.createElement('button'),below=long&&y>=H;
   const label=to===-1?'Go back':id==='grocery'?name:title(to);
   btn.title=label;btn.setAttribute('aria-label',label);
   const dx=Math.max(0,(36-w)/2),dy=Math.max(0,(36-h)/2);
   btn.style.cssText='left:'+100*(x-dx)/W+'%;top:'+100*(y-dy)/(below?1935:H)+'%;width:'+100*(w+2*dx)/W+'%;height:'+100*(h+2*dy)/(below?1935:H)+'%';
   function go(){
    if(!btn.isConnected)return;
    if(to===-1)return previous();
    if(k===to)return flash();
    if(op==='OVERLAY'||(op==='SWAP'&&state.overlay!=null)){
     move({base:state.base,overlay:to,scroll:live.querySelector('.scroller')?.scrollTop})
    }else move({base:to})
   }
   btn.onclick=go;
   if(trigger==='MOUSE_ENTER')btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&!e.buttons)go()};
   if(trigger==='DRAG'){
    btn.style.touchAction='pan-y';let start;
    btn.onpointerdown=e=>{start=e.clientX;btn.setPointerCapture(e.pointerId)};
    btn.onpointerup=e=>{if(Math.abs(start-e.clientX)>18)go()};
   }
   (below?inner:parent).append(btn)
  }
 }
 function render(focus){
  clearTimeout(timer);live.replaceChildren();live.classList.remove('flash');
  const {base,overlay}=state,[,W,H]=frames[base],current=overlay??base;
  live.style.aspectRatio=W+'/'+H;
  live.setAttribute('aria-label',title(current));$('#announcement').textContent=title(current);
  back.disabled=!history.length;
  const page=document.createElement('div');page.className='screenLayer';page.inert=overlay!=null;
  live.append(page);layer(base,page);
  if(overlay!=null){
   const [,w,h,,,bottom]=frames[overlay],shade=document.createElement('div'),sheet=document.createElement('div');
   shade.className='shade';sheet.className='sheet';
   if(bottom)shade.style.alignItems='end';
   sheet.style.width=Math.min(100,w/W*100)+'%';sheet.style.height=Math.min(100,h/H*100)+'%';
   shade.onclick=e=>{if(e.target===shade){e.stopPropagation();previous()}};
   shade.append(sheet);live.append(shade);layer(overlay,sheet);
  }
  if(focus)live.focus({preventScroll:true});
 }
 jump.onchange=()=>{if(jump.value!==''){move({base:+jump.value});jump.value='';flash()}};
 live.onclick=e=>{if(!e.target.closest('button'))flash()};
 hints.onclick=()=>{const on=live.classList.toggle('show');hints.setAttribute('aria-pressed',on);hints.textContent=on?'Hide hotspots':'Show hotspots'};
 back.onclick=previous;
 $('#restart').onclick=()=>{history.length=0;state={base:spec.start};render(true);flash()};
 render(false);flash()
}
