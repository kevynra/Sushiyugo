const WA='573216150844';
const M=[
{c:'Makis',id:'maguro',n:'Maki Maguro Oriental',p:30000,i:'assets/maguro.jpg',d:'Atún salteado con salsa ponsu de la casa y aguacate, envuelto en queso crema flameado, con reducción de atún y zanahoria al hilo.'},
{c:'Makis',id:'tako',n:'Maki Tako Furay',p:33000,i:'assets/tako.jpg',d:'Maki crocante de langostino, queso crema y aguacate en panko, con tempura de wasabi y pulpo al olivo.'},
{c:'Makis',id:'tako2',n:'Maki Ebi Tako Acevichado',p:33000,i:'assets/tako2.jpg',d:'Langostino furay, pulpo y aguacate envueltos en aguacate, con salsa acevichada y tanuki bitsu.'},
{c:'Makis',id:'ceviche',n:'Maki Ceviche',p:30000,i:'assets/ceviche.jpg',d:'Langostino furay y aguacate en arroz sazonado, coronado con ceviche de pescado blanco y mariscos y cancha crocante.'},
{c:'Makis',id:'cblack',n:'Maki Ceviche Black',p:33000,i:'assets/cblack.jpg',d:'Aguacate, calamar furay y arroz negro, con topping de ceviche de mariscos.'},
{c:'Makis',id:'volcan',n:'Maki Volcán',p:26000,i:'assets/volcan.jpg',d:'Palmito apanado con queso crema y envuelto en aguacate, con salsa volcán, salsa spice, salsa tare y ajonjolí. 10 bocados.'},
{c:'Makis',id:'tataki',n:'Maki Salmón Tataki',p:30000,i:'assets/tataki.jpg',d:'Langostino furay y aguacate envueltos en salmón sopleteado estilo tataki, con salsa acevichada y furikake.'},
{c:'Makis',id:'panter',n:'Maki Black Panter',p:33000,i:'assets/panter.jpg',d:'Queso crema, aguacate y salmón en arroz negro, con topping de tártara de salmón.'},
{c:'Makis',id:'almond',n:'Maki Almond White',p:25000,i:'assets/almond.jpg',d:'Pollo teriyaki y aguacate envueltos en queso crema, con almendras tostadas y salsa tare. 10 piezas.'},
{c:'Makis',id:'huancaina',n:'Maki Huancaína',p:25000,i:'assets/huancaina.jpg',d:'Pollo furay y queso crema envueltos en aguacate, con salsa huancaína y papas hilo.'},
{c:'Makis',id:'veggie',n:'Maki Avocado Veggie',p:28000,i:'assets/veggie.jpg',d:'Aguacate, zanahoria caramelizada y pimentón ahumado envueltos en aguacate, con salsa de remolacha y quinua crocante.'},
{c:'Entradas',id:'ebi',n:'Ebi Mozzarella Furay',p:20000,i:'assets/ebi.jpg',d:'Langostinos rellenos de mozzarella, apanados en panko, con salsas de la casa.'},
{c:'Entradas',id:'kani',n:'Kani Mozzarella Furay',p:15000,i:'assets/kani.jpg',d:'Palitos de cangrejo rellenos de mozzarella, apanados en panko, con salsa acevichada.'},
{c:'Platos',id:'chaufa',n:'Arroz Chaufa',p:28000,i:'assets/chaufa.jpg',d:'Arroz salteado al wok con verduras, de mariscos o de pollo. Cuéntanos cuál quieres en las notas del pedido.'}];
const CATS=['Todos','Makis','Entradas','Platos'];
const C={},$=s=>document.querySelector(s),f=n=>'$'+n.toLocaleString('es-CO');
const rg=c=>$('#grid').innerHTML=M.filter(m=>c==='Todos'||m.c===c).map(m=>`<article class="card"><img src="${m.i}" alt="${m.n}" loading="lazy"><div><h3>${m.n}</h3><p>${m.d}</p><div class="pr" style="padding:0">${m.p?`<strong>${f(m.p)}</strong><button class="btn" data-add="${m.id}">Agregar</button>`:`<strong>Consultar</strong><a class="btn g" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Hola, ¿cuánto vale el '+m.n+'?')}">Preguntar precio</a>`}</div></div></article>`).join('');
$('#fl').innerHTML=CATS.map((c,i)=>`<button class="ch${i?'':' on'}" data-cat="${c}">${c}</button>`).join('');
$('#fl').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;document.querySelectorAll('.ch').forEach(x=>x.classList.toggle('on',x===b));rg(b.dataset.cat)};rg('Todos');
const dr=$('#dr'),ov=$('#ov'),tg=o=>{dr.classList.toggle('on',o);ov.classList.toggle('on',o)};
$('#abrir').onclick=()=>tg(1);$('#cerrar').onclick=ov.onclick=()=>tg(0);
document.querySelectorAll('[data-abrir]').forEach(b=>b.onclick=()=>tg(1));
addEventListener('keydown',e=>e.key==='Escape'&&tg(0));
function ui(){const L=M.filter(m=>C[m.id]);let t=0,n=0;
$('#items').innerHTML=L.length?L.map(m=>{t+=m.p*C[m.id];n+=C[m.id];return`<div class="it"><span>${m.n}<br><small>${f(m.p)}</small></span><span class="q"><button data-q="${m.id}" data-d="-1" aria-label="Quitar uno">−</button>${C[m.id]}<button data-q="${m.id}" data-d="1" aria-label="Agregar uno">+</button></span></div>`}).join(''):'<p class="nota">Tu pedido está vacío. Elige algo de la carta.</p>';
$('#tot').textContent=f(t);$('#n').textContent=n;$('#fn').textContent=n;$('#fab').hidden=!n;$('#env').disabled=!n}
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),q=e.target.closest('[data-q]');
if(a)agrega(a);
if(q){const k=q.dataset.q;C[k]=Math.max(0,(C[k]||0)+ +q.dataset.d);ui()}});
const fm=$('#fm'),sync=()=>{const t=fm.tipo.value,d=t==='Domicilio',l=t==='Comer en el local',e=fm.pago.value==='Efectivo';
$('#dir').hidden=!d;$('#dir').required=d;$('#pers').hidden=!l;
$('#nd').textContent=d?'El valor del domicilio te lo confirmamos por WhatsApp.':l?'Te confirmamos por WhatsApp y te esperamos en el local.':'Te avisamos por WhatsApp cuando esté listo para recoger.';
$('#cb').hidden=!e;$('#np').hidden=e};fm.addEventListener('change',sync);sync();
fm.onsubmit=e=>{e.preventDefault();const L=M.filter(m=>C[m.id]);if(!L.length)return;
const t=L.reduce((s,m)=>s+m.p*C[m.id],0),d=new FormData(fm);
const msg=`Hola Yūgō Sushi, quiero hacer un pedido:\n\n${L.map(m=>`• ${C[m.id]} x ${m.n} (${f(m.p*C[m.id])})`).join('\n')}\n\nTotal: ${f(t)}\nNombre: ${d.get('nombre')}\nCelular: ${d.get('tel')}\nEntrega: ${d.get('tipo')}${d.get('tipo')==='Comer en el local'&&d.get('pers')?' ('+d.get('pers')+' personas)':''}${d.get('tipo')==='Domicilio'?'\nDirección: '+d.get('dir'):''}\nPago: ${d.get('pago')}${d.get('pago')==='Efectivo'&&d.get('cambio')?' (paga con '+d.get('cambio')+')':''}${d.get('nota')?'\nNotas: '+d.get('nota'):''}`;
window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank');toast('Abriendo WhatsApp con tu pedido…')};
ui();

const FR=Array.from({length:152},(_,i)=>`assets/frames/f${String(i+1).padStart(3,'0')}.jpg`),N=FR.length,cv=$('#bg'),cx=cv.getContext('2d'),IM=FR.map((s,i)=>{const m=new Image();m.src=s;if(!i)m.onload=()=>draw(0);return m});
let cur=0,tgt=0,shown=-1;
function size(){const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;shown=-1}
function draw(i){const m=IM[i];if(!m||!m.complete||!m.naturalWidth)return;const W=cv.width,H=cv.height,k=Math.max(W/m.naturalWidth,H/m.naturalHeight),w=m.naturalWidth*k,h=m.naturalHeight*k;cx.imageSmoothingQuality='high';cx.drawImage(m,(W-w)/2,(H-h)/2,w,h);shown=i}
function scr(){const st=$('#story'),r=st.offsetHeight-innerHeight,y=scrollY,p=Math.min(1,Math.max(0,y/r));tgt=p*(N-1);
const caps=document.querySelectorAll('.cap'),ch=Math.min(3,Math.floor(p*4));caps.forEach((c,i)=>c.classList.toggle('on',i===ch));
$('#hint').style.opacity=y>40?0:1;$('#sh').style.opacity=Math.min(1,.7+Math.max(0,(y-r)/innerHeight)*.3)}
function loop(){cur+=(tgt-cur)*.14;const i=Math.round(cur);if(i!==shown)draw(i);requestAnimationFrame(loop)}
addEventListener('resize',size);addEventListener('scroll',scr,{passive:true});size();scr();draw(0);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)loop();else addEventListener('scroll',()=>{cur=tgt;draw(Math.round(cur))},{passive:true});

