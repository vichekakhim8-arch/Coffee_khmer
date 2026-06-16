import { useEffect, useState, useRef } from "react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useRouter, type Route } from "../context/RouterContext";

type NavItem = { labelKm: string; labelEn: string; route: Route };

const NAV: NavItem[] = [
  { labelKm: "ទំព័រដើម", labelEn: "Home", route: { name: "home" } },
  { labelKm: "ផលិតផល", labelEn: "Menu", route: { name: "products" } },
  { labelKm: "អំពីយើង", labelEn: "About", route: { name: "about" } },
  { labelKm: "ទំនាក់ទំនង", labelEn: "Contact", route: { name: "contact" } },
];

export default function Navbar() {
  const { count } = useCart();
  const { route, go } = useRouter();
  const { isLoggedIn, user, requireAuth, logout, updateAvatar, removeAvatar } = useAuth();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("សូមជ្រើសរើសឯកសាររូបភាព", "bi-exclamation-triangle-fill");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("រូបភាពត្រូវតែតូចជាង 2MB", "bi-exclamation-triangle-fill");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateAvatar(reader.result as string);
      showToast("បានផ្លាស់ប្តូររូបថតប្រូហ្វាលដោយជោគជ័យ", "bi-person-check-fill");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  const isActive = (r: Route) => r.name === route.name;

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "bg-coffee-50/95 dark:bg-coffee-900/95 backdrop-blur-md shadow-md border-b border-coffee-200/60 dark:border-coffee-700/60"
          : "bg-coffee-50/80 dark:bg-coffee-900/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          <button onClick={() => go({ name: "home" })} className="cursor-pointer">
            <Logo variant={dark ? "light" : "dark"} />
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n.labelEn}
                onClick={() => go(n.route)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  isActive(n.route)
                    ? "bg-coffee-700 dark:bg-coffee-600 text-coffee-50 shadow"
                    : "text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-800"
                }`}
              >
                <span className="font-khmer">{n.labelKm}</span>
                <span className="ml-1.5 text-[10px] uppercase tracking-wider opacity-70">
                  {n.labelEn}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark mode"
              className="hidden sm:inline-flex w-10 h-10 items-center justify-center rounded-full border border-coffee-200 dark:border-coffee-600 hover:bg-coffee-100 dark:hover:bg-coffee-800 text-coffee-700 dark:text-coffee-300 transition cursor-pointer"
            >
              {dark ? <i className="bi bi-moon-fill" /> : <i className="bi bi-sun-fill" />}
            </button>

            {/* User / Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  if (isLoggedIn) {
                    setUserMenu((u) => !u);
                  } else {
                    requireAuth(() => {});
                  }
                }}
                className="hidden sm:inline-flex w-10 h-10 items-center justify-center rounded-full border border-coffee-200 dark:border-coffee-600 hover:bg-coffee-100 dark:hover:bg-coffee-800 text-coffee-700 dark:text-coffee-300 transition cursor-pointer"
                aria-label="Account"
              >
                {isLoggedIn ? (
                  user!.avatar ? (
                    <img
                      src={user!.avatar}
                      alt={user!.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="w-full h-full rounded-full bg-coffee-700 dark:bg-coffee-600 text-coffee-50 inline-flex items-center justify-center text-sm font-bold">
                      {user!.name[0]}
                    </span>
                  )
                ) : (
                  <i className="bi bi-person" />
                )}
              </button>
              {userMenu && isLoggedIn && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-coffee-800 rounded-2xl border border-coffee-100 dark:border-coffee-700 shadow-xl p-4 fade-up z-50">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-coffee-700 dark:bg-coffee-600 overflow-hidden flex-shrink-0">
                      {user!.avatar ? (
                        <img src={user!.avatar} alt={user!.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="w-full h-full inline-flex items-center justify-center text-coffee-50 font-bold">{user!.name[0]}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-khmer text-coffee-800 dark:text-coffee-100 font-bold truncate">{user!.name}</p>
                      <p className="text-xs text-coffee-500 dark:text-coffee-400 truncate">{user!.email}</p>
                    </div>
                  </div>
                  <hr className="my-3 border-coffee-100 dark:border-coffee-700" />
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="w-full py-2.5 px-4 rounded-xl text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-700 transition text-sm font-medium flex items-center gap-2 cursor-pointer"
                  >
                    <i className="bi bi-camera-fill" />
                    <span className="font-khmer">ផ្លាស់ប្តូររូបថត</span>
                  </button>
                  {user!.avatar && (
                    <button
                      onClick={() => { removeAvatar(); showToast("បានលុបរូបថតប្រូហ្វាល", "bi-person-fill"); }}
                      className="w-full py-2.5 px-4 rounded-xl text-coffee-500 dark:text-coffee-400 hover:bg-coffee-100 dark:hover:bg-coffee-700 transition text-sm font-medium flex items-center gap-2 cursor-pointer"
                    >
                      <i className="bi bi-trash3-fill" />
                      <span className="font-khmer">លុបរូបថត</span>
                    </button>
                  )}
                  <button
                    onClick={() => { logout(); setUserMenu(false); }}
                    className="w-full py-2.5 px-4 rounded-xl text-khmer-red hover:bg-khmer-red/10 transition text-sm font-medium flex items-center gap-2 cursor-pointer"
                  >
                    <i className="bi bi-box-arrow-right" />
                    <span className="font-khmer">ចាកចេញ</span>
                  </button>
                </div>
              )}
            </div>

            {/* Cart */}
            <button
              onClick={() => go({ name: "cart" })}
              className="relative w-10 h-10 inline-flex items-center justify-center rounded-full bg-coffee-700 dark:bg-coffee-600 text-coffee-50 hover:bg-coffee-800 dark:hover:bg-coffee-500 transition shadow cursor-pointer"
              aria-label="Cart"
            >
              <i className="bi bi-cart3" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 inline-flex items-center justify-center text-[11px] font-bold rounded-full bg-gold-500 text-coffee-900 border-2 border-coffee-50 dark:border-coffee-800">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full border border-coffee-200 dark:border-coffee-600 text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-800 cursor-pointer"
              aria-label="Menu"
            >
              <i className={`bi ${open ? "bi-x-lg" : "bi-list"}`} />
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open && (
          <div className="lg:hidden pb-4 pt-1 grid gap-1 fade-up">
            {NAV.map((n) => (
              <button
                key={n.labelEn}
                onClick={() => {
                  go(n.route);
                  setOpen(false);
                }}
                className={`px-4 py-3 rounded-xl text-left font-medium transition cursor-pointer ${
                  isActive(n.route)
                    ? "bg-coffee-700 dark:bg-coffee-600 text-coffee-50"
                    : "text-coffee-700 dark:text-coffee-300 hover:bg-coffee-100 dark:hover:bg-coffee-800"
                }`}
              >
                <span className="font-khmer">{n.labelKm}</span>
                <span className="ml-2 text-xs uppercase tracking-wider opacity-70">
                  {n.labelEn}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
