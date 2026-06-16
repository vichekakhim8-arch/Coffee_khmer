import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useRouter } from "../context/RouterContext";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { requireAuth } = useAuth();
  const { showToast } = useToast();
  const { go } = useRouter();

  return (
    <div className="group bg-white dark:bg-coffee-800 rounded-3xl overflow-hidden border border-coffee-100 dark:border-coffee-700 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative h-44 bg-gradient-to-br from-coffee-100 via-coffee-50 to-gold-400/30 dark:from-coffee-700 dark:via-coffee-800 dark:to-coffee-900 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.nameEn}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-khmer-red text-white text-[11px] font-bold px-3 py-1 rounded-full shadow font-khmer">
            {product.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-[11px] font-bold px-2.5 py-1 rounded-full text-coffee-700 shadow inline-flex items-center gap-1">
          <i className="bi bi-star-fill text-gold-500" />
          {product.rating}
        </span>
        <svg
          className="absolute bottom-0 left-0 right-0 text-coffee-700/10 dark:text-coffee-900/30"
          viewBox="0 0 100 12"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 8 Q 25 2 50 8 T 100 8 V 12 H 0 Z" />
        </svg>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-[11px] uppercase tracking-widest text-gold-600 dark:text-gold-400 font-bold">
          {product.categoryKm}
        </p>
        <h3 className="font-khmer-display text-coffee-800 dark:text-coffee-100 text-lg mt-1 leading-tight">
          {product.nameKm}
        </h3>
        <p className="text-xs text-coffee-500 dark:text-coffee-400 italic font-serif-en">{product.nameEn}</p>

        <p className="text-sm text-coffee-600 dark:text-coffee-300 mt-3 line-clamp-2 font-khmer">
          {product.descriptionKm}
        </p>

        <div className="mt-4 flex items-center justify-between pt-4 border-t border-coffee-100 dark:border-coffee-700">
          <div>
            <p className="text-[10px] text-coffee-400 dark:text-coffee-500 uppercase">តម្លៃ</p>
            <p className="text-coffee-800 dark:text-coffee-100 font-bold text-xl">
              ${product.price.toFixed(2)}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go({ name: "product", id: product.id })}
              className="w-10 h-10 rounded-full border border-coffee-200 dark:border-coffee-600 text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-700 transition inline-flex items-center justify-center cursor-pointer"
              aria-label="View"
              title="មើលលម្អិត"
            >
              <i className="bi bi-eye-fill" />
            </button>
            <button
              onClick={() => requireAuth(() => { add(product.id, 1); showToast(`បន្ថែម ${product.nameKm} ដោយជោគជ័យ • ត្រៀមទូទាត់បាន`, "bi-cart-plus-fill"); })}
              className="px-4 h-10 rounded-full bg-coffee-700 dark:bg-coffee-600 text-coffee-50 hover:bg-coffee-800 dark:hover:bg-coffee-500 transition font-medium text-sm inline-flex items-center gap-1.5 shadow cursor-pointer"
            >
              <i className="bi bi-plus-lg" />
              <span className="font-khmer">បន្ថែម</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
