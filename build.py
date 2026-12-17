import re,html
V='_src/variants/'
def js(f):
    s=open(V+f,encoding='utf-8').read();return s[s.rindex('<script>')+8:s.rindex('</script>')]
def sub(s,*p):
    for a,b in p:
        assert a in s,a[:70]; s=s.replace(a,b)
    return s
# --- пельмени
h=js('b.html')
h=sub(h,("document.body.clientHeight","HERO.clientHeight"),("document.body.style","HERO.style"),("document.querySelector('.big')","HERO.querySelector('.big')"),
 ("addEventListener('pointerdown',e","HERO.addEventListener('pointerdown',e"),
 ("function loop(t){","let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting;last=performance.now()}).observe(HERO);function loop(t){if(!vis){requestAnimationFrame(loop);return}"))
h+="\nHERO.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);if(P.some(b=>ray.ray.distanceToPoint(b.p)<1.5))openDish('pelmeni',e.clientX,e.clientY,40)});"
open('hero.js','w',encoding='utf-8').write("{const HERO=document.getElementById('top');\n"+h+"\n}\n")
# --- тесто
d=js('c.html')
d=sub(d,("$=s=>document.querySelector(s)","BOX=document.getElementById('dough'),$=s=>BOX.querySelector(s)"),("document.body.clientHeight","BOX.clientHeight"),
 ("w=innerWidth","w=BOX.clientWidth"),("$('.say>div').getBoundingClientRect().top","($('.say').getBoundingClientRect().top-BOX.getBoundingClientRect().top)"),
 ("'DIANÁDA'","'МЕНЮ'"),('px "Yeseva One"','px Rubik'),("x.font=`${f}px","x.font=`900 ${f}px"),('100px Rubik','900 100px Rubik'),("'DIANÁ')","'МЕНЮ')"),
 ("h*.44","h*.4"),("e.clientX","e.offsetX"),("e.clientY","e.offsetY"),("document.querySelectorAll('.dough button')","BOX.querySelectorAll('.colors button')"),
 ("createElement('p')","createElement('a')"),("$('#tags').append(t);","t.href='#m-'+d[0];$('#tags').append(t);"),
 ("if(M.on","if(M.on") if "if(M.on" in d else ("const M=","const M="),
 ("function loop(){","let vis=false;function loop(){if(!vis){requestAnimationFrame(loop);return}"),
 ("};lay();let rt;","};new IntersectionObserver((e,o)=>{vis=e[0].isIntersecting;if(vis&&!BOX.dataset.on){BOX.dataset.on=1;setTimeout(lay,250)}},{threshold:.12}).observe(BOX);let rt;"),
 ("rt=setTimeout(lay,250)","if(Math.abs(BOX.clientWidth-lw)<2)return;lw=BOX.clientWidth;rt=setTimeout(lay,250)"),("let scale=1,","let lw=BOX.clientWidth,scale=1,"))
d=sub(d,("holes.push({","holes.push({id:d[0],"),("cv.addEventListener('click',e=>cut(e.offsetX,e.offsetY))","const at=(x,y)=>holes.find(o=>!o.die&&Math.hypot(o.x-x,o.y-y)<o.r);cv.addEventListener('click',e=>{const o=at(e.offsetX,e.offsetY);o?openDish(o.id,e.clientX-e.offsetX+o.x,e.clientY-e.offsetY+o.y,o.r):cut(e.offsetX,e.offsetY)});cv.addEventListener('pointermove',e=>{const o=at(e.offsetX,e.offsetY);cv.style.cursor=o?'pointer':'';if(o){M.on=0;$('#cut').style.opacity=0}})"),
 ("t.href='#m-'+d[0];","t.href='#m-'+d[0];t.onclick=e=>{e.preventDefault();const b=BOX.getBoundingClientRect();openDish(d[0],b.left+x,b.top+y,r)};"))