/* ===== Horario (zona horaria de Colombia). Cambia aquí las horas: ['abre','cierra'] en 24 h, o null si ese día no abren ===== */
const TZ='America/Bogota',DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const HORARIO={0:['16:30','22:00'],1:['16:30','22:00'],2:['16:30','22:00'],3:['16:30','22:00'],4:['16:30','22:00'],5:['16:30','22:00'],6:['16:30','22:00']};
const mn=t=>{const[a,b]=t.split(':');return +a*60+ +b},hr=t=>{let[a,b]=t.split(':').map(Number);const s=a>=12?'p. m.':'a. m.';a=a%12||12;return a+':'+String(b).padStart(2,'0')+' '+s};
function ahora(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:TZ,weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),m:(+p.hour%24)*60+ +p.minute}}
function estado(){const{d,m}=ahora(),h=HORARIO[d];
if(h&&m>=mn(h[0])&&m<mn(h[1]))return{on:1,corto:'Abierto',largo:'Abierto ahora · cierra a las '+hr(h[1])};
if(h&&m<mn(h[0]))return{on:0,corto:'Cerrado',largo:'Cerrado · abre hoy a las '+hr(h[0])};
for(let k=1;k<=7;k++){const x=HORARIO[(d+k)%7];if(x)return{on:0,corto:'Cerrado',largo:'Cerrado · abre '+(k===1?'mañana':'el '+DIA[(d+k)%7])+' a las '+hr(x[0])}}
return{on:0,corto:'Cerrado',largo:'Cerrado'}}
function pintaHorario(){const e=estado(),d=ahora().d;
for(const[id,t]of[['#est1',e.corto],['#est2',e.largo]]){const n=$(id);n.className='ab '+(e.on?'on':'off');n.innerHTML='<i></i><span>'+t+'</span>'}
$('#hl').innerHTML=[1,2,3,4,5,6,0].map(k=>`<li class="${k===d?'hoy':''}"><span>${DIA[k][0].toUpperCase()+DIA[k].slice(1)}</span><span>${HORARIO[k]?hr(HORARIO[k][0])+' – '+hr(HORARIO[k][1]):'Cerrado'}</span></li>`).join('')}
pintaHorario();setInterval(pintaHorario,30000);

