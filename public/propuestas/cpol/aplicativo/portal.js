"use strict";
const $ = (selector, root = document) => root.querySelector(selector);
const app = $("#app");
const modal = $("dialog");
const key = "cpol.aplicativo.demo.v1";
const regions = ["Lima", "Arequipa", "La Libertad", "Lambayeque", "Apurímac"];
const guide = "https://www.cpolperu.org.pe/tr%C3%A1mite-de-colegiatura";
const rates = [
  ["Regular", "850.00"],
  ["Descuento del 15 %", "722.50"],
  ["Miembro fundador", "310.00"],
];
const documents = [
  "Solicitud al decano departamental (Anexo 1)",
  "Título profesional en Ciencia Política o equivalente reconocido",
  "Constancia de verificación del título en SUNEDU",
  "Comprobante del derecho de colegiatura",
  "Acreditación de ausencia de condena firme por delito doloso",
  "Copia del DNI o carné de extranjería",
  "Fotografía digital tamaño pasaporte",
];
const symbols = {
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 15v2"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  prev: '<path d="m15 6-6 6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  minus: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
  cross: '<path d="m6 6 12 12M6 18 18 6"/>',
  building: '<path d="M3 9h18L12 3 3 9ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20"/>',
  filter:
    '<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1 1-5ZM14 6l4 4"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
};
function icon(name) {
  return (
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    symbols[name] +
    "</svg>"
  );
}
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
const code = (n) => "CPOL-" + String(n).padStart(5, "0");
function seed() {
  const names = [
    "Valeria Mendoza Torres",
    "Diego Salazar Ríos",
    "Camila Vásquez León",
    "Andrés Paredes Silva",
    "Lucía Quispe Huamán",
    "Sebastián Flores García",
    "Mariana Castillo Cruz",
    "Alonso Romero Díaz",
    "Daniela Pérez Soto",
    "Rodrigo Vera López",
    "Paola Vargas Peña",
    "Matías Cáceres Ibáñez",
    "Elena Delgado Chávez",
    "Renato Rojas Núñez",
    "Natalia Reyes Ruiz",
    "Álvaro Cabrera Gil",
    "Luciana Ramos León",
    "Martín Ponce Medina",
    "Gabriela Castro Valle",
    "Felipe Palacios Meza",
    "Isabel Vega Lazo",
    "Manuel Torres Pino",
    "Inés Robles Luna",
    "Santiago Soto Paz",
    "Clara Aguirre Vera",
  ];
  const members = names.map((name, i) => ({
    name,
    number: 1248 - i,
    region: regions[i % 5],
    active: i !== 17,
    enabled: ![2, 6, 9, 11, 17, 23].includes(i),
    date: "2026-11-" + String(28 - i).padStart(2, "0"),
  }));
  return { members, requests: [] };
}
function load() {
  try {
    return JSON.parse(localStorage.getItem(key)) || seed();
  } catch {
    return seed();
  }
}
let db = load();
let scope = "Lima";
let tab = "padron";
let query = "",
  filter = "",
  statusFilter = "",
  page = 1;
let draft = {},
  step = 0;
