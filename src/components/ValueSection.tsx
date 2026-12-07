import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { VALUE_PROPOSITION, WHY_CHOOSE_US } from '../data/portfolioData';

export function ValueSection() {
  return (
    <section id="valores" className="py-10 sm:py-14 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Por Qué Elegirnos (Pág 12 del PDF) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-[#0B1B3A] text-white rounded-2xl p-8 sm:p-10 border border-[#172C54] shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="border-l-[3px] border-[#4FDCC3] pl-4">
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  POR QUÉ
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">ELEGIRNOS</h2>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-4">
                  <p className="font-display text-3xl font-bold text-[#4FDCC3]">+90%</p>
                  <p className="text-xs text-slate-300 mt-1">Reducción en tiempos de respuesta</p>
                </div>
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-4">
                  <p className="font-display text-3xl font-bold text-[#4FDCC3]">5X</p>
                  <p className="text-xs text-slate-300 mt-1">Más conversiones con atención 24/7</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WHY_CHOOSE_US.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-xs sm:text-sm text-slate-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#4FDCC3] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Nuestra Propuesta de Valor (Pág 13 del PDF) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="bg-white rounded-2xl border border-[#E2DED5] p-8 sm:p-10 shadow-sm space-y-6"
        >
          <div className="border-l-[3px] border-[#0E9886] pl-4">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#5F6B7E]">
              NUESTRA PROPUESTA
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1B3A]">
              DE VALOR
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUE_PROPOSITION.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E2DED5] bg-[#FAF9F6] p-5 space-y-2"
              >
                <span className="text-xs font-semibold text-[#0E9886]">0{idx + 1}</span>
                <h3 className="font-display text-base font-bold text-[#0B1B3A]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
