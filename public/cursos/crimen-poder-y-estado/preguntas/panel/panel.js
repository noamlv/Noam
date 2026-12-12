const byId=id=>document.getElementById(id);
const access=byId('access'), board=byId('board'), queue=byId('queue'), live=byId('live');
const endpoint='/api/cursos/preguntas';
const bootstrap=new URLSearchParams(location.hash.slice(1)).get('acceso');
const teacherView=Boolean(bootstrap)||new URLSearchParams(location.search).get('docente')==='1';
const publicFeed=endpoint+'?vista=publica';
let timer=0, epoch=0, questions=[], known=new Set(), answeredOnly=false, first=true, busy=false;
const clock=new Intl.DateTimeFormat('es-PE',{hour:'2-digit',minute:'2-digit',timeZone:'America/Lima'});
const day=new Intl.DateTimeFormat('es-PE',{dateStyle:'full',timeZone:'America/Lima'});
async function request(data){
 const options={cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(11000)};
 if(data){options.method='POST';options.headers={'Content-Type':'application/json'};options.body=JSON.stringify(data);}
 const res=await fetch(data || teacherView ? endpoint : publicFeed,options);const body=await res.json();
 if(!res.ok)throw Object.assign(Error(body.error||'No se pudo completar la solicitud.'),{code:res.status});
 return body;
}
function displayLogin(){
 clearTimeout(timer);epoch++;known.clear();questions=[];first=true;queue.replaceChildren();board.hidden=true;access.hidden=false;byId('loading').hidden=true;
}
function connection(online){live.textContent=online?'En vivo':'Reconectando…';live.classList.toggle('off',!online);}
function card(q){
 const li=document.createElement('li');li.className='qcard';li.dataset.id=q.id;
 const head=document.createElement('div');head.className='headrow';
 const who=document.createElement('span');who.className='who';who.textContent=q.nombre;
 const time=document.createElement('time');time.dateTime=q.creada;time.textContent=clock.format(new Date(q.creada));
 const text=document.createElement('p');text.className='text';text.textContent=q.pregunta;
 head.append(who,time);li.append(head,text);
 if (!teacherView) return li;
 const action=document.createElement('button');action.className='quiet';action.type='button';
 action.addEventListener('click',()=>mark(q.id,action));
 li.append(action);return li;
}
function paint(arrivals=new Set()){
 const pending=questions.filter(q=>!q.respondida).length;
 byId('pending').querySelector('span').textContent=pending;
 byId('answered').querySelector('span').textContent=questions.length-pending;
 byId('pending').setAttribute('aria-pressed',String(!answeredOnly));byId('answered').setAttribute('aria-pressed',String(answeredOnly));
 const visible=questions.filter(q=>Boolean(q.respondida)===answeredOnly);
 const visibleIds=new Set(visible.map(q=>q.id));
 const nodes=new Map([...queue.children].map(node=>[node.dataset.id,node]));
 for(const [id,node] of nodes)if(!visibleIds.has(id))node.remove();
 visible.forEach((q,i)=>{
   let node=nodes.get(q.id);
   if(!node){node=card(q);if(arrivals.has(q.id))node.classList.add('fresh');}
   const at=queue.children[i];if(at!==node)queue.insertBefore(node,at||null);
   if (teacherView) node.querySelector('button').textContent=q.respondida?'Volver a pendientes':'Marcar como respondida';
 });
 byId('empty').hidden=visible.length>0;
 byId('empty').textContent=answeredOnly?'Aún no hay preguntas respondidas.':questions.length?'Todas las preguntas tienen respuesta.':'Las preguntas aparecerán aquí cuando alguien las envíe.';
}
function apply(data){
 const arrivals=new Set(first?[]:data.preguntas.filter(q=>!known.has(q.id)).map(q=>q.id));
 known=new Set(data.preguntas.map(q=>q.id));questions=data.preguntas;first=false;paint(arrivals);
 if(arrivals.size)byId('status').textContent=arrivals.size===1?'Llegó una pregunta.':'Llegaron '+arrivals.size+' preguntas.';
 byId('date').textContent=day.format(new Date(data.dia+'T12:00:00-05:00'));
 byId('manage').hidden=teacherView;
 byId('project').hidden=!teacherView;byId('logout').hidden=!teacherView;byId('teacher-label').hidden=!teacherView;
 access.hidden=true;board.hidden=false;byId('loading').hidden=true;connection(true);
}
function schedule(ms=2500){clearTimeout(timer);if(!document.hidden)timer=setTimeout(refresh,ms);}
async function refresh(){
 if(busy)return;
 const version=++epoch;
 try{const data=await request();if(version!==epoch)return;apply(data);}
 catch(e){if(version!==epoch)return;if(e.code===401){displayLogin();return;}connection(false);if(board.hidden){byId('loading').hidden=false;byId('loading').textContent='Intentando conectar con el panel…';}}
 if(version===epoch)schedule();
}
async function mark(id,button){
 if(busy)return;
 const q=questions.find(x=>x.id===id);if(!q)return;
 busy=true;epoch++;clearTimeout(timer);button.disabled=true;
 try{apply(await request({accion:'marcar',id,respondida:!q.respondida}));byId('status').textContent=q.respondida?'La pregunta volvió a pendientes.':'Pregunta marcada como respondida.';}
 catch(e){if(e.code===401){displayLogin();return;}byId('status').textContent='No se pudo actualizar la pregunta. Inténtalo nuevamente.';}
 finally{busy=false;button.disabled=false;if(!board.hidden)schedule();}
}
async function login(key){
 byId('login-msg').textContent='';const btn=byId('login').querySelector('button');btn.disabled=true;
 try{await request({accion:'acceso',clave:key});byId('key').value='';await refresh();}
 catch(e){displayLogin();byId('login-msg').textContent=e.code===401?'La clave no coincide.':'No se pudo abrir la sesión. Inténtalo nuevamente.';}
 finally{btn.disabled=false;}
}
byId('login').onsubmit=e=>{e.preventDefault();login(byId('key').value.trim());};
byId('pending').onclick=()=>{answeredOnly=false;paint();};
byId('answered').onclick=()=>{answeredOnly=true;paint();};
byId('logout').onclick=async()=>{epoch++;clearTimeout(timer);try{await request({accion:'salir'});location.replace(location.pathname);}catch{byId('status').textContent='No se pudo cerrar la sesión.';schedule();}};
document.addEventListener('visibilitychange',()=>{clearTimeout(timer);if(!document.hidden&&!board.hidden)refresh();});
if(bootstrap){history.replaceState(null,'',location.pathname+'?docente=1');login(bootstrap);}
else refresh();
