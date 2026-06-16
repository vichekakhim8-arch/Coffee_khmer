import Logo from "./Logo";
import { useRouter } from "../context/RouterContext";

export default function Footer() {
  const { go } = useRouter();
  return (
    <footer className="khmer-pattern text-coffee-50 mt-20">
      {/* Decorative top border */}
      <div className="h-3 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-4 text-sm leading-relaxed text-coffee-100/90 font-khmer">
            កាហ្វេអង្គរ — ហាងកាហ្វេខ្មែរដែលនាំមកនូវរសជាតិកាហ្វេពិតៗ
            ពីខ្ពង់រាបមណ្ឌលគិរី ដល់កែវកាហ្វេរបស់អ្នក។
          </p>
          <p className="mt-3 text-xs text-coffee-200/70 italic font-serif-en">
            "Every cup tells the story of Cambodia."
          </p>
        </div>

        <div>
          <h4 className="font-khmer-display text-gold-400 text-base mb-4 kbach-border inline-block">
            ម៉ឺនុយ
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button onClick={() => go({ name: "home" })} className="hover:text-gold-400 transition cursor-pointer">
                ទំព័រដើម · Home
              </button>
            </li>
            <li>
              <button onClick={() => go({ name: "products" })} className="hover:text-gold-400 transition cursor-pointer">
                ផលិតផល · Menu
              </button>
            </li>
            <li>
              <button onClick={() => go({ name: "about" })} className="hover:text-gold-400 transition cursor-pointer">
                អំពីយើង · About
              </button>
            </li>
            <li>
              <button onClick={() => go({ name: "contact" })} className="hover:text-gold-400 transition cursor-pointer">
                ទំនាក់ទំនង · Contact
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-khmer-display text-gold-400 text-base mb-4 kbach-border inline-block">
            ទំនាក់ទំនង
          </h4>
          <ul className="space-y-2 text-sm text-coffee-100/90">
            <li className="flex items-center gap-2">
              <i className="bi bi-geo-alt-fill text-gold-400" />
              ផ្លូវ ២៧១ សង្កាត់ទួលទំពូង រាជធានីភ្នំពេញ
            </li>
            <li className="flex items-center gap-2">
              <i className="bi bi-telephone-fill text-gold-400" />
              +855 12 345 678
            </li>
            <li className="flex items-center gap-2">
              <i className="bi bi-envelope-fill text-gold-400" />
              hello@angkorcoffee.kh
            </li>
            <li className="flex items-center gap-2">
              <i className="bi bi-clock-fill text-gold-400" />
              ៦:០០ ព្រឹក – ១០:០០ យប់
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-khmer-display text-gold-400 text-base mb-4 kbach-border inline-block">
            តាមដានយើង
          </h4>
          <p className="text-sm text-coffee-100/90 mb-4 font-khmer">
            ចូលរួមជាមួយយើងលើបណ្ដាញសង្គម ដើម្បីទទួលបានព័ត៌មានថ្មីៗ
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-coffee-50/10 hover:bg-gold-500 hover:text-coffee-900 transition inline-flex items-center justify-center"
              aria-label="Facebook"
            >
              <i className="bi bi-facebook" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-coffee-50/10 hover:bg-gold-500 hover:text-coffee-900 transition inline-flex items-center justify-center"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-coffee-50/10 hover:bg-gold-500 hover:text-coffee-900 transition inline-flex items-center justify-center"
              aria-label="Twitter"
            >
              <i className="bi bi-twitter-x" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-coffee-50/10 hover:bg-gold-500 hover:text-coffee-900 transition inline-flex items-center justify-center"
              aria-label="YouTube"
            >
              <i className="bi bi-youtube" />
            </a>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-5 flex items-center bg-coffee-50/10 rounded-full p-1 border border-coffee-50/15"
          >
            <input
              type="email"
              placeholder="អ៊ីមែលរបស់អ្នក"
              className="flex-1 bg-transparent px-4 py-2 text-sm placeholder:text-coffee-200/60 outline-none text-coffee-50"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-gold-500 text-coffee-900 text-xs font-bold hover:bg-gold-400 transition cursor-pointer"
            >
              ជាវ
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-coffee-50/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-coffee-200/70 flex flex-col md:flex-row gap-2 justify-between items-center">
          <p>© 2026 កាហ្វេអង្គរ · Angkor Coffee Co., Ltd. All rights reserved.</p>
          <p className="font-serif-en italic flex items-center gap-1">
            Brewed with <i className="bi bi-heart-fill text-khmer-red" /> in Cambodia <span className="text-lg leading-none">🇰🇭</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
