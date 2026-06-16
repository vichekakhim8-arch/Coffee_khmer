import { useState } from "react";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useRouter } from "../context/RouterContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetail({ id }: { id: string }) {
  const product = PRODUCTS.find((p) => p.id === id);
  const { add } = useCart();
  const { requireAuth } = useAuth();
  const { showToast } = useToast();
  const { go } = useRouter();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="text-7xl mb-4"><i className="bi bi-emoji-frown" /></div>
        <h1 className="font-khmer-display text-2xl text-coffee-800 dark:text-coffee-100">មិនរកឃើញផលិតផល</h1>
        <button
          onClick={() => go({ name: "products" })}
          className="mt-6 px-6 py-3 rounded-full bg-coffee-700 dark:bg-coffee-600 text-coffee-50 font-medium cursor-pointer"
        >
          <i className="bi bi-arrow-left mr-2" />
          ត្រឡប់ទៅម៉ឺនុយ
        </button>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-coffee-500 dark:text-coffee-400 mb-6 font-khmer">
          <button onClick={() => go({ name: "home" })} className="hover:text-coffee-700 dark:hover:text-coffee-200 cursor-pointer">ទំព័រដើម</button>
          <span className="mx-2">/</span>
          <button onClick={() => go({ name: "products" })} className="hover:text-coffee-700 dark:hover:text-coffee-200 cursor-pointer">ផលិតផល</button>
          <span className="mx-2">/</span>
          <span className="text-coffee-800 dark:text-coffee-400 font-medium">{product.nameKm}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-6 lg:p-10 shadow-sm">
          {/* Image */}
          <div className="relative bg-gradient-to-br from-coffee-100 via-coffee-50 to-gold-400/30 dark:from-coffee-700 dark:via-coffee-800 dark:to-coffee-900 rounded-3xl aspect-square flex items-center justify-center overflow-hidden">
            <img
              src={product.image}
              alt={product.nameEn}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-5 left-5 bg-khmer-red text-white text-xs font-bold px-4 py-1.5 rounded-full shadow font-khmer">
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-600 dark:text-gold-400 font-bold">
              {product.categoryKm}
            </p>
            <h1 className="font-khmer-display text-3xl lg:text-4xl text-coffee-800 dark:text-coffee-100 mt-2">
              {product.nameKm}
            </h1>
            <p className="font-serif-en italic text-coffee-500 dark:text-coffee-400 text-lg">{product.nameEn}</p>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-gold-500 text-lg flex gap-0.5">
                {Array.from({ length: Math.round(product.rating) }).map((_, i) => (
                  <i key={i} className="bi bi-star-fill" />
                ))}
              </span>
              <span className="text-sm text-coffee-600 dark:text-coffee-400">({product.rating} / 5)</span>
            </div>

            <p className="mt-5 text-coffee-700 dark:text-coffee-300 font-khmer leading-relaxed">{product.descriptionKm}</p>
            <p className="mt-3 text-coffee-500 dark:text-coffee-400 italic text-sm">{product.description}</p>

            <div className="mt-6 p-5 bg-coffee-50 dark:bg-coffee-900 rounded-2xl border border-coffee-100 dark:border-coffee-700">
              <p className="text-xs text-coffee-500 dark:text-coffee-400 uppercase tracking-widest">តម្លៃ</p>
              <p className="font-bold text-4xl text-coffee-800 dark:text-coffee-100 mt-1">${product.price.toFixed(2)}</p>
            </div>

            {/* Qty + Add */}
            <div className="mt-6 flex items-center gap-4">
              <div className="inline-flex items-center bg-coffee-100 dark:bg-coffee-700 rounded-full p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-full bg-white dark:bg-coffee-800 hover:bg-coffee-200 dark:hover:bg-coffee-600 text-coffee-700 dark:text-coffee-300 font-bold cursor-pointer"
                >
                  <i className="bi bi-dash-lg" />
                </button>
                <span className="w-12 text-center font-bold text-coffee-800 dark:text-coffee-100">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 rounded-full bg-white dark:bg-coffee-800 hover:bg-coffee-200 dark:hover:bg-coffee-600 text-coffee-700 dark:text-coffee-300 font-bold cursor-pointer"
                >
                  <i className="bi bi-plus-lg" />
                </button>
              </div>
              <button
                onClick={() => requireAuth(() => {
                  add(product.id, qty);
                  showToast(`បន្ថែម ${product.nameKm} ×${qty} ដោយជោគជ័យ • ត្រៀមទូទាត់បាន`, "bi-cart-plus-fill");
                  go({ name: "cart" });
                })}
                className="flex-1 px-6 py-3.5 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-bold transition shadow inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <i className="bi bi-cart3" />
                <span className="font-khmer">បន្ថែមទៅកន្ត្រក</span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { i: "bi-truck", k: "ដឹកជញ្ជូនលឿន" },
                { i: "bi-check-circle-fill", k: "គុណភាពធានា" },
                { i: "bi-award-fill", k: "ខ្មែរសុទ្ធ" },
              ].map((f) => (
                <div key={f.k} className="p-3 rounded-xl border border-coffee-100 dark:border-coffee-700">
                  <div className="text-2xl text-coffee-700 dark:text-coffee-300">
                    <i className={`bi ${f.i}`} />
                  </div>
                  <p className="text-xs mt-1 font-khmer text-coffee-700 dark:text-coffee-300">{f.k}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-khmer-display text-2xl text-coffee-800 dark:text-coffee-700 mb-6">ផលិតផលស្រដៀងគ្នា</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
