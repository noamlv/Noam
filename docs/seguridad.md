# Seguridad en DataPerú

Vista local: /dataperu/seguridad. Las 13 páginas y sus descargas se generan al compilar.
No requieren una cuenta, conexión al Observatorio, consultas a Supabase ni archivos PDF
durante la visita. La navegación no precarga las 13 páginas.

## Fuentes y alcance

El [Observatorio del MININTER](https://observatorio.mininter.gob.pe/content/indicadores)
enlaza a reportes y tableros de Tableau Public. Hay 23 vistas en ocho secciones y un
directorio de datos abiertos. La adaptación usa los agregados publicados que se pudieron
contrastar. No es una descarga de los libros internos ni reproduce todas las combinaciones
de filtros, mapas distritales, nombres de personas o registros individuales.

Los identificadores corresponden a la sección y al orden del enlace en la captura.
Las URL por vista están en lib/seguridad.ts. La relación con cada página está en
lib/seguridad-topics.ts. El número de página se refiere al PDF del tablero, no a la
numeración impresa. No se deben sumar gráficos que miden el mismo hecho.

| Vistas | Cobertura del corte | Procedencia y validación |
| --- | --- | --- |
| 0-0, 0-1 | Resumen regional y planes | Resumen de Piura contrastado con las series de 1-0, 3-7, 5-0 y 6-3. Tasas de los planes calculadas por 1 000 habitantes con los conteos y población proyectada de 42-0. No mezclar cortes del SIDPOL. |
| 1-0, 1-1 | Población urbana, 2014-2025 | 1-0 pp. 7-9, 14 y 19; 1-1 para edades, sexo y denuncia. ENAPRES desde los 15 años, ENAHO desde los 18 para confianza. Desde 2024 se incluyen tentativas de extorsión. Algunas estimaciones regionales son referenciales. |
| 2-0, 2-1 | Desapariciones 2019-2025 y factores de riesgo | 31-0: denuncias, no personas pendientes de ubicación; el cruce nacional de sexo y edad excluye 55 registros incompletos. Factores de riesgo limitados a la vista de Apurímac. No asignar a 2025 los datos de drogas con años inconsistentes. |
| 3-0 a 3-3 | Violencia familiar, Central Única, tasas y feminicidio | violencia.json. La Central incluye comunicaciones que no son denuncias. Las modalidades de violencia pueden coincidir. Feminicidio hasta 2024, CUD a octubre de 2026 y denuncias por violencia a noviembre de 2026. |
| 3-4, 3-7 | Registros y hechos | 3-4 mensual de 2026 por registro; 36-0 para años completos 2018-2025. 3-7 pp. 15-23 enero-noviembre de cada año por ocurrencia. Las víctimas de homicidio se cuentan aparte. Una celda en blanco no equivale a cero. |
| 3-5, 3-6 | Homicidios e incidencia | homicidios.json. Se descartaron medias y distribuciones que no cuadraban. No hay etiqueta mensual legible en mayo de 2025 y octubre de 2026 para la serie por ocurrencia; no se interpolan. |
| 4-0 | Trata 2017-2025 | 5 216 víctimas en la vista publicada. No sumar las múltiples clasificaciones de la base de trata. |
| 5-0, 5-1 | PP0030 municipal | presupuesto.json. La nota de la serie histórica y el corte territorial de 2026 difieren. El gráfico regional usa noviembre. El total publicado y el desglose regional difieren en un sol. |
| 6-0, 6-2 | Comisarías y vehículos | 1 323 comisarías en la vista de 2022, 1 319 en el listado regional. Flota por estado en 33-0 (julio de 2025); vehículos operativos nacionales a noviembre de 2026. |
| 6-1, 6-3, 6-4 | Operativos y personal policial | policia.json. El detalle por región excluye al personal en reubicación. Las tasas usan población proyectada de 2025. |
| 7-0 | Conflictos a enero de 2025 | riesgos.json. Vista pública en imagen, no PDF. Sus cinco distribuciones nacionales suman 374 por separado. |

El gráfico de dispersión cruza los 26 ámbitos por nombre, no por posición. Se distinguen
Lima Metropolitana y Región Lima. Compara el personal en comisarías por 100 000 habitantes
o el PIM municipal del PP0030 por habitante con tasas acumuladas por 100 000 habitantes.
No mide la eficacia de la Policía ni permite atribuir un cambio a una política.

## Actualización

1. Revisar la fecha de cada vista. Mantener originales de trabajo en data/raw/mininter/indicadores
   (ignorado por Git), nunca en public. Para 1-0.pdf y 3-7.pdf usar la exportación pública de
   los reportes de indicadores y de denuncias del Observatorio. Guardar las bases con estos nombres:

   - [31-0.csv](https://catalogo.datosabiertos.gob.pe/dataset/329d592a-683b-4df0-91c7-0361b1bd355b/resource/47b5c89b-7ec7-44e4-9a12-ef5da68adc5e/download/dataset_personas-desaparecidas-enero-2019-a-diciembre-2025.csv)
   - [33-0.csv](https://catalogo.datosabiertos.gob.pe/dataset/41d3b63a-3eee-49a4-b05d-8463db1e0189/resource/9bf97fb0-9648-41f9-9ee9-b2f50e8ed4da/download/dataset_parque_automotor_de_la_pnp-julio-2025.csv)
   - [36-0.csv](https://catalogo.datosabiertos.gob.pe/dataset/c6512ecb-c3e0-4cf7-8987-0625f1915f44/resource/b61ef247-4d8f-4e3e-8686-6a81c35f9f66/download/dataset_denuncias_policiales_ene-2018-a-feb-2026.csv)
   - [42-0.csv](https://catalogo.datosabiertos.gob.pe/dataset/6a320574-cd16-4ab0-a3d4-78fa8a6f28aa/resource/0681d633-0563-44e3-ab8b-2153d2b36e66/download/dataset_ind_-plan_acc_seg_ciud_2009-a-ene-2026.csv)
   - [comisarias.xlsx: listado de comisarías básicas 2022](https://observatorio.mininter.gob.pe/proyectos/base-de-datos-capacidad-policial)

2. Con Python 3.10+, pandas, openpyxl y pdftotext, ejecutar `python3 scripts/build-seguridad.py`
   para producir indicadores.json. El programa comprueba el orden de las filas y los totales de
   este corte. Actualizar los periodos y la transcripción de 1-1, 3-4, 4-0, 6-0 y 6-2 cuando cambien.
3. Reconciliar las restantes 13 vistas con sus resúmenes manuales en homicidios.json, policia.json,
   presupuesto.json, riesgos.json y violencia.json. Una descarga incompleta no debe reemplazar
   un corte validado. Revisar los textos de la portada y los ejemplos de comparación.
4. Ejecutar `npm run test:seguridad`, `npm run test:captacion`, `npm run lint` y `npm run build`.
   Comprobar los CSV, las tablas y los selectores desde celular y escritorio. Publicar solo la versión
   compilada con los agregados y sus enlaces oficiales.
