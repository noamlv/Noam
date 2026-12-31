"""Reconstruye indicadores.json con los cuadros públicos del MININTER. Ver docs/seguridad.md."""
import json
import re
import subprocess
import unicodedata
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "data/raw/mininter/indicadores"
OUT = ROOT / "data/processed/seguridad"
# Orden del reporte ENAPRES. Lima Metropolitana y Región Lima se publican por separado.
REGIONS = ["Amazonas", "Áncash", "Apurímac", "Arequipa", "Ayacucho", "Cajamarca",
           "Cusco", "Huancavelica", "Huánuco", "Ica", "Junín", "La Libertad",
           "Lambayeque", "Lima Metropolitana", "Loreto", "Madre de Dios", "Moquegua",
           "Pasco", "Piura", "Callao", "Puno", "Región Lima", "San Martín", "Tacna",
           "Tumbes", "Ucayali"]
UBIGEO = dict(zip(REGIONS, [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 1501, 16, 17,
                            18, 19, 20, 7, 21, 1599, 22, 23, 24, 25], strict=True))
reports = []


def plain(s):
    return unicodedata.normalize("NFD", s.upper()).encode("ascii", "ignore").decode()


names = {plain(r): r for r in REGIONS}
names.update({"PROV. CONST. DEL CALLAO": "Callao", "LIMA": "Región Lima"})


def region(s):
    return names[plain(s.strip())]


def page(file, number):
    n = str(number)
    raw = subprocess.check_output(["pdftotext", "-layout", "-f", n, "-l", n,
                                   str(RAW / (file + ".pdf")), "-"], stderr=subprocess.DEVNULL)
    return [" ".join(s.split()) for s in raw.decode().splitlines()]


def report(key, title, period, summary, *charts):
    reports.append(dict(id=key, title=title, period=period, summary=summary, charts=charts))


def chart(title, kind, unit, labels, series, areas=None):
    result = dict(title=title, kind=kind, unit=unit, labels=list(map(str, labels)),
                  series=[dict(name=k, values=v) for k, v in series.items()])
    if areas:
        assert set(areas) == set(REGIONS)
        result["areas"] = dict(sorted(areas.items()))
    return result


def survey(n):
    rows = []
    for line in page("1-0", n):
        vals = re.findall(r"\d+\.\d", line)
        if len(vals) >= 11:
            assert len(vals) == (13 if n == 14 else 12)
            name = line.split(vals[0])[0].strip()
            expected = (REGIONS + ["Nacional urbano"])[len(rows)]
            if expected not in ("Callao", "Nacional urbano"):
                assert plain(name).startswith(plain(expected)[:5]), (n, name, expected)
            rows.append(list(map(float, vals[-12:])))
    assert len(rows) == 27
    return dict(zip(REGIONS + ["Perú"], rows, strict=True))


tables = {n: survey(n) for n in [7, 8, 9, 14, 19]}
indicators = {7: "Victimización", 14: "Inseguridad al caminar de noche", 19: "Confianza en la PNP"}
assert [tables[n]["Piura"][-1] for n in indicators] == [24.7, 60.5, 19.1]


def trends(title, cols):
    return chart(title, "line", "%", range(2014, 2026),
                 {label: tables[n]["Perú"] for n, label in cols.items()},
                 {r: [tables[n][r] for n in cols] for r in REGIONS})


report("0-0", "Seguridad en las zonas urbanas", "INEI, 2024 y 2025. Victimización e inseguridad: ENAPRES. Confianza en la Policía: ENAHO.",
       "En el Perú urbano, 1 de cada 4 personas de 15 años o más fue víctima de un delito. Más de la mitad se sentía insegura al caminar de noche por su barrio. La pregunta sobre confianza en la Policía se hizo a partir de los 18 años.",
       chart("Tres indicadores de seguridad", "bars", "%", list(indicators.values()),
             {"2024": [tables[n]["Perú"][-2] for n in indicators],
              "2025": [tables[n]["Perú"][-1] for n in indicators]},
             {r: [[tables[n][r][year] for n in indicators] for year in [-2, -1]] for r in REGIONS}))