let toastTimer;
const today = () => new Date().toLocaleDateString("sv-SE");
const publicView = () => location.hash.split("/")[0] !== "#gestion";
const isNational = () => scope === "Nacional";
function notify(text) {
  clearTimeout(toastTimer);
  $("#toast").textContent = text;
  toastTimer = setTimeout(() => ($("#toast").textContent = ""), 4200);
}
function save(message) {
  try {
    localStorage.setItem(key, JSON.stringify(db));
    notify(message);
  } catch {
    notify("Cambios disponibles solo en esta pestaña.");
  }
}
function clearSearch() {
  query = filter = statusFilter = "";
  page = 1;
}
function options(list, selected) {
  return list
    .map(
      (item) =>
        "<option " +
        (item === selected ? "selected" : "") +
        ">" +
        esc(item) +
        "</option>",
    )
    .join("");
}
function selector(id, label, list, value, symbol) {
  return `<label class="select">${icon(symbol)}<select id="${id}" aria-label="${label}"><option value="">${label}</option>${options(list, value)}</select>${icon("down")}</label>`;
}
function badge(member) {
  const positive = member.active && member.enabled;
  return `<span class="badge ${positive ? "good" : "off"}">${icon(positive ? "ok" : "minus")}${positive ? "Habilitado" : "No habilitado"}</span>`;
}
function identity(m) {
  const initials = m.name
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0])
    .join("");
  return `<span class="avatar tone${m.number % 5}">${esc(initials)}</span><strong>${esc(m.name)}</strong>`;
}
function show(title, content) {
  modal.innerHTML = `<div class="row"><h2 id="dialogTitle">${title}</h2><button class="plain" aria-label="Cerrar" data-action="close">${icon("cross")}</button></div>${content}`;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function hero() {
  return `<div class="hero"><div class="wrap">
    <div class="heroText">
      <h1>Consulta de colegiados</h1>
      <p>Verifica la colegiatura y la habilitación profesional en todo el Perú.</p>
      <form class="search" id="search">${icon("search")}<input type="search" id="q" aria-label="Nombre, apellido o número de colegiatura" placeholder="Nombre, apellido o número de colegiatura" value="${esc(query)}"><button class="primary">Buscar</button></form>
      <div class="examples">Prueba con <button data-example="Mendoza">Mendoza</button> o <button data-example="CPOL-01246">CPOL-01246</button></div>
    </div>
    <img src="red.svg" alt="Red de los cinco consejos departamentales del Perú">
  </div></div>`;
}
function directory() {
  const internal = !publicView();
  return `<section class="directory ${internal ? "" : "wrap"}">
    <div class="tools">
    ${internal ? `<label class="compact">${icon("search")}<input type="search" id="q" placeholder="Buscar en el padrón" aria-label="Buscar en el padrón" value="${esc(query)}"></label>` : '<h2 id="listTitle">Padrón nacional</h2>'}
    <div class="filters">
    ${!internal || isNational() ? selector("region", "Todos los departamentos", regions, filter, "pin") : ""}
    ${selector("status", "Todos los estados", ["Habilitado", "No habilitado"], statusFilter, "filter")}
    </div></div>
    <div id="results" aria-live="polite"></div>
  </section>`;
}
function results() {
  const internal = !publicView();
  const region = internal && !isNational() ? scope : filter;
  const terms = norm(query)
    .replace(/cpol[\s-]*/g, "")
    .split(/\s+/);
  const rows = db.members.filter(
    (m) =>
      (!region || m.region === region) &&
      (!statusFilter || m.enabled === (statusFilter === "Habilitado")) &&
      terms.every((t) => norm(m.name + " " + code(m.number)).includes(t)),
  );
  const count = rows.length;
  const first = (page - 1) * 6;
  const narrowed = !!(query || filter || statusFilter);
  if ($("#listTitle"))
    $("#listTitle").textContent = narrowed
      ? "Resultados de búsqueda"
      : "Padrón nacional";
  const head = narrowed
    ? `<div class="matches">${count} ${count === 1 ? "coincidencia" : "coincidencias"} <button class="link" data-action="clear">Limpiar búsqueda</button></div>`
    : "";
  $("#results").innerHTML =
    head +
    (count
      ? `<div class="sheet">
    <div class="grid columns"><span>Nombres y apellidos</span><span>N.º de colegiatura</span><span>Consejo departamental</span><span>Habilitación</span><span></span></div>
    ${rows
      .slice(first, first + 6)
      .map(
        (m) => `<button class="grid person" data-member="${m.number}">
      <span class="identity">${identity(m)}</span><span class="num">${code(m.number)}</span>
      <span class="region">${m.region}</span>${badge(m)}${icon(internal && !isNational() ? "edit" : "next")}
    </button>`,
      )
      .join("")}
    <div class="pager"><span>${first + 1}–${Math.min(first + 6, count)} de ${count} registros</span>
    <div><button aria-label="Anterior" data-page="-1" ${page === 1 ? "disabled" : ""}>${icon("prev")}</button>
    <span>${page} / ${Math.ceil(count / 6)}</span><button aria-label="Siguiente" data-page="1" ${first + 6 >= count ? "disabled" : ""}>${icon("next")}</button></div></div></div>`
      : `<div class="card empty"><h3>No se encontraron registros</h3><p>Revisa el nombre, el número de colegiatura o los filtros.</p></div>`);
}
function details(m) {
  show(
    "Ficha de colegiatura",
    `<div class="profile">${identity(m)}</div>
    <dl><dt>N.º de colegiatura</dt><dd>${code(m.number)}</dd><dt>Consejo departamental</dt><dd>${m.region}</dd>
    <dt>Colegiatura</dt><dd>${m.active ? "Vigente" : "De baja"}</dd><dt>Habilitación</dt><dd>${badge(m)}</dd>
    <dt>Última actualización</dt><dd>${m.date.split("-").reverse().join("/")}</dd></dl>
    <div class="actions"><button class="secondary" data-action="close">Cerrar</button>
    ${publicView() ? "" : `<button class="primary" data-public="${m.number}">Ver consulta pública</button>`}</div>`,
  );
}
function edit(m) {
  show(
    m ? "Actualizar registro" : "Registrar colegiado",
    `<form id="edit" data-id="${m?.number || ""}">
    <p>Consejo Departamental de ${scope}</p>
    <label>Nombres y apellidos<input name="name" required maxlength="90" value="${esc(m?.name)}"></label>
    <label>N.º de colegiatura asignado por el Consejo Nacional<input name="number" required pattern="[0-9]{1,7}" inputmode="numeric" placeholder="Ej. 01352" value="${m?.number || ""}" ${m ? "readonly" : ""}></label>
    <label>Colegiatura<select name="active" id="active">${options(["Vigente", "De baja"], m && !m.active ? "De baja" : "Vigente")}</select></label>
    <label>Habilitación<select name="enabled" id="enabled" ${m && !m.active ? "disabled" : ""}>${options(["No habilitado", "Habilitado"], m?.enabled ? "Habilitado" : "No habilitado")}</select></label>
    <p class="error" role="alert"></p><div class="actions"><button type="button" class="secondary" data-action="close">Cancelar</button><button class="primary">Guardar en el padrón</button></div></form>`,
  );
}
function saveMember(form) {
  const data = new FormData(form);
  const name = data.get("name").trim().replace(/\s+/g, " ");
  const number = Number(data.get("number"));
  const m = db.members.find((item) => item.number === number);
  if (!name.includes(" ") || !number)
    return ($(".error").textContent =
      "Indica nombres, apellidos y un número válido.");
  if (m && !form.dataset.id)
    return ($(".error").textContent =
      "El número ya figura en el padrón nacional.");
  if (
    form.dataset.id &&
    (!m || m.region !== scope || number !== Number(form.dataset.id))
  )
    return;
  const active = data.get("active") === "Vigente";
  const member = {
    name,
    number,
    region: scope,
    active,
    enabled: active && data.get("enabled") === "Habilitado",
    date: today(),
  };
  const linked = db.requests.find((r) => r.number === number && r.history);
  if (linked) {
    if (member.enabled !== m.enabled)
      logEvent(
        linked,
        member.enabled ? "Habilitación confirmada" : "Habilitación desactivada",
      );
    if (member.active !== m.active)
      logEvent(
        linked,
        member.active ? "Colegiatura reactivada" : "Baja registrada",
      );
    linked.name = member.name;
  }
  db.members = [member, ...db.members.filter((item) => item.number !== number)];
  save("Registro actualizado en el padrón nacional.");
  clearSearch();
  render();
  details(member);
}
const stages = [
  "Revisión departamental",
  "Numeración nacional",
  "Colegiatura registrada",
];
function requirements(person) {
  return person.rate === 1
    ? [...documents, "Carné vigente para el descuento"]
    : documents;
}
function annex(person) {
  return `<details><summary>Ver solicitud de inscripción · Anexo 1</summary>
    <p>Señor(a) decano(a) del Consejo Departamental de ${person.region}</p>
    <p>Yo, ${esc(person.name)}, con ${esc(person.type)} N.º ${esc(person.idDoc)}, solicito mi inscripción en el Colegio de Politólogos del Perú, filial ${person.region}. Adjunto los documentos para su revisión y posterior remisión al Consejo Nacional para la emisión del número de colegiatura y las credenciales.</p>
    <p>${person.region}, ${(person.date || today()).split("-").reverse().join("/")}</p></details>`;
}
function input(label, name, extra = "") {
  return `<label>${label}<input name="${name}" required maxlength="90" value="${esc(draft[name])}" ${extra}></label>`;
}
function applicant() {
  return `<div class="row"><h2>Datos del solicitante</h2><button type="button" class="link" data-action="sample">Usar un ejemplo</button></div>
    <label>Consejo departamental<select name="region">${options(regions, draft.region)}</select></label>
    ${input("Nombres y apellidos", "name")}
    <div class="pair"><label>Documento<select name="type" id="docType">${options(["DNI", "Carné de extranjería"], draft.type)}</select></label>
    ${input("Número de documento", "idDoc", 'id="idDoc"')}</div>
    ${input("Correo electrónico", "email", 'type="email"')}
    ${input("Universidad que otorgó el título", "university")}`;
}
function payment() {

  return `<h2>Derecho de colegiatura</h2><label>Modalidad<select id="rate" name="rate">${rates.map(([name], i) => `<option value="${i}" ${i === draft.rate ? "selected" : ""}>${name}</option>`).join("")}</select></label>
    <p id="rateDetail" class="hint">${draft.rate === 1 ? "Descuento del 15 % con carné vigente de CONADIS, FF. AA. o Bomberos." : ""}</p><div class="amount"><span>${draft.region}</span><strong id="amount">S/ ${rates[draft.rate || 0][1]}</strong></div>
    <p>El pago se simula para la filial de ${draft.region}.</p>
    <p class="hint">Para esta demostración, usa el comprobante de ejemplo del siguiente paso. No realices una transferencia.</p>
    <a href="${guide}" target="_blank" rel="noopener">Consultar la guía del CPOL ↗</a>`;
}
function attachments() {
  return `<div class="row"><h2>Documentos</h2><button class="link" type="button" data-action="attach">Usar archivos de ejemplo</button></div>
    ${annex(draft)}
    <p class="hint">Si presentas el Certificado Único Laboral, debe tener como máximo tres meses de antigüedad.</p>
    ${requirements(draft)
      .map(
        (d, i) =>
          `<div class="upload"><span>${d}</span><button type="button" data-file="${i}" class="link ${draft.files[i] ? "attached" : ""}">${draft.files[i] ? icon("check") + "Adjunto" : "Adjuntar"}</button></div>`,
      )
      .join("")}
    <div class="hint" id="uploadHint">Cada botón adjunta un archivo de ejemplo.</div>`;
}
function review() {
  return `<h2>Revisar solicitud</h2><dl><dt>Solicitante</dt><dd>${esc(draft.name)}</dd><dt>Consejo</dt><dd>${draft.region}</dd>
    <dt>Universidad</dt><dd>${esc(draft.university)}</dd><dt>Correo</dt><dd>${esc(draft.email)}</dd><dt>Derecho</dt><dd>S/ ${rates[draft.rate][1]}</dd>
    <dt>Documentos adjuntos</dt><dd>${requirements(draft).length}</dd></dl>${annex(draft)}<p class="hint">El expediente quedará en la bandeja de ${draft.region} de esta demostración.</p>`;
}
function application() {
  const steps = ["Datos", "Pago", "Documentos", "Revisión"];
  return `<section class="wrap inner narrow"><div class="row"><h1>Solicitud de colegiatura</h1><button class="link" data-action="track">Seguir expediente</button></div>
    <ol class="steps">${steps.map((name, i) => `<li class="${i <= step ? "current" : ""}"><span>${i < step ? icon("check") : i + 1}</span>${name}</li>`).join("")}</ol>
    <form id="application" class="card" autocomplete="off">${[applicant, payment, attachments, review][step]()}
    <p class="error" role="alert"></p><div class="actions">${step ? '<button class="secondary" type="button" data-action="back">Atrás</button>' : ""}
    <button class="primary">${step === 3 ? "Presentar solicitud" : "Continuar"}${icon("arrow")}</button></div></form></section>`;
}
function docRules() {
  const dni = $("#docType").value === "DNI";
  $("#idDoc").pattern = dni ? "[0-9]{8}" : "[A-Za-z0-9]{6,12}";
  $("#idDoc").title = dni ? "Ocho dígitos" : "Entre 6 y 12 letras o números";
}
function proceed(form) {
  if (step === 0) {
    Object.assign(draft, Object.fromEntries(new FormData(form)));
    draft.name = draft.name.trim().replace(/\s+/g, " ");
    if (!draft.name.includes(" ") || !draft.university.trim())
      return ($(".error").textContent =
        "Completa los nombres, apellidos y universidad.");
    if (
      db.requests.some(
        (r) => r.type === draft.type && norm(r.idDoc) === norm(draft.idDoc),
      )
    )
      return ($(".error").textContent =
        "Ya existe una solicitud para este documento. Consulta el expediente o usa otro ejemplo.");
  }
  if (step === 1) draft.rate = Number($("#rate").value);
  if (step === 2 && !requirements(draft).every((d, i) => draft.files[i]))
    return ($(".error").textContent =
      "Faltan documentos. Puedes usar los archivos de ejemplo.");
  if (step === 3) {
    if (
      db.requests.some(
        (r) => r.type === draft.type && norm(r.idDoc) === norm(draft.idDoc),
      )
    )
      return ($(".error").textContent =
        "Ya existe un expediente para este documento.");
    const id = "EXP-" + String(1001 + db.requests.length);
    db.requests.unshift({ ...draft, id, stage: 0, date: today() });
    save("Solicitud registrada en " + draft.region + ".");
    step = 0;
    draft = { files: [] };
    location.hash = "expediente/" + id;
    return;
  }
  step++;
  render();
}
function tracking() {
  show(
    "Seguimiento de expediente",
    `<form id="tracking"><label>Código de expediente<input name="code" placeholder="EXP-1001" required value="${db.requests[0]?.id || ""}"></label><p class="error" role="alert"></p><div class="actions"><button class="primary">Consultar</button></div></form>`,
  );
}
function receipt(r) {
  if (r?.history) return followRequest(r);
  if (!r)
    return '<div class="wrap inner"><h2>Expediente no encontrado</h2><a href="#colegiatura">Volver a colegiatura</a></div>';
  return `<section class="wrap inner narrow"><div class="card">
    <div class="success">${icon("ok")} ${r.stage === 2 ? "Inscripción registrada" : "Solicitud recibida"}</div><h1>${r.id}</h1>
    <p>${esc(r.name)} · Consejo Departamental de ${r.region}</p>
    <ol class="progress">${stages.map((s, i) => `<li class="${i <= r.stage ? "current" : ""}">${icon(i <= r.stage ? "ok" : "minus")}${s}</li>`).join("")}</ol>
    ${
      r.stage === 2
        ? `<p>Tu número es <strong>${code(r.number)}</strong>. El consejo departamental coordinará la juramentación.</p><button class="primary" data-public="${r.number}">Consultar en el padrón</button>`
        : `<button class="primary" data-work="${r.id}">Ver en ${r.stage === 1 ? "el Consejo Nacional" : r.region}${icon("arrow")}</button>`
    }
    <div class="actions"><a href="#colegiatura">Nueva solicitud</a></div></div></section>`;
}
function evaluate(r) {
  if (r.history) return openCase(r, scope);
  const canReview = r.stage === 0 && r.region === scope;
  const canAssign = r.stage === 1 && isNational();
  const next = Math.max(...db.members.map((m) => m.number)) + 1;
  show(
    "Expediente " + r.id,
    `<h3>${esc(r.name)}</h3><p>${r.region} · ${stages[r.stage]}</p>
    <dl><dt>Universidad</dt><dd>${esc(r.university)}</dd><dt>Modalidad</dt><dd>${rates[r.rate][0]}</dd><dt>Comprobante</dt><dd>S/ ${rates[r.rate][1]}</dd></dl>
    ${annex(r)}
    <details><summary>${requirements(r).length} documentos adjuntos</summary>${requirements(
      r,
    )
      .map((d) => "<p>" + icon("check") + esc(d) + "</p>")
      .join("")}</details>
    ${canAssign ? `<p>Se asignará el número <strong>${code(next)}</strong>. La filial podrá activar la habilitación desde el padrón.</p>` : ""}
    <div class="actions">${canReview || canAssign ? `<button class="primary" data-approve="${r.id}">${canReview ? "Validar pago y remitir al Consejo Nacional" : "Asignar número e inscribir"}</button>` : r.stage === 2 ? `<button class="primary" data-public="${r.number}">Ver en consulta pública</button>` : `<button class="secondary" data-work="${r.id}">Continuar en ${r.stage === 1 ? "el Consejo Nacional" : r.region}</button>`}</div>`,
  );
}
function approve(r) {
  if (!r || (r.history && !r.payment.verified)) return;
  if (r.stage === 0 && r.region === scope) {
    r.stage = 1;
    if (r.history) logEvent(r, "Enviado al Consejo Nacional");
    else r.payment = { verified: true, amount: rates[r.rate][1] };
    save("Expediente remitido al Consejo Nacional.");
  } else if (r.stage === 1 && isNational()) {
    r.number = Math.max(...db.members.map((m) => m.number)) + 1;
    r.stage = 2;
    if (r.history) logEvent(r, "Colegiatura asignada · " + code(r.number));
    db.members.unshift({
      name: r.name,
      region: r.region,
      number: r.number,
      active: true,
      enabled: false,
      date: today(),
    });
    save("Colegiatura registrada en el padrón nacional.");
  } else return;
  render();
  if (!r.history) evaluate(r);
}
function startSample() {
  let n = db.requests.length;
  while (db.requests.some((r) => r.idDoc === String(n + 1).padStart(8, "0")))
    n++;
  const examples = [
    "Sofía Medina Rojas",
    "Gabriel Silva Mora",
    "Andrea Ríos Salas",
    "Mateo Prado Díaz",
  ];
  draft = {
    region: $("#application [name=region]").value,
    name: examples[n % examples.length],
    type: "DNI",
    idDoc: String(n + 1).padStart(8, "0"),
    email: "postulante" + (n + 1) + "@example.org",
    university: "Universidad del Pacífico Sur",
    files: [],
  };
  render();
}
function render() {
  const [route, id] = location.hash.slice(1).split("/");
  modal.close();
  const current =
    route === "gestion"
      ? "gestion"
      : ["colegiatura", "expediente"].includes(route)
        ? "colegiatura"
        : "consulta";
  document.querySelectorAll("header a:not(.brand)").forEach((a) => {
    if (a.hash === "#" + current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (route === "gestion") app.innerHTML = renderManagement();
  else if (route === "expediente")
    app.innerHTML = receipt(db.requests.find((r) => r.id === id));
  else if (route === "colegiatura") app.innerHTML = application();
  else app.innerHTML = hero() + directory();
  if ($("#results")) results();
  updatePlaceholder();
  if ($("#docType")) docRules();
  document.title = ($("h1")?.textContent || "Portal de servicios") + " · CPOL";
  window.scrollTo(0, 0);
}
function goTo(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}
function showRecord(number) {
  modal.close();
  clearSearch();
  query = code(number);
  goTo("#consulta/" + number);
}
function openQueue(r) {
  scope = r.stage === 0 ? r.region : "Nacional";
  tab = "solicitudes";
  clearSearch();
  goTo("#gestion/" + encodeURI(scope.replaceAll(" ", "-")) + "/" + r.id);
}
function updatePlaceholder() {
  if (!$("#search")) return;
  $("#q").placeholder =
    innerWidth < 530
      ? "Nombre o N.º de colegiatura"
      : "Nombre, apellido o número de colegiatura";
}
window.addEventListener("resize", updatePlaceholder);
function routeChanged() {
  $("#toast").textContent = "";
  clearSearch();
  const [route, number, requestId] = location.hash.slice(1).split("/");
  if (route === "gestion" && requestId) {
    const region = [...regions, "Nacional"].find(
      (r) => encodeURI(r.replaceAll(" ", "-")) === number,
    );
    if (region) {
      scope = region;
      tab = "solicitudes";
    }
  }
  if (route === "consulta" && /^\d+$/.test(number)) query = code(number);
  render();
}
function search(value) {
  query = value;
  page = 1;
  results();
}
function reset() {
  db = seed();
  draft = { files: [] };
  step = 0;
  scope = "Lima";
  tab = "padron";
  clearSearch();
  save("Se restauraron los registros de ejemplo.");
  goTo("#consulta");
}
const actions = {
  close: () => modal.close(),
  clear: () => {
    clearSearch();
    render();
    $("#q").focus();
  },
  new: () => edit(),
  sample: startSample,
  attach: () => {
    draft.files = requirements(draft).map(() => true);
    render();
  },
  track: tracking,
  back: () => {
    if (step === 1) draft.rate = Number($("#rate").value);
    step--;
    render();
  },
  reset: () =>
    show(
      "Reiniciar demostración",
      '<p>Se borrarán los cambios y las solicitudes de esta maqueta y se recuperará el padrón inicial.</p><div class="actions"><button class="secondary" data-action="close">Cancelar</button><button class="primary" data-action="confirm">Reiniciar</button></div>',
    ),
  confirm: reset,
};
document.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;
  const d = btn.dataset;
  if (d.action) actions[d.action]();
  if (d.start) goTo("#gestion/alta/" + encodeURIComponent(scope));
  if (d.scenario !== undefined) {
    const r = db.requests.find((item) => item.scenario === Number(d.scenario));
    if (r) openCase(r, owner(r));
    else goTo("#gestion/alta/" + d.scenario);
  }
  if (d.enable) enableMember(requestById(d.enable));
  if (d.example) {
    clearSearch();
    query = d.example;
    render();
  }
  if (d.member) {
    const member = db.members.find((m) => m.number === Number(d.member));
    if (publicView() || isNational()) details(member);
    else if (member.region === scope) edit(member);
  }
  if (d.public) showRecord(d.public);
  if (d.page) {
    page += Number(d.page);
    results();
    $(".directory").scrollIntoView({ block: "start" });
  }
  if (d.tab) {
    tab = d.tab;
    clearSearch();
    render();
  }
  if (d.file !== undefined) {
    draft.files[d.file] = !draft.files[d.file];
    btn.classList.toggle("attached", draft.files[d.file]);
    btn.innerHTML = draft.files[d.file]
      ? icon("check") + "Adjunto"
      : "Adjuntar";
    $(".error").textContent = "";
  }
  if (d.work) openQueue(db.requests.find((r) => r.id === d.work));
  if (d.request) evaluate(db.requests.find((r) => r.id === d.request));
  if (d.approve) approve(db.requests.find((r) => r.id === d.approve));
});
document.addEventListener("change", ({ target: t }) => {
  if (t.id === "intakeRate") {
    $("#charge").innerHTML = charge(Number(t.value));
    $("#extraId").hidden = t.value !== "1";
  }
  if (t.id === "scope") {
    scope = t.value;
    clearSearch();
    render();
  }
  if (t.id === "region") {
    filter = t.value;
    page = 1;
    results();
  }
  if (t.id === "status") {
    statusFilter = t.value;
    page = 1;
    results();
  }
  if (t.id === "active") {
    $("#enabled").disabled = t.value === "De baja";
    if ($("#enabled").disabled) $("#enabled").value = "No habilitado";
  }
  if (t.id === "rate") {
    $("#amount").textContent = "S/ " + rates[t.value][1];
    $("#rateDetail").textContent =
      t.value === "1"
        ? "Descuento del 15 % con carné vigente de CONADIS, FF. AA. o Bomberos."
        : "";
  }
  if (t.id === "docType") docRules();
});
document.addEventListener("input", ({ target: t }) => {
  if (t.id === "q") search(t.value);
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id === "search") {
    search($("#q").value);
    $(".directory").scrollIntoView({ block: "start", behavior: "smooth" });
  }
  if (form.id === "intake") newIntake(form);
  if (form.id === "voucher") registerPayment(form);
  if (form.id === "verifyPayment") verifyPayment(form, e.submitter?.value);
  if (form.id === "edit") saveMember(form);
  if (form.id === "application") proceed(form);
  if (form.id === "tracking") {
    const id = new FormData(form).get("code").trim().toUpperCase();
    if (!db.requests.some((r) => r.id === id))
      return ($(".error", form).textContent = "Código no encontrado.");
    goTo("#expediente/" + id);
  }
});
window.addEventListener("hashchange", routeChanged);
window.addEventListener("storage", (e) => {
  if (e.key !== key) return;
  db = load();
  if (!$("#application")) render();
});
$(".internal").innerHTML = icon("lock") + "Gestión interna";
draft.files = [];
routeChanged();
