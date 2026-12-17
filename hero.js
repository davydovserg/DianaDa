{const HERO=document.getElementById('top');

const T=THREE,cv=document.getElementById('c'),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;
const S=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,100);
// мягкий «кухонный» свет из окна
{const e=new T.Scene();e.background=new T.Color('#8a4a5c');const p=(c,i,x,y,z,w,h)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));q.position.set(x,y,z);q.lookAt(0,0,0);e.add(q)};p('#fff4e6',5,-5,7,4,7,5);p('#fff0dc',3,7,3,5,4,6);S.environment=new T.PMREMGenerator(R).fromScene(e,.05).texture}
const sun=new T.DirectionalLight('#fff1dd',2.3);sun.position.set(-6,13,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-14,right:14,top:12,bottom:-12,far:40});S.add(sun);
const floor=new T.Mesh(new T.PlaneGeometry(80,30),new T.ShadowMaterial({opacity:.38,color:'#3a0016'}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
// пельмень: сечение «капля с тонким краем», протянутое по кольцу, концы защипаны
function dumpling(){const A=72,B=40,pos=[],idx=[],sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 for(let j=0;j<=B;j++){const top=j<=B*.62,r=top?j/(B*.62):1-(j-B*.62)/(B*.38);for(let i=0;i<A;i++){const a=i/A*Math.PI*2,x=Math.cos(a)*r,y=Math.sin(a)*r;let z;
  if(top){z=Math.max(.4*Math.sqrt(Math.max(0,1-(r/.68)**2)),0)+.2*sm(.6,.82,r)*(1-sm(.9,1,r)*.45);const cut=Math.exp(-Math.pow((y-.05*Math.sin(x*5))/.075,2));z-=cut*.26*sm(.02,.3,x);z+=.018*Math.sin(a*9+r*4)*sm(.6,.9,r)}
  else z=-.36*Math.pow(1-r*r,.55)+.11*r;
  const R=.7*(1+.025*Math.sin(a*5+1)*r-.09*Math.exp(-Math.pow(a>Math.PI?a-2*Math.PI:a,2)/.03)*sm(.7,1,r));pos.push(x*R,z*1.02,y*R)}}
 for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*A+i,b=j*A+(i+1)%A,c=a+A,d=b+A;idx.push(a,b,c,b,d,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
// мучная фактура
const nc=document.createElement('canvas');nc.width=nc.height=256;{const x=nc.getContext('2d'),im=x.createImageData(256,256);for(let i=0;i<65536;i++){const v=150+Math.random()*105;im.data.set([v,v,v,255],i*4)}x.putImageData(im,0,0)}
const mat=new T.MeshPhysicalMaterial({roughness:.62,sheen:.6,sheenRoughness:.5,sheenColor:new T.Color('#fff'),clearcoat:.12,clearcoatRoughness:.6,envMapIntensity:.75,side:2});
const small=innerWidth<760,N=Math.round(Math.min(130,Math.max(24,9.2*Math.tan(13*Math.PI/180)*(small?21:19)*innerWidth/cv.clientHeight))),mesh=new T.InstancedMesh(dumpling(),mat,N);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;S.add(mesh);
const K=[['#f6d7a0','#f9dfb0','#f1cb8e'],['#fbeed6','#fff4e2','#f6e4c4'],['#e0376f','#79a83a','#f58a2b']];
let kind=0,W=8,H=6;const DZ=1.9,rad=.66,P=[];
for(let i=0;i<N;i++)P.push({p:new T.Vector3(),v:new T.Vector3(),q:new T.Quaternion().random(),w:new T.Vector3(),c:new T.Color(K[0][i%3]),t:new T.Color(K[0][i%3])});
function size(){const w=innerWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;const dist=small?21:19;cam.position.set(0,6.2,dist);cam.lookAt(0,3.55,0);cam.updateProjectionMatrix();W=Math.tan(cam.fov*Math.PI/360)*dist*cam.aspect+.1}
size();addEventListener('resize',size);
const drop=(b,i)=>{b.p.set((Math.random()*2-1)*(W-.7),9+i*.085+Math.random()*2,(Math.random()*2-1)*DZ);b.v.set(0,-3,0);b.w.set(Math.random()*6-3,Math.random()*6-3,Math.random()*6-3)};P.forEach(drop);
const M=new T.Vector3(99,0,0),Mv=new T.Vector3(),ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,0,1),-.6),hit=new T.Vector3();
addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);if(ray.ray.intersectPlane(pl,hit)){if(M.x<90)Mv.copy(hit).sub(M).clampLength(0,1.2);M.copy(hit)}});
HERO.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;for(const b of P){const d=b.p.distanceTo(M);if(d<3.4){b.v.y+=(3.4-d)*3.6;b.v.x+=(b.p.x-M.x)*2;b.w.set(Math.random()*12-6,0,Math.random()*12-6)}}});
document.querySelectorAll('.kinds button').forEach(b=>b.onclick=()=>{kind=+b.dataset.k;document.querySelectorAll('.kinds button').forEach(x=>x.setAttribute('aria-pressed',x===b));P.forEach((o,i)=>{o.t.set(K[kind][i%3]);o.v.y+=3+Math.random()*5;o.v.x+=Math.random()*2-1;o.w.set(Math.random()*10-5,Math.random()*6-3,Math.random()*10-5)})});
const n=new T.Vector3(),dq=new T.Quaternion(),ax=new T.Vector3(),mt=new T.Matrix4(),one=new T.Vector3(1,1,1);
function step(h){for(const b of P){b.v.y-=19*h;b.v.multiplyScalar(.994);b.p.addScaledVector(b.v,h)}
 for(let k=0;k<3;k++){for(let i=0;i<N;i++){const a=P[i];for(let j=i+1;j<N;j++){const b=P[j];const dx=b.p.x-a.p.x;if(dx>1.32||dx<-1.32)continue;const dy=b.p.y-a.p.y;if(dy>1.2||dy<-1.2)continue;n.set(dx,dy*1.12,b.p.z-a.p.z);const l=n.length();if(l<rad*2&&l>1e-4){n.divideScalar(l);const pen=(rad*2-l)*.42;a.p.addScaledVector(n,-pen);b.p.addScaledVector(n,pen);const rv=(b.v.x-a.v.x)*n.x+(b.v.y-a.v.y)*n.y+(b.v.z-a.v.z)*n.z;if(rv<0){a.v.addScaledVector(n,rv*.56);b.v.addScaledVector(n,-rv*.56)}a.v.multiplyScalar(.992);b.v.multiplyScalar(.992);a.w.multiplyScalar(.965);b.w.multiplyScalar(.965)}}
  const md=a.p.distanceTo(M);if(md<1.25&&M.x<90){n.copy(a.p).sub(M).normalize();a.p.addScaledVector(n,(1.25-md)*.3);a.v.addScaledVector(n,1.1).addScaledVector(Mv,2.2)}
  if(a.p.y<.5){a.p.y=.5;if(a.v.y<0)a.v.y*=-.22;a.v.x*=.93;a.v.z*=.93;a.w.x+=(a.v.z/rad-a.w.x)*.3;a.w.z+=(-a.v.x/rad-a.w.z)*.3;a.w.y*=.9}
  if(a.p.x>W-.3){a.p.x=W-.3;a.v.x*=-.3}if(a.p.x<-W+.3){a.p.x=-W+.3;a.v.x*=-.3}if(a.p.z>DZ){a.p.z=DZ;a.v.z*=-.3}if(a.p.z<-DZ){a.p.z=-DZ;a.v.z*=-.3}}}
 Mv.multiplyScalar(.8)}
