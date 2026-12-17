{

const D=[['golubtsy','Голубцы','800 ₽ за кг'],['medovik','Медовик','800 ₽ за кг'],['pelmeni','Пельмени','от 950 ₽ за кг'],['blini','Блины','от 40 ₽ за штуку'],['perets','Перцы','950 ₽ за кг'],['pirozhki','Пирожки','от 75 ₽ за штуку'],['syrniki','Сырники','от 450 ₽'],['vareniki','Вареники','от 800 ₽'],['zapekanka','Запеканка','350 ₽ за 250 г'],['kotlety','Котлеты','1100 ₽ за кг']];
const BOX=document.getElementById('dough'),$=s=>BOX.querySelector(s),cv=$('#g'),gl=cv.getContext('webgl',{premultipliedAlpha:false,antialias:false}),MAX=8;
const C={beet:[.93,.52,.63],plain:[.95,.875,.745],spin:[.66,.76,.43],carr:[1,.64,.3]};let col=[...C.beet],to=C.beet;
const fs=`precision highp float;uniform vec2 R;uniform float S;uniform vec3 H[${MAX}];uniform vec4 P;uniform vec3 col;uniform sampler2D T;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(.8,.6,-.6,.8)*p*2.03;a*=.5;}return s;}
float hgt(vec2 p){float t=texture2D(T,p/R).r;float h=fb(p*.0055)*16.+fb(p*.03)*2.6+ns(p*.35)*.35-t*15.;
 for(int i=0;i<${MAX};i++){if(H[i].z>1.){float d=length(p-H[i].xy)-H[i].z;if(d>0.)h+=5.*exp(-d/9.)-11.*exp(-d/3.2);}}
 float m=length(p-P.xy);h-=P.w*9.*exp(-pow((m-P.z)/9.,2.));return h;}
void main(){vec2 p=vec2(gl_FragCoord.x/S,R.y-gl_FragCoord.y/S);float e=1.6;float a=1.,sh=0.;
 for(int i=0;i<${MAX};i++){if(H[i].z>1.){float d=length(p-H[i].xy)-H[i].z;a=min(a,smoothstep(-.8,.8,d));
  if(d<0.){float s=length(p-H[i].xy-vec2(9.,13.))-H[i].z;sh=max(sh,smoothstep(-26.,6.,s)*.62);}}}
 float h=hgt(p);vec3 n=normalize(vec3(h-hgt(p+vec2(e,0)),h-hgt(p+vec2(0,e)),e*1.15));
 vec3 L=normalize(vec3(-.55,-.7,.75));float df=max(dot(n,L),0.);float sp=pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),26.);
 float t=texture2D(T,p/R).r;
 vec3 c=col*(.42+.72*df)+sp*.1;c*=1.-.16*t;float fl=smoothstep(.56,.8,fb(p*.011+7.))*smoothstep(.35,.9,ns(p*.9)+.3*ns(p*.22));c=mix(c,vec3(1.)*(.72+.35*df),fl*.5);c+=(h2(p)-.5)*.025;
 gl_FragColor=mix(vec4(.12,.02,.05,sh),vec4(c,1.),a);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(pr,k),uR=U('R'),uH=U('H'),uP=U('P'),uC=U("col"),uS=U("S"),tx=gl.createTexture();
let w,h,holes=[],next=0,small,base;
// имя вдавлено в тесто: размытая карта высот
function emboss(){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,w,h);let f=100;x.font=`900 ${f}px Rubik`;f*=(w-(small?32:64))/x.measureText('МЕНЮ').width;x.font=`900 ${f}px Rubik`;f=Math.min(f,h*.4);x.font=`900 ${f}px Rubik`;x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';x.filter='blur(2.5px)';x.fillText('МЕНЮ',w/2,nb=small?h*.1+f*.95:h*.085+f*.9);nb+=f*.06;
 gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)}
function size(){w=BOX.clientWidth;h=BOX.clientHeight;small=w<760;const d=Math.min(devicePixelRatio,1.5);cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height);emboss();const st=($('.say').getBoundingClientRect().top-BOX.getBoundingClientRect().top);base=small?Math.min(w*.2,(st-nb-2*TAG-16)/4):Math.min(w*.084,(st-nb-TAG-12)/2);y0=nb+base+(small?18:6);y1=Math.max(y0,st-TAG-base);$('#cut').style.width=$('#cut').style.height=base*2+'px';scale=d}
let lw=BOX.clientWidth,scale=1,nb=0,y0,y1;const TAG=64;
function cut(x,y,r=base){x=Math.min(w-r-16,Math.max(r+16,x));y=Math.min(y1,Math.max(y0,y));const bw=Math.max(r*2+14,158);for(const o of holes)if(Math.abs(o.x-x)<bw&&Math.abs(o.y-y)<r*2+TAG-4){o.die=1;o.t.classList.remove('on')}const live=holes.filter(o=>!o.die);if(live.length>=MAX-2)live[0].die=1;while(holes.length>=MAX)kill(holes[0]);
 const d=D[next++%D.length],im=new Image();im.src=`img/${d[0]}.jpg`;im.alt=d[1];$('#holes').append(im);const t=document.createElement('a');t.innerHTML=`${d[1]}<span>${d[2]}</span>`;t.href='#m-'+d[0];t.onclick=e=>{e.preventDefault();const b=BOX.getBoundingClientRect();openDish(d[0],b.left+x,b.top+y,r)};$('#tags').append(t);t.style.left=x+'px';t.style.top=y+r+12+'px';requestAnimationFrame(()=>t.classList.add('on'));holes.push({id:d[0],x,y,r,s:0,v:0,im,t})}
function kill(o){o.im.remove();o.t.remove();holes.splice(holes.indexOf(o),1)}
const M={x:-500,y:-500,on:0,d:0};
cv.addEventListener('pointermove',e=>{M.x=e.offsetX;M.y=e.offsetY;M.on=e.pointerType!="touch"&&!small;$('#cut').style.opacity=M.on?1:0;$('#cut').style.transform=`translate(${M.x-base}px,${M.y-base}px)`});
cv.addEventListener('pointerleave',()=>{M.on=0;$('#cut').style.opacity=0});const at=(x,y)=>holes.find(o=>!o.die&&Math.hypot(o.x-x,o.y-y)<o.r);cv.addEventListener('click',e=>{const o=at(e.offsetX,e.offsetY);o?openDish(o.id,e.clientX-e.offsetX+o.x,e.clientY-e.offsetY+o.y,o.r):cut(e.offsetX,e.offsetY)});cv.addEventListener('pointermove',e=>{const o=at(e.offsetX,e.offsetY);cv.style.cursor=o?'pointer':'';if(o){M.on=0;$('#cut').style.opacity=0}});
BOX.querySelectorAll('.colors button').forEach(b=>b.onclick=()=>{to=C[b.dataset.c];BOX.querySelectorAll('.colors button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
let vis=false;function loop(){if(!vis){requestAnimationFrame(loop);return}for(const o of [...holes]){if(o.die){o.s-=.07;o.t.classList.remove('on');if(o.s<=0){kill(o);continue}}else{o.v+=(1-o.s)*.09;o.v*=.74;o.s+=o.v}const q=o.r*o.s;Object.assign(o.im.style,{left:o.x+'px',top:o.y+'px',width:q*2+2+'px',height:q*2+2+'px'})}
 const a=new Float32Array(MAX*3);holes.forEach((o,i)=>a.set([o.x,o.y,o.r*o.s],i*3));M.d+=((M.on?1:0)-M.d)*.15;col=col.map((c,i)=>c+(to[i]-c)*.06);
 gl.uniform2f(uR,w,h);gl.uniform1f(uS,scale);gl.uniform3fv(uH,a);gl.uniform4f(uP,M.x,M.y,base,M.d);gl.uniform3fv(uC,col);gl.drawArrays(gl.TRIANGLES,0,3);requestAnimationFrame(loop)}
document.fonts.load('900 100px Rubik','МЕНЮ').then(()=>{size();addEventListener('resize',size);loop();
 const L=small?[[.27,0],[.73,0],[.27,1],[.73,1]]:[[.115,0],[.308,1],[.5,0],[.692,1],[.885,0]],lay=()=>{[...holes].forEach(kill);L.forEach((p,i)=>setTimeout(()=>cut(w*p[0],y0+(y1-y0)*p[1]),400+i*240))};new IntersectionObserver((e,o)=>{vis=e[0].isIntersecting;if(vis&&!BOX.dataset.on){BOX.dataset.on=1;setTimeout(lay,250)}},{threshold:.12}).observe(BOX);let rt;addEventListener('resize',()=>{clearTimeout(rt);if(Math.abs(BOX.clientWidth-lw)<2)return;lw=BOX.clientWidth;rt=setTimeout(lay,250)})});

}
