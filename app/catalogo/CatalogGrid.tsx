"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  wa,
  type CatalogCategory,
} from "../data/catalog";

const isValidCategory = (value?: string): value is CatalogCategory =>
  CATALOG_CATEGORIES.some((cat) => cat.id === value);

export default function CatalogGrid({
  initialCategory,
}: {
  initialCategory?: string;
}) {
  const [active, setActive] = useState<CatalogCategory>(
    isValidCategory(initialCategory) ? initialCategory : "todos",
  );

  const counts = useMemo(() => {
    const map: Record<CatalogCategory, number> = {
      todos: CATALOG_ITEMS.length,
      colares: 0,
      "brincos-aneis": 0,
      "pulseiras-relogios": 0,
      piercings: 0,
    };
    for (const item of CATALOG_ITEMS) {
      map[item.categoria] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(
    () =>
      active === "todos"
        ? CATALOG_ITEMS
        : CATALOG_ITEMS.filter((item) => item.categoria === active),
    [active],
  );

  return (
    <>
      <div className="cat-filters" role="tablist" aria-label="Categorias do catálogo">
        {CATALOG_CATEGORIES.map((cat) => {
          const isSelected = active === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`cat-tab${isSelected ? " is-active" : ""}`}
              onClick={() => setActive(cat.id)}
            >
              <span>{cat.label}</span>
              <small>{counts[cat.id]}</small>
            </button>
          );
        })}
      </div>

      <div className="cat-grid">
        {filtered.map((item) => (
          <article key={item.id} className="cat-card">
            <div className="cat-media">
              <Image
                src={item.img}
                alt={item.nome}
                fill
                sizes="(min-width: 1100px) 30vw, (min-width: 640px) 46vw, 92vw"
              />
            </div>
            <div className="cat-meta">
              <div>
                <span className="bracket cat-kicker">[ {item.categoriaLabel} ]</span>
                <strong>{item.nome}</strong>
                <p>{item.descricao}</p>
              </div>
              <a
                className="mini"
                href={wa(
                  `Olá! Vi "${item.nome}" no catálogo da Kátia Moura Joias e quero saber mais detalhes.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Perguntar<i aria-hidden="true">↗</i>
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
