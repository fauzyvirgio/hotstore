import { useState, useEffect, useCallback } from "react";
import { PAGE_SIZE } from "../constants/theme";
import { FALLBACK_PRODUCTS, FALLBACK_CATEGORIES } from "../data/fallbackData";

export function useProducts() {
  const [products, setProducts]       = useState([]);
  const [categories, setCategories]   = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  // Initial load
  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetch("https://fakestoreapi.com/products").then(r => { if (!r.ok) throw new Error(); return r.json(); }),
      fetch("https://fakestoreapi.com/products/categories").then(r => { if (!r.ok) throw new Error(); return r.json(); }),
    ])
      .then(([prods, cats]) => { setProducts(prods); setCategories(cats); })
      .catch(() => { setProducts(FALLBACK_PRODUCTS); setCategories(FALLBACK_CATEGORIES); setUsingFallback(true); })
      .finally(() => setLoading(false));
  }, []);

  // Category change
  useEffect(() => {
    if (products.length === 0) return;
    if (activeCategory === "all") {
      if (usingFallback) { setProducts(FALLBACK_PRODUCTS); return; }
      setLoading(true);
      fetch("https://fakestoreapi.com/products")
        .then(r => r.json()).then(setProducts)
        .catch(() => { setProducts(FALLBACK_PRODUCTS); setUsingFallback(true); })
        .finally(() => setLoading(false));
    } else {
      if (usingFallback) {
        setProducts(FALLBACK_PRODUCTS.filter(p => p.category === activeCategory));
        return;
      }
      setLoading(true);
      fetch(`https://fakestoreapi.com/products/category/${encodeURIComponent(activeCategory)}`)
        .then(r => r.json()).then(setProducts)
        .catch(() => { setProducts(FALLBACK_PRODUCTS.filter(p => p.category === activeCategory)); setUsingFallback(true); })
        .finally(() => setLoading(false));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  return { products, categories, loading, error, usingFallback, activeCategory, setActiveCategory };
}

export function useFilteredProducts(products) {
  const [search, setSearch]       = useState("");
  const [sort, setSort]           = useState("default");
  const [minPrice, setMinPrice]   = useState("");
  const [maxPrice, setMaxPrice]   = useState("");
  const [minRating, setMinRating] = useState(0);
  const [page, setPage]           = useState(1);

  const filtered = products
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter(p => minPrice === "" || p.price >= Number(minPrice))
    .filter(p => maxPrice === "" || p.price <= Number(maxPrice))
    .filter(p => p.rating.rate >= minRating);

  const sorted = [...filtered].sort((a, b) =>
    sort === "price_asc"  ? a.price - b.price :
    sort === "price_desc" ? b.price - a.price : 0
  );

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paginated  = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return {
    search, setSearch,
    sort, setSort,
    minPrice, setMinPrice,
    maxPrice, setMaxPrice,
    minRating, setMinRating,
    page, setPage,
    sorted, paginated, totalPages,
  };
}

export function useCart() {
  const [cart, setCart]   = useState([]);
  const [toast, setToast] = useState({ show: false, msg: "" });

  const showToast = (msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: "" }), 2600);
  };

  const addToCart = useCallback((product, e) => {
    e && e.stopPropagation();
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      return ex
        ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...product, qty: 1 }];
    });
    showToast("✓ " + product.title.slice(0, 30) + "... ditambahkan");
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return { cart, cartCount, addToCart, toast };
}
