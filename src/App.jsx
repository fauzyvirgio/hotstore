import { useState } from "react";
import { BG, DARK, PRIMARY, SECONDARY } from "./constants/theme";
import { useProducts, useFilteredProducts, useCart } from "./hooks/useStore";
import globalCss from "./styles/globalCss";

import Header       from "./components/Header";
import Controls     from "./components/Controls";
import ProductCard  from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import Pagination   from "./components/Pagination";
import Toast        from "./components/Toast";

export default function App() {
  const {
    products, categories, loading, error, usingFallback,
    activeCategory, setActiveCategory,
  } = useProducts();

  const {
    search, setSearch,
    sort, setSort,
    minPrice, setMinPrice,
    maxPrice, setMaxPrice,
    minRating, setMinRating,
    page, setPage,
    sorted, paginated, totalPages,
  } = useFilteredProducts(products);

  const { cartCount, addToCart, toast } = useCart();

  const [selected, setSelected] = useState(null);

  const handleCategoryChange = (cat) => { setActiveCategory(cat); setPage(1); };
  const handleSearch         = (val)  => { setSearch(val);         setPage(1); };
  const handleSort           = (val)  => { setSort(val);           setPage(1); };
  const handleMinPrice       = (val)  => { setMinPrice(val);       setPage(1); };
  const handleMaxPrice       = (val)  => { setMaxPrice(val);       setPage(1); };
  const handleMinRating      = (val)  => { setMinRating(val);      setPage(1); };

  return (
    <div style={{ fontFamily: "'Segoe UI',system-ui,sans-serif", background: BG, minHeight: "100vh", color: DARK }}>
      <style>{globalCss}</style>

      <Header
        search={search}
        onSearch={handleSearch}
        cartCount={cartCount}
      />

      <Controls
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        sort={sort}
        onSortChange={handleSort}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onMinPriceChange={handleMinPrice}
        onMaxPriceChange={handleMaxPrice}
        minRating={minRating}
        onMinRatingChange={handleMinRating}
      />

      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "18px 24px 40px" }}>

        {/* Alerts */}
        {usingFallback && (
          <div style={{ background: "#fff8e1", border: "2px solid #ffc107", borderRadius: 10, padding: "10px 16px", marginBottom: 14, fontSize: 13, color: "#7a5c00", display: "flex", alignItems: "center", gap: 8 }}>
            ⚠️ API tidak dapat dijangkau — menampilkan <strong>data demo</strong> (20 produk lokal).
          </div>
        )}
        {error && (
          <div style={{ background: "#fff0ee", border: `2px solid ${SECONDARY}`, borderRadius: 12, padding: "14px 20px", color: PRIMARY, fontWeight: 600, display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            ⚠️ {error}
          </div>
        )}

        {/* Loading spinner */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 80, gap: 16 }}>
            <div style={{ width: 44, height: 44, border: "4px solid #f0ddd6", borderTop: `4px solid ${PRIMARY}`, borderRadius: "50%", animation: "spin .8s linear infinite" }} />
            <span style={{ color: PRIMARY, fontWeight: 600 }}>Memuat produk...</span>
          </div>
        ) : (
          <>
            <p style={{ fontSize: 13, color: "#996655", margin: "0 0 14px", fontWeight: 500 }}>
              Menampilkan <strong>{paginated.length}</strong> dari <strong>{sorted.length}</strong> produk
              {search && ` untuk "${search}"`}
            </p>

            {paginated.length === 0 ? (
              <div style={{ textAlign: "center", padding: 60, color: "#996655", fontSize: 16 }}>
                😕 Tidak ada produk ditemukan.
              </div>
            ) : (
              <div className="grid4" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
                {paginated.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onSelect={setSelected}
                    onAddToCart={addToCart}
                  />
                ))}
              </div>
            )}

            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </main>

      <ProductModal
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={addToCart}
      />

      <Toast toast={toast} />
    </div>
  );
}
