import { allowRequest } from '@/lib/rate-limit';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
const database = 'https://gtxbwhzqkcssqeroclmf.supabase.co';
const publishableKey = 'sb_publishable_CnkSde7TgR75ZlN5ssuB7A_gWJ2S13S';
const cookie = 'bg_aula_docente';
const sessionPath = '/api/cursos/preguntas';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {status, headers: {'Cache-Control': 'private, no-store', 'Vary': 'Cookie'}});
}
async function rpc(name: string, params: Record<string,unknown>) {
  const res = await fetch(database + '/rest/v1/rpc/' + name, {
    method: 'POST', cache: 'no-store', signal: AbortSignal.timeout(7500),
    headers: { apikey: publishableKey, 'Content-Type':'application/json' },
    body: JSON.stringify(params)
  });
  if (!res.ok) throw new Error('database');
  return await res.json();
}
async function panel(clave: string, accion: string, id: string | null = null, respondida: boolean | null = null) {
  return rpc('bg_aula_panel', {p_clave:clave,p_accion:accion,p_id:id,p_estado:respondida});
}
const unavailable = () => reply({error:'No se pudo conectar con el aula. Vuelve a intentarlo.'},503);

export async function GET(req: NextRequest) {
  if (req.nextUrl.searchParams.get('vista') === 'publica') {
    try {
      const data = await rpc('bg_aula_muro', {});
      return NextResponse.json(data, {headers: {
        'Cache-Control': 'no-store',
        'Vercel-CDN-Cache-Control': 'public, s-maxage=2',
      }});
    } catch { return unavailable(); }
  }
  const key=req.cookies.get(cookie)?.value;
  if (!key) return reply({error:'Se necesita acceso docente.'},401);
  try {
    const data=await panel(key,'listar');
    return data.estado==='ok' ? reply(data) : reply({error:'Se necesita acceso docente.'},401);
  } catch { return unavailable(); }
}
export async function POST(req: NextRequest) {
  const origin=req.headers.get('origin');
  if (origin) {
    let source: URL;
    try { source = new URL(origin); } catch { return reply({error:'Origen no válido.'},403); }
    const sameHost = source.host === req.headers.get('host') || source.origin === req.nextUrl.origin;
    if (!sameHost || (process.env.NODE_ENV === 'production' && source.protocol !== 'https:')) {
      return reply({error:'Origen no válido.'},403);
    }
  }
  if (!req.headers.get('content-type')?.startsWith('application/json') || Number(req.headers.get('content-length'))>12000)
    return reply({error:'Formato no válido.'},400);
  let body;
  try { const raw=await req.text();if(raw.length>12000)return reply({error:'Texto demasiado largo.'},413);body=JSON.parse(raw); }
  catch { return reply({error:'Revisa los datos enviados.'},400); }
  if (!body || typeof body!=='object') return reply({error:'Revisa los datos enviados.'},400);
  try {
    if(body.accion==='enviar'){
      if(!allowRequest(req.headers,'bg-aula-send',250,60000))return reply({error:'Espera un momento y vuelve a intentarlo.'},429);
      if(!uuid.test(body.envio)||!uuid.test(body.visitante)||typeof body.nombre!=='string'||typeof body.pregunta!=='string')return reply({error:'Revisa tu pregunta.'},400);
      const operation = body.publica === true ? 'bg_aula_publicar' : 'bg_aula_enviar';
      const data=await rpc(operation,{p_envio:body.envio,p_visitante:body.visitante,p_nombre:body.nombre,p_pregunta:body.pregunta});
      if(data.estado==='espera')return reply({error:'Espera unos segundos antes de enviar otra pregunta.'},429);
      return data.estado==='recibida'?reply({estado:'recibida'}):reply({error:'Escribe entre 3 y 420 caracteres. El nombre admite hasta 48.'},400);
    }
    const settings={httpOnly:true,secure:process.env.NODE_ENV==='production'||req.nextUrl.protocol==='https:',sameSite:'strict' as const,path:sessionPath,maxAge:60*60*18};
    if(body.accion==='acceso'){
      if(!allowRequest(req.headers,'bg-aula-login',15,60000))return reply({error:'Espera un minuto antes de probar otra clave.'},429);
      if(typeof body.clave!=='string'||body.clave.length>150)return reply({error:'Clave no válida.'},401);
      const result=await panel(body.clave,'acceso');
      if(result.estado!=='ok')return reply({error:'Clave no válida.'},401);
      const response=reply({estado:'ok'});response.cookies.set(cookie,body.clave,settings);return response;
    }
    if(body.accion==='salir'){const response=reply({estado:'ok'});response.cookies.set(cookie,'',{...settings,maxAge:0});return response;}
    if(body.accion==='marcar'){
      const key=req.cookies.get(cookie)?.value;
      if(!key)return reply({error:'Se necesita acceso docente.'},401);
      if(!uuid.test(body.id)||typeof body.respondida!=='boolean')return reply({error:'Pregunta no válida.'},400);
      const data=await panel(key,'marcar',body.id,body.respondida);
      if(data.estado==='no_autorizado')return reply({error:'Se necesita acceso docente.'},401);
      return data.estado==='ok'?reply(data):reply({error:'La pregunta ya no pertenece a esta jornada.'},404);
    }
    return reply({error:'Acción no válida.'},400);
  }catch{return unavailable();}
}
