"use client";

import { useEffect, useState } from "react";

import {
  type ProductSearchResult,
  searchProducts,
} from "../api/search-products";

interface SearchResult {
  query: string;
  products: ProductSearchResult[];
}

export function useProductSearch(searchQuery: string): ProductSearchResult[] {
  const query = searchQuery.trim();
  const [result, setResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      searchProducts(query, controller.signal)
        .then((products) => {
          if (!controller.signal.aborted) {
            setResult({ query, products });
          }
        })
        .catch((error) => {
          if (!controller.signal.aborted) {
            console.error(error);
          }
        });
    }, 250);

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [query]);

  return result?.query === query ? result.products : [];
}
