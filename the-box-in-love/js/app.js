/* The Box in Love · concept e-commerce · interfaccia */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>n.toFixed(2).replace('.',',')+' €',off=n=>Math.round(n*90)/100;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- dati reali (colori dal configuratore del sito) ---------- */
const C={shaped:[['Verde salvia','#858C72'],['Rosa nude','#BCA79B']],clip:[['Rosa','#E2B0A0'],['Tortora','#6F553E'],['Nero','#1C1C1E'],['Arancione','#C56835']],
eyewear:[['Arancio','#A43B21'],['Oro','#A48F76'],['Avorio','#C2B09D'],['Lavanda','#AD8CAC'],['Verde bosco','#202927'],['Cuoio','#823721'],['Ocra','#AB7329'],['Rosa cipria','#B28373'],['Nero','#1C1C1E']],
bag:[['Bianco avorio','#F1F0E9'],['Bordeaux intenso','#552C30'],['Verde bosco','#273A34'],['Grigio antracite','#56545A'],['Verde acqua','#A8C9C3'],['Rosa cipria','#D9BDB6'],['Blu profondo','#16365B'],['Sabbia','#B3A184'],['Cuoio','#A65B3B'],['Nero','#252321'],['Marrone','#5D392C']],
agenda:[['Verde salvia','#879785'],['Beige','#A18D7C']],
bookmark:[['Blu indaco','#343457'],['Lilla','#A995B1'],['Malva antico','#95666C'],['Blu polvere','#7C8DB0'],['Rosa cipria','#E4C5C1'],['Cuoio','#945332'],['Beige','#D9BD94'],['Nero','#242226'],['Verde acqua','#B1CBCB'],['Verde oliva','#778365'],['Cammello','#9A7450'],['Grigio fumo','#5B5656']],
cardSet:[['Borgogna','#862F45'],['Nero','#1B1B1C'],['Tortora','#C77C4D'],['Nude','#EDE5DF']],
travel:[['Panna','#C6A78C'],['Cuoio','#96613B'],['Verde','#A9B993'],['Nero','#1B1A1C'],['Bordeaux','#632A43']],
badge:[['Tortora sabbia','#A99A89'],['Nero','#171820'],['Grigio tortora','#89827F']]};
const FIN=[['oro','Oro','#c9a04a'],['argento','Argento','#c4c8cd'],['nero','Nero','#1b1a1c'],['secco','A secco','#8a8070']];
const P=[
{id:'portaocchiali-clip',n:'Box portaocchiali · clip',p:37,e:'eyewear',img:'clip',img2:'clip-2',c:'clip',s:'16×7 cm. Incisione sopra il bottone.',d:'Portaocchiali con clip, personalizzato sopra il bottone con le tue iniziali.',r:{T:2,S:1},h:'2 caratteri: due lettere, oppure una lettera e un segno.'},
{id:'portaocchiali-astuccio',n:'Box portaocchiali · astuccio',p:27,e:'eyewear',img:'astuccio',img2:'eyewear-box',c:'eyewear',s:'8×16 cm.',d:'Portaocchiali a busta da personalizzare con un nome o le iniziali.',r:{T:10,S:3},h:'Fino a 10 caratteri, di cui al massimo 3 segni o spazi.'},
{id:'portachiavi-tondo',n:'Sacchettino portachiavi rotondo',p:17,e:'everyday',img:'portachiavi-tondo',img2:'tondo-blank',c:'shaped',s:'Disco Ø 5,5 cm, gancio 6×3 cm.',d:'Portachiavi tondo da personalizzare con un nome corto o le iniziali.',r:{L:6,S:2},h:'Fino a 6 lettere e 2 segni o spazi.',k3:'round'},
{id:'portachiavi-bottiglia',n:'Box portachiavi bottiglia',p:23,e:'everyday',img:'portachiavi-bottiglia',img2:'portachiavi-bottiglia-2',c:'shaped',s:'10×3,5 cm, gancio 6×3 cm.',d:'Portachiavi a forma di bottiglia con gancio, da personalizzare con un nome corto o le iniziali.',r:{alt:'bottle'},h:'6 lettere senza segni, oppure 5 lettere e 2 segni o spazi.',k3:'bottle'},
{id:'tag-valigia',n:'Box mini tag valigia',p:23,e:'lovely',img:'bagtag-verde',img2:'bagtag-acqua',c:'bag',s:'7×4 cm, laccio 17 cm.',d:'Mini tag con laccio, personalizzato con le iniziali per riconoscere a colpo d\'occhio la tua borsa o il tuo bagaglio.',r:{alt:'tag'},h:'3 lettere senza segni, oppure 2 lettere e 2 segni o spazi.'},
{id:'quaderno',n:'Box quaderno portadocumenti con penna',p:47,e:'paper',img:'quaderno',img2:'quaderno-2',c:'agenda',s:'14×19 cm.',d:'Quaderno portadocumenti con penna, con la copertina personalizzata con il tuo nome o le iniziali.',r:{L:12,S:2},h:'Fino a 12 lettere e 2 segni o spazi.'},
{id:'segnalibro',n:'Box segnalibro personalizzato',p:14,e:'paper',img:'segnalibro',img2:'segnalibro-2',c:'bookmark',s:'3×4 cm.',d:'Segnalibro compatto da personalizzare con le iniziali, in dodici colori.',r:{L:4,S:2},h:'Fino a 4 lettere e 2 segni o spazi.'},
{id:'set-portacarte',n:'Box portacarte e portachiavi',p:43,e:'set',img:'set-portacarte',img2:'set-portacarte-2',c:'cardSet',s:'Portacarte 10,5×7 cm, portachiavi 8×1,5 cm, gancio 3 cm.',d:'Box regalo con portacarte e portachiavi: la stessa personalizzazione su entrambi.',r:{L:6,S:2},h:'Fino a 6 lettere e 2 segni o spazi, uguali sui due oggetti.'},
{id:'set-viaggio',n:'Box portapassaporto e tag viaggio',p:57,e:'set',img:'set-viaggio',img2:'set-viaggio-2',c:'travel',s:'Portapassaporto 10×14,5 cm, tag 7×12 cm, fibbia 8 cm.',d:'Travel box con portapassaporto e tag valigia, con le stesse iniziali su entrambi.',r:{L:7,S:2},h:'Fino a 7 lettere e 2 segni o spazi, uguali sui due oggetti.'},
{id:'portabadge',n:'Box portabadge e portatessere',p:33,e:'work',img:'portabadge',img2:'work',c:'badge',s:'12×8 cm, laccetto 48 cm.',d:'Portabadge con laccetto da portare ogni giorno, personalizzato con il tuo nome o le iniziali.',r:{L:9,S:2},h:'Fino a 9 lettere e 2 segni o spazi.'}];
const E=[['set','The Set Edit','ed-set','Set abbinati: portapassaporto e tag da viaggio, portacarte e portachiavi.'],['work','The Work Edit','ed-work','Portabadge e portatessere da portare ogni giorno con te.'],['lovely','The Lovely Edit','ed-lovely','Un bag tag personalizzato per rendere tua ogni borsa.'],['everyday','The Everyday Edit','ed-everyday','Portachiavi rotondi e a bottiglia, da personalizzare.'],['eyewear','The Eyewear Edit','ed-eyewear','Portaocchiali ad astuccio e a clip.'],['paper','The Paper Edit','ed-paper','Quaderni portadocumenti con penna e segnalibri per le tue pagine.']];
const byId=id=>P.find(p=>p.id===id),edit=k=>E.find(e=>e[0]===k),fromPrice=k=>Math.min(...P.filter(p=>p.e===k).map(p=>off(p.p)));
const clean=s=>s.toUpperCase().replace(/[^A-ZÀ-Ý .&'\-]/g,'');
const cntL=s=>{const L=(s.match(/[A-ZÀ-Ý]/g)||[]).length;return{L,S:s.length-L}};
function ok(r,s){const{L,S}=cntL(s);if(r.alt==='bottle')return(L<=6&&!S)||(L<=5&&S<=2);if(r.alt==='tag')return(L<=3&&!S)||(L<=2&&S<=2);if(r.T)return s.length<=r.T&&S<=r.S;return L<=r.L&&S<=r.S}
const maxLen=r=>r.T||(r.alt==='bottle'?7:r.alt==='tag'?4:r.L+r.S);
function guard(inp,r,prev,hint,h){const v=clean(inp.value);if(!ok(r,v)){inp.value=prev;inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');hint.textContent='Limite raggiunto: '+h.charAt(0).toLowerCase()+h.slice(1);hint.classList.add('err');return null}inp.value=v;hint.textContent=h;hint.classList.remove('err');return v}
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2800)};
const heart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';

/* ---------- motion e scroll ---------- */
const G=!!(window.gsap&&window.ScrollTrigger)&&!RM;
if(G)document.documentElement.classList.add('motion');
let lenis=null;
if(G){gsap.registerPlugin(ScrollTrigger);if(window.Lenis){lenis=new Lenis({duration:1.05,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}}
const scrollStop=v=>{if(lenis)v?lenis.stop():lenis.start();document.body.classList.toggle('lock',v)};

/* ---------- suono (spento di default) ---------- */
const SND={on:false,ctx:null,buf:{},amb:null,g:null,loading:null};window.SND=SND;
async function sndLoad(){if(SND.loading)return SND.loading;SND.ctx=new (window.AudioContext||window.webkitAudioContext)();SND.g=SND.ctx.createGain();SND.g.gain.value=0;SND.g.connect(SND.ctx.destination);
 SND.loading=Promise.all(['amb','stamp','add','whoosh'].map(async n=>{try{const r=await fetch('audio/'+n+'.mp3');SND.buf[n]=await SND.ctx.decodeAudioData(await r.arrayBuffer())}catch(e){}}));return SND.loading}
function play(n,v=.6){if(!SND.on||!SND.buf[n])return;const s=SND.ctx.createBufferSource(),g=SND.ctx.createGain();g.gain.value=v;s.buffer=SND.buf[n];s.connect(g).connect(SND.ctx.destination);s.start()}
async function sndToggle(){const b=$('#snd');SND.on=!SND.on;b.setAttribute('aria-pressed',SND.on);b.setAttribute('aria-label',SND.on?'Disattiva il suono':'Attiva il suono');
 if(SND.on){await sndLoad();if(SND.ctx.state==='suspended')await SND.ctx.resume();if(!SND.amb&&SND.buf.amb){const s=SND.ctx.createBufferSource();s.buffer=SND.buf.amb;s.loop=true;s.loopStart=.06;s.loopEnd=SND.buf.amb.duration-.06;s.connect(SND.g);s.start();SND.amb=s}
  const t=SND.ctx.currentTime;SND.g.gain.cancelScheduledValues(t);SND.g.gain.setValueAtTime(SND.g.gain.value,t);SND.g.gain.linearRampToValueAtTime(.38,t+2)}
 else if(SND.ctx){const t=SND.ctx.currentTime;SND.g.gain.cancelScheduledValues(t);SND.g.gain.setValueAtTime(SND.g.gain.value,t);SND.g.gain.linearRampToValueAtTime(0,t+.8)}}
$('#snd').onclick=()=>{sndToggle();try{localStorage.setItem('tbsnd',SND.on?'on':'off')}catch(e){}};
/* suono automatico: parte all'apertura; se il browser lo blocca, parte al primo tocco, clic o tasto */
(function(){let off=false;try{off=localStorage.getItem('tbsnd')==='off'}catch(e){}
 if(off||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 sndToggle();
 const ev=['pointerdown','keydown','touchend','click'];
 const kick=e=>{if(e&&e.target&&e.target.closest&&e.target.closest('#snd'))return;
  if(SND.on&&SND.ctx&&SND.ctx.state!=='running')SND.ctx.resume().catch(()=>{});
  if(!SND.ctx||SND.ctx.state==='running'||!SND.on)ev.forEach(n=>removeEventListener(n,kick,true))};
 ev.forEach(n=>addEventListener(n,kick,true));
 const iv=setInterval(()=>{if(SND.ctx&&SND.ctx.state==='running'){clearInterval(iv);ev.forEach(n=>removeEventListener(n,kick,true))}},1000);
})();
document.addEventListener('visibilitychange',()=>{if(SND.ctx&&SND.on)document.hidden?SND.ctx.suspend():SND.ctx.resume()});

/* ---------- transizione di pagina (sipario con la mosca) ---------- */
let busy=false;
function curtain(mid){if(RM||busy){mid();return Promise.resolve()}busy=true;play('whoosh',.5);const pt=$('#pt');
 return new Promise(res=>{pt.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:560,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=()=>{pt.classList.add('mid');mid();
  setTimeout(()=>{pt.classList.remove('mid');pt.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:680,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).onfinish=()=>{busy=false;res()}},260)}})}
function jump(sel,{smooth}={}){const t=$(sel);if(!t)return;const y=t.getBoundingClientRect().top+scrollY-60;
 if(smooth||Math.abs(y-scrollY)<innerHeight*1.3){lenis?lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:RM?'auto':'smooth'});return}
 curtain(()=>{lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y);if(G)ScrollTrigger.update()})}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(!a)return;e.preventDefault();closeMenu();const h=a.getAttribute('href');if(h==='#atelier'){openA();return}jump(h==='#top'?'#film':h)});

