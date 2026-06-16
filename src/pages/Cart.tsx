import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "../context/RouterContext";

export default function Cart() {
  const { detailed, setQty, remove, subtotal, clear, count } = useCart();
  const { requireAuth } = useAuth();
  const { go } = useRouter();
  const shipping = subtotal > 15 || subtotal === 0 ? 0 : 1.5;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-khmer-display text-3xl sm:text-4xl text-coffee-800 dark:text-coffee-600">កន្ត្រកទំនិញ</h1>
      <p className="font-serif-en italic text-coffee-500 dark:text-coffee-400">
        Your shopping cart — {count} item{count !== 1 ? "s" : ""}
      </p>

      {detailed.length === 0 ? (
        <div className="mt-10 bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-16 text-center">
          <div className="text-8xl mb-4 text-coffee-400"><i className="bi bi-cart3" /></div>
          <h2 className="font-khmer-display text-2xl text-coffee-800 dark:text-coffee-100">កន្ត្រកទទេ</h2>
          <p className="text-coffee-500 dark:text-coffee-400 mt-2 font-khmer">មិនមានទំនិញនៅក្នុងកន្ត្រកនៅឡើយ</p>
          <button
            onClick={() => go({ name: "products" })}
            className="mt-6 px-7 py-3 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-medium inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="font-khmer">ទិញឥឡូវនេះ</span>
            <i className="bi bi-arrow-right" />
          </button>
        </div>
      ) : (
        <div className="mt-8 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {detailed.map(({ product, qty, lineTotal }) => (
              <div
                key={product.id}
                className="bg-white dark:bg-coffee-800 rounded-2xl border border-coffee-100 dark:border-coffee-700 p-4 flex flex-col sm:flex-row gap-4 items-center shadow-sm"
              >
                <button
                  onClick={() => go({ name: "product", id: product.id })}
                  className="w-24 h-24 rounded-2xl bg-gradient-to-br from-coffee-100 to-gold-400/30 dark:from-coffee-700 dark:to-coffee-900 flex items-center justify-center flex-shrink-0 overflow-hidden cursor-pointer"
                >
                  <img src={product.image} alt={product.nameEn} className="w-full h-full object-cover" />
                </button>
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <p className="text-xs uppercase tracking-widest text-gold-600 dark:text-gold-400 font-bold">
                    {product.categoryKm}
                  </p>
                  <h3 className="font-khmer-display text-lg text-coffee-800 dark:text-coffee-100">{product.nameKm}</h3>
                  <p className="text-xs text-coffee-500 dark:text-coffee-400 italic">{product.nameEn}</p>
                  <p className="text-coffee-700 dark:text-coffee-300 font-bold mt-1">${product.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center bg-coffee-100 dark:bg-coffee-700 rounded-full p-1">
                    <button
                      onClick={() => setQty(product.id, qty - 1)}
                      className="w-8 h-8 rounded-full bg-white dark:bg-coffee-800 hover:bg-coffee-200 dark:hover:bg-coffee-600 text-coffee-700 dark:text-coffee-300 font-bold cursor-pointer"
                    >
                      <i className="bi bi-dash-lg" />
                    </button>
                    <span className="w-10 text-center font-bold text-coffee-800 dark:text-coffee-100">{qty}</span>
                    <button
                      onClick={() => setQty(product.id, qty + 1)}
                      className="w-8 h-8 rounded-full bg-white dark:bg-coffee-800 hover:bg-coffee-200 dark:hover:bg-coffee-600 text-coffee-700 dark:text-coffee-300 font-bold cursor-pointer"
                    >
                      <i className="bi bi-plus-lg" />
                    </button>
                  </div>
                  <div className="text-right min-w-[70px]">
                    <p className="font-bold text-coffee-800 dark:text-coffee-100">${lineTotal.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => remove(product.id)}
                    className="w-9 h-9 rounded-full bg-khmer-red/10 hover:bg-khmer-red hover:text-white text-khmer-red transition inline-flex items-center justify-center cursor-pointer"
                    aria-label="Remove"
                    title="លុបចេញ"
                  >
                    <i className="bi bi-trash3-fill" />
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between pt-2">
              <button
                onClick={() => go({ name: "products" })}
                className="px-5 py-2.5 rounded-full text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-800 transition font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <i className="bi bi-arrow-left" />
                <span className="font-khmer">បន្តទិញ</span>
              </button>
              <button
                onClick={() => clear()}
                className="px-5 py-2.5 rounded-full text-khmer-red hover:bg-khmer-red/10 transition font-medium inline-flex items-center gap-2 cursor-pointer"
              >
                <i className="bi bi-trash3-fill" />
                <span className="font-khmer">លុបទាំងអស់</span>
              </button>
            </div>
          </div>

          {/* Summary */}
          <aside className="bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-6 h-fit sticky top-24 shadow-sm">
            <h3 className="font-khmer-display text-xl text-coffee-800 dark:text-coffee-100 mb-5">សរុបការទិញ</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-coffee-600 dark:text-coffee-400 font-khmer">សរុបបណ្ដោះអាសន្ន</span>
                <span className="font-bold text-coffee-800 dark:text-coffee-100">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-coffee-600 dark:text-coffee-400 font-khmer">ការដឹកជញ្ជូន</span>
                <span className="font-bold text-coffee-800 dark:text-coffee-100">
                  {shipping === 0 ? <span className="text-green-600">ឥតគិតថ្លៃ</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {subtotal > 0 && subtotal < 15 && (
                <p className="text-xs text-gold-600 bg-gold-400/10 p-2 rounded-lg font-khmer">
                  ទិញបន្ថែម ${(15 - subtotal).toFixed(2)} ដើម្បីទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃ!
                </p>
              )}
              <div className="border-t border-coffee-100 dark:border-coffee-700 pt-3 flex justify-between items-center">
                <span className="font-khmer-display text-coffee-800 dark:text-coffee-100">សរុប</span>
                <span className="font-bold text-2xl text-coffee-800 dark:text-coffee-100">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => requireAuth(() => go({ name: "checkout" }))}
              className="w-full mt-6 px-6 py-3.5 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-bold transition shadow inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="font-khmer">បន្តទៅទូទាត់</span>
              <i className="bi bi-arrow-right" />
            </button>

            <div className="mt-5 pt-5 border-t border-coffee-100 dark:border-coffee-700 text-xs text-coffee-500 dark:text-coffee-400 space-y-2">
              <p className="flex items-center gap-2">
                <i className="bi bi-lock-fill" />
                ការទូទាត់សុវត្ថិភាព ១០០%
              </p>
              <p className="flex items-center gap-2">
                <i className="bi bi-truck" />
                ដឹកជញ្ជូននៅភ្នំពេញ ២-៣ ម៉ោង
              </p>
              <p className="flex items-center gap-2">
                <i className="bi bi-arrow-return-left" />
                អាចសងវិញក្នុងរយៈពេល ៧ ថ្ងៃ
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
