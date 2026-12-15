import {setupInteractive} from './interactive.mjs';
import {content} from './content.mjs';
import {render} from './render.mjs';
const app=document.querySelector('#app');
let lang=new URL(location.href).searchParams.get('lang')==='en'?'en':'zh';
let paused=false;
let lastTrigger;
let mediaCleanup=()=>{};
let interactiveCleanup=()=>{};
let syncVideos=()=>{};
const rates={filter:'all',order:'default',selected:new Set()};
const viewKey='dremuvo-price-view';
if(location.hash==='#pricing'){
 try{
  const saved=JSON.parse(sessionStorage.getItem(viewKey));
  if(saved && ['all','hardware','annual','bundle','selected'].includes(saved.filter)){
   rates.selected=new Set(saved.selected);
   rates.filter=saved.filter;
   rates.order=saved.order;
  }
 }catch{}
}
function setupPricing(){
 const root=document.querySelector('#pricing');
 const list=root.querySelector('.rate-list'), rows=[...list.children];
 const filters=[...root.querySelectorAll('[data-filter]')], sort=root.querySelector('select');
 const en=lang==='en';
 function refresh(){
  const count=rates.selected.size;
  if(!count && rates.filter==='selected')rates.filter='all';
  filters.forEach(b=>{
   b.setAttribute('aria-pressed',b.dataset.filter===rates.filter);
   if(b.dataset.filter==='selected'){
    b.disabled=!count;
    b.textContent=(en?'Selected':'只看已选')+' ('+count+')';
   }
  });
  sort.value=rates.order;
  const ordered=rows.slice();
  if(rates.order!=='default')ordered.sort((a,b)=>(a.dataset.amount-b.dataset.amount)*(rates.order==='asc'?1:-1));
  if(ordered.some((r,i)=>r!==list.children[i])) list.append(...ordered);
  let shown=0;
  rows.forEach(r=>{
   const picked=rates.selected.has(r.dataset.name);
   r.querySelector('input').checked=picked;
   r.hidden=rates.filter==='selected'?!picked:rates.filter!=='all'&&rates.filter!==r.dataset.category;
   if(!r.hidden)shown++;
  });
  root.querySelector('[role=status]').textContent=en?shown+' of '+rows.length+' · Select items to compare': '显示 '+shown+' / '+rows.length+' 项 · 勾选后可只看已选产品';
  try{sessionStorage.setItem(viewKey,JSON.stringify({...rates,selected:[...rates.selected]}))}catch{}
 }
 filters.forEach(b=>b.onclick=()=>{rates.filter=b.dataset.filter;refresh()});
 sort.onchange=()=>{rates.order=sort.value;refresh()};
 rows.forEach(r=>r.querySelector('input').onchange=e=>{
  if(e.target.checked)rates.selected.add(r.dataset.name);
  else rates.selected.delete(r.dataset.name);
  refresh();
 });
 root.querySelector('[data-reset]').onclick=()=>{rates.selected.clear();rates.filter='all';rates.order='default';refresh()};
 refresh();
}
function update(){
 mediaCleanup();
 interactiveCleanup();
 const c=content[lang];
 app.innerHTML=render(c,lang);
 setupPricing();
 const films=[...document.querySelectorAll('.films video')];
 for(const video of films){
  const card=video.closest('article');
  video.addEventListener('play',()=>films.forEach(other=>{if(other!==video)other.pause()}));
  card.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{
   video.currentTime=Number(b.dataset.time);
   video.play().catch(()=>video.focus());
   if(video.getBoundingClientRect().top<100)video.scrollIntoView({block:'center'});
  });
 }
 document.documentElement.lang=c.lang;
 document.title=c.title;
 document.querySelector('meta[name="description"]').content=c.description;
 document.querySelector('#language').addEventListener('click',()=>{
  const pricing=document.querySelector('#pricing').getBoundingClientRect();
  const y=scrollY;lang=lang==='zh'?'en':'zh';
  const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
  update();scrollTo({top:pricing.top<innerHeight && pricing.bottom>0?document.querySelector("#pricing").getBoundingClientRect().top+scrollY-pricing.top:y,behavior:'instant'});document.querySelector('#language').focus({preventScroll:true});
 });
 const motion=document.querySelector('.motion');
 function motionState(){document.body.classList.toggle('paused',paused);motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?c.motion.play:c.motion.pause);motion.textContent=paused?'▷':'Ⅱ';syncVideos();}
 motionState();motion.addEventListener('click',()=>{paused=!paused;motionState()});
 const tabs=[...document.querySelectorAll('[data-tab]')];
 function activate(index){tabs.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;b.querySelector('.tab-plus').textContent=i===index?'−':'+';document.querySelector(`#panel-${i}`).hidden=i!==index;});}
 tabs.forEach((b,i)=>{b.addEventListener('click',()=>activate(i));b.addEventListener('keydown',event=>{let target;if(event.key==='ArrowDown'||event.key==='ArrowRight')target=(i+1)%tabs.length;if(event.key==='ArrowUp'||event.key==='ArrowLeft')target=(i-1+tabs.length)%tabs.length;if(event.key==='Home')target=0;if(event.key==='End')target=tabs.length-1;if(target!==undefined){event.preventDefault();activate(target);tabs[target].focus()}})});
 const dialog=document.querySelector('.image-dialog');
 document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{lastTrigger=button;const image=dialog.querySelector('img');image.src=`./assets/${button.dataset.image}.webp`;image.alt=button.dataset.alt;dialog.showModal();}));
 document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});dialog.addEventListener('close',()=>lastTrigger?.focus());
 setupVideos();
 interactiveCleanup=setupInteractive(lang,()=>paused);
 setBar();
}
function setupVideos(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const videos=[...document.querySelectorAll('.concept-video')];
 const bindings=[];
 syncVideos=()=>videos.forEach(video=>{
  const shouldPlay=!paused&&!document.hidden&&video.dataset.inView==='true'&&video.dataset.userPaused!=='true'&&(!reduced.matches||video.dataset.explicit==='true');
  if(shouldPlay){video.play().catch(()=>{});}else{video.pause();}
 });
 const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{entry.target.dataset.inView=String(entry.isIntersecting)});syncVideos()},{threshold:.15});
 videos.forEach(video=>{
  video.muted=true;
  const button=video.closest('article').querySelector('.video-toggle');
  const paint=()=>{const playing=!video.paused;button.textContent=playing?(lang==='zh'?'Ⅱ 暂停':'Ⅱ PAUSE'):(lang==='zh'?'▶ 播放':'▶ PLAY');button.setAttribute('aria-pressed',String(playing));};
  video.addEventListener('play',paint);video.addEventListener('pause',paint);
  button.addEventListener('click',()=>{
   if(video.paused){video.dataset.explicit='true';video.dataset.userPaused='false';if(paused)document.querySelector('.motion').click();video.play().catch(()=>{});}else{video.dataset.userPaused='true';video.pause();}
  });
  paint();observer.observe(video);bindings.push([video,paint]);
 });
 const mediaChanged=()=>syncVideos();
 reduced.addEventListener('change',mediaChanged);document.addEventListener('visibilitychange',mediaChanged);
 mediaCleanup=()=>{observer.disconnect();bindings.forEach(([video,paint])=>{video.pause();video.removeEventListener('play',paint);video.removeEventListener('pause',paint)});reduced.removeEventListener('change',mediaChanged);document.removeEventListener('visibilitychange',mediaChanged);syncVideos=()=>{};};
}
function setBar(){
 const filmBox=document.querySelector('#films')?.getBoundingClientRect();
 const readingFilms=filmBox && filmBox.top<innerHeight && filmBox.bottom>0;
 document.querySelector('.bottom-bar')?.classList.toggle('visible',!readingFilms && scrollY>450 && document.querySelector('#pricing').getBoundingClientRect().top>innerHeight)}
addEventListener('scroll',setBar,{passive:true});
update();
// Resolve an initial deep link after fonts settle and the prerender is hydrated.
if(location.hash){document.fonts.ready.then(()=>requestAnimationFrame(()=>{
 const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));
 target?.scrollIntoView({behavior:'instant'});
}));}
