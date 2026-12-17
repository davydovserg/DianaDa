// Блюдо раскрывается на весь экран из того места, где на него нажали
{const dlg = document.getElementById('dish'), q = s => dlg.querySelector(s), root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const BG = {pelmeni:'#a30f45',vareniki:'#7d2a4a',blini:'#9a4300',syrniki:'#2c3f78',medovik:'#8f4a00',zapekanka:'#7a3b12',pirozhki:'#7d2408',kotlety:'#5c2a1c',golubtsy:'#33601c',perets:'#4f5c00',tefteli:'#8a1f2b',frikadelki:'#74142c'};
const EASE = 'cubic-bezier(.2,.8,.2,1)';
let from = [0, 0, 0];
const hole = r => `circle(${r}px at ${from[0]}px ${from[1]}px)`;
const far = () => Math.hypot(Math.max(from[0], innerWidth - from[0]), Math.max(from[1], innerHeight - from[1])) + 4;

function fill(id) {
  const a = document.getElementById('m-' + id), name = a.querySelector('h3').textContent;
  const nx = a.nextElementSibling || a.parentNode.firstElementChild;
  dlg.style.setProperty('--bg', BG[id]);
  q('img').src = `img/${id}.jpg`; q('img').alt = name;
  q('h2').textContent = name;
  q('.note').textContent = a.querySelector(':scope>p')?.textContent || '';
  const ul = a.querySelector('ul').cloneNode(true);
  ul.querySelectorAll('li').forEach(l => { l.className = ''; l.style.cssText = ''; });
  q('.rows').replaceChildren(ul);
  const b = q('.next');
  b.textContent = 'Дальше: ' + nx.querySelector('h3').textContent.toLowerCase();
  b.onclick = () => { const r = b.getBoundingClientRect(); from = [r.left + r.width / 2, r.top + r.height / 2, 10]; fill(nx.dataset.img); grow(); };
  dlg.scrollTop = 0;
}
function grow() {
  if (still) return;
  dlg.animate([{clipPath: hole(from[2])}, {clipPath: hole(far())}], {duration: 750, easing: 'cubic-bezier(.6,0,.15,1)'});
  q('.ph img').animate([{transform: 'scale(1.25)'}, {transform: 'none'}], {duration: 1100, easing: EASE});
  dlg.querySelectorAll('h2,.note,li,.act').forEach((e, i) => e.animate([{opacity: 0, transform: 'translateY(34px)'}, {opacity: 1, transform: 'none'}], {duration: 600, delay: 200 + i * 70, fill: 'backwards', easing: EASE}));
}
window.openDish = (id, x, y, r = 30) => {
  if (dlg.open) return;
  from = [x, y, r]; fill(id); dlg.showModal(); root.style.overflow = 'hidden'; history.pushState({dish: 1}, ''); grow();
};
function shut() {
  if (!dlg.open) return;
  const end = () => { dlg.close(); root.style.overflow = ''; };
  if (still) return end();
  const a = dlg.animate([{clipPath: hole(far())}, {clipPath: hole(0)}], {duration: 520, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards'});
  a.onfinish = () => { end(); a.cancel(); };
}
const back = () => history.state?.dish ? history.back() : shut();
addEventListener('popstate', shut);
dlg.addEventListener('cancel', e => { e.preventDefault(); back(); });
q('.x').onclick = back;
document.addEventListener('click', e => {
  const b = e.target.closest('.open,.dish>img,#strip img,.pic img');
  if (!b) return;
  const id = b.closest('.dish')?.dataset.img || b.dataset.k || b.src.match(/(\w+)\.jpg/)[1];
  openDish(id, e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
});}