/* ---------- header e menu shop ---------- */
const hdr=$('#hdr');const setPh=()=>document.documentElement.style.setProperty('--ph',$('.promo').offsetHeight+'px');setPh();addEventListener('resize',setPh);
$('#megain').innerHTML=E.map(([k,n,img])=>`<a href="#shop" data-k="${k}"><span class="im"><img src="img/${img}.webp" alt=""></span>${n}<small>da ${eur(fromPrice(k))}</small></a>`).join('')+'<div class="mlinks"><a href="#shop" data-go>Tutti gli oggetti</a><a href="#atelier" data-go>Atelier 3D</a><a href="#box" data-go>La box</a><a href="#storia" data-go>Storia</a></div>';
function closeMenu(){hdr.classList.remove('menu');['#shopbtn','#mbtn'].forEach(s=>$(s).setAttribute('aria-expanded','false'))}
const tgMenu=b=>{const on=!hdr.classList.contains('menu');hdr.classList.toggle('menu',on);b.setAttribute('aria-expanded',on)};$('#shopbtn').onclick=e=>tgMenu(e.currentTarget);$('#mbtn').onclick=e=>tgMenu(e.currentTarget);
$('#megain').addEventListener('click',e=>{const a=e.target.closest('a[data-k]');if(!a)return;e.preventDefault();closeMenu();setFilter(a.dataset.k);jump('#shop')});
hdr.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')closeMenu()});
let ly=0;addEventListener('scroll',()=>{const y=scrollY,th=$('#edits').getBoundingClientRect().top+y-80;hdr.classList.toggle('stuck',y>$('.promo').offsetHeight);hdr.classList.toggle('solid',y>th);hdr.classList.toggle('up',y>ly+2&&y>th&&!hdr.classList.contains('menu'));if(y<ly-2)hdr.classList.remove('up');ly=y},{passive:true});