d=sub(d,('y0=nb+base+6','y0=nb+base+(small?18:6)'))
open('dough.js','w',encoding='utf-8').write("{\n"+d+"\n}\n")
# --- меню. (id, название, примечание, [(вид, цена, единица, минимум, шаг)])
M=[('pelmeni','Пельмени','Цена за 1 кг',[('Классические','950 ₽','кг',1),('Куриные','950 ₽','кг',1),('Детские цветные: шпинат, свёкла, морковь','1000 ₽','кг',1)]),
('vareniki','Вареники','',[('С творогом, сладкие','850 ₽','уп.',1),('С сыром','850 ₽','уп.',1),('С картошкой','800 ₽','уп.',1)]),
('blini','Блины','Цена за штуку, от 10 штук',[('Сладкие без начинки','40 ₽','шт.',10),('С мясом','90 ₽','шт.',10),('С творогом','60 ₽','шт.',10),('С ветчиной и сыром','90 ₽','шт.',10)]),
('syrniki','Сырники','От 6 штук',[('Классические','450 ₽','шт.',6),('С маком','500 ₽','шт.',6),('С шоколадом','550 ₽','шт.',6)]),
('medovik','Торт «Медовик»','Цена за 1 кг',[('Медовик','800 ₽','кг',1)]),
('zapekanka','Запеканка','Порция 250 г',[('Запеканка','350 ₽','порц.',1)]),
('pirozhki','Пирожки','Цена за штуку',[('Ассорти','от 75 ₽','шт.',1)]),
('kotlety','Котлеты','Цена за 1 кг',[('Куриные','1100 ₽','кг',1),('Куриные с пассерованными овощами','1100 ₽','кг',1),('Свино-говяжьи','1100 ₽','кг',1)]),
('golubtsy','Голубцы','Цена за 1 кг',[('Свино-говяжьи','800 ₽','кг',1)]),
('perets','Перцы фаршированные','Цена за 1 кг',[('Фаршированные перцы','950 ₽','кг',1)]),
('tefteli','Тефтели','Цена за 1 кг',[('Тефтели','900 ₽','кг',1)]),
('frikadelki','Фрикадельки мини','Цена за 1 кг',[('Фрикадельки мини','850 ₽','кг',1)])]
rows=''
for i,n,note,it in M:
    rows+=f'<article class="dish" id="m-{i}" data-img="{i}"><img src="img/{i}.jpg" alt="{n}" loading="lazy"><h3><button class="open">{n}</button></h3>'+(f'<p>{note}</p>' if note else '')+'<ul>'
    for a,p,u,m in it:
        full=n if len(it)==1 else f'{n}: {a[0].lower()+a[1:]}'
        rows+=f'<li><span>{a}</span><b>{p}</b><div class="q" data-n="{html.escape(full)}" data-u="{u}" data-m="{m}"><button class="minus" aria-label="Убрать: {html.escape(full)}" hidden>−</button><output hidden></output><button class="plus" aria-label="Добавить: {html.escape(full)}">Добавить</button></div></li>'
    rows+='</ul></article>'
