# Deporte en el Perú

Consulta del [catálogo del IPD](https://www.gob.pe/38473-instituto-peruano-del-deporte-compendios-y-boletines-estadisticos): 30 de diciembre de 2026.

En `data/raw/ipd/compendios/` están los 19 compendios de 2007 a 2025 (3.886 páginas) y, aparte, los tres boletines de 2026 (63 páginas). No hay compendio anual 2026 en el catálogo consultado. El corte más reciente es septiembre. No se incluyen los boletines de años anteriores.

- `Indice.html`: acceso a los PDF originales y al portal de origen.
- `Inventario.csv`: documento, año, trimestre, páginas, tamaño, ubicación, URL y SHA-256. Las ediciones 2018 y 2019 son las v4.
- `revision/`: copia del catálogo, texto por página y comprobaciones. El texto no contiene todas las tablas incrustadas como imagen. Las 3.949 páginas pasaron la prueba de renderizado. Siete originales antiguos presentan avisos internos de optimización del PDF; no se modificaron.

Los originales están excluidos de Git. La página `/dataperu/deporte` enlaza al catálogo de gob.pe y usa [cifras agregadas](../data/processed/ipd-deporte.json) y los mismos resúmenes del PAD que el análisis histórico. El CSV estático contiene 980 filas, incluidas categorías y totales. No sumar un total y su desglose ni contar varias veces los mismos registros por federación, nacimiento y modalidad. Antes de publicar, confirmar las condiciones de reutilización de cuadros del IPD e INEI; no se redistribuyen los PDF.

## Cuadros utilizados

| Indicador | Fuente y páginas | Criterio |
| --- | --- | --- |
| Medallas en competencias internacionales | [2024, p. 70](https://cdn.www.gob.pe/uploads/document/file/8569378/7094859-compendio-estadistico-2024.pdf?v=1756478086#page=70) y [2025, p. 74](https://cdn.www.gob.pe/uploads/document/file/10451620/8479365-compendio-estadistico-2025%282%29.pdf?v=1786720227#page=74), cuadro 2.12 | 2020 de la primera edición y 2021–2025 de la segunda. Coinciden los cuatro años comunes. Incluye eventos con y sin subvención. No mide personas. |
| Instalaciones deportivas y recreativas administradas por gobiernos locales | IPD 2025, anexos 4 y 5, pp. 204–205. INEI, RENAMU | Perú 2021–2025 y 25 territorios en 2025. Se conservaron los guiones como valores ausentes, vacíos en CSV. No mide acceso por habitante, calidad ni obras construidas. |
| Beneficiarios del PAD y del programa de maratonistas | IPD 2025, gráfico 2.3, p. 43 y cuadros 2.6–2.7, pp. 44–45 | Cifras anuales de 2021–2025. No unir con los registros de pagos de Apoyo al deportista. Los montos de 2024 difieren entre fuentes y los registros de 2025 solo cubren enero a septiembre. |
| Federaciones en 2025 | IPD 2025, cuadro 2.7, p. 45 | 437 del PAD y 20 maratonistas en atletismo. Los cuadros 2.6 y 2.7 invierten las cifras de tiro y tiro con arco: se muestra la suma de ambos (23). Las otras organizaciones con menos de 10 beneficiarios se agrupan (64 beneficiarios). |
| Montos del PAD por federación, lugar de nacimiento o modalidad y año | [Datos abiertos del IPD](https://www.datosabiertos.gob.pe/dataset/programa-apoyo-al-deportista-deportistas-beneficiados-instituto-peruano-del-deporte-ipd), enero de 2013 a septiembre de 2025 | 68.938 registros, S/ 98.471.793,90. Promedio = monto / registros del mismo grupo. No es un promedio por persona. No cruzar federación con nacimiento. |
| Participación en actividades físicas, deportivas y recreativas | IPD 2025, cuadro 1.3, p. 13 y cuadro 1.5, p. 22 | Sexo y edad son distribuciones separadas por región o por ámbito. Las dos suman 1.335.123 participantes. No son los beneficiarios del PAD. El IPD distingue Lima Metropolitana y Lima Provincias y no ofrece Callao por separado. Se mantienen los grupos de edad tal como están rotulados y los guiones como valores sin cifra. |
| Participación en las campañas del IPD | Boletines 2026, I, II y III, p. 4, sección 1.1 | Total nacional del trimestre frente al mismo trimestre de 2025. No sumar periodos para contar personas distintas. Lima Metropolitana no equivale al departamento. |
| Atenciones biomédicas | Los tres boletines, p. 9, sección 3.1 | Atenciones de salud y evaluaciones previas a competencias. Una persona puede recibir varias atenciones. |

Se contrastaron los cuadros y gráficos de los PDF con los totales. La prueba `npm run test:data` revisa medallas por metal, instalaciones por territorio y categoría, beneficiarios por programa y atenciones por tipo de servicio.

**Medallas.** Los comentarios de los compendios de 2024 y 2025 invierten el signo del cambio. Los cuadros 2.12 y 2.14 muestran 2.077, 2.277 y 2.627 medallas de 2023 a 2025. La variación en 2025 es +350 (+15,4 %). De esas 350 adicionales, 183 fueron de oro.

**Boletines.** No se sumaron los desembolsos del PAD de 2026: la cifra del tercer boletín coincide con la suma de las dos primeras. También cambia el criterio de conteo de beneficiarios. Los desgloses de participación por sexo y edad de los dos primeros trimestres requieren conciliación.

## Siguientes series

1. Inversión y mantenimiento por instalación: cuadros 5.2, 5.4, 5.6, 5.8 y 5.10 de 2025, pp. 165–175. Separar presupuesto y ejecución.
2. Subvenciones a federaciones y resultados por disciplina: cuadros 2.1–2.4 y 2.14, pp. 35–41 y 85. No atribuir medallas al gasto sin un análisis específico.
3. Capacitación deportiva: cuadros 4.1, 4.3 y 4.9, pp. 122, 125 y 150. Distinguir participantes y cursos.
4. Ampliar las series hacia 2007 contrastando definiciones y periodos comunes antes de unir ediciones. Al incorporar el cuarto trimestre o el compendio de 2026, conservar las referencias anteriores y documentar las revisiones.