/* ---------- storia 3D: capitoli sincronizzati con la scena ---------- */
$$('.split .ln').forEach(el=>{el.innerHTML=el.textContent.split(' ').map(w=>`<span class="wd">${w.split('').map(c=>`<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ')});
const CH=[[-1,0,.12,.17],[.19,.25,.41,.46],[.49,.55,.72,.77],[.8,.87,1.1,1.2]];
const chaps=$$('.chap'),ticks=$$('#ticks b');
function chapters(p){chaps.forEach((el,i)=>{const[a,b,c,d]=CH[i];const vin=i===0?1:clamp((p-a)/(b-a)),vout=1-clamp((p-c)/(d-c)),v=Math.min(vin,vout);
  el.style.opacity=v;el.style.visibility=v<.01?'hidden':'visible';el.querySelector('.in').style.transform=`translateY(${(1-vin)*30-(1-vout)*30}px)`;
  if(i>0)el.querySelectorAll('.ch').forEach((c,j,arr)=>{const k=clamp(vin*1.5-j/arr.length*.5);c.style.transform=`translateY(${(1-ease(k))*105}%)`})});
 ticks.forEach((t,i)=>{const[a,b,c,d]=CH[i];t.style.transform=`scaleX(${clamp((p-Math.max(0,a))/(Math.min(1,d)-Math.max(0,a)))})`});
 $('#scrollhint').style.opacity=1-clamp(p/.08)}
const co={size:$('#co-size'),hook:$('#co-hook'),text:$('#co-text')};
function callouts(p,pts){const v=Math.min(clamp((p-.62)/.05),1-clamp((p-.76)/.04)),W=innerWidth,H=$('#story').clientHeight;
 for(const k in co){const el=co[k],pt=pts&&pts[k];if(!pt){el.style.opacity=0;continue}el.style.opacity=v;el.style.transform=`translate(${pt.x*W+6}px,${pt.y*H-8}px)`}}
let HERO=null,CFG=null;
$('#skip').onclick=()=>jump('#shop');

/* ---------- collezioni: galleria orizzontale trascinabile ---------- */
const hx=$('#hx');
hx.innerHTML=E.map(([k,n,img,d])=>`<a class="edit" href="#shop" data-k="${k}" draggable="false"><div class="im"><img src="img/${img}.webp" alt="${esc(n)}" draggable="false" loading="lazy"></div><div class="cap"><h3>${n}</h3><span class="from">da ${eur(fromPrice(k))}</span></div><p>${d}</p></a>`).join('');
let dx=0,sl=0,down=false,moved=false;
hx.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;dx=e.clientX;sl=hx.scrollLeft});
addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-dx;if(Math.abs(d)>6){moved=true;hx.classList.add('drag')}if(moved)hx.scrollLeft=sl-d});
addEventListener('pointerup',()=>{if(!down)return;down=false;setTimeout(()=>hx.classList.remove('drag'),20)});
hx.addEventListener('click',e=>{const a=e.target.closest('.edit');if(!a)return;e.preventDefault();if(moved)return;setFilter(a.dataset.k);jump('#shop')});
const step=()=>hx.querySelector('.edit').offsetWidth+18;
$('#hxn').onclick=()=>hx.scrollBy({left:step(),behavior:'smooth'});$('#hxp').onclick=()=>hx.scrollBy({left:-step(),behavior:'smooth'});
function hxFx(){const max=hx.scrollWidth-hx.clientWidth,r=max>0?hx.scrollLeft/max:0;$('#hxbar').style.left=r*80+'%';
 if(!RM){const cx=innerWidth/2;hx.querySelectorAll('.edit').forEach(c=>{const b=c.getBoundingClientRect(),o=(b.left+b.width/2-cx)/innerWidth;c.querySelector('img').style.transform=`translateX(${-o*8}%)`})}}