report("1-0", "La inseguridad en el barrio", "Población urbana de 15 años o más (ENAPRES). Confianza en la PNP: desde los 18 años (ENAHO). Algunas estimaciones regionales son referenciales.",
       "Entre 2024 y 2025, la proporción de víctimas bajó de 27,1 % a 25,3 %. En cambio, la de quienes se sentían inseguros al caminar solos de noche subió de 56,6 % a 57,5 %. Desde 2024, la victimización incluye los intentos de extorsión.",
       trends("Victimización, inseguridad y confianza en la Policía", indicators))
report("1-1", "Quiénes fueron víctimas y cuántos denunciaron", "ENAPRES, población urbana de 15 años o más.",
       "En 2025, solo el 19,5 % de las víctimas denunció el hecho. La victimización fue más frecuente entre los 30 y los 44 años (30,8 %) que a partir de los 65 (12 %).",
       trends("Robo o intento de robo de dinero, cartera o celular y estafa", {8: "Robo o intento de robo", 9: "Estafa"}),
       chart("Víctimas que denunciaron en 2025", "bars", "%", ["Denunciaron", "No denunciaron"], {"Víctimas": [19.5, 80.5]}),
       chart("Victimización por edad en 2025", "bars", "%", ["15 a 29", "30 a 44", "45 a 64", "65 o más"], {"En cada grupo": [29.7, 30.8, 24, 12]}),
       chart("Victimización por sexo en 2025", "bars", "%", ["Mujeres", "Hombres"], {"En cada grupo": [24.3, 26.5]}))

years = range(2018, 2026)
plans = pd.read_csv(RAW / "42-0.csv")
plans = plans[((plans.AMBITO == 0) & (plans.UBIGEO_DASH == 0)) |
              ((plans.AMBITO == 1) & (plans.UBIGEO_DASH > 0))]
plans = plans[plans.INDICADOR.isin([2, 3, 4, 7, 9]) & plans.ANIO.isin(years)]
ratios = (plans.VALORES * 1000 / plans.POBLACION_PROYECTADA).round(2)
rates = dict(zip(zip(plans.INDICADOR, plans.UBIGEO_DASH, plans.ANIO), ratios))
assert len(rates) == len(plans)


def plan_chart(title, cols):
    def values(k, u):
        return [None if pd.isna(v := rates.get((k, u, y))) else v for y in years]
    return chart(title, "line", "denuncias por 1 000 habitantes", years,
                 {label: values(k, 0) for k, label in cols.items()},
                 {r: [values(k, u) for k in cols] for r, u in UBIGEO.items()})


report("0-1", "Indicadores para los planes de seguridad", "SIDPOL, 2018 a 2025. Tasas calculadas con la población proyectada de cada año.",
       "Por cada mil habitantes, en 2025 hubo 8,11 denuncias por delitos contra el patrimonio y 1,25 por delitos informáticos.",
       plan_chart("Delitos patrimoniales y violencia familiar", {2: "Contra el patrimonio", 3: "Violencia física", 4: "Violencia psicológica"}),
       plan_chart("Extorsión y delitos informáticos", {7: "Extorsión", 9: "Delitos informáticos"}))


def yearly(frame, field, dates, value, title, unit, groups):
    def series(d):
        y = d.groupby(field)[value].sum().to_dict()
        return [y.get(year) for year in dates]
    blocks = {k: frame if category is None else frame[frame.P_MODALIDADES == category]
              for k, category in groups.items()}
    return chart(title, "line", unit, dates, {k: series(d) for k, d in blocks.items()},
                 {r: [series(d[d.region == r]) for d in blocks.values()] for r in REGIONS})


missing = pd.read_csv(RAW / "31-0.csv", encoding="latin1")
missing["region"] = missing.DPTO_HECHO.map(region)
missing_years = yearly(missing, "AÑO", range(2019, 2026), "CANTIDAD", "Denuncias por desaparición", "denuncias", {"Total": None})
assert missing_years["series"][0]["values"] == [26331, 18481, 20141, 18862, 18192, 19420, 20947]
ages = ["0-5 AÑOS", "6-11 AÑOS", "12-17 AÑOS", "18-29 AÑOS", "30-59 AÑOS", "60 A MAS AÑOS"]
age_labels = ["0 a 5", "6 a 11", "12 a 17", "18 a 29", "30 a 59", "60 o más"]
by_age = missing[missing["AÑO"] == 2025].groupby(["RANGO_EDAD", "SEXO"]).CANTIDAD.sum()
report("2-0", "Personas reportadas como desaparecidas", "Denuncias registradas por la Policía, 2019 a 2025. Incluye casos en los que ya se ubicó a la persona.",
       "En 2025 hubo 20 947 denuncias. De las 10 264 que correspondían a adolescentes de 12 a 17 años, 7 870 fueron por la desaparición de una adolescente.",
       missing_years, chart("Desapariciones por edad y sexo conocidos en 2025", "bars", "denuncias", age_labels,
                            {name: [int(by_age[a, s]) for a in ages] for s, name in [("F", "Mujeres"), ("M", "Hombres")]}))

