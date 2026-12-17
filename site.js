{const $$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
// заказ
const cart=new Map(),bar=document.getElementById('order'),wa='https://wa.me/79385108100';
function sync(){const a=[...cart.values()];bar.classList.toggle('on',a.length>0);document.body.classList.toggle('has',a.length>0);if(!a.length){$$('.send').forEach(l=>l.href=wa);return}
 bar.querySelector('p').textContent=a.map(x=>`${x.n}, ${x.k} ${x.u}`).join('; ');
 $$('#order a,.send').forEach(l=>l.href=wa+'?text='+encodeURIComponent('Здравствуйте! Хочу заказать:\n'+a.map(x=>`• ${x.n}, ${x.k} ${x.u}`).join('\n')+'\nПодскажите, пожалуйста, сумму и когда будет готово.'))}
const paint=q=>{const [mi,out,pl]=q.children,c=cart.get(q.dataset.n),on=!!c;q.classList.toggle('has',on);mi.hidden=out.hidden=!on;pl.textContent=on?'+':'Добавить';out.textContent=on?`${c.k} ${c.u}`:''};
document.addEventListener('click',e=>{const b=e.target.closest('.q button');if(!b)return;const q=b.parentNode,{n,u,m}=q.dataset,min=+m,k=cart.get(n)?.k||0,v=b.matches('.plus')?(k?k+1:min):(k>min?k-1:0);v?cart.set(n,{n,u,k:v}):cart.delete(n);$$('.q').filter(x=>x.dataset.n===n).forEach(paint);if(!v)q.lastElementChild.focus();sync()});
// фото раскрывается кругом, как вырезанное из теста
const pics=$$('.pic img');let cur='pelmeni';const show=id=>{if(id===cur)return;pics.forEach(p=>{p.classList.remove('was');if(p.dataset.k===cur){p.classList.remove('on');p.classList.add('was')}});cur=id;pics.find(p=>p.dataset.k===id).classList.add('on')};
const dishes=$$('.dish');
// два имени сходятся, пока листаете
const d=document.getElementById('d'),n=document.getElementById('n'),box=document.querySelector('.name'),strip=document.getElementById('strip');let s=1,off=0,m=0,W=0,ink=0;
const wd=(e)=>e.offsetWidth;
function fit(){W=document.documentElement.clientWidth;m=Math.min(32,Math.max(16,W*.022));const t=document.createElement('span');t.style.cssText='visibility:hidden';t.textContent='NÁ';box.append(t);const na=wd(t);t.remove();off=wd(d)-na;s=(W-2*m)/(off+wd(n));box.style.height=parseFloat(getComputedStyle(d).fontSize)*s+'px';move()}
function move(){const H=innerHeight,r=box.getBoundingClientRect();let k=still?0:Math.min(1,Math.max(0,(r.top-H*.28)/(H*.62)));k=k*k*(3-2*k);d.style.transform=`translate(${m-W*.5*k}px,0) scale(${s})`;n.style.transform=`translate(${m+off*s+W*.5*k}px,0) scale(${s})`;
 const q=strip.getBoundingClientRect(),p=Math.min(1,Math.max(0,(H-q.top)/(H+q.height)));strip.style.transform=`translateX(${-(strip.offsetWidth-W)*(still?0:p)}px)`;
 let best=dishes[0];for(const x of dishes)if(x.getBoundingClientRect().top<H*.5)best=x;show(best.dataset.img)}
let tick=0;addEventListener('scroll',()=>{if(!tick){tick=1;requestAnimationFrame(()=>{tick=0;move()})}},{passive:true});addEventListener('resize',fit);fit();document.fonts.load('900 100px Rubik','DIANÁ').then(fit);
// появление
const els=$$('.menu>h2,.dish h3,.dish li,.text h2,.text p,footer h2,.phones a,.links .btn,.foot p');els.forEach(e=>e.classList.add('rise'));
const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{e.target.style.transitionDelay=i*70+'ms';e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>{e.target.classList.remove('rise','in');e.target.style.transitionDelay=''},900+i*70)}),{rootMargin:'0px 0px -6% 0px'});els.forEach(e=>io.observe(e));}
