// @ts-nocheck
/* Haldoren hero engine: camera pose, entrance, laptop dive, case switching.
   Ported 1:1 from the single-file build; returns a cleanup for React (StrictMode-safe). */
import { PROJECTS } from '../data/projects';
export function initHaldoren(host){


/* ================= config ================= */
const HX=u=>'https://images.higgs.ai/?default=1&output=webp&url='+encodeURIComponent(u)+'&w=2048&q=85';
const CF='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
const BADGE='https://images.higgs.ai/?default=1&output=webp&url='+encodeURIComponent(CF+'hf_20261111_001143_65c037e6-0768-4b12-9f17-17be132ce16b.png')+'&w=1200&q=85';
const R2='https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/';
const CASES=PROJECTS.map(p=>({v:p.img,title:p.title,rows:p.rows,key:p.key,text:p.short,links:p.links}));

/* ================= helpers ================= */
const $=s=>host.querySelector(s), $$=s=>[...host.querySelectorAll(s)];
  let dead=false; const cleanups=[];
  const L=t=>({addEventListener:(ty,fn,o)=>{t.addEventListener(ty,fn,o);cleanups.push(()=>t.removeEventListener(ty,fn,o));}});
  const preEls=[...host.querySelectorAll('.pre')];
const root=document.documentElement;
let FAST=false;
const wait=ms=>new Promise(r=>setTimeout(r,FAST?0:ms));
const raf=()=>new Promise(r=>requestAnimationFrame(r));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const D=ms=>(RM||FAST)?0:ms;
const EASE='cubic-bezier(.2,.8,.2,1)', SMOOTH='cubic-bezier(.65,0,.35,1)';
function anim(el,kf,o){
  el.getAnimations().forEach(a=>{ if(!a.__keep) a.cancel(); });
  return el.animate(kf,Object.assign({fill:'both',easing:EASE},o,{duration:D(o.duration),delay:D(o.delay||0)}));
}
function settle(a,el){ a.finished.then(()=>{ el.classList.remove('pre'); a.cancel(); }).catch(()=>{}); }

const stage=host, frame=$('#frame'), plate=$('#plate'), caseplate=$('#caseplate');
const wm=$('#wm'), cut=$('#cut'), lapw=$('#lapw'), lap=$('#lap'), badge=$('#badge'), script=$('#script');
const screen=$('#screen'), flash=$('#flash'), screenHit=$('#screenHit');
const mwm=$('#mwm'), mscript=$('#mscript'), mbadge=$('#mbadge');
const ticket=$('#ticket'), desc=$('#desc'), prevBtn=$('#prev'), nextBtn=$('#next');
const tags=[$('#t1'),$('#t4'),$('#t3'),$('#t7'),$('#t5'),$('#t6')], hint=$('#hint');
const vids=$$('.screen .shot'); vids.forEach(v=>{ v.pause=()=>{}; v.play=()=>Promise.resolve(); v.load=()=>{}; });

/* badge image + head-and-shoulders photo from the cutout */
const badgeImg=$('#badgeImg');
badgeImg.onerror=()=>badge.classList.add('nobadge');
badgeImg.src=BADGE;
{
  const ph=$('.card .ph'); const k=92/700;
  ph.style.backgroundImage='url("'+cut.src+'")';
  ph.style.backgroundSize=(775*k)+'px '+(1030*k)+'px';
  ph.style.backgroundPosition=(-(35)*k)+'px '+(-6*k)+'px';
}
/* mobile badge copy */
const mbInner=badge.cloneNode(true); mbInner.removeAttribute('id'); mbInner.classList.remove('pre');
mbInner.querySelector('img').removeAttribute('id'); mbInner.querySelector('img').onerror=()=>mbInner.classList.add('nobadge');
mbadge.appendChild(mbInner);

let W,H,isMobile,n,mode='hero',cur=0,busy=true,diving=false,bobAnim=null,swayAnim=null;
const hintTxt=hint.querySelector('span:last-child');
function syncHint(){ const last=mode==='case'&&cur===CASES.length-1; document.body.classList.toggle('is-last',last); if(hintTxt) hintTxt.textContent=mode==='case'?'scroll down · academics':'scroll into the work'; }

/* ================= pose ================= */
function pose(m){
  if(!isMobile){
    const cover=Math.max(W/1440,H/810), u=Math.min(W/1440,H/900);
    if(m==='hero'){ const s=cover; return {s,x:(W-1440*s)/2,y:0}; }
    const top=66*u, fit=(H-top-28*u)/(762-79);
    const sMax=(W/2-196*u)/468;                 // keep the laptop clear of the description column
    let s,y;
    if(fit>=cover&&sMax>=cover){ s=cover; y=Math.min(0,Math.max(H-810*s,top-79*s)); }
    else { s=Math.min(fit,sMax); y=top-79*s; }
    return {s,y,x:(W-1440*s)/2};
  }
  if(m==='hero'){ const s=Math.min(W/650,0.62*H/810); return {s,x:W/2-720*s,y:H-790*s}; }
  const navH=0.022*H+42+22, th=ticket.offsetHeight||190, dh=desc.offsetHeight||0;
  const uiBottom=62+th+18+Math.max(60,dh)+14;
  const s=Math.min((W-28)/905,Math.max(0.2,(H-navH-uiBottom)/(762-95)));
  return {s,x:W/2-720*s,y:H-navH-762*s};
}
const T=(tx,ty,rx,ry,rz,sc)=>`perspective(1600px) translate3d(${tx}px,${ty}px,0px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
const CASE_T=T(0,0,0,0,0,1);
let heroT=T(-420,180,6,24,-5,.36);
function visible(p){ return {vl:Math.max(0,-p.x/p.s), vr:Math.min(1440,(W-p.x)/p.s)}; }
function computeHeroLap(p){
  const {vl,vr}=visible(p);
  if(!isMobile){ const cx=Math.max(300,vl+235), vb=Math.min(810,(H-p.y)/p.s), cy=Math.min(575,vb-135); heroT=T(cx-720,cy-420.5,6,24,-5,.36); }
  else{ const cx=vr-215; heroT=T(cx-720,575-421,6,-22,5,.36); }
}
function fitHero(p){
  if(isMobile) return;
  const {vl,vr}=visible(p), pad=18/p.s;
  wm.style.left=(vl+.6*pad)+'px'; wm.style.width=(vr-vl-1.2*pad)+'px';
  badge.style.left=Math.min(986,vr-pad-417)+'px';
  const vb=Math.min(810,(H-p.y)/p.s);
  badge.style.top=Math.min(-165,vb-56/p.s-935)+'px';
  script.style.left=(vl+pad+70)+'px';
}
function place(m){
  const p=pose(m);
  frame.style.transform=`translate(${p.x}px,${p.y}px) scale(${p.s})`;
  frame.classList.toggle('m-case',m==='case'); stage.classList.toggle('m-case',m==='case');
  if(isMobile){
    root.style.setProperty('--mbs',(mbadge.offsetWidth||W*.27)/582);
    root.style.setProperty('--th',ticket.offsetHeight+'px');
  } else if(m==='hero') fitHero(p);
  if(m==='hero'){ computeHeroLap(pose('hero')); if(!diving) lap.style.transform=heroT; }
  return p;
}
function measure(){
  W=innerWidth; H=innerHeight; isMobile=W<=820;
  n=isMobile?W/430:Math.min(W/1440,H/900);
  root.style.setProperty('--n',n+'px');
  frame.classList.toggle('d-fade',!isMobile); frame.classList.toggle('m-fade',isMobile);
}
function onResize(){
  measure(); frame.classList.remove('glide');
  if(!diving){ place(mode); if(mode==='case') lap.style.transform=CASE_T; }
}

/* ================= pieces ================= */
function hel(){ return isMobile ? {wm:mwm,script:mscript,badge:mbadge,sway:mbInner} : {wm,script,badge,sway:badge}; }
function startBob(){ stopBob(); bobAnim=lapw.animate([{transform:'translateY(-7px)'},{transform:'translateY(9px)'}],{duration:3600,iterations:Infinity,direction:'alternate',easing:'ease-in-out'}); bobAnim.__keep=true; if(RM) bobAnim.cancel(); }
function stopBob(){ if(bobAnim){ bobAnim.cancel(); bobAnim=null; } }
function startSway(){
  stopSway(); if(RM) return;
  const el=hel().sway;
  swayAnim=el.animate([{transform:'rotate(-1.1deg)'},{transform:'rotate(1.1deg)'}],{duration:3200,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  swayAnim.__keep=true;
}
function stopSway(){ if(swayAnim){ swayAnim.cancel(); swayAnim=null; } [badge,mbInner].forEach(e=>e.getAnimations().forEach(a=>a.cancel())); }

const dropKF=(from,mid)=>[{opacity:0,transform:`translateY(-120%) rotate(${from}deg)`},{opacity:1,transform:'translateY(0) rotate(-3deg)',offset:.6},{transform:'rotate(1.6deg)',offset:.8},{opacity:1,transform:'rotate(0)'}];

/* ================= entrance ================= */
function entrance(){
  if(dead||root.dataset.in) return; root.dataset.in='1';
  const h=hel();
  tags.forEach((t,i)=>settle(anim(t,[{opacity:0,transform:'translateY(-40px) rotate(-4deg)'},{opacity:1,transform:'none'}],{duration:700,delay:120+i*80,easing:'cubic-bezier(.3,1.5,.5,1)'}),t));
  settle(anim(h.wm,[{opacity:0,transform:'translateY(60px)',clipPath:'inset(100% 0 0 0)'},{opacity:1,transform:'none',clipPath:'inset(0)'}],{duration:1100,delay:260}),h.wm);
  settle(anim(h.script,[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:900,delay:1050,easing:'cubic-bezier(.5,0,.3,1)'}),h.script);
  const b=anim(h.badge,dropKF(8),{duration:1500,delay:700});
  b.finished.then(()=>{ h.badge.classList.remove('pre'); b.cancel(); startSway(); }).catch(()=>{});
  settle(anim(hint,[{opacity:0},{opacity:.85}],{duration:600,delay:1800}),hint);
  startBob();
  const total=RM?50:2500;
  setTimeout(()=>{ busy=false; document.body.classList.remove('busy'); },total);
}
function boot(){
  const fontsP=(document.fonts&&document.fonts.ready)||Promise.resolve();
  const imgP=new Promise(r=>{ if(cut.complete) r(); else { cut.addEventListener('load',r); cut.addEventListener('error',r); } });
  const go=()=>requestAnimationFrame(entrance);
  Promise.race([Promise.all([fontsP,imgP]),wait(2500)]).then(go);
  setTimeout(go,4000);
}

/* ================= dive ================= */
function heroOut(){
  const h=hel(), o={duration:380,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'};
  anim(h.wm,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-40px)'}],o);
  anim(h.script,[{opacity:1},{opacity:0}],o);
  stopSway();
  anim(h.badge,[{transform:'none',opacity:1},{transform:'translateY(-110%) rotate(-6deg)',opacity:0}],o);
}
async function toCase(){
  if(busy||mode!=='hero') return;
  busy=true; document.body.classList.add('busy');
  heroOut(); await wait(D(330));
  diving=true; stopBob();
  if(RM){
    place('case'); lap.style.transform=CASE_T; lapw.style.opacity='1';
    plate.style.visibility='hidden'; cut.style.opacity=0;
    caseplate.animate([{opacity:0},{opacity:1}],{duration:0,fill:'forwards'});
    return arriveCase();
  }
  frame.style.setProperty('--glide','1.6s'); frame.classList.add('glide');
  const from=heroT;
  place('case');
  caseplate.getAnimations().forEach(a=>a.cancel());
  caseplate.animate([{opacity:0},{opacity:1}],{duration:1500,easing:SMOOTH,fill:'forwards'});
  plate.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.15)'}],{duration:1500,easing:SMOOTH,fill:'forwards'});
  cut.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.5) translateY(6%)'}],{duration:1050,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
  const mid=T(-120,60,2,-8,2,.8);
  const la=lap.animate([{transform:from},{transform:mid,offset:.62},{transform:CASE_T}],{duration:1600,easing:SMOOTH,fill:'forwards'});
  const lf=lapw.animate([{opacity:0},{opacity:1,offset:.28},{opacity:1}],{duration:1600,fill:'forwards'});
  await la.finished.catch(()=>{});
  lap.style.transform=CASE_T; la.cancel(); lapw.style.opacity='1'; lf.cancel();
  plate.style.visibility='hidden'; plate.getAnimations().forEach(a=>a.cancel());
  cut.getAnimations().forEach(a=>a.cancel()); cut.style.opacity=0;
  caseplate.getAnimations().forEach(a=>a.cancel()); caseplate.style.opacity=1;
  return arriveCase();
}
function fillCase(i){
  const c=CASES[i];
  $('#tTitle').textContent=c.title;
  [...$('#tRows').children].forEach((d,k)=>d.textContent=c.rows[k]);
  $('#dKey').textContent=c.key; $('#dText').textContent=c.text;
  $('#dNum').textContent=String(i+1).padStart(2,'0')+' / '+String(CASES.length).padStart(2,'0');
  prevBtn.classList.toggle('dim',i===0);
  const lk=$('#dLinks'); lk.textContent='';
  (c.links||[]).forEach(l=>{ const a=document.createElement('a'); a.href=l.href; a.target='_blank'; a.rel='noopener noreferrer'; a.dataset.k=l.kind; const sp=document.createElement('span'); sp.textContent=l.label; a.appendChild(sp); lk.appendChild(a); });
}
function ensure(i){ const v=vids[i]; if(!v.getAttribute('src')){ v.src=CASES[i].v; } return v; }
function playOnly(i){
  vids.forEach((v,k)=>{ if(k!==i){ v.pause(); } });
  const v=ensure(i); try{ v.currentTime=0; }catch(e){} const p=v.play(); if(p&&p.catch) p.catch(()=>{});
}
function caseIn(i,first){
  fillCase(i);
  anim(ticket,[{opacity:0,transform:'translateY(-60px) rotate(-6deg)'},{opacity:1,transform:'translateY(6px) rotate(1.2deg)',offset:.7},{opacity:1,transform:'none'}],{duration:800,delay:first?150:0});
  [...desc.children].forEach((c,k)=>anim(c,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600,delay:(first?250:80)+k*70}));
  if(isMobile){ requestAnimationFrame(()=>{ if(mode==='case'&&!diving) place('case'); }); }
}
function caseOut(){
  anim(ticket,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-40px) rotate(4deg)'}],{duration:380,easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
  [...desc.children].forEach((c,k)=>anim(c,[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-10px)'}],{duration:300,delay:k*40,fill:'forwards'}));
  return wait(D(420));
}
async function arriveCase(){
  mode='case'; cur=0; document.body.classList.add('is-case');
  plate.style.visibility='hidden'; cut.style.opacity=0;
  fillCase(0);
  if(isMobile){ place('case'); }
  screen.getAnimations().forEach(a=>a.cancel()); screen.style.opacity=1;
  flash.animate([{opacity:0},{opacity:.55},{opacity:0}],{duration:D(600),easing:'ease-out'});
  const v0=ensure(0);
  v0.getAnimations().forEach(a=>a.cancel());
  v0.animate([{opacity:0,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)'}],{duration:D(700),fill:'forwards',easing:EASE});
  playOnly(0);
  caseIn(0,true);
  ensure(1);
  await wait(D(700));
  frame.classList.remove('glide'); diving=false; busy=false; document.body.classList.remove('busy'); syncHint();
}
async function swapTo(k){
  if(busy) return; busy=true;
  const dir=k>cur?1:-1, old=vids[cur], SL=D(750), EZ='cubic-bezier(.7,0,.2,1)';
  /* ticket + text glide out sideways, the old video slides off, the new one slides in */
  anim(ticket,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*90)+'px)'}],{duration:D(380),easing:'cubic-bezier(.5,0,.75,0)',fill:'forwards'});
  [...desc.children].forEach((c,j)=>anim(c,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*40)+'px)'}],{duration:300,delay:j*40,fill:'forwards'}));
  old.getAnimations().forEach(a=>a.cancel());
  const fo=old.animate([{opacity:1,transform:'translateX(0)'},{opacity:1,transform:'translateX('+(-dir*100)+'%)'}],{duration:SL,fill:'forwards',easing:EZ});
  cur=k; const nv=ensure(k);
  nv.getAnimations().forEach(a=>a.cancel());
  nv.style.transform='';
  nv.animate([{opacity:1,transform:'translateX('+(dir*100)+'%)'},{opacity:1,transform:'translateX(0)'}],{duration:SL,fill:'forwards',easing:EZ});
  vids.forEach((v,j)=>{ if(j!==k&&v!==old){ v.getAnimations().forEach(a=>a.cancel()); v.style.opacity=0; v.style.transform=''; } });
  playOnly(k); ensure((k+1)%CASES.length);
  await wait(D(380));
  fillCase(k);
  anim(ticket,[{opacity:0,transform:'translateX('+(dir*120)+'px) rotate('+(dir*5)+'deg)'},{opacity:1,transform:'translateX(0) rotate(1.2deg)',offset:.75},{opacity:1,transform:'none'}],{duration:700});
  [...desc.children].forEach((c,j)=>anim(c,[{opacity:0,transform:'translateX('+(dir*50)+'px)'},{opacity:1,transform:'none'}],{duration:600,delay:80+j*70}));
  await fo.finished.catch(()=>{});
  old.pause(); old.getAnimations().forEach(a=>a.cancel()); old.style.opacity=0; old.style.transform='';
  const nvA=nv.getAnimations(); await Promise.all(nvA.map(x=>x.finished.catch(()=>{})));
  nv.getAnimations().forEach(a=>a.cancel()); nv.style.opacity=1; nv.style.transform='';
  busy=false; syncHint();
}
let holds=[];
function pinHero(){
  /* guarantee the hero photo + ID card are visible no matter what happened mid-flight */
  plate.style.visibility='visible';
  cut.getAnimations().forEach(x=>x.cancel()); cut.style.opacity='1'; cut.style.transform='';
  [wm,script,mwm,mscript,mbadge,badge,mbInner].forEach(e=>{ if(e) e.classList.remove('pre'); });
  if(!isMobile) fitHero(pose('hero'));
  holds.forEach(x=>x.cancel()); holds=[];
  [badge,mbadge,mbInner].forEach(e=>{
    e.style.opacity='1'; e.style.visibility='visible'; e.style.display='';
    const k=e.animate([{opacity:1},{opacity:1}],{duration:1,fill:'forwards'}); k.__keep=true; holds.push(k);
  });
}
async function toHero(){
  if(busy||mode!=='case') return; busy=true; document.body.classList.add('busy'); diving=true;
  try{
    caseOut(); vids.forEach(v=>v.pause());
    const so=screen.animate([{opacity:1},{opacity:0}],{duration:D(300),fill:'forwards'});
    await so.finished.catch(()=>{});
    screen.getAnimations().forEach(a=>a.cancel()); screen.style.opacity=0;
    vids.forEach(v=>{ v.getAnimations().forEach(a=>a.cancel()); v.style.opacity=0; v.style.transform=''; });
    document.body.classList.remove('is-case'); mode='hero';
    /* bring the portrait back first so nothing below can leave it hidden */
    plate.style.visibility='visible';
    plate.getAnimations().forEach(a=>a.cancel()); cut.getAnimations().forEach(a=>a.cancel());
    cut.style.opacity='1';
    cut.animate([{opacity:0,transform:'scale(1.12)'},{opacity:1,transform:'scale(1)'}],{duration:D(700),delay:D(150),easing:EASE,fill:'both'});
    frame.style.setProperty('--glide','.9s'); frame.classList.add('glide');
    computeHeroLap(pose('hero'));
    place('hero');
    caseplate.getAnimations().forEach(a=>a.cancel());
    caseplate.animate([{opacity:1,filter:'blur(0px)'},{opacity:0,filter:'blur(12px)'}],{duration:D(800),easing:SMOOTH,fill:'forwards'});
    plate.animate([{transform:'scale(1.12)',filter:'blur(8px)'},{transform:'scale(1)',filter:'blur(0px)'}],{duration:D(900),easing:EASE,fill:'both'});
    const la=lap.animate([{transform:CASE_T},{transform:heroT}],{duration:D(900),easing:SMOOTH,fill:'forwards'});
    lapw.animate([{opacity:1},{opacity:0}],{duration:D(900),easing:SMOOTH,fill:'forwards'});
    await wait(D(250));
    heroIn();
    await la.finished.catch(()=>{});
    lap.style.transform=heroT; la.cancel(); lapw.getAnimations().forEach(x=>x.cancel()); lapw.style.opacity='0';
    await wait(D(300));  /* let the ID card finish dropping before input is accepted again */
  } finally {
    plate.getAnimations().forEach(a=>a.cancel());
    caseplate.getAnimations().forEach(a=>a.cancel()); caseplate.style.opacity=0;
    pinHero(); syncHint();
    if(!swayAnim) startSway();
    frame.classList.remove('glide'); diving=false; busy=false; document.body.classList.remove('busy');
  }
}
function heroIn(){
  const h=hel(), o={duration:700,fill:'forwards'};
  const a1=anim(h.wm,[{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],o);
  const a2=anim(h.script,[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],Object.assign({},o,{fill:'both',delay:250,easing:'cubic-bezier(.5,0,.3,1)'}));
  const b=anim(h.badge,[{opacity:0,transform:'translateY(-110%) rotate(6deg)'},{opacity:1,transform:'translateY(0) rotate(-2deg)',offset:.7},{opacity:1,transform:'rotate(0)'}],{duration:1100,fill:'forwards'});
  /* make the final state permanent BEFORE the animation is cancelled, so nothing blinks out */
  [[a1,h.wm],[a2,h.script],[b,h.badge]].forEach(([x,e])=>x.finished.then(()=>{ e.classList.remove('pre'); e.style.opacity='1'; }).catch(()=>{}));
  b.finished.then(()=>{ b.cancel(); startSway(); }).catch(()=>{});
}

/* ================= input ================= */
const goNextPage=()=>window.dispatchEvent(new CustomEvent('hal:nav',{detail:{page:'academics',x:innerWidth/2,y:innerHeight}}));
const next=()=>{ if(busy) return; if(mode==='hero') toCase(); else if(cur===CASES.length-1) goNextPage(); else swapTo(cur+1); };
L(hint).addEventListener('click',()=>{ if(mode==='case'&&!busy) goNextPage(); });
const prev=()=>{ if(busy) return; if(mode==='case'){ if(cur===0) toHero(); else swapTo(cur-1); } };
let lastW=0;
const hnext=()=>{ if(!busy&&mode==='case'&&cur<CASES.length-1) swapTo(cur+1); };
const hprev=()=>{ if(!busy&&mode==='case'&&cur>0) swapTo(cur-1); };
const paused=()=>document.body.classList.contains('page-open');
L(window).addEventListener('wheel',e=>{
  if(paused()) return;
  e.preventDefault();
  const t=performance.now();
  const hz=Math.abs(e.deltaX)>Math.abs(e.deltaY), d=hz?e.deltaX:e.deltaY;
  if(busy||Math.abs(d)<18||t-lastW<900) return;
  lastW=t; if(hz){ d>0?hnext():hprev(); } else { d>0?next():prev(); }
},{passive:false});
let tx=0,ty=0;
L(window).addEventListener('touchstart',e=>{ tx=e.touches[0].clientX; ty=e.touches[0].clientY; },{passive:true});
L(window).addEventListener('touchmove',e=>{ if(!paused()) e.preventDefault(); },{passive:false});
L(window).addEventListener('touchend',e=>{
  if(paused()) return;
  const t=e.changedTouches[0], dx=t.clientX-tx, dy=t.clientY-ty;
  if(Math.abs(dy)>=40&&Math.abs(dy)>=Math.abs(dx)){ dy<0?next():prev(); }
  else if(Math.abs(dx)>=40&&mode==='case'){ dx<0?hnext():hprev(); }
},{passive:true});
L(window).addEventListener('keydown',e=>{
  if(paused()) return;
  const k=e.key;
  if(k==='ArrowDown'||k==='PageDown'||k===' '){ e.preventDefault(); next(); }
  else if(k==='ArrowUp'||k==='PageUp'){ e.preventDefault(); prev(); }
  else if(k==='ArrowRight'){ if(mode==='case'){ e.preventDefault(); next(); } }
  else if(k==='ArrowLeft'){ if(mode==='case'){ e.preventDefault(); prev(); } }
});
const toCaseSoon=(n=0)=>{ if(busy&&n<40){ setTimeout(()=>toCaseSoon(n+1),120); return; } if(mode==='hero') toCase(); };
L($('#t4')).addEventListener('click',e=>{ e.preventDefault(); toCaseSoon(); });
L($('#t1')).addEventListener('click',()=>{ if(mode==='case') toHero(); });
L($('#logo')).addEventListener('click',()=>{ toHero(); });
[['#t3','academics'],['#t7','achievements'],['#t5','experience'],['#t6','contact']].forEach(([s,p])=>L($(s)).addEventListener('click',e=>{
  e.preventDefault();
  const r=e.currentTarget.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent('hal:nav',{detail:{page:p,x:r.left+r.width/2,y:r.top+r.height/2}}));
}));
L(prevBtn).addEventListener('click',prev);
L(nextBtn).addEventListener('click',()=>{ if(!busy&&mode==='case') swapTo((cur+1)%CASES.length); });
let dragX=0,dragged=false;
L(screenHit).addEventListener('pointerdown',e=>{ dragX=e.clientX; dragged=false; });
L(screenHit).addEventListener('pointerup',e=>{ const dx=e.clientX-dragX; if(e.pointerType!=='touch'&&Math.abs(dx)>50){ dragged=true; dx<0?hnext():hprev(); } });
const linkAt=e=>{ const sh=vids[cur]; if(!sh) return null; return [...sh.querySelectorAll('a[data-k]')].find(a=>{ const r=a.getBoundingClientRect(); return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom; })||null; };
let hovA=null;
L(screenHit).addEventListener('pointermove',e=>{ const a=mode==='case'?linkAt(e):null; if(a!==hovA){ if(hovA) hovA.classList.remove('hov'); if(a) a.classList.add('hov'); hovA=a; screenHit.style.cursor=a?'pointer':''; } });
L(screenHit).addEventListener('pointerleave',()=>{ if(hovA){ hovA.classList.remove('hov'); hovA=null; screenHit.style.cursor=''; } });
L(screenHit).addEventListener('click',e=>{ const a=mode==='case'&&!dragged?linkAt(e):null; if(a){ window.open(a.href,'_blank','noopener,noreferrer'); return; } if(dragged){ dragged=false; return; } if(!busy&&mode==='case') swapTo((cur+1)%CASES.length); });
L(badge.querySelector('.hit')).addEventListener('pointerenter',()=>{
  if(mode!=='hero'||busy||RM) return;
  badge.animate([{transform:'rotate(0deg)'},{transform:'rotate(-6deg)'},{transform:'rotate(4deg)'},{transform:'rotate(-2deg)'},{transform:'rotate(0deg)'}],{duration:1400,easing:'ease-out',composite:'add'});
});
L(window).addEventListener('resize',onResize);

/* ================= preload the whole transition-free state ================= */
measure();
fillCase(0);
place('hero');
document.body.classList.add('busy');
boot();
const homeFast=async()=>{ for(let i=0;i<60&&busy;i++) await new Promise(r=>setTimeout(r,60)); if(mode!=='case') return; FAST=true; try{ await toHero(); } finally{ FAST=false; } };
window.__hal={homeFast,toCase,toCaseSoon,toHero,swapTo,get mode(){return mode},get busy(){return busy}};

  return ()=>{
    dead=true; document.body.classList.remove('is-last');
    cleanups.forEach(f=>f());
    stopBob(); stopSway();
    host.getAnimations({subtree:true}).forEach(a=>a.cancel());
    vids.forEach(v=>{v.pause();});
    mbInner.remove(); lapw.style.opacity='';
    document.body.classList.remove('is-case','busy');
    delete root.dataset.in;
    preEls.forEach(e=>e.classList.add('pre'));
    delete window.__hal;
  };

}
