(function(){var d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
window.tg=function(t){window.open('https://t.me/dogtastashkent1?text='+encodeURIComponent(t),'_blank','noopener')};
var mb=d.querySelector('.mb');function mn(o){d.documentElement.classList.toggle('menu',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Закрыть':'Меню'}mb.onclick=function(){mn(!d.documentElement.classList.contains('menu'))};d.addEventListener('keydown',function(e){if(e.key==='Escape')mn(false)});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{rootMargin:'0px 0px -6% 0px'});$('[data-r]').forEach(function(x){io.observe(x)});
var vo=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting&&!R)x.target.play().catch(function(){});else x.target.pause()})});$('video:not(.pn video)').forEach(function(v){vo.observe(v)});
$('[data-q]').forEach(function(b){b.onclick=function(){tg(b.dataset.q)}});
var f=d.querySelector('form');if(f)f.onsubmit=function(e){e.preventDefault();var t=['Здравствуйте! Хочу приехать в салон Doğtaş.'];$('input,select',f).forEach(function(i){if(i.value)t.push(i.name+': '+i.value)});tg(t.join('\n'))};
/* прогулка по залу: камера едет вдоль оси z по прокрутке */
var H=d.querySelector('.hall');if(H){var W=H.querySelector('.world'),P=$('.world>[data-z]',H),B=H.querySelector('.bar i'),mob=innerWidth<=900,L=+H.dataset.len,F=$('.pl',H),fz=0,cz=0,mx=0,my=0,tx=0,ty=0;
P.forEach(function(p){p.z=+p.dataset.z;var x=+p.dataset.x*(mob?.36:1);p.style.transform='translate3d('+x+'px,0,'+(-p.z)+'px) rotateY('+(+p.dataset.a||0)*(mob?.7:1)+'deg)'});
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}});
var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting;W.style.display=vis?'':'none'}).observe(H);
(function k(){requestAnimationFrame(k);if(!vis)return;var q=Math.min(1,Math.max(0,(scrollY-H.offsetTop+70)/(H.offsetHeight-innerHeight+70))),g=q*L;cz=R?g:cz+(g-cz)*.12;mx+=(tx-mx)*.06;my+=(ty-my)*.06;
W.style.transform='rotateX('+(-my*3)+'deg) rotateY('+(mx*5+Math.sin(cz/900)*1.6)+'deg) translate3d('+(-mx*60)+'px,0,'+cz+'px)';B.style.transform='scaleX('+q+')';var n=Math.floor(cz/300)*300;if(n!==fz){fz=n;F.forEach(function(p){p.style.transform='translateZ('+(900-n)+'px) rotateX(-90deg) scale(3)'})}
P.forEach(function(p){var s=p.z-cz,o=s<-420?0:s<-120?(s+420)/300:s>4200?0:s>2300?(4200-s)/1900:1;p.style.opacity=o;p.style.visibility=o<=0?'hidden':'visible';var v=p.v||(p.v=p.querySelector('video'));if(v){var n=s>-300&&s<2600;if(n&&v.paused&&!R)v.play().catch(function(){});if(!n&&!v.paused)v.pause()}})})()}})();