hx.addEventListener('scroll',()=>requestAnimationFrame(hxFx),{passive:true});hxFx();

/* ---------- atelier 3D ---------- */
const K={kind:'round',col:0,fin:'oro',txt:'M.B.'};const KP={round:byId('portachiavi-tondo'),bottle:byId('portachiavi-bottiglia')};
function kRender(){const p=KP[K.kind];$('#cprice').innerHTML=`<b>${eur(off(p.p))}</b><s>${eur(p.p)}</s>`;$('#ccol').textContent=C.shaped[K.col][0];$('#cfin').textContent=FIN.find(f=>f[0]===K.fin)[1];$('#ccount').textContent=K.txt.length+'/'+maxLen(p.r);if(!$('#chint').classList.contains('err'))$('#chint').textContent=p.h}
$('#ccols').innerHTML=C.shaped.map((c,i)=>`<button class="chip" data-i="${i}" aria-pressed="${!i}"><i style="background:${c[1]}"></i>${c[0]}</button>`).join('');
$('#cfins').innerHTML=FIN.map(f=>`<button class="chip" data-f="${f[0]}" aria-pressed="${f[0]==='oro'}"><i style="background:${f[2]}"></i>${f[1]}</button>`).join('');
$('#ccols').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;K.col=+b.dataset.i;$$('#ccols .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));kRender();CFG&&CFG.set({color:C.shaped[K.col][1]})};
$('#cfins').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;K.fin=b.dataset.f;$$('#cfins .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));kRender();CFG&&CFG.set({finish:K.fin})};
function setKind(k){K.kind=k;$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));if(!ok(KP[k].r,K.txt)){let t=K.txt;while(t&&!ok(KP[k].r,t))t=t.slice(0,-1);K.txt=t;$('#cin').value=t}kRender();CFG&&CFG.set({kind:k,text:K.txt,color:C.shaped[K.col][1],finish:K.fin})}
$$('.seg button').forEach(b=>b.onclick=()=>setKind(b.dataset.k));
let ct;$('#cin').addEventListener('input',e=>{const v=guard(e.target,KP[K.kind].r,K.txt,$('#chint'),KP[K.kind].h);if(v===null)return;K.txt=v;kRender();CFG&&CFG.set({text:v});clearTimeout(ct);ct=setTimeout(()=>CFG&&CFG.stamp(),750)});
$('#zi').onclick=()=>CFG&&CFG.zoom(-4);$('#zo').onclick=()=>CFG&&CFG.zoom(4);$('#zf').onclick=()=>CFG&&CFG.front();
$('#cadd').onclick=e=>{if(!K.txt){$('#cin').focus();return}add({id:KP[K.kind].id,col:C.shaped[K.col][0],fin:K.fin,txt:K.txt},$('#cfgv'),e.currentTarget)};
kRender();
const atl=$('#atelier');let aFocus=null;
function showA(){atl.classList.add('on');atl.classList.remove('in');atl.scrollTop=0;document.documentElement.classList.add('atl-on');scrollStop(true);if(location.hash!=='#atelier')history.replaceState(null,'','#atelier');requestAnimationFrame(()=>{dispatchEvent(new Event('tbresize'));atl.classList.add('in')})}
function openA(k){aFocus=document.activeElement;closeSheets();closeMenu&&closeMenu();const go=()=>{if(k)setKind(k);showA()};
 if(atl.classList.contains('on')){if(k)setKind(k);return}
 if(pdp.classList.contains('on'))closeP(go);else curtain(go).then(()=>$('#aclose').focus({preventScroll:true}))}