/* ===== Carrito animado ===== */
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function bump(el){if(rm)return;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}
let tt;function toast(t){const s=$('#ts');s.textContent=t;s.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>s.classList.remove('on'),2000)}
function agrega(b){const id=b.dataset.add,m=M.find(x=>x.id===id);C[id]=(C[id]||0)+1;ui();
toast(m.n+' agregado · '+C[id]+' en tu pedido');b.textContent='Agregado ✓';setTimeout(()=>b.textContent='Agregar',1300);
const dst=$('#fab');if(rm){return}
const a=b.getBoundingClientRect(),z=dst.getBoundingClientRect(),d=document.createElement('div');d.className='fly';d.style.backgroundImage='url("'+m.i+'")';
d.style.left=a.left+a.width/2-22+'px';d.style.top=a.top+a.height/2-22+'px';document.body.appendChild(d);
d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${z.left+z.width/2-a.left-a.width/2}px,${z.top+z.height/2-a.top-a.height/2}px) scale(.3)`,opacity:.8}],{duration:650,easing:'cubic-bezier(.45,-.15,.7,.6)'}).onfinish=()=>{d.remove();bump(dst);bump($('#abrir'))}}
/* ===== Términos, cookies y mapa ===== */
document.addEventListener('click',e=>{const o=e.target.closest('[data-dlg]');if(o){$('#'+o.dataset.dlg).showModal();return}
if(e.target.closest('[data-cerrar]'))e.target.closest('dialog').close()});
document.querySelectorAll('dialog').forEach(x=>x.addEventListener('click',e=>{if(e.target===x)x.close()}));
$('#fab').onclick=()=>tg(1);
const loadMap=()=>{const f=document.querySelector('.mp iframe');if(!f.src)f.src=f.dataset.src;f.hidden=false;$('#mpf').hidden=true};
const KC='yugo_cookies';let ck=null;try{ck=localStorage.getItem(KC)}catch(e){}
const setCk=v=>{try{localStorage.setItem(KC,v)}catch(e){}$('#ck').hidden=true;if(v==='all')loadMap()};
if(ck==='all')loadMap();if(!ck)$('#ck').hidden=false;
$('#cka').onclick=()=>setCk('all');$('#ckn').onclick=()=>setCk('min');$('#mpb').onclick=loadMap;
