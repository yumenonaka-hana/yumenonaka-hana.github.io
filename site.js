// 写真が霧の中から現れる
document.querySelectorAll('.grid img').forEach(im=>{const on=()=>im.classList.add('on');im.complete&&im.naturalWidth?on():(im.onload=on,im.onerror=on)});

// 風に流れる綿毛
(()=>{const c=document.getElementById('seeds');if(!c||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const x=c.getContext('2d');let W,H,r,raf,last=0;
const size=()=>{r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*r;c.height=H*r};size();addEventListener('resize',size);
const N=document.body.classList.contains('home')?(W<760?6:11):(W<760?3:5);
const mk=a=>({x:a?Math.random()*W:-60,y:Math.random()*H*.9,s:.45+Math.random()*.75,v:9+Math.random()*13,p:Math.random()*6.3,n:15+Math.random()*8|0});
const S=Array.from({length:N},()=>mk(true));
function seed(s,t){const L=34*s.s;x.save();x.translate(s.x,s.y+Math.sin(t*.5+s.p)*16);x.rotate(.28+Math.sin(t*.6+s.p)*.22);x.globalAlpha=.35+.45*s.s;
x.strokeStyle='#fff';x.lineCap='round';x.lineWidth=.9;x.shadowColor='#6d5fb0';x.shadowBlur=5*r;x.beginPath();
for(let i=0;i<s.n;i++){const a=-Math.PI*(.06+.88*i/(s.n-1)),q=L*(.86+.14*Math.sin(i*2.4));x.moveTo(0,0);x.quadraticCurveTo(Math.cos(a)*q*.5,Math.sin(a)*q*.62,Math.cos(a)*q,Math.sin(a)*q)}
x.moveTo(0,0);x.quadraticCurveTo(L*.08,L*.6,0,L*1.15);x.stroke();
x.fillStyle='#8a6f52';x.beginPath();x.ellipse(0,L*1.28,L*.045+.5,L*.16,0,0,7);x.fill();x.restore()}
function tick(ms){const t=ms/1e3,d=Math.min(t-last,.05);last=t;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);
S.forEach((s,i)=>{s.x+=s.v*d;s.y-=s.v*d*.16;if(s.x>W+60||s.y<-70)S[i]=mk(false);seed(S[i],t)});raf=requestAnimationFrame(tick)}
const go=()=>{cancelAnimationFrame(raf);if(!document.hidden&&!document.querySelector('dialog[open]'))raf=requestAnimationFrame(tick)};
addEventListener('visibilitychange',go);addEventListener('lb',go);go()})();

// 大きく見る
(()=>{const lb=document.getElementById('lb');if(!lb)return;
const $=s=>lb.querySelector(s),big=$('.big'),amb=$('.amb'),cap=$('.cap');let n=0,tx=null;
const en=document.documentElement.lang==='en',MO='January February March April May June July August September October November December'.split(' ');
const when=([,,,m,y])=>en?(m?MO[m-1]+' ':'')+y:`${y}年${m?m+'月':''}`;
const url=(i,s='')=>`${en?'../':''}photos/${PH[i][4]}/${String(PH[i][0]).padStart(4,'0')}${s}.webp`;
function show(i){n=(i+PH.length)%PH.length;const me=n;big.classList.add('wait');amb.src=url(n,'s');
const im=new Image();im.onload=im.onerror=()=>{if(me!==n)return;big.src=im.src;big.alt=en?`Photo ${n+1}, ${when(PH[n])}`:`${when(PH[n])}の写真 ${n+1}`;big.classList.remove('wait')};im.src=url(n);
cap.textContent=`${when(PH[n])}　${n+1} / ${PH.length}`;
[1,-1].forEach(k=>new Image().src=url((n+k+PH.length)%PH.length))}
const ev=()=>dispatchEvent(new Event('lb'));
document.querySelectorAll('.grid a').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();show(+a.dataset.n);lb.showModal();document.documentElement.style.overflow='hidden';history.pushState({lb:1},'');ev()}));
// とじたとき、見ていた写真の場所へ戻る
lb.addEventListener('close',()=>{document.documentElement.style.overflow='';if(history.state&&history.state.lb)history.back();
let t=null;document.querySelectorAll('.grid a').forEach(a=>{if(+a.dataset.n<=n)t=a});if(t){t.scrollIntoView({block:'nearest',behavior:'instant'});t.focus({preventScroll:true})}ev()});
addEventListener('popstate',()=>{if(lb.open)lb.close()});
$('.close').onclick=()=>lb.close();$('.prev').onclick=()=>show(n-1);$('.next').onclick=()=>show(n+1);
lb.addEventListener('click',e=>{if(e.target===lb||e.target===amb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)});
lb.addEventListener('pointerdown',e=>{tx=e.isPrimary?e.clientX:null});
lb.addEventListener('touchend',e=>{if(tx===null||e.touches.length||(window.visualViewport&&visualViewport.scale>1.05))return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>45)show(n+(d<0?1:-1))});
})();
