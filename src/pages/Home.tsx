import { useState, useEffect, useRef } from "react";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import CommentSection from "../components/CommentSection";
import { useRouter } from "../context/RouterContext";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1600&h=900&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=1600&h=900&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&h=900&fit=crop&auto=format",
];

const FLOATING_BEANS = [
  { x: "15%", y: "20%", delay: 0, size: 24 },
  { x: "85%", y: "30%", delay: 1.5, size: 18 },
  { x: "70%", y: "60%", delay: 0.8, size: 20 },
  { x: "25%", y: "70%", delay: 2.2, size: 14 },
  { x: "50%", y: "15%", delay: 1, size: 16 },
];

export default function Home() {
  const { go } = useRouter();
  const featured = PRODUCTS.slice(0, 6);
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroImg, setHeroImg] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);
  const [ctaHover, setCtaHover] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroImg((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeroVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: "សុខ ច័ន្ទថា",
      role: "អ្នកស្រឡាញ់កាហ្វេ",
      text: "កាហ្វេនេះធ្វើឲ្យខ្ញុំនឹកដល់រសជាតិកាហ្វេដែលឪពុកខ្ញុំធ្លាប់ផ្គង់ឲ្យ។ ល្អបំផុត!",
      rating: 5,
    },
    {
      name: "Lina Pich",
      role: "Designer",
      text: "The atmosphere is calm, the latte art is gorgeous, and the staff are so friendly. My new favorite spot in Phnom Penh.",
      rating: 5,
    },
    {
      name: "ហុង វណ្ណៈ",
      role: "សិស្ស",
      text: "តម្លៃសមរម្យ ហើយរសជាតិពិតជាខ្លាំង។ ខ្ញុំមកជារៀងរាល់ថ្ងៃ!",
      rating: 5,
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div>
      {/* HERO — Full-bleed cinematic */}
      <section
        ref={heroRef}
        className="relative h-[90vh] min-h-[600px] max-h-[900px] overflow-hidden"
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      >
        {/* Background images — crossfade */}
        {HERO_IMAGES.map((url, i) => (
          <div
            key={url}
            className="absolute inset-0 transition-all duration-[1500ms] ease-in-out"
            style={{
              backgroundImage: `url(${url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: i === heroImg ? 1 : 0,
              transform: `scale(${i === heroImg ? 1 : 1.08})`,
            }}
          />
        ))}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-coffee-950/95 via-coffee-950/80 to-coffee-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/90 via-transparent to-coffee-950/30" />
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-900/40 via-transparent to-gold-500/15" />

        {/* Floating coffee beans */}
        {FLOATING_BEANS.map((bean, i) => (
          <div
            key={i}
            className="absolute z-10 text-gold-500/20 pointer-events-none"
            style={{
              left: bean.x,
              top: bean.y,
              fontSize: bean.size,
              animation: `float 4s ease-in-out ${bean.delay}s infinite`,
              transform: `translateY(${scrollY * 0.08 * (i % 2 === 0 ? 1 : -1)}px)`,
            }}
          >
            <i className="bi bi-seedling-fill" />
          </div>
        ))}

        {/* Decorative Angkor silhouette */}
        <svg
          className="absolute bottom-0 left-0 right-0 text-coffee-950/80 pointer-events-none z-10"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 120 L0 70 L80 70 L100 40 L120 70 L200 70 L240 30 L280 70 L380 70 L420 10 L460 70 L560 70 L600 0 L640 70 L740 70 L780 30 L820 70 L920 70 L940 40 L960 70 L1040 70 L1060 50 L1080 70 L1200 70 L1200 120 Z" />
        </svg>

        {/* Image indicator dots */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroImg(i)}
              className={`rounded-full transition-all duration-500 cursor-pointer ${
                i === heroImg
                  ? "w-10 h-2 bg-gold-400"
                  : "w-2 h-2 bg-coffee-50/40 hover:bg-coffee-50/60"
              }`}
            />
          ))}
        </div>

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-400 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm transition-all duration-700 ${
                heroVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <i className="bi bi-star-fill mr-1.5" /> កាហ្វេខ្មែរលេខ ១ <i className="bi bi-star-fill ml-1.5" />
            </span>
            <h1
              className={`font-khmer-display text-4xl sm:text-5xl lg:text-7xl leading-tight text-coffee-50 drop-shadow-lg transition-all duration-700 delay-200 ${
                heroVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              រសជាតិកាហ្វេខ្មែរ
              <br />
              <span className="text-gold-400">ពីខ្ពង់រាបមណ្ឌលគិរី</span>
            </h1>
            <p
              className={`font-serif-en italic text-coffee-100/70 text-lg sm:text-xl mt-4 drop-shadow transition-all duration-700 delay-[400ms] ${
                heroVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              From the Mondulkiri highlands — to your cup.
            </p>
            <p
              className={`mt-6 text-coffee-200/90 max-w-lg font-khmer leading-relaxed text-base/7 transition-all duration-700 delay-[600ms] ${
                heroVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              យើងជ្រើសរើសគ្រាប់កាហ្វេដែលល្អបំផុតពីកសិករខ្មែរ
              ហើយឆ្លាក់ដោយដៃ ដើម្បីនាំជូនអ្នកនូវរសជាតិកាហ្វេពិតៗ
              ដែលរក្សាបាននូវវប្បធម៌ខ្មែរ។
            </p>

            <div
              className={`mt-8 flex flex-wrap gap-3 transition-all duration-700 delay-[800ms] ${
                heroVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <button
                onClick={() => go({ name: "products" })}
                onMouseEnter={() => setCtaHover(true)}
                onMouseLeave={() => setCtaHover(false)}
                className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-coffee-900 font-bold transition-all shadow-xl hover:shadow-gold-500/40 inline-flex items-center gap-2 cursor-pointer overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-gold-400 to-gold-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 flex items-center gap-2 font-khmer">
                  មើលម៉ឺនុយ
                  <i className={`bi bi-arrow-right transition-all duration-300 ${ctaHover ? "translate-x-1" : ""}`} />
                </span>
              </button>
              <button
                onClick={() => go({ name: "about" })}
                className="px-8 py-4 rounded-full bg-coffee-50/10 hover:bg-coffee-50/20 border border-coffee-50/30 text-coffee-50 font-medium transition backdrop-blur-md cursor-pointer hover:scale-105 active:scale-95"
              >
                <span className="font-khmer">អំពីយើង</span>
              </button>
            </div>

            <div
              className={`mt-12 mb-12 grid grid-cols-3 gap-6 max-w-md transition-all duration-700 delay-[1000ms] ${
                heroVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {[
                { n: "15+", l: "ឆ្នាំបទពិសោធ" },
                { n: "50+", l: "ប្រភេទកាហ្វេ" },
                { n: "10K+", l: "អតិថិជន" },
              ].map((s) => (
                <div key={s.l} className="text-center border-r border-coffee-50/10 last:border-r-0">
                  <p className="text-2xl lg:text-3xl font-bold text-gold-400 drop-shadow">{s.n}</p>
                  <p className="text-xs text-coffee-300/80 mt-1 font-khmer">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES BAR */}
      <section className="bg-coffee-50 dark:bg-coffee-900 border-b border-coffee-100 dark:border-coffee-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "bi-cup-hot-fill", km: "កាហ្វេខ្មែរ", en: "Khmer Coffee" },
            { icon: "bi-cup-straw", km: "កាហ្វេទឹកដោះ", en: "Milk Coffee" },
            { icon: "bi-snow2", km: "កាហ្វេត្រជាក់", en: "Iced Coffee" },
            { icon: "bi-seedling", km: "គ្រាប់កាហ្វេ", en: "Coffee Beans" },
          ].map((c) => (
            <button
              key={c.en}
              onClick={() => go({ name: "products" })}
              className="group bg-white dark:bg-coffee-800 rounded-2xl p-5 border border-coffee-100 dark:border-coffee-700 hover:border-gold-400 hover:shadow-lg transition text-left cursor-pointer"
            >
              <div className="text-4xl text-coffee-700 dark:text-coffee-300 group-hover:scale-110 transition">
                <i className={`bi ${c.icon}`} />
              </div>
              <p className="font-khmer-display text-coffee-800 dark:text-coffee-100 mt-3">{c.km}</p>
              <p className="text-xs text-coffee-500 dark:text-coffee-400 font-serif-en italic">{c.en}</p>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-[0.3em] uppercase">
            <i className="bi bi-star-fill mr-1" /> ផលិតផលពិសេស <i className="bi bi-star-fill ml-1" />
          </p>
          <h2 className="font-khmer-display text-3xl sm:text-4xl text-coffee-800 dark:text-coffee-700 mt-3">
            ម៉ឺនុយដែលគេចូលចិត្តបំផុត
          </h2>
          <p className="font-serif-en italic text-coffee-500 dark:text-coffee-400 mt-2">
            Our most-loved drinks, hand-picked for you
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => go({ name: "products" })}
            className="px-8 py-3.5 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-medium transition shadow inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="font-khmer">មើលផលិតផលទាំងអស់</span>
            <i className="bi bi-arrow-right" />
          </button>
        </div>
      </section>

      {/* ABOUT COFFEE */}
      <section className="bg-gradient-to-br from-coffee-100 via-coffee-50 to-gold-400/10 dark:from-coffee-800 dark:via-coffee-900 dark:to-coffee-950 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto rounded-[2rem] khmer-pattern flex items-center justify-center text-[8rem] shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=600&fit=crop&auto=format"
                alt="Coffee beans"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gold-500 text-coffee-900 rounded-2xl px-5 py-4 shadow-xl hidden md:block">
              <p className="text-3xl font-bold">100%</p>
              <p className="font-khmer text-xs font-bold">ខ្មែរសុទ្ធ</p>
            </div>
          </div>

          <div>
            <p className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-[0.3em] uppercase">
              អំពីកាហ្វេយើង
            </p>
            <h2 className="font-khmer-display text-3xl sm:text-4xl text-coffee-800 dark:text-coffee-100 mt-3">
              រឿងរ៉ាវនៅពីក្រោយ <br /> គ្រាប់កាហ្វេនីមួយៗ
            </h2>
            <p className="mt-5 text-coffee-700 dark:text-coffee-300 font-khmer leading-relaxed">
              គ្រាប់កាហ្វេរបស់យើងត្រូវបានដាំដោយកសិករនៅខេត្តមណ្ឌលគិរី និងរតនគិរី
              ដោយប្រើបច្ចេកទេសប្រពៃណីដែលបន្តមកពីជំនាន់មុន។
              យើងធ្វើការដោយផ្ទាល់ជាមួយកសិករ ដើម្បីធានាបាននូវគុណភាព និងតម្លៃយុត្តិធម៌។
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { km: "ដាំដោយធម្មជាតិ ១០០%", en: "100% Naturally Grown" },
                { km: "ឆ្លាក់ជាបាច់តូចៗរាល់សប្ដាហ៍", en: "Fresh Small-batch Roasted" },
                { km: "ពាណិជ្ជកម្មយុត្តិធម៌ជាមួយកសិករ", en: "Fair Trade with Farmers" },
              ].map((f) => (
                <li key={f.en} className="flex items-start gap-3">
                  <span className="mt-1 w-6 h-6 rounded-full bg-gold-500 text-coffee-900 inline-flex items-center justify-center text-xs font-bold flex-shrink-0">
                    <i className="bi bi-check-lg" />
                  </span>
                  <div>
                    <p className="font-khmer text-coffee-800 dark:text-coffee-200 font-medium">{f.km}</p>
                    <p className="text-xs text-coffee-500 dark:text-coffee-400 italic">{f.en}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-[0.3em] uppercase">
            មតិយោបល់អតិថិជន
          </p>
          <h2 className="font-khmer-display text-3xl sm:text-4xl text-coffee-800 dark:text-coffee-700 mt-3">
            អ្នកគាំទ្រនិយាយយ៉ាងណា?
          </h2>
        </div>

        {/* Desktop: 3-column grid */}
        <div
          className="hidden md:grid md:grid-cols-3 gap-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-white dark:bg-coffee-800 p-7 rounded-3xl border shadow-sm transition-all duration-700 ${
                i === activeIndex
                  ? "border-gold-400 shadow-lg scale-[1.02]"
                  : "border-coffee-100 dark:border-coffee-700 hover:shadow-lg"
              }`}
            >
              <div className="text-gold-500 mb-3 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <i key={j} className="bi bi-star-fill" />
                ))}
              </div>
              <p className="text-coffee-700 dark:text-coffee-300 font-khmer leading-relaxed">"{t.text}"</p>
              <div className="mt-5 pt-5 border-t border-coffee-100 dark:border-coffee-700 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-700 text-coffee-50 inline-flex items-center justify-center font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-khmer text-coffee-800 dark:text-coffee-100 font-bold">{t.name}</p>
                  <p className="text-xs text-coffee-500 dark:text-coffee-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: single card carousel */}
        <div
          className="md:hidden relative overflow-hidden"
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="relative min-h-[300px]">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                  i === activeIndex
                    ? "opacity-100 translate-x-0"
                    : i < activeIndex
                      ? "opacity-0 -translate-x-full"
                      : "opacity-0 translate-x-full"
                }`}
              >
                <div className="bg-white dark:bg-coffee-800 p-7 rounded-3xl border border-coffee-100 dark:border-coffee-700 shadow-sm min-h-[260px]">
                  <div className="text-gold-500 mb-3 flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <i key={j} className="bi bi-star-fill" />
                    ))}
                  </div>
                  <p className="text-coffee-700 dark:text-coffee-300 font-khmer leading-relaxed">"{t.text}"</p>
                  <div className="mt-5 pt-5 border-t border-coffee-100 dark:border-coffee-700 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-700 text-coffee-50 inline-flex items-center justify-center font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-khmer text-coffee-800 dark:text-coffee-100 font-bold">{t.name}</p>
                      <p className="text-xs text-coffee-500 dark:text-coffee-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "bg-gold-500 w-8"
                    : "bg-coffee-300 dark:bg-coffee-600"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* USER COMMENTS */}
      <CommentSection />

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="khmer-pattern rounded-[2rem] p-10 lg:p-16 text-center text-coffee-50 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 text-[10rem] opacity-10">
            <i className="bi bi-cup-hot-fill" />
          </div>
          <h2 className="font-khmer-display text-3xl sm:text-4xl text-gold-400 relative">
            ត្រៀមខ្លួនសាកល្បងឬនៅ?
          </h2>
          <p className="mt-4 text-coffee-100/80 max-w-lg mx-auto font-khmer relative">
            បញ្ជាទិញឥឡូវនេះ ហើយទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃលើការទិញលើសពី ${"15"}.
          </p>
          <button
            onClick={() => go({ name: "products" })}
            className="mt-7 px-8 py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-coffee-900 font-bold transition shadow-lg inline-flex items-center gap-2 relative cursor-pointer"
          >
            <span className="font-khmer">បញ្ជាទិញឥឡូវនេះ</span>
            <i className="bi bi-arrow-right" />
          </button>
        </div>
      </section>
    </div>
  );
}
