"use strict";
function icon(name, size = 20) {
  const shapes = {
    book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
    list: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    grid: '<rect x="3" y="4" width="7" height="7"/><rect x="14" y="4" width="7" height="7"/><rect x="3" y="15" width="7" height="5"/><rect x="14" y="15" width="7" height="5"/>',
    search: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
    pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    plus: '<path d="M12 4v16M4 12h16"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    back: '<path d="m14 5-7 7 7 7"/>',
    print:
      '<path d="M6 8V3h12v5M6 17H3V9h18v8h-3"/><rect x="6" y="14" width="12" height="7"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  };
  return (
    '<svg class="icon" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' +
    shapes[name] +
    "</svg>"
  );
}
function escapeHTML(v) {
  return String(v).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function source(url, title) {
  return (
    '<a class="textlink" href="' +
    url +
    '" target="_blank" rel="noopener noreferrer">' +
    title +
    ' <span class="sr">(abre otra pestaña)</span></a>'
  );
}
function demoURL(r, page = "") {
  return "#/demo/" + r.id + (page ? "/" + page : "");
}
function demoLink(r, p, label, cl = "btn") {
  return '<a class="' + cl + '" href="' + demoURL(r, p) + '">' + label + "</a>";
}
function routeOptions(current, empty = false) {
  return (
    (empty ? '<option value="">Por decidir</option>' : "") +
    rutas
      .map(
        (r) =>
          '<option value="' +
          r.id +
          '" ' +
          (r.id === current ? "selected" : "") +
          ">" +
          r.nombre +
          "</option>",
      )
      .join("")
  );
}
function demoNav(r, p) {
  const brand = {
    institucional: "Colegio de Politólogos del Perú",
    editorial: "Cuadernos",
    servicios: "CPOL / Servicios",
    territorial: "CPOL / Atlas",
  };
  return (
    '<nav class="demo-nav" aria-label="Navegación de la demostración"><div class="wrap"><a class="demo-brand" href="' +
    demoURL(r) +
    '">' +
    brand[r.id] +
    '</a><div class="demo-links">' +
    [
      ["", "Portada"],
      [r.detalle, r.muestra],
      ["colegiatura", "Colegiatura"],
    ]
      .map(
        ([slug, label]) =>
          "<a " +
          (p === slug ? 'aria-current="page"' : "") +
          ' href="' +
          demoURL(r, slug) +
          '">' +
          label +
          "</a>",
      )
      .join("") +
    "</div></div></nav>"
  );
}
function demoHome(r) {
  switch (r.id) {
    case "institucional":
      return (
        '<section class="civic-hero"><div class="civic-copy"><span class="kicker">Colegio de Politólogos del Perú</span><h1>Una institución al servicio de la <em>Ciencia Política.</em></h1><p>Representación profesional, normas y orientación para la comunidad politóloga del país.</p>' +
        demoLink(r, "colegiatura", "Guía de colegiatura") +
        '</div><figure><img src="assets/palacio.webp" alt="Fachada del Palacio de Justicia de Lima"><figcaption>Palacio de Justicia de Lima</figcaption></figure></section><div class="wrap demo-band"><div><span class="kicker">Transparencia</span><h2>Las normas del Colegio</h2><p>Encuentre la ley de creación, el estatuto y las referencias del proceso de colegiatura.</p></div>' +
        demoLink(r, r.detalle, "Abrir archivo normativo", "btn line") +
        '</div><section class="council"><div class="wrap demo-band"><div><span class="kicker">Gobierno institucional · 2025–2028</span><h2>Consejo Nacional</h2><p>Representa al Colegio, atiende consultas de las filiales y promueve el desarrollo profesional y la investigación en Ciencia Política.</p></div>' +
        source(fuentes.consejo, "Conocer al Consejo Nacional") +
        "</div></section>"
      );
    case "editorial":
      return (
        '<div class="wrap paper"><div class="paperline"><span>Edición de muestra</span><span>Colegio de Politólogos del Perú</span></div><h1>Cuadernos de Ciencia Política</h1><div class="news-grid"><figure><img src="assets/archivo.webp" alt="Vista histórica de la Plaza Mayor de Lima"><figcaption>Plaza Mayor de Lima, 1868 · Courret Hermanos</figcaption></figure><article><span class="kicker">Lectura comentada</span><h2>El Colegio en su ley de creación</h2><p>Una lectura de la Ley N.º 32147 para conocer la relación entre representación nacional y organización territorial.</p>' +
        demoLink(r, "lectura", "Leer el artículo", "textlink") +
        '</article></div></div>'
      );
    case "servicios":
      return (
        '<section class="service-hero"><div class="wrap"><span class="kicker">Centro de orientación · Demo</span><h1>¿Qué necesitas hacer?</h1><label class="searchbox">' +
        icon("search") +
        '<span class="sr">Buscar una tarea</span><input type="search" id="taskSearch" placeholder="Buscar colegiatura, expediente o habilitación"></label></div></section><section class="wrap service-tasks"><div class="service-entry"><h2>Tareas disponibles</h2><a class="btn" href="aplicativo/">Abrir padrón y colegiatura digital →</a></div><div id="taskResults" aria-live="polite">' +
        taskResults(r, "") +
        "</div></section>"
      );
    case "territorial":
      return (
        '<section class="atlas-hero"><div class="wrap atlas-grid"><div><span class="kicker">Directorio departamental</span><h1>La profesión,<br><em>desde el territorio.</em></h1><p>Seleccione un departamento destacado para conocer su consejo y acceder a su página institucional.</p>' +
        demoLink(r, "directorio", "Explorar el directorio") +
        '</div><figure>' + document.getElementById("cartografia").innerHTML + '<figcaption><span class="map-key"></span> Departamentos con consejo del CPOL</figcaption></figure></div></section><div class="wrap demo-band"><div><span class="kicker">Orientación</span><h2>Colegiatura desde su departamento</h2><p>Conozca el papel del Consejo Departamental en la presentación de la solicitud.</p></div>' +
        demoLink(r, "colegiatura", "Consultar la guía", "btn line") +
        "</div>"
      );
  }
}
function taskResults(r, term) {
  const tasks = [
    [
      "colegiatura",
      "book",
      "Preparar mi colegiatura",
      "Conoce el recorrido y consulta los requisitos oficiales.",
    ],
    [
      "seguimiento",
      "list",
      "Seguir un expediente",
      "Prueba el seguimiento con una solicitud ficticia.",
    ],
    [
      "habilitacion",
      "search",
      "Consultar habilitación",
      "Revisa un ejemplo con un código de demostración.",
    ],
  ];
  const norm = (s) =>
    s
      .toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  const results = tasks.filter((t) =>
    norm(t.join(" ")).includes(norm(term.trim())),
  );
  return results.length
    ? results
        .map(
          ([slug, ic, name, desc]) =>
            '<a class="task" href="' +
            demoURL(r, slug) +
            '">' +
            icon(ic, 28) +
            "<span><strong>" +
            name +
            "</strong><small>" +
            desc +
            "</small></span></a>",
        )
        .join("")
    : "<p>No hay tareas para esa búsqueda. Prueba con «colegiatura» o «expediente».</p>";
}
function pageIntro(k, title, lead) {
  return (
    '<div class="intro"><span class="kicker">' +
    k +
    "</span><h1>" +
    title +
    "</h1><p>" +
    lead +
    "</p></div>"
  );
}
function guide(r) {
  const steps = [
    [
      "Elija el Consejo Departamental",
      "La solicitud se presenta ante el Consejo Departamental que elija. Consulte en la guía del CPOL los canales disponibles para esa filial.",
    ],
    [
      "Prepare los requisitos",
      "La guía institucional detalla la solicitud de inscripción, la acreditación del título y los demás documentos. Compruebe allí la lista vigente antes de iniciar una gestión.",
    ],
    [
      "Presente su solicitud",
      "Revise las indicaciones de su filial y acceda al formulario desde el portal institucional. Esta demostración permite ensayar la lectura del recorrido sin adjuntar documentos.",
    ],
    [
      "Conozca las siguientes etapas",
      "El Consejo Nacional emite la numeración y las credenciales. El Consejo Departamental coordina la juramentación.",
    ],
  ];
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Orientación al postulante",
      "Guía de colegiatura",
      "Abra cada etapa para conocer cómo se relacionan el Consejo Nacional y el Consejo Departamental en el proceso.",
    ) +
    '<div class="reading-grid"><div>' +
    steps
      .map(
        ([t, d], i) =>
          "<details " +
          (i === 0 ? "open" : "") +
          '><summary><span class="stepno">' +
          (i + 1) +
          "</span>" +
          t +
          "</summary><p>" +
          d +
          "</p></details>",
      )
      .join("") +
    '</div><aside class="margin-note"><span class="kicker">Antes de presentar</span><h2>Guía oficial</h2><p>Verifique requisitos, canales y condiciones vigentes con el Colegio.</p>' +
    source(fuentes.tramite, "Abrir el trámite en CPOL") +
    "<small>Fuente consultada el 2 de diciembre de 2026.</small></aside></div>" +
    demoLink(r, "", "Volver a la portada de esta demo", "textlink") +
    "</div>"
  );
}
function normRows(value) {
  return documentos
    .filter((d) => !value || d.tipo === value)
    .map(
      (d) =>
        '<article class="doc-row"><div><span class="kicker">' +
        d.tipo +
        (d.fecha ? " · " + d.fecha : "") +
        "</span><h2>" +
        d.nombre +
        "</h2><p>" +
        d.nota +
        "</p></div>" +
        source(
          d.url,
          d.tipo === "Ley" ? "Ver ley en El Peruano" : "Ver en Transparencia",
        ) +
        "</article>",
    )
    .join("");
}
function archive() {
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Transparencia",
      "Archivo normativo",
      "Selección de documentos identificados en el portal público del Colegio. Las versiones oficiales se consultan en la fuente.",
    ) +
    '<label class="field short">Tipo de documento<select id="docType"><option value="">Todos los tipos</option>' +
    documentos.map((d) => "<option>" + d.tipo + "</option>").join("") +
    '</select></label><div id="docRows" aria-live="polite">' +
    normRows("") +
    "</div></div>"
  );
}
function article(r) {
  return (
    '<article class="wrap inner editorial-reading">' +
    pageIntro(
      "Cuadernos · Artículo de demostración",
      "El Colegio en su ley de creación",
      "Lectura preparada para explorar este diseño editorial. Texto de muestra independiente del Colegio.",
    ) +
    '<div class="reading-grid"><div class="prose"><h2>Una escala nacional</h2><p>La Ley N.º 32147 creó el Colegio de Politólogos del Perú en octubre de 2024. Su primer artículo reúne dos decisiones que conviene leer juntas. El Colegio representa a los profesionales de la Ciencia Política del país y tiene su sede en Lima.</p><h2>Una organización territorial</h2><p>El mismo artículo contempla la posibilidad de establecer filiales departamentales o regionales. Quien busca orientarse puede partir de ese marco y pasar al directorio que publica el Colegio.</p><p>' +
    source(fuentes.red, "Consultar los consejos departamentales") +
    '</p></div><aside class="margin-note"><span class="kicker">Fuente primaria</span><h2>Ley N.º 32147</h2><p>Artículo 1. Publicación en El Peruano, 30 de octubre de 2024.</p>' +
    source(fuentes.ley, "Leer la norma") +
    "</aside></div>" +
    demoLink(
      r,
      "colegiatura",
      "Continuar a la guía de colegiatura",
      "textlink",
    ) +
    "</article>"
  );
}
const ejemplos = {
  seguimiento: [
    [
      "EXP-DEMO-01",
      "En revisión",
      "El equipo departamental revisa los documentos de este expediente ficticio.",
    ],
    [
      "EXP-DEMO-02",
      "Observado",
      "El expediente de ejemplo tiene una observación pendiente de subsanar.",
    ],
  ],
  habilitacion: [
    [
      "REG-DEMO-01",
      "Habilitación vigente",
      "El registro sintético figura como vigente en este ejemplo.",
    ],
    [
      "REG-DEMO-02",
      "Pendiente de actualización",
      "Este segundo registro sintético ilustra una consulta pendiente de revisión.",
    ],
  ],
};
function lookup(p) {
  const tracking = p === "seguimiento";
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Servicios · Simulación con datos ficticios",
      tracking ? "Seguimiento de expediente" : "Consulta de habilitación",
      "Elija un caso de prueba y consulte su estado. Los códigos y resultados son ficticios.",
    ) +
    '<form id="lookup" class="lookup"><label class="field">Código de ejemplo<select id="lookupCode">' +
    ejemplos[p].map(([id]) => "<option>" + id + "</option>").join("") +
    '</select></label><button class="btn" type="submit">Consultar estado</button></form><div id="lookupResult" aria-live="polite"></div></div>'
  );
}
function regionDetail(idx) {
  const [name, slug, info] = regiones[idx];
  return (
    '<span class="kicker">Ficha departamental</span><h2>' +
    name +
    "</h2><p>" +
    info +
    "</p>" +
    source(fuentes.red + "/" + slug, "Abrir la página de " + name) +
    '<p class="small">Referencia consultada el 2 de diciembre de 2026.</p>'
  );
}
function directory(slug) {
  const selected = Math.max(0, regiones.findIndex(region => region[1] === slug));
  return (
    '<div class="wrap inner">' +
    pageIntro(
      "Atlas del Colegio",
      "Directorio territorial",
      "Elija un consejo en el mapa o en la lista para abrir su ficha.",
    ) +
    '<div class="directory"><div><label class="field">Consejo Departamental<select id="region">' +
    regiones
      .map(([name], i) => `<option value="${i}" ${i === selected ? "selected" : ""}>${name}</option>`)
      .join("") +
    '</select></label><div id="regionResult" class="region-result" aria-live="polite">' +
    regionDetail(selected) +
    '</div></div><figure>' + document.getElementById("cartografia").innerHTML + '<figcaption><span class="map-key"></span> Departamentos con consejo del CPOL</figcaption></figure></div>' +
    source(fuentes.red, "Ver el directorio del Colegio") +
    "</div>"
  );
}
function demo(r, p, slug) {
  const subpages = {
    colegiatura: () => guide(r),
    normativa: archive,
    lectura: () => article(r),
    seguimiento: () => lookup(p),
    habilitacion: () => lookup(p),
    directorio: () => directory(slug),
  };
  return (
    '<div class="demo theme-' +
    r.id +
    '">' +
    demoNav(r, p) +
    (p ? subpages[p]() : demoHome(r)) +
    "</div>"
  );
}
