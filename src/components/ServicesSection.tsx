import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, PORTFOLIO_SERVICES, PortfolioService, ServiceSlug } from '../data/portfolioData';
import { BrandingExamples } from './examples/BrandingExamples';
import { WebExamples } from './examples/WebExamples';
import { SoftwareExamples } from './examples/SoftwareExamples';
import { MarketingExamples } from './examples/MarketingExamples';
import { VoiceExamples } from './examples/VoiceExamples';
import { ChatExamples } from './examples/ChatExamples';

function renderExample(id: ServiceSlug, styleId: string) {
  switch (id) {
    case 'branding':
      return <BrandingExamples styleId={styleId} />;
    case 'desarrollo-web':
      return <WebExamples styleId={styleId} />;
    case 'software-medida':
      return <SoftwareExamples styleId={styleId} />;
    case 'marketing-digital':
      return <MarketingExamples styleId={styleId} />;
    case 'agentes-voz':
      return <VoiceExamples styleId={styleId} />;
    case 'agentes-ia':
      return <ChatExamples styleId={styleId} />;
  }
}

function ServiceSheet({
  service,
  onSelect,
}: {
  service: PortfolioService;
  onSelect: (label: string) => void;
}) {
  const [activeStyleId, setActiveStyleId] = useState(service.styles[0].id);
  const currentStyle = service.styles.find((s) => s.id === activeStyleId) ?? service.styles[0];

  return (
    <motion.article
      id={`srv-${service.id}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-2xl border border-[#E2DED5] shadow-sm overflow-hidden"
    >
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Editorial Column: Title + Photo + Description */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between">
            <div className="border-l-[3px] border-[#0E9886] pl-4">
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#5F6B7E]">
                {service.eyebrow}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1B3A] leading-tight">
                {service.title}
              </h3>
            </div>
            <span className="font-display text-sm font-bold text-[#5F6B7E]">{service.number}</span>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#E2DED5] aspect-[16/9] bg-[#0B1B3A]">
            <img
              src={service.image}
              alt={`${service.eyebrow} ${service.title}`}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3 text-sm text-[#334155] leading-relaxed">
            {service.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(`${service.eyebrow} ${service.title}`)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B1B3A] text-[#0B1B3A] hover:bg-[#0B1B3A] hover:text-white px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
          >
            Consultar sobre este servicio
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Interactive Column: 3 Style Tabs + Calm Moving Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#5F6B7E]">
                Estilos de ejemplo
              </span>
              <span className="text-[#0E9886] font-medium">Selecciona un estilo</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {service.styles.map((st) => {
                const selected = st.id === activeStyleId;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStyleId(st.id)}
                    className={`rounded-lg px-3.5 py-2.5 text-xs font-semibold text-left border transition cursor-pointer ${
                      selected
                        ? 'bg-[#0B1B3A] text-white border-[#0B1B3A]'
                        : 'bg-[#FAF9F6] text-[#14213D] border-[#E2DED5] hover:border-[#0B1B3A]/40'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#5F6B7E] bg-[#FAF9F6] border border-[#E2DED5] rounded-lg px-3.5 py-2">
              {currentStyle.note}
            </p>
          </div>

          {renderExample(service.id, activeStyleId)}
        </div>
      </div>

      <div className="px-6 sm:px-10 py-3 bg-[#FAF9F6] border-t border-[#E2DED5] flex items-center justify-between text-[11px] text-[#5F6B7E]">
        <span>{BRAND.name} · Portafolio de Servicios</span>
        <span>{BRAND.portfolioUrl}</span>
      </div>
    </motion.article>
  );
}

export function ServicesSection({ onSelectService }: { onSelectService: (label: string) => void }) {
  return (
    <section id="servicios" className="py-10 sm:py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Section Opener (Pág 14 del PDF) */}
        <div className="bg-[#0B1B3A] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#172C54]">
          <div className="border-l-[3px] border-[#4FDCC3] pl-4">
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              NUESTROS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">SERVICIOS</h2>
          </div>

          {/* Clean Index Pills */}
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_SERVICES.map((srv) => (
              <a
                key={srv.id}
                href={`#srv-${srv.id}`}
                className="rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors"
              >
                {srv.number}. {srv.eyebrow} {srv.title}
              </a>
            ))}
          </div>
        </div>

        {/* 6 Clean Editorial Service Sheets */}
        <div className="space-y-8">
          {PORTFOLIO_SERVICES.map((srv) => (
            <ServiceSheet key={srv.id} service={srv} onSelect={onSelectService} />
          ))}
        </div>
      </div>
    </section>
  );
}
