"use strict";

// Los casos comparten el padrón y la numeración con las solicitudes iniciadas en el portal.
const scenarios = [
  {
    region: "Lima",
    name: "María Fernanda Soto Vega",
    university: "Universidad del Pacífico Sur",
    rate: 0,
    title: "Inscripción regular",
    description: "Registrar el pago y emitir la colegiatura.",
  },
  {
    region: "Arequipa",
    name: "Carlos Núñez Valdivia",
    university: "Universidad del Sur Andino",
    rate: 1,
    title: "Comprobante observado",
    description: "Corregir el sustento de un pago con descuento.",
  },
];
const money = (value) =>
  "S/ " +
  Number(value).toLocaleString("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const displayDate = (value) => value.split("-").reverse().join("/");
const requestById = (id) => db.requests.find((r) => r.id === id);
const memberOf = (r) => db.members.find((m) => m.number === r.number);
function paymentState(r) {
  if (r.payment?.verified) return "Validado";
  if (r.payment?.reason) return "Observado";
  if (r.stage === -1) return "Pendiente";
  return r.stage === 0 ? "Por validar" : "Revisado";
}
function caseState(r) {
  if (r.stage === 2)
    return memberOf(r)?.enabled ? "Habilitado" : "Colegiatura registrada";
  if (r.stage === -1) return "Pago pendiente";
  if (r.payment?.reason) return "Pago observado";
  return stages[r.stage];
}
function statePill(text, kind = "blue") {
  return `<span class="badge ${kind}">${text}</span>`;
}
function scenarioCards() {
  return `<section class="scenarios" aria-label="Casos de demostración">${scenarios
    .map((item, i) => {
      const existing = db.requests.find((r) => r.scenario === i);
      const label = existing ? caseState(existing) : item.description;
      return `<button class="scenario" data-scenario="${i}">
      <span class="symbol">${icon(i === 0 ? "user" : "edit")}</span>
      <span><small>${item.region} · ${money(rates[item.rate][1])}</small><strong>${item.title}</strong><span>${esc(label)}</span></span>
      ${icon("arrow")}</button>`;
    })
    .join("")}</section>`;
}
function queue(requests, payments) {
  if (!requests.length)
    return `<div class="card empty"><h3>${payments ? "Aún no hay pagos" : "Aún no hay solicitudes"}</h3><p>${isNational() ? "Aquí se consolidarán los registros de las filiales." : "Inicia una colegiatura para generar la primera orden de pago."}</p></div>`;
  return `<div class="sheet ledger"><div class="ledgerRow columns"><span>Solicitante</span><span>Filial</span><span>${payments ? "Operación" : "Expediente"}</span><span>Derecho</span><span>${payments ? "Pago" : "Estado"}</span></div>
    ${requests
      .map((r) => {
        const label = payments ? paymentState(r) : caseState(r);
        const kind = r.payment?.reason
          ? "off"
          : (payments ? r.payment?.verified : r.stage === 2)
            ? "good"
            : "blue";
        return `<button class="ledgerRow" data-request="${r.id}"><strong>${esc(r.name)}</strong><span>${r.region}</span><span>${payments ? esc(r.payment?.operation || "—") : r.id}</span><span>${money(rates[r.rate][1])}</span>${statePill(label, kind)}${icon("next")}</button>`;
      })
      .join("")}</div>`;
}
function dashboard() {
  const national = isNational();
  const visible = (item) => national || item.region === scope;
  const members = db.members.filter(visible);
  const requests = db.requests.filter(visible);
  const confirmed = requests
    .filter((r) => r.payment?.verified)
    .reduce((sum, r) => sum + Number(r.payment.amount), 0);
  const pending = requests.filter((r) =>
    national ? r.stage === 1 : r.stage <= 0,
  ).length;
  const metrics = [
    [members.length, "Colegiados en el padrón"],
    [members.filter((m) => m.enabled).length, "Habilitados"],
    [pending, "Trámites por atender"],
    [money(confirmed), "Pagos validados"],
  ];
  return `<section class="workspace">
    <div class="deskHead"><div class="wrap row"><div>
    <p>${national ? "Consolidado de cinco filiales" : "Consejo Departamental de " + scope}</p>
    <h1>${national ? "Consejo Nacional" : "Gestión de colegiaturas"}</h1></div>
    <label class="select">${icon("building")}<select id="scope" aria-label="Cambiar de consejo">${options([...regions, "Nacional"], scope)}</select>${icon("down")}</label>
    </div></div>
    <div class="wrap deskBody"><div class="stats">${metrics.map(([value, label]) => `<div><strong>${value}</strong>${label}</div>`).join("")}</div>
    ${!national ? `<div class="row start"><h2>Casos de demostración</h2><button class="primary" data-start="manual">${icon("plus")}Nueva colegiatura</button></div>${scenarioCards()}` : ""}
    <div class="row bar"><div class="tabs">${[
      ["padron", "Padrón"],
      ["solicitudes", "Solicitudes (" + requests.length + ")"],
      ["pagos", "Pagos"],
    ]
      .map(
        ([id, title]) =>
          `<button data-tab="${id}" class="${tab === id ? "selected" : ""}">${title}</button>`,
      )
      .join("")}</div>
    ${!national && tab === "padron" ? '<button class="link" data-action="new">' + icon("plus") + " Añadir colegiado existente</button>" : ""}</div>
    ${tab === "padron" ? directory() : queue(requests, tab === "pagos")}
    </div></section>`;
}
function caseUrl(r, role) {
  return "#gestion/ficha/" + r.id + "/" + encodeURIComponent(role);
}
function openCase(r, role) {
  if (!r) return;
  goTo(caseUrl(r, role));
}
function owner(r) {
  return r.stage === 1 ? "Nacional" : r.region;
}
function backLink() {
  return `<a class="return" href="#gestion">${icon("prev")} Volver a gestión</a>`;
}
function intake(region, scenario) {
  const example = scenarios[scenario];
  const source = example || {};
  let number = 1;
  while (db.requests.some((r) => r.idDoc === String(number).padStart(8, "0")))
    number++;
  const field = (label, key, value = "", extra = "") =>
    `<label>${label}<input required name="${key}" maxlength="90" value="${esc(value)}" ${extra}></label>`;
  return `<div class="wrap inner intake">${backLink()}<h1>Nueva colegiatura</h1>
    <p>Consejo Departamental de ${region}</p>
    <form class="caseLayout" id="intake" autocomplete="off" data-scenario="${example ? scenario : ""}">
      <div class="card"><h2>Datos del solicitante</h2>
      ${field("Nombres y apellidos", "name", source.name)}
      <div class="pair"><label>Documento<select name="type" id="docType">${options(["DNI", "Carné de extranjería"])}</select></label>
      ${field("Número de documento", "idDoc", example ? String(number).padStart(8, "0") : "", 'id="idDoc"')}</div>
      ${field("Correo electrónico", "email", example ? "solicitante" + number + "@example.org" : "", "type=email")}
      ${field("Universidad que otorgó el título", "university", source.university)}
      <details><summary>Documentos recibidos</summary>${documents.map((d, i) => (i === 3 ? "" : "<p>" + icon("check") + esc(d) + "</p>")).join("")}<p id="extraId" ${source.rate === 1 ? "" : "hidden"}>${icon("check")}Carné vigente para el descuento</p></details>
      <label class="verify"><input type="checkbox" required ${example ? "checked" : ""}>Se revisaron los documentos de inscripción.</label>
      </div>
      <aside class="card"><h2>Orden de pago</h2><label>Modalidad<select name="rate" id="intakeRate">${rates.map(([label], i) => `<option value="${i}" ${source.rate === i ? "selected" : ""}>${label}</option>`).join("")}</select></label>
      <div id="charge">${charge(source.rate || 0)}</div>
      <p class="hint">El comprobante se registra después de emitir la orden. El pago se simula en este equipo.</p>
      <p class="error" role="alert"></p><button class="primary">Generar orden ${icon("arrow")}</button></aside>
    </form></div>`;
}
function charge(index) {
  return `<dl><dt>Derecho regular</dt><dd>S/ 850.00</dd>${index ? `<dt>${index === 1 ? "Descuento" : "Reducción"}</dt><dd>− ${money(850 - Number(rates[index][1]))}</dd>` : ""}</dl>
    <div class="amount"><span>Por pagar</span><strong>${money(rates[index][1])}</strong></div>
    ${index === 1 ? '<p class="hint">Requiere carné vigente de CONADIS, FF. AA. o Bomberos.</p>' : ""}`;
}
function logEvent(r, text, role = scope) {
  r.history ??= [];
  r.history.push({ text, role, time: new Date().toISOString() });
}
function newIntake(form) {
  const data = Object.fromEntries(new FormData(form));
  const scenario = form.dataset.scenario;
  const existing = db.requests.find(
    (r) => scenario !== "" && r.scenario === Number(scenario),
  );
  if (existing) return openCase(existing, owner(existing));
  data.name = data.name.trim().replace(/\s+/g, " ");
  data.idDoc = data.idDoc.trim().toUpperCase();
  if (!data.name.includes(" ") || !data.university.trim())
    return ($(".error", form).textContent =
      "Completa los nombres, apellidos y universidad.");
  const duplicate = db.requests.find(
    (r) => r.type === data.type && norm(r.idDoc) === norm(data.idDoc),
  );
  if (duplicate)
    return ($(".error", form).textContent =
      "Ya existe un expediente para este documento en el registro nacional.");
  const r = {
    ...data,
    region: scope,
    rate: Number(data.rate),
    stage: -1,
    date: today(),
    id: "EXP-" + (1001 + db.requests.length),
    payment: {},
    files: [],
  };
  if (scenario !== "") r.scenario = Number(scenario);
  r.files = requirements(r).map((d, i) => i !== 3);
  logEvent(r, "Inscripción iniciada y orden generada");
  db.requests.unshift(r);
  save("Orden de pago creada.");
  tab = "solicitudes";
  openCase(r, scope);
}
function timeline(r) {
  return `<aside class="card trail"><h2>Historial del expediente</h2><ol>${r.history.map((event) => `<li><strong>${esc(event.text)}</strong><small>${event.role === "Nacional" ? "Consejo Nacional" : esc(event.role)} · ${new Date(event.time).toLocaleString("es-PE", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</small></li>`).join("")}</ol></aside>`;
}
function voucherForm(r, applicantView = false) {
  const previous = r.payment;
  const correction = !!previous.reason;
  const demo = r.scenario !== undefined;

  const op =
    previous.operation ||
    (demo ? "OP-" + (570000 + Number(r.id.slice(4))) : "");
  return `<form id="voucher" data-id="${r.id}" data-applicant="${applicantView}"><h2>${correction ? "Subsanar comprobante" : "Registrar pago"}</h2>
  ${correction ? `<div class="notice"><strong>Observación de la filial</strong><p>${esc(previous.reason)}</p>Adjunta una copia clara de la misma operación, sin volver a pagar.</div>` : ""}
  <div class="amount"><span>Orden ${r.id.replace("EXP", "OP")} · ${rates[r.rate][0]}</span><strong>${money(rates[r.rate][1])}</strong></div>
  <p class="hint">Pago simulado para la filial de ${r.region}. Usa datos de ejemplo.</p>
  <div class="pair"><label>N.º de operación<input name="operation" value="${esc(op)}" required maxlength="32" pattern="[A-Za-z0-9\\-]{3,32}" placeholder="Ej. 605123"></label>
  <label>Fecha de pago<input type="date" name="date" required value="${esc(previous.date || today())}" max="${today()}"></label></div>
  <div class="pair"><label>Importe en soles<input name="amount" type="number" min="0.01" step=".01" required value="${previous.reason ? rates[r.rate][1] : previous.amount || rates[r.rate][1]}"></label>
  <label>Comprobante de ejemplo<select name="quality"><option value="ok">Copia legible</option><option value="blur" ${r.scenario === 1 && !correction ? "selected" : ""}>Copia ilegible</option></select></label></div>
  <p role="alert" class="error"></p><div class="actions">${applicantView ? "" : `<a class="link" href="#expediente/${r.id}">${correction ? "Corregir como solicitante" : "Abrir como solicitante"}</a>`}<button class="primary">${correction ? "Presentar corrección" : "Registrar comprobante"}${icon("arrow")}</button></div></form>`;
}
function registerPayment(form) {
  const r = requestById(form.dataset.id);
  const applicantView = form.dataset.applicant === "true";
  if (
    !r ||
    (!applicantView && scope !== r.region) ||
    !(r.stage === -1 || r.payment?.reason)
  )
    return;
  const data = Object.fromEntries(new FormData(form));
  data.operation = data.operation.trim().toUpperCase();
  if (
    db.requests.some(
      (other) =>
        other.id !== r.id &&
        other.region === r.region &&
        other.payment?.operation === data.operation,
    )
  )
    return ($(".error", form).textContent =
      "Esta operación ya se registró en otro expediente de la filial.");
  const correction = !!r.payment.reason;
  r.payment = data;
  r.stage = 0;
  r.files[3] = true;
  logEvent(
    r,
    (correction ? "Comprobante corregido" : "Comprobante registrado") +
      " · " +
      data.operation +
      " · " +
      money(data.amount),
    applicantView ? "Solicitante" : scope,
  );
  save("Comprobante guardado.");
  render();
}
function issue(r) {
  if (r.payment.quality === "blur")
    return "La copia es ilegible. Adjunta una imagen clara del comprobante.";
  if (Number(r.payment.amount) !== Number(rates[r.rate][1]))
    return "El importe registrado difiere de la orden. Revisa el monto del comprobante.";
  return "";
}
function reviewPayment(r) {
  const problem = issue(r);
  return `<h2>Verificar comprobante</h2>
    <div class="slip"><div class="row"><strong>Pago de colegiatura</strong><span>${displayDate(r.payment.date)}</span></div>
    <strong class="total">${money(r.payment.amount)}</strong><span>${r.region} · Operación ${esc(r.payment.operation)}</span>
    <div class="row"><span>Orden ${r.id.replace("EXP", "OP")}</span><strong>${money(rates[r.rate][1])}</strong></div></div>
    ${problem ? `<div class="notice">El comprobante requiere una corrección antes de validar el pago.</div>` : `<p class="success">${icon("ok")}El importe coincide con la orden</p>`}
    <form id="verifyPayment" data-id="${r.id}">
      <label>Observación para el solicitante<textarea rows="2" maxlength="180" name="reason" placeholder="Solo si requiere corrección">${esc(problem)}</textarea></label>
      <p role="alert" class="error"></p><div class="actions"><button class="secondary" name="decision" value="observe">Observar pago</button>
      <button class="primary" name="decision" value="verify" ${problem ? "disabled" : ""}>Validar pago</button></div></form>`;
}
function verifyPayment(form, decision) {
  const r = requestById(form.dataset.id);
  if (
    !r ||
    r.stage !== 0 ||
    scope !== r.region ||
    r.payment.verified ||
    r.payment.reason
  )
    return;
  const reason = form.elements.reason.value.trim();
  if (decision === "observe") {
    if (!reason)
      return ($(".error", form).textContent =
        "Escribe el motivo de la observación.");
    r.payment.reason = reason;
    logEvent(r, "Pago observado · " + reason);
  } else {
    if (decision !== "verify" || issue(r) || reason)
      return ($(".error", form).textContent =
        "Resuelve la observación antes de validar.");
    r.payment.verified = true;
    logEvent(r, "Pago validado · " + money(r.payment.amount));
  }
  save("Revisión guardada.");
  render();
}
function nextTask(r) {
  const member = memberOf(r);
  const task = (title, content, buttons) =>
    `<h2>${title}</h2><p>${content}</p><div class="actions">${buttons}</div>`;
  const switchTo = (role) =>
    `<a class="primary" href="${caseUrl(r, role)}">Continuar en ${role === "Nacional" ? "el Consejo Nacional" : role}${icon("arrow")}</a>`;
  if (r.stage === 2) {
    const action =
      member.active && !member.enabled
        ? isNational()
          ? switchTo(r.region)
          : `<button class="primary" data-enable="${r.id}">Habilitar profesional ${icon("check")}</button>`
        : "";
    return `<div class="credential"><small>Consejo Nacional · ${r.region}</small><h2>${esc(member.name)}</h2><strong>${code(member.number)}</strong>${badge(member)}</div>
    <p>${member.enabled ? "La habilitación ya figura en la consulta pública." : member.active ? "La filial puede confirmar la habilitación después de la inscripción." : "La colegiatura se encuentra de baja."}</p>
    <div class="actions"><button class="${action ? "secondary" : "primary"}" data-public="${member.number}">Ver en consulta pública</button>${action}</div>`;
  }
  if (scope !== owner(r))
    return task(
      caseState(r),
      r.stage === 1
        ? "El expediente está listo para que el Consejo Nacional asigne el número de colegiatura."
        : "La filial debe revisar el pago y el expediente.",
      switchTo(owner(r)),
    );
  if (r.stage === -1 || r.payment.reason) return voucherForm(r);
  if (!r.payment.verified) return reviewPayment(r);
  if (r.stage === 0)
    return task(
      "Expediente listo",
      `La filial validó el pago de ${money(r.payment.amount)} y revisó los ${requirements(r).length} documentos.`,
      `<button class="primary" data-approve="${r.id}">Remitir al Consejo Nacional ${icon("arrow")}</button>`,
    );
  const next = Math.max(...db.members.map((m) => m.number)) + 1;
  return task(
    "Inscripción en el padrón nacional",
    `El Consejo Departamental de ${r.region} validó el expediente. El siguiente número disponible es <strong>${code(next)}</strong>.`,
    `<button class="primary" data-approve="${r.id}">Asignar número e inscribir ${icon("arrow")}</button>`,
  );
}
function casePage(r) {
  const p = r.payment;
  return `<div class="wrap inner intake">${backLink()}
    <div class="row"><h1>${esc(r.name)}</h1>${statePill(caseState(r), r.stage === 2 ? "good" : p.reason ? "off" : "blue")}</div>
    <p>${r.id} · Filial de ${r.region} · ${isNational() ? "Vista del Consejo Nacional" : "Gestión departamental"}</p>
    <div class="caseLayout"><div><section class="card">${nextTask(r)}</section>
    <details class="fileDetail"><summary>Datos y documentos de inscripción</summary>
    <dl><dt>${esc(r.type)}</dt><dd>${esc(r.idDoc)}</dd><dt>Correo</dt><dd>${esc(r.email)}</dd><dt>Universidad</dt><dd>${esc(r.university)}</dd><dt>Modalidad</dt><dd>${rates[r.rate][0]}</dd><dt>Pago</dt><dd>${paymentState(r)} · ${money(rates[r.rate][1])}</dd>
    ${p.operation ? `<dt>Operación</dt><dd>${esc(p.operation)} · ${displayDate(p.date)}</dd>` : ""}</dl>
    ${annex(r)}${requirements(r)
      .map((d, i) => `<p>${icon(r.files[i] ? "ok" : "minus")} ${d}</p>`)
      .join("")}</details>
    ${r.stage === -1 || p.reason ? "" : `<a class="return" href="#expediente/${r.id}">Ver seguimiento del solicitante ${icon("arrow")}</a>`}</div>
    ${timeline(r)}</div></div>`;
}
function renderManagement() {
  const [, view, id, role] = location.hash.slice(1).split("/");
  if (view === "alta") {
    const scenario = scenarios[id];
    const region =
      scenario?.region ||
      regions.find((name) => encodeURIComponent(name) === id);
    if (region) {
      scope = region;
      const existing = db.requests.find((r) => r.scenario === Number(id));
      if (existing) {
        scope = owner(existing);
        return casePage(existing);
      }
      return intake(scope, id);
    }
  }
  if (view === "ficha") {
    const r = requestById(id);
    if (r?.history) {
      scope = role === "Nacional" ? "Nacional" : r.region;
      tab = "solicitudes";
      return casePage(r);
    }
  }
  return dashboard();
}
function enableMember(r) {
  if (!r || scope !== r.region || r.stage !== 2) return;
  const m = memberOf(r);
  if (!m?.active || m.enabled) return;
  m.enabled = true;
  m.date = today();
  logEvent(r, "Habilitación confirmada");
  save("Habilitación actualizada.");
  render();
}
function followRequest(r) {
  const m = memberOf(r);
  return `<section class="wrap inner narrow"><div class="card">
    ${statePill(caseState(r), r.payment.reason ? "off" : r.stage === 2 ? "good" : "blue")}<h1>${r.id}</h1>
    <p>${esc(r.name)} · Consejo Departamental de ${r.region}</p>
    ${r.stage === -1 || r.payment.reason ? `<section class="personal">${voucherForm(r, true)}</section>` : r.stage === 0 && !r.payment.verified ? `<p class="notice">El Consejo Departamental de ${r.region} recibió el comprobante para su revisión.</p>` : ""}
    <ol class="progress">${[
      ["Solicitud registrada", true],
      ["Pago validado", r.payment.verified],
      ["Enviado al Consejo Nacional", r.stage >= 1],
      ["Número asignado", r.stage === 2],
      ["Habilitación confirmada", m?.enabled],
    ]
      .map(
        ([label, done]) =>
          `<li class="${done ? "current" : ""}">${icon(done ? "ok" : "minus")}${label}</li>`,
      )
      .join("")}</ol>
    ${m ? `<button class="primary" data-public="${r.number}">Consultar ${code(r.number)}</button>` : `<a class="primary" href="${caseUrl(r, owner(r))}">Ver en ${owner(r) === "Nacional" ? "el Consejo Nacional" : r.region} ${icon("arrow")}</a>`}
    </div></section>`;
}
