type Props = {
  size?: number;
  showText?: boolean;
  className?: string;
  variant?: "light" | "dark";
};

/**
 * Custom logo: a coffee cup framed by stylised Angkor-Wat towers
 * with a steaming top and Khmer brand name.
 */
export default function Logo({ size = 44, showText = true, className = "", variant = "dark" }: Props) {
  const textPrimary = variant === "light" ? "text-coffee-50" : "text-coffee-800";
  const textAccent = variant === "light" ? "text-gold-400" : "text-gold-600";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Angkor Coffee Logo"
      >
        <defs>
          <linearGradient id="cupGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a87645" />
            <stop offset="100%" stopColor="#4f301a" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e4b558" />
            <stop offset="100%" stopColor="#a8761e" />
          </linearGradient>
        </defs>

        {/* Outer round badge */}
        <circle cx="32" cy="32" r="30" fill="#fff7e6" stroke="url(#goldGrad)" strokeWidth="2.5" />

        {/* Angkor Wat silhouette (5 towers) behind cup */}
        <g fill="url(#goldGrad)" opacity="0.85">
          {/* Center tall tower */}
          <path d="M30 18 L32 12 L34 18 L34 28 L30 28 Z" />
          {/* Left tower */}
          <path d="M22 22 L24 17 L26 22 L26 30 L22 30 Z" />
          {/* Right tower */}
          <path d="M38 22 L40 17 L42 22 L42 30 L38 30 Z" />
          {/* Far left tower */}
          <path d="M16 26 L17.5 22 L19 26 L19 31 L16 31 Z" />
          {/* Far right tower */}
          <path d="M45 26 L46.5 22 L48 26 L48 31 L45 31 Z" />
          {/* Base platform */}
          <rect x="14" y="30" width="36" height="3" />
        </g>

        {/* Steam */}
        <g stroke="#8a5a30" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.9">
          <path d="M27 16 C 25 13, 29 11, 27 8" />
          <path d="M32 16 C 30 13, 34 11, 32 8" />
          <path d="M37 16 C 35 13, 39 11, 37 8" />
        </g>

        {/* Coffee Cup */}
        <g>
          <path
            d="M18 34 H46 V42 C46 47 42 51 36 51 H28 C22 51 18 47 18 42 Z"
            fill="url(#cupGrad)"
          />
          {/* Cup highlight */}
          <path d="M20 36 H44 V38 H20 Z" fill="#fff" opacity="0.15" />
          {/* Handle */}
          <path
            d="M46 36 C 52 36, 52 46, 46 46"
            stroke="url(#cupGrad)"
            strokeWidth="3"
            fill="none"
          />
          {/* Saucer */}
          <ellipse cx="32" cy="53" rx="20" ry="2.5" fill="#4f301a" />
          {/* Khmer-style accent on cup */}
          <circle cx="32" cy="43" r="2" fill="url(#goldGrad)" />
        </g>
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-khmer-display text-lg ${textPrimary}`}>កាហ្វេអង្គរ</span>
          <span className={`font-serif-en italic text-xs tracking-widest ${textAccent}`}>
            ANGKOR COFFEE
          </span>
        </div>
      )}
    </div>
  );
}


