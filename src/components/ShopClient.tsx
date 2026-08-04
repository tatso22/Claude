"use client";

import { useMemo, useState } from "react";
import { Product } from "@/lib/types";
import ProductCard from "./ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "club-asc";

export default function ShopClient({
  products,
  clubs,
  eras,
  sizes,
  types,
  initialType,
}: {
  products: Product[];
  clubs: string[];
  eras: string[];
  sizes: string[];
  types: string[];
  initialType?: string;
}) {
  const [club, setClub] = useState<string>("all");
  const [era, setEra] = useState<string>("all");
  const [size, setSize] = useState<string>("all");
  const [type, setType] = useState<string>(
    initialType && types.includes(initialType) ? initialType : "all"
  );
  const [sort, setSort] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (club !== "all" && p.club !== club) return false;
      if (era !== "all" && p.season !== era) return false;
      if (size !== "all" && p.size !== size) return false;
      if (type !== "all" && p.type !== type) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "club-asc":
        result = [...result].sort((a, b) => a.club.localeCompare(b.club));
        break;
      default:
        result = [...result].sort(
          (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)
        );
    }
    return result;
  }, [products, club, era, size, type, sort]);

  const resetFilters = () => {
    setClub("all");
    setEra("all");
    setSize("all");
    setType("all");
    setSort("featured");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl tracking-wide">Shop the archive</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {filtered.length} shirt{filtered.length === 1 ? "" : "s"} available
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="flex flex-wrap gap-3 lg:w-56 lg:flex-none lg:flex-col">
          <Select label="Club" value={club} onChange={setClub} options={clubs} />
          <Select label="Season" value={era} onChange={setEra} options={eras} />
          <Select label="Size" value={size} onChange={setSize} options={sizes} />
          <Select label="Type" value={type} onChange={setType} options={types} />
          <button
            onClick={resetFilters}
            className="self-start text-xs font-semibold uppercase tracking-wide text-[var(--accent-alt)] hover:underline lg:mt-2"
          >
            Reset filters
          </button>
        </aside>

        <div className="flex-1">
          <div className="mb-4 flex justify-end">
            <label className="flex items-center gap-2 text-sm">
              <span className="text-[var(--muted)]">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-md border border-black/10 bg-white/60 px-2 py-1"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="club-asc">Club: A-Z</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-black/15 py-16 text-center text-sm text-[var(--muted)]">
              No shirts match those filters. Try resetting them.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted)] lg:w-full">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border border-black/10 bg-white/60 px-2 py-2 text-sm font-normal normal-case text-[var(--foreground)]"
      >
        <option value="all">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