pics=''.join(f'<img src="img/{i}.jpg" alt="" data-k="{i}"'+(' class="on"' if i=='pelmeni' else '')+' loading="lazy">' for i,*_ in M)
strip=''.join(f'<img src="img/{i}.jpg" alt="{n}" loading="lazy">' for i,n in [('vareniki','Вареники перед заморозкой'),('pirozhki','Румяные пирожки'),('golubtsy','Голубцы'),('zapekanka','Творожная запеканка'),('medovik','Медовик с ягодами'),('perets','Фаршированные перцы'),('syrniki','Сырники')])
WA='https://wa.me/79385108100'
open('index.html','w',encoding='utf-8',newline='\n').write(f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DIANÁDA. Домашние пельмени, вареники и торты, Красногорск</title>
<meta name="description" content="Домашняя еда двух сестёр, Надежды и Дианы: пельмени, вареники, блины, сырники, голубцы, котлеты и медовик. Красногорск, Московская область.">
<meta name="theme-color" content="#a30f45"><meta property="og:title" content="DIANÁDA. Домашняя еда двух сестёр"><meta property="og:image" content="img/pelmeni.jpg">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='16' fill='%23a30f45'/><circle cx='16' cy='16' r='11' fill='%23f6d7a0'/><circle cx='16' cy='16' r='7' fill='%23fff0d2'/></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;900&display=swap" rel="stylesheet"><link rel="stylesheet" href="style.css"></head><body>
<section class="hero" id="top">
<header><nav><a href="#menu">Меню</a><a href="#sisters">О сёстрах</a><a href="#contacts">Контакты</a></nav><div><span class="city">Красногорск</span><a href="tel:+79385108100">+7 938 510-81-00</a></div></header>
<div class="big" aria-hidden="true">DIANÁDA</div><canvas id="c" aria-hidden="true"></canvas>
<div class="say"><h1><span class="vh">DIANÁDA. </span>Домашние пельмени и не только.<br>Лепят сёстры Надежда и Диана</h1><a class="btn" href="#menu">Собрать заказ</a></div>
<div class="kinds" role="group" aria-label="Виды пельменей"><button data-k="0" aria-pressed="true">Классические, 950 ₽</button><button data-k="1" aria-pressed="false">Куриные, 950 ₽</button><button data-k="2" aria-pressed="false">Детские цветные, 1000 ₽</button></div>
</section>
<section class="dough" id="dough">
<div id="holes"></div><canvas id="g" aria-hidden="true"></canvas><div id="tags"></div><div id="cut"></div>
<div class="say"><h2>Вырежьте себе ужин</h2><div class="colors" role="group" aria-label="Цвет теста"><button style="--c:#f7c3d2" data-c="beet" aria-pressed="true"><i></i>Свёкла</button><button style="--c:#fbf0da" data-c="plain" aria-pressed="false"><i></i>Классика</button><button style="--c:#8fb04c" data-c="spin" aria-pressed="false"><i></i>Шпинат</button><button style="--c:#ff9a2e" data-c="carr" aria-pressed="false"><i></i>Морковь</button></div></div>
</section>
<section class="menu" id="menu"><h2>Всё меню с ценами</h2><div class="cols"><div class="pic" aria-hidden="true">{pics}</div><div class="list">{rows}</div></div></section>
<section class="sisters" id="sisters">
<div class="name" role="img" aria-label="DIANÁDA: имена Diana и Nada сцепляются общим слогом"><span id="d">DIANÁ</span><span id="n">NÁDA</span></div>
<div class="text"><h2>Две сестры,<br>одно имя</h2><div><p>Готовят для вас Диана и Надежда. Сложите их имена, и получится DIANÁDA: они держатся друг за друга, как края хорошего теста.</p><p>Это семейное дело. Рецепты проверенные, продукты свежие, а лепим аккуратно, как для собственного стола.</p><p>Берите полуфабрикаты в морозилку, и домашний ужин будет даже в тот день, когда на готовку совсем нет времени.</p></div></div>
<div class="strip"><div id="strip">{strip}</div></div></section>
<footer id="contacts"><h2>Что приготовить вам?</h2><div class="foot"><div class="phones"><a href="tel:+79385108100">+7 938 510-81-00</a><a href="tel:+79189439377">+7 918 943-93-77</a></div><div class="links"><a class="btn" href="{WA}">Написать в WhatsApp</a><a class="btn two" href="https://t.me/dianada1920">Открыть Телеграм</a></div><p>Красногорск, Московская область</p></div><div class="end" aria-hidden="true">DIANÁDA</div></footer>
<div class="order" id="order" role="region" aria-label="Ваш заказ" aria-live="polite"><p></p><a class="btn" href="{WA}" target="_blank" rel="noopener">Отправить в WhatsApp</a></div>
<dialog id="dish" aria-labelledby="dn"><div class="ph"><img src="img/pelmeni.jpg" alt=""></div><div class="in"><h2 id="dn"></h2><p class="note"></p><div class="rows"></div><div class="act"><a class="btn send" href="{WA}" target="_blank" rel="noopener">Заказать в WhatsApp</a><button class="btn two next"></button></div></div><button class="x" aria-label="Закрыть"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M3 3l16 16M19 3L3 19"/></svg></button></dialog>
<script src="three.min.js"></script><script src="site.js"></script><script src="dish.js"></script><script src="hero.js"></script><script src="dough.js"></script></body></html>''')
