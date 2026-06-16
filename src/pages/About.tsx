import { useRouter } from "../context/RouterContext";

export default function About() {
  const { go } = useRouter();
  return (
    <div>
      <section className="khmer-pattern text-coffee-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase">
            <i className="bi bi-star-fill mr-1" /> អំពីយើង <i className="bi bi-star-fill ml-1" />
          </p>
          <h1 className="font-khmer-display text-4xl sm:text-5xl mt-3">រឿងរ៉ាវរបស់យើង</h1>
          <p className="font-serif-en italic text-coffee-100/80 text-lg mt-2">Our story, our passion</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose max-w-none">
          <h2 className="font-khmer-display text-3xl text-coffee-800 dark:text-coffee-700">ដំណើររបស់យើង</h2>
          <p className="mt-4 text-coffee-700 dark:text-coffee-700 font-khmer leading-relaxed">
            កាហ្វេអង្គរបានចាប់ផ្ដើមកាលពីឆ្នាំ ២០១០ ដោយក្រុមមនុស្សវ័យក្មេងខ្មែរដែលមានចំណង់ចំណូលចិត្តចំពោះកាហ្វេ
            និងវប្បធម៌ខ្មែរ។ យើងជឿជាក់ថា កាហ្វេមិនមែនគ្រាន់តែជាភេសជ្ជៈនោះទេ
            ប៉ុន្តែវាជាសិល្បៈ ជារឿងរ៉ាវ និងជាស្ពានភ្ជាប់រវាងមនុស្ស។
          </p>
          <p className="mt-3 text-coffee-700 dark:text-coffee-700 font-khmer leading-relaxed">
            យើងធ្វើការដោយផ្ទាល់ជាមួយកសិករនៅខេត្តមណ្ឌលគិរី និងរតនគិរី ដើម្បីធានាគុណភាពពីដើមដល់ចុង
            និងផ្ដល់ប្រាក់ចំណូលសមរម្យដល់សហគមន៍មូលដ្ឋាន។
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          {[
            { icon: "bi-flower2", km: "បរិស្ថាន", en: "Sustainable", t: "ដាំដោយធម្មជាតិ ១០០% មិនប្រើសារធាតុគីមី" },
            { icon: "bi-handshake", km: "យុត្តិធម៌", en: "Fair Trade", t: "ទិញកាហ្វេពីកសិករដោយតម្លៃយុត្តិធម៌" },
            { icon: "bi-heart-fill", km: "គុណភាព", en: "Quality", t: "ឆ្លាក់ដោយដៃ ជាបាច់តូចៗរាល់សប្ដាហ៍" },
          ].map((v) => (
            <div key={v.en} className="bg-white dark:bg-coffee-800 p-6 rounded-3xl border border-coffee-100 dark:border-coffee-700 text-center shadow-sm">
              <div className="text-5xl text-coffee-700 dark:text-coffee-300">
                <i className={`bi ${v.icon}`} />
              </div>
              <h3 className="font-khmer-display text-coffee-800 dark:text-coffee-100 text-lg mt-3">{v.km}</h3>
              <p className="text-xs uppercase tracking-widest text-gold-600 dark:text-gold-400 font-bold">{v.en}</p>
              <p className="mt-2 text-sm text-coffee-600 dark:text-coffee-400 font-khmer">{v.t}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          {[
            { n: "15+", k: "ឆ្នាំបទពិសោធ" },
            { n: "50+", k: "ប្រភេទកាហ្វេ" },
            { n: "10,000+", k: "អតិថិជនពេញចិត្ត" },
          ].map((s) => (
            <div key={s.k} className="p-6">
              <p className="font-khmer-display text-5xl text-gold-600 dark:text-gold-400">{s.n}</p>
              <p className="mt-2 text-coffee-700 dark:text-coffee-300 font-khmer">{s.k}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => go({ name: "products" })}
            className="px-8 py-3.5 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-bold transition shadow inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="font-khmer">មើលម៉ឺនុយរបស់យើង</span>
            <i className="bi bi-arrow-right" />
          </button>
        </div>
      </section>
    </div>
  );
}
