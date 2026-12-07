import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface BrandStylePreset {
  name: string;
  tagline: string;
  surfaceBg: string;
  cardBg: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  fontStyle: string;
  swatches: { label: string; hex: string }[];
  markType: 'monogram' | 'grid' | 'badge';
}

const PRESETS: Record<string, BrandStylePreset> = {
  corporativo: {
    name: 'AUREA CONSULTING',
    tagline: 'Asesoría Financiera & Legal',
    surfaceBg: '#FAF9F6',
    cardBg: '#0B1B3A',
    textColor: '#FFFFFF',
    mutedColor: '#CBD5E1',
    accentColor: '#D4A843',
    fontStyle: 'tracking-[0.16em] font-semibold',
    swatches: [
      { label: 'Navy Real', hex: '#0B1B3A' },
      { label: 'Oro Sobrio', hex: '#D4A843' },
      { label: 'Marfil', hex: '#F5F3EE' },
      { label: 'Pizarra', hex: '#475569' },
    ],
    markType: 'monogram',
  },
  tech: {
    name: 'KINETIC LABS',
    tagline: 'Automatización & Datos',
    surfaceBg: '#F4F7F9',
    cardBg: '#FFFFFF',
    textColor: '#0F172A',
    mutedColor: '#64748B',
    accentColor: '#0E9886',
    fontStyle: 'tracking-tight font-bold',
    swatches: [
      { label: 'Carbón', hex: '#0F172A' },
      { label: 'Esmeralda', hex: '#0E9886' },
      { label: 'Niebla', hex: '#F1F5F9' },
      { label: 'Acero', hex: '#334155' },
    ],
    markType: 'grid',
  },
  comercial: {
    name: 'MERCADO VIVA',
    tagline: 'Retail & Experiencia de Marca',
    surfaceBg: '#FFFBF7',
    cardBg: '#1E293B',
    textColor: '#FFFFFF',
    mutedColor: '#E2E8F0',
    accentColor: '#EA580C',
    fontStyle: 'tracking-normal font-extrabold',
    swatches: [
      { label: 'Grafito', hex: '#1E293B' },
      { label: 'Terracota', hex: '#EA580C' },
      { label: 'Crema', hex: '#FFF7ED' },
      { label: 'Ámbar', hex: '#F59E0B' },
    ],
    markType: 'badge',
  },
};

export function BrandingExamples({ styleId }: { styleId: string }) {
  const preset = PRESETS[styleId] ?? PRESETS.corporativo;
  const [copied, setCopied] = useState<string | null>(null);

  const copyHex = (hex: string) => {
    setCopied(hex);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <motion.div
      key={styleId}
      initial={{ opacity: 0.4, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-xl border border-[#E2DED5] overflow-hidden"
      style={{ backgroundColor: preset.surfaceBg }}
    >
      <div className="p-5 space-y-4">
        {/* Brand Identity Card */}
        <div
          className="rounded-xl p-5 border border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
          style={{ backgroundColor: preset.cardBg, color: preset.textColor }}
        >
          <div className="flex items-center gap-3.5">
            <div
              className="h-12 w-12 rounded-lg flex items-center justify-center border shrink-0"
              style={{ borderColor: preset.accentColor }}
            >
              {preset.markType === 'monogram' && (
                <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
                  <path d="M18 6L28 28H8L18 6Z" fill="none" stroke={preset.accentColor} strokeWidth="2" />
                  <line x1="12" y1="22" x2="24" y2="22" stroke={preset.accentColor} strokeWidth="2" />
                </svg>
              )}
              {preset.markType === 'grid' && (
                <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
                  <rect x="7" y="7" width="9" height="9" rx="2" fill={preset.accentColor} />
                  <rect x="20" y="7" width="9" height="9" rx="2" fill="none" stroke={preset.accentColor} strokeWidth="2" />
                  <rect x="7" y="20" width="9" height="9" rx="2" fill="none" stroke={preset.accentColor} strokeWidth="2" />
                  <rect x="20" y="20" width="9" height="9" rx="2" fill={preset.accentColor} />
                </svg>
              )}
              {preset.markType === 'badge' && (
                <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
                  <circle cx="18" cy="18" r="10" fill="none" stroke={preset.accentColor} strokeWidth="2.4" />
                  <circle cx="18" cy="18" r="4" fill={preset.accentColor} />
                </svg>
              )}
            </div>
            <div>
              <p className={`font-display text-base sm:text-lg ${preset.fontStyle}`}>{preset.name}</p>
              <p className="text-xs mt-0.5" style={{ color: preset.mutedColor }}>
                {preset.tagline}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <span
              className="inline-block text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded"
              style={{ backgroundColor: `${preset.accentColor}22`, color: preset.accentColor }}
            >
              Manual de Marca
            </span>
            <p className="text-[11px] mt-1" style={{ color: preset.mutedColor }}>
              Aa Bb Cc · Papelería &amp; Web
            </p>
          </div>
        </div>

        {/* Swatches */}
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#5F6B7E] mb-2">
            <span>Paleta cromática (clic para copiar código)</span>
            {copied && (
              <span className="inline-flex items-center gap-1 text-[#0E9886] font-medium">
                <Check className="w-3 h-3" /> Copiado {copied}
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {preset.swatches.map((sw) => (
              <button
                key={sw.hex}
                type="button"
                onClick={() => copyHex(sw.hex)}
                className="rounded-lg bg-white border border-[#E2DED5] p-2 text-left hover:border-[#0B1B3A]/40 transition cursor-pointer"
              >
                <div className="h-7 rounded border border-black/10 mb-1.5" style={{ backgroundColor: sw.hex }} />
                <p className="text-[11px] font-semibold text-[#0B1B3A] leading-tight">{sw.label}</p>
                <p className="text-[10px] text-[#5F6B7E]">{sw.hex}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
