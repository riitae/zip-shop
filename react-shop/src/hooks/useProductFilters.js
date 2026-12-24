import { useMemo, useState } from "react";
import { CATEGORIES, COLOURS, PRODUCTS } from "../data/products.js";

const NO_FILTERS = { search: "", categories: [], colours: [], max: 160, savedOnly: false };

const SORTS = {
  favourites: (a, b) => Number(b.favourite || 0) - Number(a.favourite || 0),
  newest: (a, b) => new Date(b.added) - new Date(a.added),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name)
};

const searchText = (p) =>
  [p.name, p.kind, p.material, CATEGORIES[p.category], ...p.colours.map((c) => COLOURS[c].name)].join(" ").toLowerCase();

export default function useProductFilters(saved) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sort, setSort] = useState("favourites");

  const products = useMemo(() => {
    const words = filters.search.toLowerCase().split(/\s+/).filter(Boolean);
    return PRODUCTS.filter(
      (p) =>
        words.every((word) => searchText(p).includes(word)) &&
        (!filters.categories.length || filters.categories.includes(p.category)) &&
        (!filters.colours.length || p.colours.some((c) => filters.colours.includes(c))) &&
        p.price <= filters.max &&
        (!filters.savedOnly || saved.includes(p.id))
    ).sort(SORTS[sort]);
  }, [filters, sort, saved]);

  const change = (name, value) => setFilters((old) => ({ ...old, [name]: value }));
  const clear = () => setFilters(NO_FILTERS);

  return { products, filters, change, clear, sort, setSort };
}
