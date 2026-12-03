"use strict";
const principal = document.querySelector("main");
const storageKey = "cpol.preferencias.v1";
const initial = () => ({ ruta: "", modulos: {}, territorio: "", notas: "" });
let persistent = true;
function readState() {
  const safe = initial();
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!raw || typeof raw !== "object") return safe;
    safe.ruta = rutas.some((r) => r.id === raw.ruta) ? raw.ruta : "";
    for (const m of modulos)
      if (prioridades.includes(raw.modulos?.[m.id]))
        safe.modulos[m.id] = raw.modulos[m.id];
    for (const k of ["territorio", "notas"])
      safe[k] = typeof raw[k] === "string" ? raw[k].slice(0, 2000) : "";
  } catch {
    persistent = false;
  }
  return safe;
}
let prefs = readState(),
  catalogFilter = "",
  comparePair = ["institucional", "servicios"];
function announce(msg) {
  document.querySelector("#anuncio").textContent = msg;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(prefs));
  } catch {
    persistent = false;
  }
  document
    .querySelectorAll("[data-count]")
    .forEach((el) => (el.textContent = Object.keys(prefs.modulos).length));
  const notice = document.querySelector("#storageNotice");
  if (notice) notice.textContent = storageNotice();
}
function storageNotice() {
  return persistent
    ? "Las preferencias se guardan en este navegador. Puede descargarlas o borrarlas."
    : "Las preferencias duran esta sesión. Descargue el resumen antes de cerrar.";
}
function brand() {
  return '<a class="brand" href="#/" aria-label="noam.pe, presentación para el CPOL"><b>noam.pe</b><span>Propuesta para<br>el CPOL</span></a>';
}
function siteHeader(page, r, p) {
  const header = document.querySelector("#cabecera");
  if (r) {
    header.innerHTML =
      '<div class="demo-bar"><div class="wrap"><a href="#/alternativas">' +
      icon("back", 16) +
      " Alternativas</a><span>Ruta " +
      r.letra +
      " · " +
      r.nombre +
      '</span><button class="choose" data-choose="' +
      r.id +
      '">Elegir este diseño</button></div></div><div class="demo-notice">noam.pe · Propuesta conceptual · Demostración no oficial</div>';
    return;
  }
  header.innerHTML =
    '<div class="wrap head">' +
    brand() +
    '<button type="button" class="menutoggle" aria-label="Menú principal" aria-expanded="false" aria-controls="siteNav">' +
    icon("menu") +
    '<span>Menú</span></button><nav id="siteNav" aria-label="Propuesta">' +
    [
      ["", "Presentación"],
      ["alternativas", "Alternativas"],
      ["capacidades", "Capacidades"],
      ["comparar", "Comparar"],
    ]
      .map(
        ([k, t]) =>
          '<a href="#/' +
          k +
          '" ' +
          (page === k ? 'aria-current="page"' : "") +
          ">" +
          t +
          "</a>",
      )
      .join("") +
    '</nav><a class="selection" href="#/configurar" ' +
    (page === "configurar" ? 'aria-current="page"' : "") +
    ">" +
    icon("list", 17) +
    " Mi selección <span data-count>" +
    Object.keys(prefs.modulos).length +
    "</span></a></div>";
}
function tile(r) {
  return (
    '<a class="tile tile-' +
    r.id +
    '" href="' +
    demoURL(r) +
    '"><div class="shot"><img src="assets/vista-' +
    r.id +
    '.webp?v=consejos1" alt="" width="780" height="470"><span class="tile-letter">' +
    r.letra +
    '</span></div><div class="tile-info"><span class="kicker">' +
    r.tema +
    "</span><h3>" +
    r.nombre +
    "</h3><p>" +
    r.foco +
    '</p><span class="tileopen">Explorar demo</span></div></a>'
  );
}
function gallery(standalone = false) {
  const top = standalone
    ? pageIntro(
        "Galería de alternativas",
        "Cuatro direcciones de diseño",
        "Recorra las cuatro portadas. Cada una permite explorar la colegiatura y una tarea propia de su enfoque.",
      )
    : '<div class="sectiontop"><div><span class="kicker ruled">Alternativas</span><h2>Cuatro direcciones de diseño</h2></div><a class="textlink" href="#/comparar">Comparar alternativas</a></div>';
  return (
    '<section class="wrap gallery ' +
    (standalone ? "inner" : "") +
    '">' +
    top +
    '<div class="tiles">' +
    rutas.map(tile).join("") +
    "</div></section>"
  );
}
function home() {
  return (
    `<section class="wrap cover">
      <div class="cover-copy">
        <span class="kicker ruled">Colegio de Politólogos del Perú</span>
        <h1>Una nueva presencia digital para la <em>Ciencia Política en el Perú.</em></h1>
        <p>Propuesta de noam.pe para el decano y el Consejo Nacional. Cuatro caminos para acercar el Colegio a sus miembros y al país.</p>
        <div class="cover-actions"><a class="btn" href="#/alternativas">${icon("grid",17)} Explorar alternativas</a><a class="textlink" href="#/punto-de-partida">Ver punto de partida</a></div>
      </div>
      <figure><img src="assets/andes.webp" alt="Cumbres de la cordillera Huayhuash reflejadas en una laguna"><figcaption>Cordillera Huayhuash, Perú</figcaption></figure>
      <div class="cover-foot"><span>Propuesta conceptual · Demostración no oficial</span><span>Diciembre 2026</span></div>
    </section>` +
    gallery() +
    '<section class="wrap decision-strip"><div><span class="kicker ruled">Decisión del Consejo</span><h2>Del diseño al alcance</h2><p>Combine el enfoque que prefiera con los servicios que el Colegio necesita.</p></div><div><a href="#/capacidades">Explorar las 18 capacidades</a><a href="#/configurar">Preparar la selección</a><a href="#/implementacion">Revisar las fases de implementación</a></div></section>'
  );
}
function starting() {
  const cards = [
    [
      "Colegiatura",
      "La web orienta sobre el trámite y enlaza formularios departamentales.",
      "Organizar el recorrido por etapas y llevar al canal oficial al final de la guía.",
      fuentes.tramite,
    ],
    [
      "Transparencia",
      "El portal reúne la ley de creación, el estatuto y normas del proceso de colegiatura.",
      "Facilitar la búsqueda por tipo de documento y hacer visible su fuente.",
      fuentes.norma,
    ],
    [
      "Presencia territorial",
      "El directorio nacional identifica consejos departamentales y la navegación incluye sus páginas.",
      "Dar a cada consejo una ficha localizable y una referencia común para mantener sus datos.",
      fuentes.red,
    ],
    [
      "Orientación y contacto",
      "El portal publica un canal de contacto institucional.",
      "Distinguir las consultas generales de las gestiones a cargo de cada consejo.",
      fuentes.inicio,
    ],
  ];
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Punto de partida",
      "Una base para la siguiente etapa",
      "El portal público ya da acceso a información institucional. La propuesta parte de cuatro recorridos que una persona puede necesitar al acercarse al Colegio.",
    ) +
    '<div class="evidence">' +
    cards
      .map(
        ([title, now, next, url]) =>
          "<article><h2>" +
          title +
          "</h2><p>" +
          now +
          "</p><p><strong>Posible mejora.</strong> " +
          next +
          "</p>" +
          source(url, "Consultar la fuente") +
          "</article>",
      )
      .join("") +
    '</div><p class="small">Consulta pública del 2 de diciembre de 2026. El inventario de sistemas internos corresponde a la etapa de descubrimiento.</p><a class="btn" href="#/alternativas">Ver alternativas</a></div>'
  );
}
function capacities() {
  const cards = modulos.filter(
    (m) => !catalogFilter || m.grupo === catalogFilter,
  );
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Catálogo de capacidades",
      "¿Qué necesita el Colegio?",
      "Explore los módulos que puede combinar con cualquier diseño. La complejidad expresa las exigencias relativas de datos, operación e integración.",
    ) +
    '<div class="filters" aria-label="Filtrar capacidades">' +
    ["", ...grupos]
      .map(
        (g) =>
          '<button data-filter="' +
          g +
          '" aria-pressed="' +
          (catalogFilter === g) +
          '">' +
          (g || "Todas") +
          "</button>",
      )
      .join("") +
    '</div><p class="small">' +
    cards.length +
    " capacidades disponibles en esta vista. " +
    storageNotice() +
    '</p><div class="module-grid">' +
    cards
      .map(
        (m) =>
          '<article class="module"><div class="module-meta"><span class="kicker">' +
          m.grupo +
          "</span><span>Complejidad " +
          m.nivel.toLowerCase() +
          "</span></div><h2>" +
          m.nombre +
          "</h2><p>" +
          m.uso +
          '</p><p class="dep"><strong>Para implementarlo</strong>' +
          m.dep +
          '</p><div class="module-actions"><button data-add="' +
          m.id +
          '" aria-pressed="' +
          Boolean(prefs.modulos[m.id]) +
          '">' +
          (prefs.modulos[m.id]
            ? icon("check", 16) + " En selección"
            : icon("plus", 16) + " Añadir") +
          "</button>" +
          (m.demo ? '<a href="#/demo/' + m.demo + '">Ver demo</a>' : "") +
          "</div></article>",
      )
      .join("") +
    '</div><div class="actions"><a class="btn" href="#/configurar">Revisar mi selección</a></div></div>'
  );
}
function compare() {
  const [a, b] = comparePair.map((id) => rutas.find((r) => r.id === id));
  const rows = [
    ["Público principal", "publico"],
    ["Prioridad", "foco"],
    ["Primera pantalla", "portada"],
    ["Tarea para probar", "tarea"],
    ["Condición de operación", "requisito"],
  ];
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Comparador",
      "Dos rutas, lado a lado",
      "Cambie las alternativas para comparar a quién sirven, qué ponen en portada y qué trabajo editorial requieren.",
    ) +
    '<div class="compare-picks">' +
    [a, b]
      .map(
        (r, i) =>
          '<div><label class="field">Alternativa ' +
          (i + 1) +
          '<select data-compare="' +
          i +
          '">' +
          routeOptions(r.id) +
          '</select></label><img src="assets/vista-' +
          r.id +
          '.webp?v=consejos1" alt="Portada de ' +
          r.nombre +
          '"></div>',
      )
      .join("") +
    '</div><table class="comparison"><caption class="sr">Comparación de direcciones visuales</caption><thead><tr><th scope="col">Criterio</th><th scope="col">' +
    a.nombre +
    '</th><th scope="col">' +
    b.nombre +
    "</th></tr></thead><tbody>" +
    rows
      .map(
        ([label, k]) =>
          '<tr><th scope="row">' +
          label +
          "</th><td>" +
          a[k] +
          "</td><td>" +
          b[k] +
          "</td></tr>",
      )
      .join("") +
    '<tr><th scope="row">Demostración</th><td>' +
    demoLink(a, "", "Visitar ruta " + a.letra, "textlink") +
    "</td><td>" +
    demoLink(b, "", "Visitar ruta " + b.letra, "textlink") +
    '</td></tr></tbody></table><div class="inline-call"><div><h2>El alcance se elige por separado</h2><p>Puede combinar, por ejemplo, una portada institucional con el directorio territorial y el seguimiento de trámites.</p></div><a class="btn" href="#/configurar">Definir mi selección</a></div></div>'
  );
}
function scopeExamples() {
  const options = alcances.map((a, i) => {
    const names = a.ids.map((id) => modulos.find((m) => m.id === id).nombre);
    return `<article><h3>${a.nombre}</h3><p>${names.join(", ")}.</p>
      <button class="btn line" data-scope="${i}">Incluir estos módulos</button></article>`;
  });
  return `<details class="scope-examples"><summary>Partir de un alcance orientativo</summary>
    <p>Puede añadir un grupo de módulos y ajustar cada uno. Las prioridades que ya indicó se conservan.</p>
    ${options.join("")}<p role="status" id="scopeResult"></p></details>`;
}
function selection() {
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Configurador de alcance",
      "La selección del Consejo",
      "Elija una dirección visual y asigne prioridad a los módulos que desea evaluar. El resumen servirá para acordar requisitos con el Colegio.",
    ) +
    '<div class="config-grid"><div><section class="config-block"><h2>Dirección visual</h2><label class="field">Diseño preferido<select id="preferred">' +
    routeOptions(prefs.ruta, true) +
    '</select></label></section><section class="config-block"><h2>Módulos y prioridades</h2><p>Marque las capacidades que le interesan y ajuste su prioridad.</p>' +
    scopeExamples() +
    grupos
      .map(
        (g) =>
          '<details class="group" ' +
          (g === "Institución" ? "open" : "") +
          "><summary>" +
          g +
          " <small>" +
          modulos.filter((m) => m.grupo === g).length +
          " capacidades</small></summary><div>" +
          modulos
            .filter((m) => m.grupo === g)
            .map(
              (m) =>
                '<div class="opt"><label><input type="checkbox" data-check="' +
                m.id +
                '" ' +
                (prefs.modulos[m.id] ? "checked" : "") +
                "> <span>" +
                m.nombre +
                '</span></label><label class="sr" for="p-' +
                m.id +
                '">Prioridad de ' +
                m.nombre +
                '</label><select id="p-' +
                m.id +
                '" data-priority="' +
                m.id +
                '" ' +
                (prefs.modulos[m.id] ? "" : "disabled") +
                ">" +
                prioridades
                  .map(
                    (p) =>
                      "<option " +
                      ((prefs.modulos[m.id] || "Deseable") === p
                        ? "selected"
                        : "") +
                      ">" +
                      p +
                      "</option>",
                  )
                  .join("") +
                "</select></div>",
            )
            .join("") +
          "</div></details>",
      )
      .join("") +
    '</section><section class="config-block"><h2>Observaciones</h2><label class="field">Necesidades territoriales<textarea maxlength="2000" id="territorio" placeholder="Por ejemplo, quién actualizaría las fichas departamentales.">' +
    escapeHTML(prefs.territorio) +
    '</textarea></label><label class="field">Acuerdos o preguntas pendientes<textarea maxlength="2000" id="notas">' +
    escapeHTML(prefs.notas) +
    '</textarea></label></section></div><aside class="summary-card"><span class="kicker">Documento de trabajo</span><h2>Mi resumen</h2><div id="summaryContent">' +
    summaryContent() +
    '</div><div class="stack"><button class="btn" data-export>' +
    icon("download", 17) +
    ' Descargar resumen</button><button class="btn line" data-print>' +
    icon("print", 17) +
    ' Imprimir resumen</button></div><small id="storageNotice">' +
    storageNotice() +
    '</small><button class="reset" data-reset>Borrar preferencias</button><div id="resetPrompt"></div></aside></div><div class="inline-call"><div><h2>Siguiente paso</h2><p>Con el resumen a la vista, el Consejo podrá confirmar prioridades, responsables y fuentes de información antes de definir el alcance técnico y económico.</p></div><a class="textlink" href="#/implementacion">Ver implementación</a></div></div>'
  );
}
function summaryContent() {
  const r = rutas.find((x) => x.id === prefs.ruta);
  return (
    "<p><strong>Diseño</strong><br>" +
    (r ? r.nombre : "Por decidir") +
    "</p>" +
    prioridades
      .map((p) => {
        const items = modulos.filter((m) => prefs.modulos[m.id] === p);
        return items.length
          ? "<p><strong>" +
              p +
              "</strong></p><ul>" +
              items.map((m) => "<li>" + m.nombre + "</li>").join("") +
              "</ul>"
          : "";
      })
      .join("") +
    (Object.keys(prefs.modulos).length
      ? ""
      : "<p>Aún puede elegir entre las 18 capacidades del catálogo.</p>") +
    ["territorio", "notas"]
      .map((k, i) =>
        prefs[k]
          ? '<p class="user-note"><strong>' +
            ["Necesidades territoriales", "Acuerdos o preguntas"][i] +
            "</strong><br>" +
            escapeHTML(prefs[k]) +
            "</p>"
          : "",
      )
      .join("")
  );
}
function refreshSummary() {
  save();
  const s = document.querySelector("#summaryContent");
  if (s) s.innerHTML = summaryContent();
}
function exportText() {
  let t =
    "COLEGIO DE POLITÓLOGOS DEL PERÚ\nPreferencias del Consejo Nacional\nnoam.pe · Propuesta conceptual · Demostración no oficial\n\nDiseño visual: " +
    (rutas.find((r) => r.id === prefs.ruta)?.nombre || "Por decidir") +
    "\n";
  for (const p of prioridades)
    t +=
      "\n" +
      p.toUpperCase() +
      "\n" +
      (modulos
        .filter((m) => prefs.modulos[m.id] === p)
        .map((m) => "• " + m.nombre + "\n  Requiere: " + m.dep)
        .join("\n") || "Sin módulos seleccionados") +
      "\n";
  t +=
    "\nNecesidades territoriales\n" +
    (prefs.territorio || "Pendiente") +
    "\n\nAcuerdos o preguntas\n" +
    (prefs.notas || "Pendiente") +
    "\n\nSiguiente paso: validar requisitos, datos y responsables con el Consejo.\n";
  const url = URL.createObjectURL(
    new Blob([t], { type: "text/plain;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "CPOL-seleccion-del-Consejo.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  announce("Resumen descargado.");
}
function implementation() {
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Implementación y sostenibilidad",
      "De la selección a la operación",
      "El micrositio corresponde a la fase de exploración. Estas son las decisiones que permitirían convertir una preferencia del Consejo en un servicio sostenible.",
    ) +
    '<div class="phase-list">' +
    fases
      .map(
        ([t, d], i) =>
          "<article><span>" +
          String(i + 1).padStart(2, "0") +
          "</span><div><h2>" +
          t +
          "</h2><p>" +
          d +
          "</p></div></article>",
      )
      .join("") +
    '</div><a class="btn" href="#/configurar">Volver a mi selección</a></div>'
  );
}
function credits() {
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Documentación",
      "Fuentes y créditos",
      "Consulta de contenido institucional del 2 de diciembre de 2026. Las paletas y composiciones de las cuatro demos son propuestas exploratorias.",
    ) +
    '<div class="reading-grid"><section class="source-list"><h2>Fuentes públicas</h2>' +
    Object.entries({
      inicio: "Inicio del Colegio",
      consejo: "Consejo Nacional",
      tramite: "Trámite de colegiatura",
      norma: "Transparencia",
      red: "Consejos departamentales",
      ley: "Ley N.º 32147 · El Peruano",
    })
      .map(([k, v]) => source(fuentes[k], v))
      .join("") +
    '</section><section class="source-list"><h2>Fotografía, mapa y tipografía</h2><a class="textlink" href="assets/creditos.html">Créditos de imágenes y cartografía</a><p>Instrument Serif y Source Sans 3 se incluyen localmente con licencia SIL Open Font License 1.1.</p><a href="assets/fonts/OFL-Instrument-Serif.txt">Licencia de Instrument Serif</a><a href="assets/fonts/OFL-Source-Sans-3.txt">Licencia de Source Sans 3</a></section></div></div>'
  );
}
const views = {
  "": home,
  alternativas: () => gallery(true),
  capacidades: capacities,
  comparar: compare,
  configurar: selection,
  "punto-de-partida": starting,
  implementacion: implementation,
  creditos: credits,
};
function render(move = false) {
  const [page, id, sub = "", slug] = location.hash.replace(/^#\/?/, "").split("/");
  const r = page === "demo" ? rutas.find((x) => x.id === id) : null;
  const validDemo =
    r &&
    [
      "",
      "colegiatura",
      r.detalle,
      ...(r.id === "servicios" ? ["habilitacion"] : []),
    ].includes(sub);
  let name = "Presentación";
  siteHeader(page, validDemo ? r : null, sub);
  if (validDemo) {
    principal.innerHTML = demo(r, sub, slug);
    name = r.nombre;
  } else if (Object.hasOwn(views, page)) {
    principal.innerHTML = views[page]();
    name = principal.querySelector("h1")?.textContent || "Presentación";
  } else {
    principal.innerHTML =
      '<div class="wrap inner"><h1>Página no encontrada</h1><a href="#/">Volver a la presentación</a></div>';
  }
  principal.dataset.vista = location.hash.replace(/^#\/?/, "");
  document.title = name + " · Propuesta CPOL";
  if (move) {
    window.scrollTo(0, 0);
    principal.focus({ preventScroll: true });
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.classList.contains("menutoggle")) {
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open);
    document.querySelector("#siteNav").classList.toggle("open", open);
  }
  if (b.hasAttribute("data-choose")) {
    prefs.ruta = b.dataset.choose;
    save();
    location.hash = "/configurar";
  }
  if (b.hasAttribute("data-scope")) {
    const scope = alcances[Number(b.dataset.scope)];
    for (const id of scope.ids) {
      if (!prefs.modulos[id]) prefs.modulos[id] = "Deseable";
      document.querySelector('[data-check="' + id + '"]').checked = true;
      const priority = document.getElementById("p-" + id);
      priority.disabled = false;
      priority.value = prefs.modulos[id];
    }
    refreshSummary();
    document.querySelector("#scopeResult").textContent =
      "Se incluyeron los módulos de «" +
      scope.nombre +
      "». Puede ajustar sus prioridades.";
  }
  if (b.hasAttribute("data-filter")) {
    catalogFilter = b.dataset.filter;
    render();
    document.querySelector('[data-filter="' + catalogFilter + '"]').focus();
  }
  if (b.hasAttribute("data-add")) {
    const id = b.dataset.add;
    if (prefs.modulos[id]) delete prefs.modulos[id];
    else prefs.modulos[id] = "Deseable";
    save();
    b.setAttribute("aria-pressed", Boolean(prefs.modulos[id]));
    b.innerHTML = prefs.modulos[id]
      ? icon("check", 16) + " En selección"
      : icon("plus", 16) + " Añadir";
    announce(
      modulos.find((m) => m.id === id).nombre +
        (prefs.modulos[id] ? " añadido." : " retirado."),
    );
  }
  if (b.hasAttribute("data-export")) exportText();
  if (b.hasAttribute("data-print")) window.print();
  if (b.hasAttribute("data-reset")) {
    document.querySelector("#resetPrompt").innerHTML =
      '<p>¿Borrar el diseño, los módulos y las observaciones de este navegador?</p><button class="btn line" data-cancel>Conservar</button> <button class="btn" data-confirm>Borrar todo</button>';
    document.querySelector("[data-cancel]").focus();
  }
  if (b.hasAttribute("data-cancel")) {
    document.querySelector("#resetPrompt").innerHTML = "";
    document.querySelector("[data-reset]").focus();
  }
  if (b.hasAttribute("data-confirm")) {
    prefs = initial();
    save();
    render();
    document.querySelector("#preferred").focus();
    announce("Preferencias borradas.");
  }
});
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.hasAttribute("data-compare")) {
    const i = Number(el.dataset.compare);
    if (comparePair[1 - i] === el.value) comparePair[1 - i] = comparePair[i];
    comparePair[i] = el.value;
    render();
    document.querySelector('[data-compare="' + i + '"]').focus();
  }
  if (el.id === "docType")
    document.querySelector("#docRows").innerHTML = normRows(el.value);
  if (el.id === "lookupCode")
    document.querySelector("#lookupResult").replaceChildren();
  if (el.id === "region") {
    const selected = Number(el.value);
    document.querySelector("#regionResult").innerHTML = regionDetail(selected);
    history.replaceState(history.state, "", "#/demo/territorial/directorio/" + regiones[selected][1]);
    principal.dataset.vista = location.hash.slice(2);
  }
  if (el.id === "preferred") {
    prefs.ruta = el.value;
    refreshSummary();
  }
  if (el.hasAttribute("data-check")) {
    const id = el.dataset.check,
      select = document.getElementById("p-" + id);
    if (el.checked) prefs.modulos[id] = select.value;
    else delete prefs.modulos[id];
    select.disabled = !el.checked;
    refreshSummary();
  }
  if (el.hasAttribute("data-priority")) {
    prefs.modulos[el.dataset.priority] = el.value;
    refreshSummary();
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "taskSearch")
    document.querySelector("#taskResults").innerHTML = taskResults(
      rutas[2],
      e.target.value,
    );
  if (["territorio", "notas"].includes(e.target.id)) {
    prefs[e.target.id] = e.target.value;
    refreshSummary();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "lookup") return;
  e.preventDefault();
  const record = Object.values(ejemplos)
    .flat()
    .find((row) => row[0] === document.querySelector("#lookupCode").value);
  document.querySelector("#lookupResult").innerHTML =
    '<div class="lookup-output"><span class="kicker">Resultado simulado · ' +
    record[0] +
    "</span><h2>" +
    record[1] +
    "</h2><p>" +
    record[2] +
    "</p></div>";
});
document.querySelector(".skip").addEventListener("click", (e) => {
  e.preventDefault();
  principal.focus();
  principal.scrollIntoView();
});
window.addEventListener("hashchange", () => render(true));
render();
