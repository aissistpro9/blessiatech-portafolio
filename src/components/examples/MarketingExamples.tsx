import { motion } from 'framer-motion';
import { Megaphone, MessageSquare, CalendarCheck } from 'lucide-react';

const MARKETING_DATA: Record<
  string,
  {
    header: string;
    metrics: { label: string; value: string }[];
    steps: { title: string; detail: string; tag: string }[];
  }
> = {
  whatsapp: {
    header: 'Embudo Click-to-WhatsApp + Asistente IA',
    metrics: [
      { label: 'Respuesta inicial', value: '< 5 seg' },
      { label: 'Atención', value: '24/7' },
      { label: 'Conversiones', value: 'Hasta 5X' },
    ],
    steps: [
      { title: 'Anuncio segmentado en Meta Ads', detail: 'Llega a clientes de tu ciudad con interés real', tag: 'Atracción' },
      { title: 'Clic directo a WhatsApp', detail: 'Sin formularios largos ni fricción', tag: 'Contacto' },
      { title: 'Agente IA califica y agenda', detail: 'Responde al instante y coordina la cita', tag: 'Cierre' },
    ],
  },
  reels: {
    header: 'Creativos Verticales & Video Ads',
    metrics: [
      { label: 'Formato', value: '9:16 Reels' },
      { label: 'Objetivo', value: 'Mensajes' },
      { label: 'Optimización', value: 'Semanal' },
    ],
    steps: [
      { title: 'Gancho visual en 3 segundos', detail: 'Plantea el problema real que resuelve tu servicio', tag: 'Retención' },
      { title: 'Demostración y respaldo', detail: 'Muestra tu solución funcionando con claridad', tag: 'Confianza' },
      { title: 'Llamado a la acción claro', detail: 'Botón directo hacia WhatsApp o Landing Page', tag: 'Lead' },
    ],
  },
  remarketing: {
    header: 'Remarketing & Recuperación de Prospectos',
    metrics: [
      { label: 'Seguimiento', value: 'Automático' },
      { label: 'Canales', value: 'IG + FB + WA' },
      { label: 'Retorno', value: 'Medible' },
    ],
    steps: [
      { title: 'Detección de visitantes tibios', detail: 'Personas que interactuaron pero aún no compraron', tag: 'Pixel' },
      { title: 'Segundo impacto con prueba social', detail: 'Casos reales y propuesta de valor diferenciada', tag: 'Reimpacto' },
      { title: 'Recordatorio directo por WhatsApp', detail: 'Reactiva la conversación en el momento oportuno', tag: 'Conversión' },
    ],
  },
};

export function MarketingExamples({ styleId }: { styleId: string }) {
  const data = MARKETING_DATA[styleId] ?? MARKETING_DATA.whatsapp;
  const icons = [Megaphone, MessageSquare, CalendarCheck];

  return (
    <div className="rounded-xl border border-[#E2DED5] bg-[#FAF9F6] overflow-hidden">
      <div className="px-4 py-2.5 bg-white border-b border-[#E2DED5] flex items-center justify-between text-xs">
        <span className="font-semibold text-[#0B1B3A]">{data.header}</span>
        <span className="text-[11px] font-medium text-[#0E9886]">Estrategia + Datos</span>
      </div>

      <div className="p-4 space-y-3">
        <div className="grid grid-cols-3 gap-2.5">
          {data.metrics.map((m) => (
            <div key={m.label} className="rounded-lg bg-white border border-[#E2DED5] p-2.5 text-center">
              <p className="text-[10px] text-[#5F6B7E]">{m.label}</p>
              <p className="font-display text-sm font-bold text-[#0B1B3A] mt-0.5">{m.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {data.steps.map((step, i) => {
            const Icon = icons[i] ?? MessageSquare;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-lg bg-white border border-[#E2DED5] p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-[#0B1B3A] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0B1B3A]">{step.title}</p>
                    <p className="text-[11px] text-[#5F6B7E]">{step.detail}</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0E9886] bg-[#ECFDF5] px-2.5 py-1 rounded shrink-0">
                  {step.tag}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
