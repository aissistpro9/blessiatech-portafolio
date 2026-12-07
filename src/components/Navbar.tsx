import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND } from '../data/portfolioData';

const LINKS = [
  { href: '#portada', label: 'Portada' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#agentes', label: 'Agentes IA' },
  { href: '#valores', label: 'Propuesta' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#contacto', label: 'Contacto' },
];

export function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`h-8 w-8 rounded-lg flex items-center justify-center font-display font-bold text-sm ${
          dark ? 'bg-white text-[#0B1B3A]' : 'bg-[#0B1B3A] text-white'
        }`}
      >
        B
      </div>
      <div className="leading-none">
        <span
          className={`font-display text-sm sm:text-base font-bold tracking-wide ${
            dark ? 'text-white' : 'text-[#0B1B3A]'
          }`}
        >
          BLESSIA<span className="text-[#0E9886]">TECH</span>
        </span>
        <span
          className={`block text-[9px] tracking-[0.2em] font-medium mt-0.5 ${
            dark ? 'text-slate-300' : 'text-[#5F6B7E]'
          }`}
        >
          SMART SOLUTIONS
        </span>
      </div>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#F5F3EE]/92 backdrop-blur-md border-b border-[#E2DED5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a href="#portada" className="shrink-0">
          <BrandMark />
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#5F6B7E] hover:text-[#0B1B3A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${BRAND.whatsappMain}?text=${encodeURIComponent(
              'Hola equipo BLESSIATECH, revisé su portafolio de servicios y me gustaría agendar una reunión.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center rounded-lg bg-[#0B1B3A] hover:bg-[#14213D] text-white px-4 py-2 text-xs font-semibold transition-colors"
          >
            Agendar Reunión
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir navegación"
            className="md:hidden p-2 rounded-lg border border-[#E2DED5] text-[#0B1B3A] bg-white cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E2DED5] bg-white px-5 py-4 space-y-2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-medium text-[#14213D] border-b border-[#F5F3EE] last:border-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
