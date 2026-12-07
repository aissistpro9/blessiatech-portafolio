import { useState, useEffect } from 'react';
import { Phone, ArrowUpRight, MapPin } from 'lucide-react';
import { AGENT_TIERS, BRAND, PORTFOLIO_SERVICES } from '../data/portfolioData';
import { BrandMark } from './Navbar';

export function ContactFooter({ preselected }: { preselected: string | null }) {
  const [company, setCompany] = useState('');
  const [interest, setInterest] = useState('AGENTE MASTER');

  useEffect(() => {
    if (preselected) setInterest(preselected);
  }, [preselected]);

  const options = [
    ...AGENT_TIERS.map((a) => a.name),
    ...PORTFOLIO_SERVICES.map((s) => `${s.eyebrow} ${s.title}`),
  ];

  const message = `Hola equipo BLESSIATECH, revisé su portafolio de servicios${
    company.trim() ? ` para ${company.trim()}` : ''
  } y me interesa recibir información sobre: ${interest}.`;

  const whatsappUrl = `https://wa.me/${BRAND.whatsappMain}?text=${encodeURIComponent(message)}`;

  return (
    <footer id="contacto" className="py-10 sm:py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Split Contact Sheet mirroring Page 20 of PDF — WhatsApp Directo */}
        <div className="rounded-2xl overflow-hidden border border-[#172C54] bg-[#0B1B3A] text-white shadow-xl grid grid-cols-1 lg:grid-cols-12">
          {/* Left Navy Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.05] text-[#4FDCC3]">
                CONTÁCTANOS
              </h2>
              <div className="w-20 h-0.5 bg-white/25 my-4" />
              <p className="text-sm text-slate-300 max-w-md leading-relaxed">
                Agenda una conversación directa por WhatsApp con nuestro equipo para evaluar tu proyecto y mostrarte un
                ejemplo aplicado a tu negocio.
              </p>
            </div>

            {/* Direct WhatsApp & Coverage Rows */}
            <div className="space-y-3.5 text-sm">
              <a
                href={`https://wa.me/${BRAND.whatsappMain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white hover:text-[#4FDCC3] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4FDCC3] shrink-0" />
                <span className="font-medium">{BRAND.whatsappMainDisplay}</span>
                <span className="text-xs text-slate-400">· WhatsApp Principal</span>
              </a>

              <a
                href={`https://wa.me/${BRAND.whatsappAlt}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white hover:text-[#4FDCC3] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4FDCC3] shrink-0" />
                <span className="font-medium">{BRAND.whatsappAltDisplay}</span>
                <span className="text-xs text-slate-400">· Línea Alterna</span>
              </a>

              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="w-4 h-4 text-[#4FDCC3] shrink-0" />
                <span>{BRAND.coverage}</span>
              </div>
            </div>

            {/* Minimal Direct Quote Form */}
            <div className="pt-6 border-t border-white/15 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Solicitar información por WhatsApp
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Nombre de tu empresa"
                  aria-label="Nombre de tu empresa"
                  className="rounded-lg bg-[#07122A] border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#4FDCC3]"
                />
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  aria-label="Servicio o plan de interés"
                  className="rounded-lg bg-[#07122A] border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#4FDCC3]"
                >
                  {options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0E9886] hover:bg-[#0b8172] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
                >
                  Enviar por WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Alliance Photo */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#07122A]">
            <img
              src="/images/contact-alliance.jpg"
              alt="Alianza estratégica BLESSIATECH"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3A]/70 via-transparent to-transparent" />
          </div>
        </div>

        {/* Clean Document Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs text-[#5F6B7E]">
          <BrandMark />
          <p>© {new Date().getFullYear()} BLESSIATECH · Smart Solutions. Todos los derechos reservados.</p>
          <p>{BRAND.coverage}</p>
        </div>
      </div>
    </footer>
  );
}
