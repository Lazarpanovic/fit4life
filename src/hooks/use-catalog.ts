import { useRouter } from "next/router";
import { useState } from "react";
import {
  categoryQuery,
  filterCatalog,
  resolveCategory,
} from "../utils/catalog.utils";

/** The URL owns the active category; "show more" resets whenever it changes. */
export const useCatalog = <T extends { categories: { key: string }[] }>(
  items: T[],
  categories: { key: string }[],
) => {
  const router = useRouter();
  const active = router.isReady
    ? resolveCategory(router.query.category, categories)
    : "all";
  const [more, setMore] = useState({ key: active, visible: 6 });
  const visible = more.key === active ? more.visible : 6;
  const change = (category: string) => {
    const next = categories.some((item) => item.key === category)
      ? category
      : "all";
    const query = categoryQuery(router.query, next);
    void router.push({ pathname: router.pathname, query }, undefined, {
      shallow: true,
      scroll: false,
    });
  };
  const filtered = filterCatalog(items, active);
  return {
    active,
    change,
    items: filtered.slice(0, visible),
    count: filtered.length,
    hasMore: filtered.length > visible,
    showMore: () => setMore({ key: active, visible: visible + 3 }),
  };
};