const up=new T.Vector3(),face=new T.Vector3(0,.72,.69).normalize(),qi=new T.Quaternion();function put(h){P.forEach((b,i)=>{const s=b.w.length();if(s>.12){ax.copy(b.w).divideScalar(s);dq.setFromAxisAngle(ax,Math.min(s,14)*h);b.q.premultiply(dq)}up.set(0,1,0).applyQuaternion(b.q);if(b.p.y<4){dq.setFromUnitVectors(up,face);b.q.premultiply(qi.identity().slerp(dq,Math.min(.2,h*3.2)))}b.c.lerp(b.t,.09);mt.compose(b.p,b.q,one);mesh.setMatrixAt(i,mt);mesh.setColorAt(i,b.c)});mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
const fitName=()=>{const g=HERO.querySelector('.big'),r=document.createRange();r.selectNodeContents(g);g.style.fontSize='100px';const k=(document.documentElement.clientWidth-2*Math.max(16,innerWidth*.026))/r.getBoundingClientRect().width;HERO.style.setProperty('--f',Math.min(100*k,HERO.clientHeight*.37)+'px');g.style.fontSize=''};fitName();document.fonts.load('900 100px Rubik','DIANÁ').then(fitName);addEventListener('resize',fitName);
const still0=()=>{for(let i=0;i<120;i++)put(.05)};if(matchMedia('(prefers-reduced-motion:reduce)').matches||location.hash=='#still'){for(let i=0;i<500;i++)step(1/60);still0()}
let last=performance.now();let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting;last=performance.now()}).observe(HERO);function loop(t){if(!vis){requestAnimationFrame(loop);return}const h=Math.min(.25,(t-last)/1000),k=Math.max(2,Math.min(16,Math.ceil(h*120)));last=t;for(let i=0;i<k;i++)step(Math.min(h/k,.0167));put(Math.min(h,.05));R.render(S,cam);requestAnimationFrame(loop)}requestAnimationFrame(loop);

HERO.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const r=cv.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);if(P.some(b=>ray.ray.distanceToPoint(b.p)<1.5))openDish('pelmeni',e.clientX,e.clientY,40)});
}