complaints = pd.read_csv(RAW / "36-0.csv")
complaints["region"] = complaints.DPTO_HECHO_NEW.map(region)
total = yearly(complaints, "ANIO", years, "cantidad", "Denuncias por año", "denuncias", {"Total": None})
assert total["series"][0]["values"] == [775454, 855702, 648815, 754116, 876759, 1043061, 1010780, 878685]
# Transcripción de 3-4: el tablero mensual usa la fecha de registro, no de ocurrencia.
monthly = [72619, 70519, 78555, 74206, 74882, 69964, 72442, 73139, 74861, 77243, 76134]
assert sum(monthly) == 814564
report("3-4", "Denuncias registradas por la Policía", "SIDPOL. Registro mensual en 2026 y serie histórica de datos abiertos de 2018 a 2025.",
       "La Policía recibió 814 564 denuncias entre enero y noviembre de 2026. Una denuncia puede registrarse días o meses después del hecho.",
       chart("Mes de registro en 2026", "line", "denuncias", "Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov".split(), {"Denuncias": monthly}),
       total, *[yearly(complaints, "ANIO", years, "cantidad", a + " y " + b.lower(), "denuncias", {a: a, b: b})
                for a, b in [("Hurto", "Robo"), ("Estafa", "Extorsión")]])

counts, homicides = {}, {}
expected_totals = [(166598, 163345), (52816, 45471), (25111, 19526), (36970, 33685),
                   (1084, 1043), (2520, 2312), (22230, 20433), (3878, 3104)]
for p, expected in enumerate(expected_totals, start=15):
    rows = {}
    for s in page("3-7", p):
        m = re.match(r"^([A-ZÁÍÓÚÉÑ .]+?) ([\d,]+) ([\d,]+) [-+−]?\d", s)
        if m:
            rows[region(m[1])] = [int(v.replace(",", "")) for v in m.groups()[1:]]
    if p == 15:  # Dos nombres partidos en el PDF.
        rows.update(Puno=[2317, 2178], Tumbes=[1189, 718])
    if p == 22:
        rows.update({"Apurímac": [5, None], "Moquegua": [None, 1]})
    assert set(rows) == set(REGIONS) and tuple(sum(v for v in col if v is not None) for col in zip(*rows.values())) == expected
    target = homicides if p == 20 else counts
    for r, pair in rows.items():
        target.setdefault(r, []).append(pair)
    target.setdefault("TOTAL", []).append(expected)
per_capita = {}
for s in page("3-7", 23):
    m = re.match(r"^([A-ZÁÍÓÚÉÑ .]+?) ((?:\d+ ){12,13}\d+)$", s.replace(",", ""))
    if m:
        vals = list(map(int, m[2].split()))
        if len(vals) == 13:  # El cuadro omite una celda en la última pareja de columnas.
            assert m[1] in ("APURÍMAC", "MOQUEGUA")
            vals.insert(13 if m[1] == "APURÍMAC" else 12, None)
        per_capita["TOTAL" if m[1] == "TOTAL" else region(m[1])] = [vals[i:i+2] for i in range(0, 14, 2)]
assert per_capita["TOTAL"][2] == [73, 56]


def compare(rows, title, unit, labels):
    def values(r):
        return list(map(list, zip(*rows[r])))
    return chart(title, "bars", unit, labels, dict(zip(["2025", "2026"], values("TOTAL"))),
                 {r: values(r) for r in REGIONS})


