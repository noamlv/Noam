"use client";

import geometry from "@/data/processed/peru-departments-map.json";

export function simple(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function Peru({
  selected,
  choose,
  color,
  caption
}: {
  selected: string;
  choose: (name: string) => void;
  color?: (name: string) => string;
  caption?: (name: string) => string;
}) {
  return (
    <svg
      viewBox={geometry.viewBox}
      className="mx-auto block w-full max-w-[360px]"
      role="img"
      aria-label={"Departamentos del Perú. Selección: " + selected}
    >
      {geometry.departments.map((d) => {
        const active = simple(selected) === simple(d.name);
        return (
          <path
            key={d.code}
            fillRule="evenodd"
            d={d.path}
            onClick={() => choose(d.name)}
            className="cursor-pointer transition-colors hover:fill-[#e28353]"
            fill={color ? color(d.name) : active ? "#f79862" : "#153b37"}
            fillOpacity={active || color ? 1 : 0.52}
            stroke={active && color ? "#c04119" : "#fafbf1"}
            strokeWidth={active ? 3 : 1.6}
          >
            <title>{caption?.(d.name) ?? d.name}</title>
          </path>
        );
      })}
    </svg>
  );
}
