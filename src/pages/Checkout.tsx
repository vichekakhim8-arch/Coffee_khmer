import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "../context/RouterContext";

type FormState = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  payment: "cash" | "aba" | "wing";
  notes: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "ភ្នំពេញ",
  payment: "cash",
  notes: "",
};

export default function Checkout() {
  const { detailed, subtotal, clear, count } = useCart();
  const { isLoggedIn, requireAuth } = useAuth();
  const { go } = useRouter();
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<{ id: string; total: number } | null>(null);

  useEffect(() => {
    if (!isLoggedIn) {
      requireAuth(() => go({ name: "checkout" }));
    }
  }, []);

  const shipping = subtotal > 15 || subtotal === 0 ? 0 : 1.5;
  const total = subtotal + shipping;

  function validate() {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "សូមបញ្ចូលឈ្មោះ";
    if (!form.phone.trim()) e.phone = "សូមបញ្ចូលលេខទូរស័ព្ទ";
    else if (!/^[0-9+\s-]{7,}$/.test(form.phone)) e.phone = "លេខទូរស័ព្ទមិនត្រឹមត្រូវ";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "អ៊ីមែលមិនត្រឹមត្រូវ";
    if (!form.address.trim()) e.address = "សូមបញ្ចូលអាសយដ្ឋាន";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    if (count === 0) return;
    const id = "AC" + Math.floor(100000 + Math.random() * 900000);
    setSubmitted({ id, total });
    clear();
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-10 shadow-sm">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 dark:bg-green-900 inline-flex items-center justify-center text-4xl text-green-600 dark:text-green-300">
            <i className="bi bi-check-lg" />
          </div>
          <h1 className="font-khmer-display text-3xl text-coffee-800 dark:text-coffee-100 mt-5">សូមអរគុណ!</h1>
          <p className="font-serif-en italic text-coffee-500 dark:text-coffee-400 mt-1">Your order is confirmed</p>
          <p className="mt-5 text-coffee-700 dark:text-coffee-300 font-khmer">
            ការបញ្ជាទិញរបស់អ្នកត្រូវបានកត់ត្រា។ យើងនឹងទាក់ទងអ្នកក្នុងពេលឆាប់ៗនេះ។
          </p>
          <div className="mt-6 p-5 bg-coffee-50 dark:bg-coffee-900 rounded-2xl border border-coffee-100 dark:border-coffee-700 inline-block">
            <p className="text-xs text-coffee-500 dark:text-coffee-400 uppercase tracking-widest">លេខបញ្ជាទិញ</p>
            <p className="font-bold text-2xl text-coffee-800 dark:text-coffee-100 mt-1">{submitted.id}</p>
            <p className="text-sm text-coffee-600 dark:text-coffee-400 mt-2">សរុប៖ <b>${submitted.total.toFixed(2)}</b></p>
          </div>
          <div className="mt-7 flex gap-3 justify-center">
            <button
              onClick={() => go({ name: "home" })}
              className="px-6 py-3 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-medium cursor-pointer"
            >
              <span className="font-khmer">ត្រឡប់ទៅទំព័រដើម</span>
            </button>
            <button
              onClick={() => go({ name: "products" })}
              className="px-6 py-3 rounded-full border border-coffee-300 dark:border-coffee-600 hover:bg-coffee-100 dark:hover:bg-coffee-700 text-coffee-800 dark:text-coffee-200 font-medium cursor-pointer"
            >
              <span className="font-khmer">បន្តទិញ</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4 text-coffee-400"><i className="bi bi-cart3" /></div>
        <h1 className="font-khmer-display text-2xl text-coffee-800 dark:text-coffee-100">កន្ត្រកទទេ</h1>
        <p className="text-coffee-500 dark:text-coffee-400 mt-2 font-khmer">សូមបន្ថែមផលិតផលមុននឹងទូទាត់</p>
        <button
          onClick={() => go({ name: "products" })}
          className="mt-6 px-6 py-3 rounded-full bg-coffee-700 dark:bg-coffee-600 text-coffee-50 font-medium cursor-pointer"
        >
          <span className="font-khmer">ទៅរកម៉ឺនុយ</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-khmer-display text-3xl sm:text-4xl text-coffee-800 dark:text-coffee-100">ការទូទាត់</h1>
      <p className="font-serif-en italic text-coffee-500 dark:text-coffee-400">Checkout — secure & easy</p>

      <form onSubmit={onSubmit} className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="font-khmer-display text-xl text-coffee-800 dark:text-coffee-100 mb-4 kbach-border inline-block">
              ព័ត៌មានទំនាក់ទំនង
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="ឈ្មោះពេញ"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                error={errors.name}
                placeholder="សុខ ច័ន្ទថា"
              />
              <Field
                label="លេខទូរស័ព្ទ"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                error={errors.phone}
                placeholder="012 345 678"
              />
              <Field
                label="អ៊ីមែល (ស្រេចចិត្ត)"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                error={errors.email}
                placeholder="you@email.com"
                type="email"
              />
              <Field
                label="ខេត្ត/ក្រុង"
                value={form.city}
                onChange={(v) => setForm({ ...form, city: v })}
                placeholder="ភ្នំពេញ"
              />
            </div>
            <div className="mt-4">
              <Field
                label="អាសយដ្ឋានដឹកជញ្ជូន"
                value={form.address}
                onChange={(v) => setForm({ ...form, address: v })}
                error={errors.address}
                placeholder="ផ្ទះលេខ ១២៣ ផ្លូវ ២៧១ សង្កាត់..."
              />
            </div>
          </div>

          <div>
            <h2 className="font-khmer-display text-xl text-coffee-800 dark:text-coffee-100 mb-4 kbach-border inline-block">
              វិធីសាស្ត្រទូទាត់
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { id: "cash" as const, label: "សាច់ប្រាក់", sub: "Cash on delivery", icon: "bi-cash" },
                { id: "aba" as const, label: "ABA Pay", sub: "QR Code", icon: "bi-bank2" },
                { id: "wing" as const, label: "Wing", sub: "Mobile wallet", icon: "bi-phone" },
              ].map((p) => (
                <label
                  key={p.id}
                  className={`cursor-pointer p-4 rounded-2xl border-2 transition ${
                    form.payment === p.id
                      ? "border-coffee-700 dark:border-coffee-500 bg-coffee-50 dark:bg-coffee-900"
                      : "border-coffee-100 dark:border-coffee-700 hover:border-coffee-300 dark:hover:border-coffee-500"
                  }`}
                >
                  <input
                    type="radio"
                    className="sr-only"
                    name="payment"
                    checked={form.payment === p.id}
                    onChange={() => setForm({ ...form, payment: p.id })}
                  />
                  <div className="text-3xl text-coffee-700 dark:text-coffee-300">
                    <i className={`bi ${p.icon}`} />
                  </div>
                  <p className="font-khmer text-coffee-800 dark:text-coffee-100 font-bold mt-2">{p.label}</p>
                  <p className="text-xs text-coffee-500 dark:text-coffee-400">{p.sub}</p>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-2 font-khmer">
              កំណត់ចំណាំបន្ថែម (ស្រេចចិត្ត)
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
              placeholder="ឧ. កុំដាក់ស្ករ, ដាក់ក្នុងថង់ផ្សេង..."
              className="w-full px-4 py-3 rounded-2xl border border-coffee-200 dark:border-coffee-700 bg-coffee-50/40 dark:bg-coffee-900/40 focus:bg-white dark:focus:bg-coffee-800 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none font-khmer text-coffee-800 dark:text-coffee-100 placeholder:text-coffee-400 dark:placeholder:text-coffee-500"
            />
          </div>
        </div>

        {/* Summary */}
        <aside className="bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-6 h-fit sticky top-24 shadow-sm">
          <h3 className="font-khmer-display text-xl text-coffee-800 dark:text-coffee-100 mb-4">ការបញ្ជាទិញរបស់អ្នក</h3>
          <div className="space-y-3 max-h-64 overflow-auto pr-1">
            {detailed.map(({ product, qty, lineTotal }) => (
              <div key={product.id} className="flex items-center gap-3 text-sm">
                <div className="w-12 h-12 rounded-xl bg-coffee-100 dark:bg-coffee-700 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img src={product.image} alt={product.nameEn} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-khmer text-coffee-800 dark:text-coffee-100 truncate">{product.nameKm}</p>
                  <p className="text-xs text-coffee-500 dark:text-coffee-400">× {qty}</p>
                </div>
                <span className="font-bold text-coffee-800 dark:text-coffee-100">${lineTotal.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-coffee-100 dark:border-coffee-700 mt-4 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-coffee-600 dark:text-coffee-400 font-khmer">សរុបបណ្ដោះអាសន្ន</span>
              <span className="font-bold text-coffee-800 dark:text-coffee-100">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-coffee-600 dark:text-coffee-400 font-khmer">ដឹកជញ្ជូន</span>
              <span className="font-bold text-coffee-800 dark:text-coffee-100">
                {shipping === 0 ? <span className="text-green-600">ឥតគិតថ្លៃ</span> : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-coffee-100 dark:border-coffee-700 pt-2 mt-2">
              <span className="font-khmer-display text-coffee-800 dark:text-coffee-100">សរុប</span>
              <span className="font-bold text-2xl text-coffee-800 dark:text-coffee-100">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-5 px-6 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-coffee-900 font-bold transition shadow inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="font-khmer">បញ្ជាក់ការបញ្ជាទិញ</span>
            <i className="bi bi-check-lg" />
          </button>
          <p className="text-xs text-coffee-500 dark:text-coffee-400 mt-3 text-center font-khmer">
            ដោយចុចបញ្ជាក់ អ្នកយល់ព្រមនឹងលក្ខខណ្ឌរបស់យើង
          </p>
        </aside>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-2 font-khmer">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-2xl border bg-coffee-50/40 dark:bg-coffee-900/40 focus:bg-white dark:focus:bg-coffee-800 outline-none transition font-khmer text-coffee-800 dark:text-coffee-100 placeholder:text-coffee-400 dark:placeholder:text-coffee-500 ${
          error
            ? "border-khmer-red focus:ring-2 focus:ring-khmer-red/30"
            : "border-coffee-200 dark:border-coffee-700 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30"
        }`}
      />
      {error && <p className="text-xs text-khmer-red mt-1 font-khmer"><i className="bi bi-exclamation-triangle-fill mr-1" />{error}</p>}
    </div>
  );
}
