import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { AGENT_CAPABILITIES, BRAND, OUR_OBJECTIVE, WHO_WE_ARE } from '../data/portfolioData';

export function CoverAndIntro() {
  return (
    <>
      {/* PÁGINA 01 — PORTADA ESTILO DOSSIER CORPORATIVO */}
      <section id="portada" className="py-8 sm:py-12 px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-6xl mx-auto rounded-2xl overflow-hidden bg-[#0B1B3A] text-white shadow-xl border border-[#172C54]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Cover Typography */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
              <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-slate-300 font-medium">
                <span>PORTAFOLIO DE SERVICIOS</span>
                <span>{BRAND.portfolioUrl}</span>
              </div>

              <div className="space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#4FDCC3]">
                  {BRAND.tagline}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
                  BLESSIA<span className="text-[#4FDCC3]">TECH</span>
                </h1>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                  Automatiza y escala tu negocio con Inteligencia Artificial, Desarrollo Web, Software a la Medida,
                  Branding y Marketing Digital Estratégico.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#servicios"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0E9886] hover:bg-[#0b8172] text-white px-5 py-3 text-sm font-semibold transition-colors"
                  >
                    Ver Servicios &amp; Ejemplos
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#agentes"
                    className="inline-flex items-center rounded-lg border border-white/25 hover:bg-white/10 text-white px-5 py-3 text-sm font-semibold transition-colors"
                  >
                    Planes de Agentes IA
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider">01 · Empresa</span>
                  <span className="font-medium text-white">Quiénes Somos</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider">02 · Planes</span>
                  <span className="font-medium text-white">4 Niveles de Agentes</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider">03 · Soluciones</span>
                  <span className="font-medium text-white">6 Servicios + Estilos</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider">04 · Contacto</span>
                  <span className="font-medium text-white">Propuesta Directa</span>
                </div>
              </div>
            </div>

            {/* Right Clean Editorial Photography */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[480px] bg-[#07122A]">
              <img
                src="/images/hero-ecosystem.jpg"
                alt="Soluciones tecnológicas BLESSIATECH"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3A] via-[#0B1B3A]/20 to-transparent lg:bg-gradient-to-r lg:from-[#0B1B3A] lg:via-transparent lg:to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-[#07122A]/85 backdrop-blur-sm border border-white/15 px-4 py-3">
                <p className="text-[11px] uppercase tracking-wider text-[#4FDCC3] font-semibold">
                  Cobertura Regional
                </p>
                <p className="text-xs text-slate-200 mt-0.5">{BRAND.coverage}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* PÁGINA 02 — QUIÉNES SOMOS & NUESTRO OBJETIVO (LÁMINAS TIPO PDF) */}
      <section id="nosotros" className="py-10 sm:py-14 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quiénes Somos */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl border border-[#E2DED5] p-8 sm:p-10 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="border-l-[3px] border-[#0E9886] pl-4">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#5F6B7E]">
                      QUIÉNES
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1B3A]">
                      SOMOS
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[#5F6B7E]">Pág. 02</span>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                  {WHO_WE_ARE.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E2DED5] flex items-center justify-between text-xs text-[#5F6B7E]">
                <span>{BRAND.name} · Smart Solutions</span>
                <span>{BRAND.portfolioUrl}</span>
              </div>
            </motion.article>

            {/* Nuestro Objetivo */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="bg-white rounded-2xl border border-[#E2DED5] p-8 sm:p-10 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="border-l-[3px] border-[#0B1B3A] pl-4">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#5F6B7E]">
                      NUESTRO
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0E9886]">
                      OBJETIVO
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-[#5F6B7E]">Pág. 03</span>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                  {OUR_OBJECTIVE.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E2DED5] flex items-center justify-between text-xs text-[#5F6B7E]">
                <span>Automatización autónoma, escalable y personalizada</span>
                <span>{BRAND.portfolioUrl}</span>
              </div>
            </motion.article>
          </div>

          {/* Separador Editorial: Automatiza & Escala + Qué Puede Hacer un Agente IA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-[#0B1B3A] text-white rounded-2xl p-8 sm:p-10 border border-[#172C54] shadow-md"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4FDCC3]">
                  AUTOMATIZA &amp; ESCALA TU NEGOCIO
                </p>
                <div className="border-l-[3px] border-[#4FDCC3] pl-4">
                  <span className="block text-xs uppercase tracking-[0.18em] text-slate-300">
                    QUÉ PUEDE HACER
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">
                    UN AGENTE IA
                  </h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed pt-1">
                  Sistemas entrenados con la información real de tu empresa para atender, vender y operar sin pausas.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {AGENT_CAPABILITIES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-white/[0.06] border border-white/10 p-3.5 text-xs sm:text-sm text-slate-100 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4FDCC3] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
