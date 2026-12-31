"use client";

import { useId, useRef, useState, type ReactNode } from "react";

export const palette = ["#12675b", "#b44829", "#465d9c", "#d9932e"];
export const ipd = {
  name: "IPD",
  url: "https://www.gob.pe/38473-instituto-peruano-del-deporte-compendios-y-boletines-estadisticos"
};
export const fmt = (v: number | null) =>
  v == null ? "Sin dato" : new Intl.NumberFormat("es-PE", { maximumFractionDigits: 3 }).format(v);
export const percent = (v: number, total: number) =>
  total > 0 ? ((100 * v) / total).toLocaleString("es-PE", { maximumFractionDigits: 1 }) + " %" : "Sin base";
export const signed = (v: number) => (v > 0 ? "+" : "") + fmt(v);
export type Cells = (string | number | null)[][];
export type Source = { name: string; url: string };
export const selectStyle =
  "block mt-1.5 w-full min-w-0 max-w-full rounded-lg border border-[#b8c7c4] bg-white p-2.5 text-base text-ink";

export function Picker({
  label,
  options,
  value,
  onChange
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (i: number) => void;
}) {
  return (
    <label className="block min-w-0 text-sm font-medium">
      {label}
      <select className={selectStyle} value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {options.map((item, i) => (
          <option key={item} value={i}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}

function download(name: string, contents: string, type: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([contents], { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

// Give the exported graphic its own title, units, legend and source, independent of site styles.
function exportSvg(chart: SVGSVGElement, title: string, context: string, source: Source, filename: string) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const { width, height } = chart.viewBox.baseVal;
  const scale = Math.min(1.55, 760 / width);
  const h = Math.round(height * scale);
  const copy = chart.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("width", String(width * scale));
  copy.setAttribute("height", String(h));
  copy.setAttribute("x", String(400 - (width * scale) / 2));
  svg.setAttribute("width", "800");
  svg.setAttribute("font-family", "sans-serif");
  svg.setAttribute("fill", "#182b26");
  const bg = document.createElementNS(ns, "rect");
  bg.setAttribute("width", "100%");
  bg.setAttribute("height", "100%");
  bg.setAttribute("fill", "white");
  svg.append(bg);
  let y = 10;
  function textBlock(text: string, size: number) {
    const lines = [""];
    for (const word of text.split(" ")) {
      if ((lines[lines.length - 1] + word).length > 1150 / size) lines.push("");
      lines[lines.length - 1] += word + " ";
    }
    for (const line of lines) {
      const item = document.createElementNS(ns, "text");
      item.setAttribute("x", "20");
      item.setAttribute("y", String((y += size + 8)));
      item.setAttribute("font-size", String(size));
      item.textContent = line;
      svg.append(item);
    }
  }
  textBlock(title, 23);
  textBlock(context, 16);
  copy.setAttribute("y", String((y += 20)));
  svg.append(copy);
  y += h + 8;
  textBlock("DataPerú · NOAM · " + source.name, 14);
  textBlock(source.url, 10);
  svg.setAttribute("height", String(y + 20));
  download(filename + ".svg", new XMLSerializer().serializeToString(svg), "image/svg+xml");
}

type Props = {
  title: string;
  context: string;
  source: Source;
  method: string;
  rows: Cells;
  children: ReactNode;
  insight?: ReactNode;
  controls?: ReactNode;
  compact?: boolean;
  legend?: string;
};

export function Exhibit({
  title,
  context,
  source,
  method,
  rows,
  children,
  insight,
  controls,
  compact,
  legend
}: Props) {
  const [table, setTable] = useState(false);
  const plot = useRef<HTMLDivElement>(null);
  const id = useId();
  const filename =
    "dataperu-" +
    title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 60);
  function csv() {
    const body = rows
      .map((row) =>
        row
          .map((v) => (v == null ? "" : typeof v === "number" ? v : '"' + v.replaceAll('"', '""') + '"'))
          .join(",")
      )
      .join("\r\n");
    download(filename + ".csv", "\uFEFF" + body, "text/csv;charset=utf-8");
  }
  return (
    <figure
      className={
        compact
          ? "min-w-0"
          : "grid min-w-0 items-start gap-7 border-t border-[#ccd8d5] py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.85fr)] lg:gap-16 lg:py-14"
      }
    >
      <figcaption className="min-w-0">
        <h3
          className={
            compact
              ? "text-xl font-medium tracking-tight"
              : "text-balance text-2xl font-medium leading-tight tracking-[-.04em] md:text-[2rem]"
          }
        >
          {title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{context}</p>
        {insight && (
          <div aria-live="polite" className="mt-5 leading-7 tabular-nums">
            {insight}
          </div>
        )}
        {controls && <div className="mt-5 grid min-w-0 gap-4">{controls}</div>}
      </figcaption>
      <div className={"min-w-0 " + (compact ? "mt-5" : "")}>
        <div ref={plot} hidden={table} className="text-ink tabular-nums">
          {children}
        </div>
        {table && (
          <div id={id} className="max-h-[32rem] overflow-auto" tabIndex={0}>
            <table className="w-full text-right text-sm tabular-nums">
              <caption className="sr-only">
                {title} · {context}
              </caption>
              <thead className="sticky top-0 bg-[#edf3ef]">
                <tr>
                  {rows[0].map((value, i) => (
                    <th key={i} scope="col" className="px-2 py-3 first:text-left">
                      {value}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(1).map(([label, ...values], i) => (
                  <tr key={i} className="border-b border-border">
                    <th scope="row" className="p-2 text-left font-normal">
                      {label}
                    </th>
                    {values.map((v, j) => (
                      <td key={j} className="whitespace-nowrap p-2">
                        {typeof v === "string" ? v : fmt(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 border-t border-border pt-2 text-sm font-medium text-[#225a51] [&>button]:min-h-10 [&>button:hover]:underline">
          <button
            type="button"
            aria-expanded={table}
            aria-controls={table ? id : undefined}
            onClick={() => setTable(!table)}
          >
            {table ? "Ver gráfico" : "Ver tabla"}
          </button>
          <button type="button" aria-label={"Descargar CSV: " + title} onClick={csv}>
            CSV
          </button>
          <button
            type="button"
            aria-label={"Descargar SVG: " + title}
            onClick={() => {
              const svg = plot.current?.querySelector("svg");
              if (svg) exportSvg(svg, title, [context, legend].filter(Boolean).join(" · "), source, filename);
            }}
          >
            SVG
          </button>
          <a href={source.url} className="ml-auto underline underline-offset-4">
            {source.name}
          </a>
        </div>
        <details className="text-sm leading-6 text-muted">
          <summary className="w-fit cursor-pointer py-1">Cómo se calcula</summary>
          <p>{method}</p>
        </details>
      </div>
    </figure>
  );
}
