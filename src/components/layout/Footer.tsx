import Link from 'next/link';
import { Instagram, Facebook } from 'lucide-react';

// TikTok doesn't exist in lucide-react — using a simple SVG icon inline
function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.73a8.17 8.17 0 0 0 4.78 1.52V6.78a4.85 4.85 0 0 1-1.01-.09z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook },
  { label: 'TikTok', href: 'https://tiktok.com', Icon: TikTokIcon },
];

const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Categorías', href: '#categorias' },
  { label: 'Productos', href: '#productos' },
  { label: 'Sobre Nosotras', href: '#nosotras' },
];

const CATEGORY_LINKS = [
  { label: 'Ropa', href: '/coleccion/ropa' },
  { label: 'Zapatos', href: '/coleccion/zapatos' },
  { label: 'Zapatillas', href: '/coleccion/zapatillas' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white">
      <div className="container-max py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 — Logo + description */}
          <div className="space-y-4">
            <p className="font-playfair text-2xl font-bold tracking-wide">Velora</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Moda femenina premium con prendas atemporales y de alta calidad para cada ocasion.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Seguinos en ${label}`}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A2E]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Navegacion */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-300">
              Navegacion
            </h3>
            <ul className="space-y-2.5" role="list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Categorias */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-300">
              Categorias
            </h3>
            <ul className="space-y-2.5" role="list">
              {CATEGORY_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contacto */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-300">
              Contacto
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-400" role="list">
              <li>
                <a
                  href="mailto:hola@velora.com"
                  className="hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                >
                  hola@velora.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/541100000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:underline"
                >
                  WhatsApp: +54 11 0000-0000
                </a>
              </li>
              <li className="text-gray-500">Lunes a Viernes, 9 a 18 hs.</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>&copy; {CURRENT_YEAR} Velora. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacidad" className="hover:text-gray-300 transition-colors duration-200">
              Privacidad
            </Link>
            <Link href="/terminos" className="hover:text-gray-300 transition-colors duration-200">
              Terminos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
