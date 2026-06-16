import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthModal() {
  const { showModal, closeModal, login, register } = useAuth();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  if (!showModal) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (tab === "register") {
      if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
        setError("សូមបំពេញព័ត៌មានទាំងអស់");
        return;
      }
      if (form.password.length < 4) {
        setError("ពាក្យសម្ងាត់ត្រូវមានយ៉ាងហោចណាស់ ៤ តួអក្សរ");
        return;
      }
      const ok = register(form.name, form.email, form.password);
      if (!ok) {
        setError("អ៊ីមែលនេះត្រូវបានចុះឈ្មោះរួចហើយ");
        return;
      }
      closeModal();
    } else {
      if (!form.email.trim() || !form.password.trim()) {
        setError("សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់");
        return;
      }
      const ok = login(form.email, form.password);
      if (!ok) {
        setError("អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ");
        return;
      }
      closeModal();
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={closeModal}
    >
      <div
        className="bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-6 sm:p-8 w-full max-w-md shadow-2xl fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex bg-coffee-100 dark:bg-coffee-700 rounded-full p-1 mb-6">
          <button
            onClick={() => { setTab("login"); setError(""); }}
            className={`flex-1 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
              tab === "login"
                ? "bg-coffee-700 dark:bg-coffee-600 text-coffee-50 shadow"
                : "text-coffee-700 dark:text-coffee-300"
            }`}
          >
            <span className="font-khmer">ចូលគណនី</span>
          </button>
          <button
            onClick={() => { setTab("register"); setError(""); }}
            className={`flex-1 py-2.5 rounded-full text-sm font-bold transition cursor-pointer ${
              tab === "register"
                ? "bg-coffee-700 dark:bg-coffee-600 text-coffee-50 shadow"
                : "text-coffee-700 dark:text-coffee-300"
            }`}
          >
            <span className="font-khmer">ចុះឈ្មោះ</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-khmer-red/10 border border-khmer-red/30 text-khmer-red font-khmer text-sm flex items-center gap-2">
            <i className="bi bi-exclamation-triangle-fill" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "register" && (
            <div>
              <label className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-1.5 font-khmer">
                ឈ្មោះ
              </label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="សុខ ច័ន្ទថា"
                className="w-full px-4 py-3 rounded-2xl border border-coffee-200 dark:border-coffee-700 bg-coffee-50/40 dark:bg-coffee-900/40 focus:bg-white dark:focus:bg-coffee-800 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none font-khmer text-coffee-800 dark:text-coffee-100"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-1.5 font-khmer">
              អ៊ីមែល
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@email.com"
              className="w-full px-4 py-3 rounded-2xl border border-coffee-200 dark:border-coffee-700 bg-coffee-50/40 dark:bg-coffee-900/40 focus:bg-white dark:focus:bg-coffee-800 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none font-khmer text-coffee-800 dark:text-coffee-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-1.5 font-khmer">
              ពាក្យសម្ងាត់
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••"
              className="w-full px-4 py-3 rounded-2xl border border-coffee-200 dark:border-coffee-700 bg-coffee-50/40 dark:bg-coffee-900/40 focus:bg-white dark:focus:bg-coffee-800 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none font-khmer text-coffee-800 dark:text-coffee-100"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-bold transition shadow inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {tab === "login" ? (
              <><span className="font-khmer">ចូលគណនី</span><i className="bi bi-box-arrow-in-right" /></>
            ) : (
              <><span className="font-khmer">ចុះឈ្មោះ</span><i className="bi bi-person-plus-fill" /></>
            )}
          </button>
        </form>

        <button
          onClick={closeModal}
          className="mt-4 w-full py-2.5 rounded-full border border-coffee-200 dark:border-coffee-600 text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-700 transition cursor-pointer text-sm font-khmer"
        >
          បិទ
        </button>
      </div>
    </div>
  );
}
