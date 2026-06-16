import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type Product } from "../data/products";
import ProductCard from "../components/ProductCard";

const PER_PAGE = 6;

export default function Products() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState<Product["category"] | "all">("all");
  const [sort, setSort] = useState<"default" | "price-asc" | "price-desc" | "rating">("default");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (cat !== "all") list = list.filter((p) => p.category === cat);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.nameEn.toLowerCase().includes(q) ||
          p.nameKm.includes(q) ||
          p.categoryKm.includes(q),
      );
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, cat, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <div>
      {/* Header */}
      <section className="khmer-pattern text-coffee-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase">
            <i className="bi bi-star-fill mr-1" /> ផលិតផលរបស់យើង <i className="bi bi-star-fill ml-1" />
          </p>
          <h1 className="font-khmer-display text-4xl sm:text-5xl mt-3">ម៉ឺនុយកាហ្វេទាំងអស់</h1>
          <p className="font-serif-en italic text-coffee-100/80 text-lg mt-2">
            Discover our full coffee menu
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <i className="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-coffee-400" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="ស្វែងរកកាហ្វេ... (Search coffee)"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none text-coffee-800 dark:text-coffee-100 font-khmer"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="px-5 py-3 rounded-full bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 text-coffee-800 dark:text-coffee-100 outline-none focus:border-gold-500 font-khmer cursor-pointer"
          >
            <option value="default">តម្រៀប៖ លំនាំដើម</option>
            <option value="price-asc">តម្លៃ៖ ទាបទៅខ្ពស់</option>
            <option value="price-desc">តម្លៃ៖ ខ្ពស់ទៅទាប</option>
            <option value="rating">តម្រៀបតាមការវាយតម្លៃ</option>
          </select>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setCat(c.id);
                  setPage(1);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition border cursor-pointer ${
                  active
                    ? "bg-coffee-700 dark:bg-coffee-600 text-coffee-50 border-coffee-700 dark:border-coffee-600 shadow"
                    : "bg-white dark:bg-coffee-800 text-coffee-700 dark:text-coffee-300 border-coffee-200 dark:border-coffee-700 hover:border-gold-500"
                }`}
              >
                <span className="font-khmer">{c.labelKm}</span>
                <span className="ml-2 text-[10px] uppercase tracking-wider opacity-70">
                  {c.labelEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <p className="text-sm text-coffee-500 dark:text-coffee-400 mb-5 font-khmer">
          រកឃើញ <span className="font-bold text-coffee-800 dark:text-coffee-100">{filtered.length}</span> ផលិតផល
        </p>

        {paged.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700">
            <div className="text-7xl mb-3"><i className="bi bi-search" /></div>
            <p className="font-khmer text-coffee-700 dark:text-coffee-300 text-lg">មិនមានផលិតផលត្រូវនឹងការស្វែងរក</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paged.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="w-10 h-10 rounded-full bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <i className="bi bi-chevron-left" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-10 h-10 rounded-full font-bold transition cursor-pointer ${
                  p === safePage
                    ? "bg-coffee-700 dark:bg-coffee-600 text-coffee-50 shadow"
                    : "bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-700"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="w-10 h-10 rounded-full bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