function closeA(){if(!atl.classList.contains('on'))return;curtain(()=>{atl.classList.remove('on','in');document.documentElement.classList.remove('atl-on');scrollStop(false);history.replaceState(null,'',location.pathname+location.search)}).then(()=>{aFocus&&aFocus.focus?.({preventScroll:true})})}
$('#aclose').onclick=closeA;$('#abox').onclick=()=>{lastFocus=$('#abox');sheet('cart',true)};

/* ---------- shop: ricerca, filtri, ordinamento, preferiti ---------- */
let F='all',SORT='rec',QQ='';let FAV=store.get('tbil5fav',[]);
$('#filters').innerHTML=[['all','Tutti'],...E.map(e=>[e[0],e[1].replace('The ','').replace(' Edit','')])].map(([k,n])=>`<button class="chip" data-k="${k}" aria-pressed="${k==='all'}">${n}</button>`).join('');
$('#filters').onclick=e=>{const b=e.target.closest('.chip');if(b)setFilter(b.dataset.k)};
$('#sort').onchange=e=>{SORT=e.target.value;grid()};
$('#q').addEventListener('input',e=>{QQ=e.target.value.trim().toLowerCase();grid()});
function setFilter(k){F=k;$$('#filters .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));grid()}
const card=(p,{mini}={})=>{const cs=C[p.c],fv=FAV.includes(p.id);return`<article class="card" data-id="${p.id}"><div class="im" data-p="${p.id}" tabindex="0" aria-label="${esc(p.n)}"><img class="a" src="img/${p.img}.webp" alt="${esc(p.n)}" loading="lazy"><img class="b" src="img/${p.img2}.webp" alt="" loading="lazy"><div class="qa"><button data-p="${p.id}" style="${p.k3?'':'grid-column:1/-1'}">Personalizza</button>${p.k3?`<button data-3d="${p.k3}">In 3D</button>`:''}</div></div>${mini?'':`<button class="fav" data-fav="${p.id}" aria-pressed="${fv}" aria-label="${fv?'Togli dai':'Aggiungi ai'} preferiti">${heart}</button>`}<div class="row"><h3>${esc(p.n)}</h3><span class="price"><b>${eur(off(p.p))}</b><s>${eur(p.p)}</s></span></div><div class="sub"><span class="sw">${cs.slice(0,5).map(c=>`<i style="background:${c[1]}"></i>`).join('')}</span><span>${cs.length} ${cs.length>1?'colori':'colore'}</span></div></article>`};
function grid(){let r=P.filter(p=>(F==='all'||p.e===F)&&(!QQ||(p.n+' '+edit(p.e)[1]).toLowerCase().includes(QQ)));
 if(SORT==='pa')r=[...r].sort((a,b)=>a.p-b.p);if(SORT==='pd')r=[...r].sort((a,b)=>b.p-a.p);
 $('#count').textContent=r.length+(r.length===1?' oggetto':' oggetti');
 $('#grid').innerHTML=r.length?r.map(p=>card(p)).join(''):'<p class="empty">Nessun oggetto trovato. Prova con un\'altra parola o togli il filtro.</p>';
 if(!RM)$$('#grid .card').forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*45,easing:'cubic-bezier(.2,.7,.1,1)',fill:'backwards'}));
 if(G)ScrollTrigger.refresh()}
function favUI(){$('#favn').textContent=FAV.length;$('#favn').classList.toggle('on',FAV.length>0);
 $('#favitems').innerHTML=FAV.length?FAV.map(id=>{const p=byId(id);return`<div class="it"><img src="img/${p.img}.webp" alt=""><div><b>${esc(p.n)}</b><small>${eur(off(p.p))}</small></div><button class="mini" data-p="${p.id}">Apri</button></div>`}).join(''):'<p>Tocca il cuore su un oggetto per ritrovarlo qui.</p>'}
