const ask = document.querySelector('#ask');
const field = document.querySelector('#question');
const nameField = document.querySelector('#name');
const message = document.querySelector('#message');
const send = ask.querySelector('button');
const base = '/api/cursos/preguntas';
let visitor = crypto.randomUUID();
let retry = null;
try {
  visitor = localStorage.getItem('bg-visitor') || visitor;
  localStorage.setItem('bg-visitor', visitor);
  const saved = JSON.parse(sessionStorage.getItem('bg-draft') || 'null');
  if (saved) { nameField.value=saved.nombre||''; field.value=saved.pregunta||'';retry=saved.envio? saved:null; }
} catch { /* Private browsing still permits sending. */ }
function save(data){try{sessionStorage.setItem('bg-draft',JSON.stringify(data));}catch{}}
function update(){
  document.querySelector('#length').textContent=field.value.length+' / 420';
}
ask.addEventListener('input',()=>{retry=null;save({nombre:nameField.value,pregunta:field.value});update();});
update();
ask.addEventListener('submit',async event=>{
  event.preventDefault();if(send.disabled)return;
  const nombre=nameField.value.trim(), pregunta=field.value.trim();
  if(pregunta.length<3){message.textContent='Escribe al menos tres caracteres.';field.focus();return;}
  const data=retry||{nombre,pregunta,envio:crypto.randomUUID()};retry=data;save(data);
  send.disabled=true;send.textContent='Enviando…';message.textContent='';ask.setAttribute('aria-busy','true');
  try{
    const response=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,visitante:visitor,accion:'enviar',publica:ask.dataset.visibilidad==='publica'}),signal:AbortSignal.timeout(12000)});
    const result=await response.json();if(!response.ok||result.estado!=='recibida')throw Error(result.error||'No se pudo confirmar el envío.');
    retry=null;save({nombre,pregunta:''});field.value='';update();
    document.querySelector('#compose').hidden=true;const done=document.querySelector('#sent');done.hidden=false;done.focus();
  }catch(error){message.classList.add('error');message.textContent=error.name==='TypeError'||error.name==='TimeoutError'?'No se pudo confirmar el envío. Tu pregunta sigue aquí para volver a intentarlo.':error.message;}
  finally{send.disabled=false;send.textContent='Publicar pregunta';ask.removeAttribute('aria-busy');}
});
document.querySelector('#again').onclick=()=>{document.querySelector('#sent').hidden=true;document.querySelector('#compose').hidden=false;field.focus();};
