import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("សូមបំពេញព័ត៌មានឲ្យបានគ្រប់គ្រាន់");
      return;
    }
    setError("");
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  }

  return (
    <div>
      <section className="khmer-pattern text-coffee-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase">
            <i className="bi bi-star-fill mr-1" /> ទាក់ទងយើង <i className="bi bi-star-fill ml-1" />
          </p>
          <h1 className="font-khmer-display text-4xl sm:text-5xl mt-3">ទំនាក់ទំនងជាមួយយើង</h1>
          <p className="font-serif-en italic text-coffee-100/80 text-lg mt-2">
            We'd love to hear from you
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[
            {
              icon: "bi-geo-alt-fill",
              titleKm: "អាសយដ្ឋាន",
              titleEn: "Address",
              v: "ផ្លូវ ២៧១ សង្កាត់ទួលទំពូង\nខណ្ឌចំការមន រាជធានីភ្នំពេញ",
            },
            { icon: "bi-telephone-fill", titleKm: "ទូរស័ព្ទ", titleEn: "Phone", v: "+855 12 345 678\n+855 23 987 654" },
            { icon: "bi-envelope-fill", titleKm: "អ៊ីមែល", titleEn: "Email", v: "hello@angkorcoffee.kh\nsupport@angkorcoffee.kh" },
            { icon: "bi-clock-fill", titleKm: "ម៉ោងបើក", titleEn: "Hours", v: "ច័ន្ទ – អាទិត្យ\n៦:០០ ព្រឹក – ១០:០០ យប់" },
          ].map((c) => (
            <div
              key={c.titleEn}
              className="bg-white dark:bg-coffee-800 p-5 rounded-2xl border border-coffee-100 dark:border-coffee-700 flex gap-4 items-start shadow-sm hover:shadow-md transition"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-700 text-coffee-50 inline-flex items-center justify-center text-xl flex-shrink-0">
                <i className={`bi ${c.icon}`} />
              </div>
              <div>
                <p className="font-khmer-display text-coffee-800 dark:text-coffee-100">{c.titleKm}</p>
                <p className="text-xs uppercase tracking-widest text-gold-600 dark:text-gold-400 font-bold">{c.titleEn}</p>
                <p className="mt-1 text-sm text-coffee-700 dark:text-coffee-300 whitespace-pre-line font-khmer">{c.v}</p>
              </div>
            </div>
          ))}

          <div className="bg-coffee-100 dark:bg-coffee-800 rounded-2xl aspect-video flex items-center justify-center text-coffee-500 border border-coffee-200 dark:border-coffee-700 overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.773702462606!2d104.89218631526278!3d11.571282391790486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6aef%3A0x9d5d4f6f6b6b6b6b!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map"
              className="rounded-2xl"
            />
          </div>
        </div>

        <form
          onSubmit={submit}
          className="lg:col-span-3 bg-white dark:bg-coffee-800 rounded-3xl border border-coffee-100 dark:border-coffee-700 p-6 sm:p-10 shadow-sm"
        >
          <h2 className="font-khmer-display text-2xl text-coffee-800 dark:text-coffee-100">ផ្ញើសារទៅយើង</h2>
          <p className="text-sm text-coffee-500 dark:text-coffee-400 mt-1 font-khmer">
            យើងនឹងឆ្លើយតបក្នុងរយៈពេល ២៤ ម៉ោង
          </p>

          {sent && (
            <div className="mt-5 p-4 rounded-2xl bg-green-50 dark:bg-green-900/50 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-200 font-khmer text-sm flex items-center gap-2">
              <i className="bi bi-check-circle-fill" />
              សាររបស់អ្នកត្រូវបានផ្ញើដោយជោគជ័យ! សូមអរគុណ។
            </div>
          )}
          {error && (
            <div className="mt-5 p-4 rounded-2xl bg-khmer-red/10 border border-khmer-red/30 text-khmer-red font-khmer text-sm flex items-center gap-2">
              <i className="bi bi-exclamation-triangle-fill" />
              {error}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <Input label="ឈ្មោះ" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Input
              label="អ៊ីមែល"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />
          </div>
          <div className="mt-4">
            <Input
              label="ប្រធានបទ"
              value={form.subject}
              onChange={(v) => setForm({ ...form, subject: v })}
            />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-2 font-khmer">សារ</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={6}
              placeholder="សរសេរសាររបស់អ្នកនៅទីនេះ..."
        className="w-full px-4 py-3 rounded-2xl border border-coffee-200 dark:border-coffee-700 bg-coffee-50/40 dark:bg-coffee-900/40 focus:bg-white dark:focus:bg-coffee-800 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none font-khmer text-coffee-800 dark:text-coffee-100 placeholder:text-coffee-400 dark:placeholder:text-coffee-500"
            />
          </div>
          <button
            type="submit"
            className="mt-6 px-7 py-3.5 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-bold transition shadow inline-flex items-center gap-2 cursor-pointer"
          >
            <span className="font-khmer">ផ្ញើសារ</span>
            <i className="bi bi-send-fill" />
          </button>
        </form>
      </section>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-coffee-700 dark:text-coffee-300 mb-2 font-khmer">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-coffee-200 dark:border-coffee-700 bg-coffee-50/40 dark:bg-coffee-900/40 focus:bg-white dark:focus:bg-coffee-800 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none font-khmer text-coffee-800 dark:text-coffee-100 placeholder:text-coffee-400 dark:placeholder:text-coffee-500"
            />
    </div>
  );
}