crimes = ["Hurto", "Robo", "Extorsión", "Estafa", "Secuestro", "Violación de la libertad sexual", "Asalto y robo de vehículos"]
report("3-7", "Delitos según la fecha del hecho", "SIDPOL, enero a noviembre de 2025 y 2026.",
       "Las denuncias por extorsión bajaron un 22,2 % en el país. En Tumbes pasaron de 562 a 841, mientras que en Piura bajaron de 2 685 a 1 121.",
       compare(counts, "Denuncias por delito", "denuncias", crimes),
       compare(per_capita, "Tasas por cada 100 000 habitantes", "denuncias por 100 000 habitantes", crimes),
       compare(homicides, "Víctimas de homicidio según el lugar del hecho", "víctimas", ["Homicidios"]))

victims = [725, 734, 509, 372, 535, 631, 583, 669, 458]
assert sum(victims) == 5216
report("4-0", "Víctimas de trata de personas", "Perú, 2017 a 2025. Cifras preliminares para 2025.",
       "De las 5 216 víctimas registradas, el 86,3 % eran mujeres. Más de la mitad tenía entre 18 y 29 años.",
       chart("Víctimas registradas por año", "line", "víctimas", range(2017, 2026), {"Víctimas": victims}),
       chart("Edad de las víctimas", "bars", "%", age_labels, {"Porcentaje": [4.5, 3, 30.4, 51.5, 10.5, 0.2]}),
       chart("Sexo de las víctimas", "bars", "%", ["Mujeres", "Hombres"], {"Porcentaje": [86.3, 13.7]}))

stations = pd.read_excel(RAW / "comisarias.xlsx")
stations["region"] = stations.iloc[:, 4].map(region)
assert len(stations) == 1319
conditions = {"Servicios adecuados": 10, "Infraestructura en buen estado": 14}
report("6-0", "Condiciones de las comisarías", "Perú, 2022. El tablero nacional cuenta 1 323 comisarías y el listado regional detalla 1 319.",
       "El 55,5 % de las comisarías tenía servicios adecuados. Solo 3 de cada 10 contaban con infraestructura en buen estado.",
       chart("Condiciones a nivel nacional", "bars", "%", [*conditions, "Mantenimiento preventivo"], {"Comisarías": [55.5, 30, 16.6]}),
       chart("Comisarías del listado regional", "bars", "comisarías", sorted(REGIONS),
             {name: stations.iloc[:, i].eq("SI").groupby(stations.region).sum().reindex(sorted(REGIONS)).tolist()
              for name, i in conditions.items()}),
       chart("Personal en comisarías", "bars", "efectivos", ["Mujeres", "Hombres"], {"Personal": [5973, 44082]}))
vehicles = pd.read_csv(RAW / "33-0.csv")
assert set(vehicles["AÑO"]) == {2025} and set(vehicles.MES) == {"JULIO"}
vehicle_table = vehicles.groupby([vehicles.NOMBDEPTO.map(region), "ESTADO"]).CANTIDAD.sum().unstack()
states = ["OPERATIVO", "INOPERATIVO RECUPERABLE", "INOPERATIVO IRRECUPERABLE"]
vehicle_table = vehicle_table[states]
assert vehicle_table.sum().tolist() == [12219, 3354, 4835]
report("6-2", "Vehículos de la Policía", "Vehículos operativos al 30 de noviembre de 2026 y estado de la flota regional en julio de 2025.",
       "De los 12 704 vehículos operativos, casi la mitad eran motocicletas. Las comisarías básicas contaban con 4 309 vehículos.",
       chart("Tipo de vehículo", "bars", "vehículos", ["Motocicletas", "Camionetas", "Autos", "Otros"], {"Vehículos": [6130, 5381, 669, 524]}),
       chart("Antigüedad en años", "bars", "vehículos", ["Hasta 10", "11 a 25", "Más de 25"], {"Vehículos": [9934, 2633, 137]}),
       chart("Vehículos por unidad policial", "bars", "vehículos", ["Especializada", "Comisaría básica", "Administrativa", "Patrullaje de carreteras", "Comisaría especializada", "Fronteras"], {"Vehículos": [6952, 4309, 565, 503, 243, 132]}),
       chart("Estado de la flota en julio de 2025", "bars", "vehículos", ["Operativos", "Inoperativos recuperables", "Inoperativos irrecuperables"],
             {"Vehículos": vehicle_table.sum().tolist()}, {r: [row.tolist()] for r, row in vehicle_table.iterrows()}))

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "indicadores.json").write_text(json.dumps(reports, ensure_ascii=False, allow_nan=False, indent=2) + "\n")