function toggleFav(id,btn){const on=!FAV.includes(id);FAV=on?[...FAV,id]:FAV.filter(x=>x!==id);store.set('tbil5fav',FAV);favUI();
 $$(`[data-fav="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Togli dai':'Aggiungi ai')+' preferiti')});if(Q&&Q.id===id)$('#pfav').setAttribute('aria-pressed',on);
 if(on&&btn&&!RM){btn.classList.remove('burst');void btn.offsetWidth;btn.classList.add('burst');const f=$('#favbtn');f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop')}
 toast(on?'Aggiunto ai preferiti':'Tolto dai preferiti')}
grid();favUI();

/* ---------- pagina prodotto ---------- */
let Q=null,lastFocus=null;const pdp=$('#pdp');
function setMain(src){const im=$('#pimg');if(RM){im.src=src;return}im.animate([{opacity:1},{opacity:0}],{duration:200}).onfinish=()=>{im.src=src;im.animate([{opacity:0},{opacity:1}],{duration:400})}}
function fillP(id){const p=byId(id);Q={id,col:0,fin:'oro',txt:''};
 $('#pimg').src=`img/${p.img}.webp`;$('#pimg').alt=p.n;
 $('#pthumbs').innerHTML=[p.img,p.img2].map((s,i)=>`<button data-src="img/${s}.webp" aria-pressed="${!i}" aria-label="Foto ${i+1}"><img src="img/${s}.webp" alt=""></button>`).join('');
 $('#pn').textContent=p.n;$('#pedit').textContent=edit(p.e)[1];$('#pp').textContent=eur(off(p.p));$('#po').textContent=eur(p.p);$('#pdesc').textContent=p.d;$('#psz').textContent=p.s;
 $('#pcols').innerHTML=C[p.c].map((c,i)=>`<button class="dot" style="background:${c[1]}" data-i="${i}" aria-label="${c[0]}" title="${c[0]}" aria-pressed="${!i}"></button>`).join('');
 $('#pfins').innerHTML=FIN.map(f=>`<button class="chip" data-f="${f[0]}" aria-pressed="${f[0]==='oro'}"><i style="background:${f[2]}"></i>${f[1]}</button>`).join('');
 $('#pin').value='';$('#phint').textContent=p.h;$('#phint').classList.remove('err');
 $('#p3d').innerHTML=p.k3?`<button class="btn line wide" data-3d="${p.k3}"><span>Guardalo in 3D e ruotalo</span><span class="ar">→</span></button>`:'';
 $('#pfav').setAttribute('aria-pressed',FAV.includes(id));
 $('#palso').innerHTML=P.filter(x=>x.id!==id&&x.e===p.e).concat(P.filter(x=>x.id!==id&&x.e!==p.e&&x.p<30)).slice(0,2).map(x=>card(x,{mini:1})).join('');
 pRender(false);$('.pdp .side').scrollTop=0}
function openP(id){if(!byId(id))return;lastFocus=document.activeElement;closeSheets();
 curtain(()=>{fillP(id);pdp.classList.add('on');pdp.classList.remove('in');scrollStop(true);if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);requestAnimationFrame(()=>pdp.classList.add('in'))}).then(()=>$('#pclose').focus({preventScroll:true}))}
function swapP(id){fillP(id);pdp.classList.remove('in');requestAnimationFrame(()=>requestAnimationFrame(()=>pdp.classList.add('in')));history.replaceState(null,'','#'+id)}
function closeP(after){if(!pdp.classList.contains('on')){after&&after();return}curtain(()=>{pdp.classList.remove('on','in');scrollStop(false);history.replaceState(null,'',location.pathname+location.search);after&&after()}).then(()=>{if(lastFocus&&!after)lastFocus.focus?.({preventScroll:true})})}
function pRender(go){const p=byId(Q.id),c=C[p.c][Q.col],t=Q.txt||'A.G.',e=$('#peng'),pl=$('#ppl');
 const n=parseInt(c[1].slice(1),16),lum=(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;pl.classList.toggle('lt',lum>.62);pl.style.setProperty('--plc',lum>.62?'rgba(56,40,33,.6)':'rgba(255,255,255,.75)');
 pl.style.background=`linear-gradient(135deg,${c[1]},color-mix(in srgb,${c[1]} 68%,#000))`;e.className='eng '+Q.fin;e.textContent=t;e.style.opacity=Q.txt?1:.45;e.style.fontSize=Math.min(30,280/(t.length*.62))+'px';e.style.color=Q.fin==='secco'?`color-mix(in srgb,${c[1]} 58%,#000)`:'';
 $('#pcn').textContent=c[0];$('#pfn').textContent=FIN.find(f=>f[0]===Q.fin)[1];$('#pcount').textContent=Q.txt.length+'/'+maxLen(p.r);
 $('#psum').innerHTML=`<b>${eur(off(p.p))}</b>${esc(c[0])} · ${esc(FIN.find(f=>f[0]===Q.fin)[1])}${Q.txt?' · «'+esc(Q.txt)+'»':''}`;
 if(go&&!RM){play('stamp',.5);e.animate([{opacity:0,transform:'scale(1.12)',filter:'blur(3px)'},{opacity:Q.txt?1:.45,transform:'none',filter:'none'}],{duration:600,easing:'cubic-bezier(.2,.7,.1,1)'});e.animate([{backgroundPosition:'100% 0'},{backgroundPosition:'0% 0'}],{duration:1300,easing:'cubic-bezier(.2,.7,.1,1)'})}}
$('#pcols').onclick=e=>{const b=e.target.closest('.dot');if(!b)return;Q.col=+b.dataset.i;$$('#pcols .dot').forEach(x=>x.setAttribute('aria-pressed',x===b));pRender(false)};
$('#pfins').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;Q.fin=b.dataset.f;$$('#pfins .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));pRender(true)};
let pt;$('#pin').addEventListener('input',e=>{const p=byId(Q.id),v=guard(e.target,p.r,Q.txt,$('#phint'),p.h);if(v===null)return;Q.txt=v;pRender(false);clearTimeout(pt);pt=setTimeout(()=>pRender(true),650)});
$('#pthumbs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#pthumbs button').forEach(x=>x.setAttribute('aria-pressed',x===b));setMain(b.dataset.src)};
const pm=$('#pmain');if(FINE){pm.addEventListener('pointerenter',()=>pm.classList.add('zoom'));pm.addEventListener('pointerleave',()=>pm.classList.remove('zoom'));pm.addEventListener('pointermove',e=>{const r=pm.getBoundingClientRect();$('#pimg').style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`})}
$('#padd').onclick=e=>{if(!Q.txt){const i=$('#pin');i.classList.remove('shake');void i.offsetWidth;i.classList.add('shake');$('#phint').textContent='Scrivi il nome o le iniziali da incidere.';$('#phint').classList.add('err');i.focus();return}
 const p=byId(Q.id);add({id:Q.id,col:C[p.c][Q.col][0],fin:Q.fin,txt:Q.txt},$('#pimg'),e.currentTarget)};
$('#pfav').onclick=e=>toggleFav(Q.id,e.currentTarget);
$('#pclose').onclick=()=>closeP();$('#pback').onclick=e=>{e.preventDefault();closeP(()=>{lenis?lenis.scrollTo('#shop',{immediate:true,offset:-60}):$('#shop').scrollIntoView()})};
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-fav]');if(f){e.preventDefault();e.stopPropagation();toggleFav(f.dataset.fav,f);return}
 const d=e.target.closest('[data-3d]');if(d){e.preventDefault();openA(d.dataset['3d']);return}
 const c=e.target.closest('[data-p]');if(!c)return;e.preventDefault();if(pdp.classList.contains('on')&&c.closest('#pdp')){swapP(c.dataset.p);return}openP(c.dataset.p)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($$('.sheet.on').length)closeSheets();else if(atl.classList.contains('on'))closeA();else closeP();closeMenu()}if(e.key==='Enter'&&e.target.matches&&e.target.matches('.card .im'))openP(e.target.dataset.p)});
addEventListener('hashchange',()=>{if(location.hash==='#atelier'){openA();return}const id=location.hash.slice(1);if(byId(id)&&!pdp.classList.contains('on'))openP(id)});

/* ---------- la tua box e preferiti ---------- */
let B=store.get('tbil5',[]);
const sub=()=>B.reduce((a,i)=>a+off(byId(i.id).p),0);
function sheet(id,on){$('#'+id).classList.toggle('on',on);const any=$$('.sheet.on').length>0;$('#ov').classList.toggle('on',any);if(!pdp.classList.contains('on')&&!$('#atelier').classList.contains('on'))scrollStop(any);if(on)setTimeout(()=>$('#'+id+' .x').focus({preventScroll:true}),400)}
function closeSheets(){$$('.sheet.on').forEach(s=>s.classList.remove('on'));$('#ov').classList.remove('on');if(!pdp.classList.contains('on')&&!$('#atelier').classList.contains('on'))scrollStop(false)}
function cart(){store.set('tbil5',B);$('#cnt').textContent=B.length;$('#acnt').textContent=B.length;const s=sub(),left=95-s,ship=!B.length||s>=95?0:7,x=byId('segnalibro');
 const xs=!B.some(i=>i.id==='segnalibro')&&B.length?`<div class="xs"><img src="img/segnalibro.webp" alt=""><div><b style="color:var(--ink);font-weight:500;font-size:13.5px">Completa con un segnalibro</b><small style="display:block;font-size:12.5px">${eur(off(x.p))} · 12 colori</small></div><button class="mini" data-p="segnalibro">Scopri</button></div>`:'';
 $('#items').innerHTML=(B.length?B.map((i,k)=>{const p=byId(i.id);return`<div class="it"><img src="img/${p.img}.webp" alt=""><div><b>${esc(p.n)}</b><small>${esc(i.col)} · ${esc(FIN.find(f=>f[0]===i.fin)[1])} · «${esc(i.txt)}»</small><small>${eur(off(p.p))}</small></div><button class="x" data-k="${k}" aria-label="Rimuovi">×</button></div>`}).join(''):'<p>La tua box è ancora vuota. Inizia da un oggetto e rendilo tuo.</p>')+xs;
 $('#cfoot').innerHTML=`<div style="font-size:12.5px">${B.length?(left>0?`Ti mancano <b style="color:var(--ink)">${eur(left)}</b> per la spedizione gratuita`:'Spedizione gratuita sbloccata'):'Spedizione gratuita da 95 €'}<div class="bar"><i style="width:${Math.min(100,s/95*100)}%"></i></div></div><div class="tot"><span>Subtotale</span><span>${eur(s)}</span></div><div class="tot" style="font-weight:400;font-size:13.5px"><span>Spedizione Standard Italia</span><span>${B.length?(ship?eur(ship):'Gratuita'):'—'}</span></div><button class="btn wide" id="chk"><span>Vai al checkout</span></button>`;
 $('#chk').onclick=()=>toast(B.length?'Nel sito online qui parte il checkout Shopify.':'Aggiungi prima un oggetto alla box.')}
$('#items').addEventListener('click',e=>{const b=e.target.closest('.x[data-k]');if(b){B.splice(+b.dataset.k,1);cart()}});
$('#boxbtn').onclick=()=>{lastFocus=$('#boxbtn');sheet('cart',true)};$('#favbtn').onclick=()=>{lastFocus=$('#favbtn');sheet('favs',true)};
$('#ov').onclick=closeSheets;$$('.sheet [data-close]').forEach(b=>b.onclick=closeSheets);
function add(item,fromEl,btn){B.push(item);cart();const p=byId(item.id);toast(`${p.n} · «${item.txt}» è nella tua box`);play('add',.55);
 if(btn&&!RM){btn.classList.remove('done');void btn.offsetWidth;btn.classList.add('done')}
 const bb=$('#atelier').classList.contains('on')?$('#abox'):$('#boxbtn');hdr.classList.remove('up');if(!RM&&fromEl){const a=fromEl.getBoundingClientRect(),b=bb.getBoundingClientRect(),f=document.createElement('img');f.src=`img/${p.img}.webp`;f.className='flyimg';const w=Math.min(a.width,220),h=w*1.25;Object.assign(f.style,{left:a.left+a.width/2-w/2+'px',top:a.top+a.height/2-h/2+'px',width:w+'px',height:h+'px'});document.body.append(f);
  f.animate([{transform:'none',opacity:1},{transform:`translate(${b.left+b.width/2-(a.left+a.width/2)}px,${b.top+b.height/2-(a.top+a.height/2)}px) scale(.06)`,opacity:.4}],{duration:900,easing:'cubic-bezier(.7,0,.2,1)'}).onfinish=()=>{f.remove();bb.classList.remove('bump');void bb.offsetWidth;bb.classList.add('bump')}}}
cart();

/* ---------- rivelazioni ---------- */
$('#big').innerHTML=$('#big').textContent.split(' ').map(w=>`<span class="w">${esc(w)}</span>`).join(' ');
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
$$('.rv').forEach(el=>io.observe(el));
const io2=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target._ri.classList.add('in');io2.unobserve(x.target)}}),{threshold:.12});
$$('.ri').forEach(el=>{const w=el.parentElement;w._ri=el;io2.observe(w)});

/* conto alla rovescia (fine sconto assunta il 4/12 alle 23:59) */
const cd=()=>{const ms=new Date('2026-12-04T23:59:59+01:00')-new Date();$('#cd').textContent=ms>0?`termina tra ${Math.floor(ms/864e5)}g ${Math.floor(ms/36e5)%24}h`:'offerta conclusa'};cd();setInterval(cd,6e4);

/* ---------- avvio: caricamento reale delle scene 3D ---------- */
const hasGL=(()=>{try{const c=document.createElement('canvas');return!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}})();
let pv=0,ready=false;const pre=$('#pre');
(function prog(){if(!pre.isConnected)return;pv=ready?Math.min(100,pv+6):Math.min(88,pv+(88-pv)*.04);pre.style.setProperty('--pv',pv+'%');$('#prenum').textContent=Math.round(pv);if(ready&&pv>=100){finish();return}requestAnimationFrame(prog)})();
setTimeout(()=>{if(pre.isConnected){ready=true}},12000);
function finish(){pre.classList.add('out');scrollStop(false);setTimeout(()=>pre.remove(),1000);intro()}
function no3d(){document.documentElement.classList.add('no3d');ready=true}
async function boot(){
 if(!hasGL||!window.TB3){no3d();return}
 try{
  HERO=await window.TB3.initHero($('#heroCanvas'),{onFrame:(p,pts)=>{chapters(p);callouts(p,pts)},onStamp:()=>play('stamp',.6)});
  CFG=await window.TB3.initConfigurator($('#cfgCanvas'),{onStamp:()=>play('stamp',.45),onInteract:()=>$('#hint3d').classList.add('gone')});
  CFG.set({kind:K.kind,color:C.shaped[K.col][1],finish:K.fin,text:K.txt});
  const vis=(el,api)=>new IntersectionObserver(es=>api.setPaused(!es[0].isIntersecting),{rootMargin:'120px'}).observe(el);
  vis($('#story'),HERO);vis($('#cfgv'),CFG);
 }catch(e){console.error(e);no3d();return}
 ready=true}
let booted=false;const go=()=>{if(booted)return;booted=true;boot()};
if(window.TB3)go();else{addEventListener('tb3ready',go);setTimeout(()=>{if(!booted){booted=true;no3d()}},9000)}

function intro(){
 if(G){
  gsap.from('.film .ch',{yPercent:110,duration:1.3,ease:'power4.out',stagger:.03,delay:.15});
  gsap.from('.film .eyebrow,.film p,.film .row,.filmdown',{opacity:0,y:16,duration:1.1,ease:'power3.out',stagger:.08,delay:.55});
  gsap.fromTo('#filmv',{scale:1.06},{scale:1,duration:2.4,ease:'power2.out'});
  gsap.to('#filmv',{yPercent:8,ease:'none',scrollTrigger:{trigger:'#film',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.filmc .in',{y:-80,opacity:0,ease:'none',scrollTrigger:{trigger:'#film',start:'top top',end:'70% top',scrub:true}});
  gsap.fromTo('#lmimg',{yPercent:-6,scale:1.06},{yPercent:6,scale:1,ease:'none',scrollTrigger:{trigger:'#lamina',start:'top bottom',end:'bottom top',scrub:true}});
  ScrollTrigger.create({trigger:'#story',start:'top top',end:'+=260%',pin:true,scrub:true,onUpdate:s=>{if(HERO)HERO.setProgress(s.progress);else{chapters(s.progress)}}});
  gsap.utils.toArray('.st').forEach((s,i)=>gsap.fromTo(s.querySelector('.sk img'),{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',ease:'none',scrollTrigger:{trigger:'#sg',start:`top ${82-i*6}%`,end:`top ${48-i*6}%`,scrub:.5}}));
  gsap.fromTo('#flybig',{clipPath:'circle(0% at 50% 55%)'},{clipPath:'circle(75% at 50% 55%)',ease:'none',scrollTrigger:{trigger:'#storia',start:'top 78%',end:'center 58%',scrub:.6}});
  gsap.to('.sym .big .w',{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'#big',start:'top 78%',end:'bottom 50%',scrub:true}});
  ScrollTrigger.refresh();
 }else chapters(0);
 const id=location.hash.slice(1);if(id==='atelier')setTimeout(()=>openA(),400);else if(byId(id))setTimeout(()=>openP(id),400);
}
}

/* nome gigante nel footer: sempre a piena larghezza, mai tagliato */
(function(){const g=document.querySelector('.giant');if(!g)return;const fit=()=>{g.style.fontSize='100px';g.style.width='max-content';const sw=g.offsetWidth;g.style.width='';const w=g.parentElement.clientWidth;if(sw&&w)g.style.fontSize=Math.floor(100*w/sw*.92)+'px'};fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)})();

/* video hero: in pausa quando non è visibile */
(function(){const v=document.querySelector('#filmv');if(!v)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();return}
 new IntersectionObserver(es=>{es[0].isIntersecting?v.play().catch(()=>{}):v.pause()}).observe(v)})();
