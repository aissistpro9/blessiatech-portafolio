import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowUpRight, LayoutGrid, Rows3 } from 'lucide-react';
import { AGENT_TIERS, AGENTS_INTRO, AgentTier, BRAND } from '../data/portfolioData';

function AgentSplitCard({
  tier,
  onChoose,
}: {
  tier: AgentTier;
  onChoose: (name: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl overflow-hidden border border-[#E2DED5] bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Left Navy Panel — Fiel al PDF páginas 8-11 */}
      <div className="lg:col-span-4 bg-[#0B1B3A] text-white p-8 flex flex-col items-center justify-between text-center gap-6">
        <div className="space-y-1">
          <span className="text-xs tracking-[0.22em] uppercase text-slate-300 font-medium">
            AGENTE
          </span>
          <h3
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
            style={{ color: tier.accentHex === '#0284C7' ? '#FFFFFF' : tier.accentHex }}
          >
            {tier.label.toUpperCase()}
          </h3>
        </div>

        {/* Minimal Geometric Emblem */}
        <div
          className="h-28 w-28 rounded-full border-4 flex items-center justify-center bg-[#07122A]"
          style={{ borderColor: tier.accentHex }}
        >
          <svg viewBox="0 0 64 64" className="w-16 h-16" aria-hidden="true">
            <line x1="32" y1="10" x2="32" y2="4" stroke={tier.accentHex} strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="4" r="3" fill={tier.accentHex} />
            <rect x="16" y="18" width="32" height="22" rx="8" fill="none" stroke={tier.accentHex} strokeWidth="3" />
            <rect x="22" y="26" width="7" height="5" rx="2.5" fill={tier.accentHex} />
            <rect x="35" y="26" width="7" height="5" rx="2.5" fill={tier.accentHex} />
            <path d="M22 48c3-3.5 6.5-5 10-5s7 1.5 10 5" fill="none" stroke={tier.accentHex} strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>

        <div className="space-y-4 w-full">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 leading-relaxed">
            {tier.role}
          </p>
          <button
            type="button"
            onClick={() => onChoose(tier.name)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: tier.accentHex }}
          >
            Solicitar {tier.label}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Right Clean Specification Table — Fiel al PDF páginas 8-11 */}
      <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-4 bg-white">
        <div
          className="rounded-xl overflow-hidden border"
          style={{ borderColor: `${tier.accentHex}44` }}
        >
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <tbody className="divide-y divide-[#E2DED5]">
              <tr style={{ backgroundColor: tier.tintBg }}>
                <td className="p-4 align-top">
                  <p className="font-bold" style={{ color: tier.accentHex }}>
                    Agentes Incluidos:
                  </p>
                  <p className="text-[#14213D] font-medium mt-0.5">{tier.focusDetail}</p>
                  <p className="text-xs text-[#5F6B7E] mt-0.5">Interpreta: {tier.interprets}</p>
                </td>
                <td className="p-4 w-36 sm:w-44 border-l border-[#E2DED5] text-center align-middle">
                  <div className="font-display text-lg font-bold text-[#0B1B3A]">{tier.agentsIncluded}</div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5F6B7E] mt-1 pt-1 border-t border-[#E2DED5]">
                    ENFOQUES: {tier.focusCount}
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-4 align-top">
                  <p className="font-bold" style={{ color: tier.accentHex }}>
                    Tareas Automatizadas:
                  </p>
                  <ul className="mt-1.5 space-y-1 text-[#334155]">
                    {tier.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: tier.accentHex }} />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-4 border-l border-[#E2DED5] text-center align-middle font-display font-bold text-base text-[#0B1B3A]">
                  {tier.tasksCount}
                </td>
              </tr>

              <tr>
                <td className="p-4 align-top">
                  <p className="font-bold" style={{ color: tier.accentHex }}>
                    Integraciones:
                  </p>
                  <p className="text-[#334155] mt-0.5">{tier.integrationsDetail}</p>
                </td>
                <td className="p-4 border-l border-[#E2DED5] text-center align-middle font-display font-bold text-base text-[#0B1B3A]">
                  {tier.integrationsCount}
                </td>
              </tr>

              <tr>
                <td className="p-4 align-top">
                  <p className="font-bold" style={{ color: tier.accentHex }}>
                    Soporte Mensual:
                  </p>
                  <p className="text-[#334155] mt-0.5">{tier.supportDetail}</p>
                </td>
                <td className="p-4 border-l border-[#E2DED5] text-center align-middle font-display font-bold text-base text-[#0B1B3A]">
                  {tier.supportLevel}
                </td>
              </tr>

              <tr>
                <td className="p-4 font-bold" style={{ color: tier.accentHex }}>
                  Paquete Conversaciones:
                </td>
                <td className="p-4 border-l border-[#E2DED5] text-center font-display font-bold text-xs sm:text-sm text-[#0B1B3A]">
                  NO APLICA
                </td>
              </tr>
            </tbody>
          </table>

          {/* Dark Note Footer inside table */}
          <div className="bg-[#0B1B3A] text-white px-4 py-3 text-xs leading-relaxed">
            <span className="font-bold text-[#4FDCC3]">NOTA: </span>
            {tier.conversationsNote}
          </div>
        </div>

        {/* Custom analysis note for Agente Avanzado */}
        {tier.customProcessNote && (
          <div className="rounded-xl bg-[#FFF1F2] border border-[#FECDD3] p-4 space-y-2 text-xs text-[#334155] leading-relaxed">
            <p className="font-bold text-[#BE123C]">Metodología de desarrollo personalizado:</p>
            {tier.customProcessNote.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-[#5F6B7E]">
          <span>Escalable en cualquier momento sin perder datos</span>
          <span>{BRAND.portfolioUrl}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function AgentsSection({ onSelectAgent }: { onSelectAgent: (name: string) => void }) {
  const [selectedId, setSelectedId] = useState<AgentTier['id']>('master');
  const [viewAll, setViewAll] = useState(false);

  const selectedTier = AGENT_TIERS.find((t) => t.id === selectedId) ?? AGENT_TIERS[1];

  return (
    <section id="agentes" className="py-10 sm:py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Intro Spread (Pág 6 y 7 del PDF) */}
        <div className="bg-white rounded-2xl border border-[#E2DED5] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-5">
            <div className="border-l-[3px] border-[#0E9886] pl-4">
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#5F6B7E]">
                TE PRESENTAMOS NUESTROS
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1B3A]">
                AGENTES IA
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
              {AGENTS_INTRO.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 h-64 lg:h-full min-h-[260px] bg-[#0B1B3A] relative">
            <img
              src="/images/agents-lineup.jpg"
              alt="Niveles de Agentes IA BLESSIATECH"
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3A]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 grid grid-cols-4 gap-2 text-center">
              {AGENT_TIERS.map((t) => (
                <span
                  key={t.id}
                  className="rounded-md bg-[#07122A]/90 border border-white/15 py-1 text-[10px] font-semibold text-white tracking-wider uppercase"
                >
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Level Selector + View All Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {AGENT_TIERS.map((t) => {
              const active = !viewAll && selectedId === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setViewAll(false);
                    setSelectedId(t.id);
                  }}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-[#0B1B3A] text-white border-[#0B1B3A]'
                      : 'bg-white text-[#14213D] border-[#E2DED5] hover:border-[#0B1B3A]/40'
                  }`}
                >
                  Agente {t.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setViewAll((v) => !v)}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[#E2DED5] bg-white px-4 py-2 text-xs font-semibold text-[#0B1B3A] hover:bg-[#F5F3EE] transition cursor-pointer"
          >
            {viewAll ? (
              <>
                <LayoutGrid className="w-3.5 h-3.5" />
                Ver por pestañas
              </>
            ) : (
              <>
                <Rows3 className="w-3.5 h-3.5" />
                Ver los 4 planes juntos
              </>
            )}
          </button>
        </div>

        {/* Display either focused tab sheet or all 4 stacked like pages 8-11 */}
        {viewAll ? (
          <div className="space-y-6">
            {AGENT_TIERS.map((tier) => (
              <AgentSplitCard key={tier.id} tier={tier} onChoose={onSelectAgent} />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <AgentSplitCard key={selectedTier.id} tier={selectedTier} onChoose={onSelectAgent} />
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
