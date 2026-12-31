# DataPerú: guía de revisión local

La portada reúne los temas en /dataperu. El buscador compara títulos, términos y lugares sin distinguir tildes. Carga el índice de distritos al enviar la primera búsqueda. El mapa usa el contorno de cada departamento y el enlace abre su perfil. Presupuesto municipal conserva su propia ruta.

El Atlas permite comparar seis indicadores municipales de 2025 en los 25 departamentos. La escala de color se basa en la posición de cada departamento, no en intervalos de igual amplitud. Los empates comparten puesto y color.

## Seguridad

Se mantienen las 13 rutas bajo /dataperu/seguridad y las descargas por tema. Los gráficos parten de los 23 reportes procesados en [Seguridad](seguridad.md). Las descargas de cada figura corresponden a su tabla (CSV) y a su vista gráfica (SVG). Un campo vacío no es cero.

- **Homicidios.** De enero a noviembre, el total pasó de 2 520 víctimas en 2025 a 2 312 en 2026. La diferencia de 208 se comprueba en los 26 ámbitos del cuadro 3-7. La distribución por medio utilizado del cuadro 3-5 suma 2 312 víctimas en 2026.

- **Posiciones.** SIDPOL 3-7, por fecha del hecho, enero a noviembre de cada año. Se ordenan cantidades y tasas publicadas por 100 mil habitantes. El puesto es uno más el número de cifras mayores. Los empates comparten posición; una cifra ausente queda fuera de esa clasificación. Para la concentración se suman los primeros 1, 3, 5 o 10 conteos sobre el total nacional. No se suman tasas.
- **Cambios.** En denuncias, la cascada separa las cinco mayores diferencias absolutas y suma las demás con su signo. Cada exclusión se aplica a los dos años. La variación porcentual usa el primer año como base. Para asalto y robo de vehículos hay 24 ámbitos comparables: faltan Moquegua en 2025 y Apurímac en 2026. No es una predicción.
- **Incidencia.** Los cuadros de madrugada y mañana se unen a los de tarde y noche por nombre de día. Las 28 combinaciones suman 303 868 denuncias patrimoniales. No son tasas por hora ni promedios diarios.
- **Encuestas.** La cuadrícula representa el 19,5 % de las víctimas que denunciaron en 2025. Los gráficos regionales comparten la escala de 0 a 100 %. La definición de victimización incorpora tentativas de extorsión desde 2024. Algunas estimaciones son referenciales.
- **Recursos.** Los cuadrantes comparan las medianas sin ponderar de 26 ámbitos. Lima Metropolitana y Región Lima permanecen separadas. El mosaico de la flota usa los 20 408 vehículos de julio de 2025, no el total operativo de noviembre de 2026.
- **Gasto.** El avance territorial se calcula como devengado sobre PIM por ubicación de la unidad ejecutora. El devengado territorial del cuadro 5-1 suma S/ 1 926 208 490, un sol más que el agregado nacional del cuadro 5-0. Se conserva cada fuente. El avance nacional de noviembre de 2026 no es el cierre del año.
- **Desapariciones.** La comparación por sexo y edad comprende 20 892 denuncias; otras 55 no tienen el detalle completo.

## Deporte

Las [tablas del IPD y RENAMU](ipd-deporte.md) tienen cortes distintos. Las medallas se suman por metal. Los beneficiarios anuales de 2025 no son registros mensuales de pagos. El mosaico suma 437 beneficiarios del PAD y, al incluir maratonistas, otros 20 en atletismo. La categoría «Otras organizaciones» no es una federación.

La distribución de edades y la de sexo son independientes. Los puntos comparan cada grupo con la proporción nacional. En instalaciones, cada color representa un intervalo de recuentos para el tipo seleccionado en 2025; el gris indica que no hay cifra publicada. No es una tasa de acceso a infraestructura. Las campañas se comparan trimestre a trimestre, sin sumar personas entre trimestres.

## Verificación

- Ejecutar `npm run test:data`, `npm run lint`, `npm run build` y, con el servidor local iniciado, `SMOKE_BASE_URL=http://127.0.0.1:3981 node scripts/smoke-test.mjs`.
- Buscar Miraflores, seleccionar Piura en el mapa y comprobar el enlace al departamento 20.
- En extorsión 2026, verificar Lima Metropolitana 1/4, Tumbes 5/1, Madre de Dios 14/5 y Moquegua 21/11. Sin Lima Metropolitana y Tumbes deben quedar 10 903 denuncias. Restablecer y revisar 19 526.
- Comprobar el CSV y SVG, la tabla, los controles con teclado y las vistas móviles. En deporte, probar oro de 2024 (649), cambiar de programa y seleccionar Arequipa y losas multideportivas (556).
