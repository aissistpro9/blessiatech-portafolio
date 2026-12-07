import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, GitMerge, Kanban } from 'lucide-react';

export function SoftwareExamples({ styleId }: { styleId: string }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % 3);
    }, 2000);
    return () => clearInterval(id);
  }, [styleId]);

  return (
    <div className="rounded-xl border border-[#E2DED5] bg-[#FAF9F6] overflow-hidden">
      <div className="px-4 py-2.5 bg-white border-b border-[#E2DED5] flex items-center justify-between text-xs">
        <span className="font-semibold text-[#0B1B3A] flex items-center gap-2">
          {styleId === 'crm' && <Kanban className="w-4 h-4 text-[#0E9886]" />}
          {styleId === 'dashboard' && <BarChart3 className="w-4 h-4 text-[#0E9886]" />}
          {styleId === 'flujos' && <GitMerge className="w-4 h-4 text-[#0E9886]" />}
          {styleId === 'crm' && 'Módulo CRM & Seguimiento Comercial'}
          {styleId === 'dashboard' && 'Tablero Gerencial & Control Operativo'}
          {styleId === 'flujos' && 'Orquestador Automático de Procesos'}
        </span>
        <span className="text-[11px] text-[#0E9886] font-medium">En tiempo real</span>
      </div>

      <div className="p-4 min-h-[235px]">
        {styleId === 'crm' && (
          <div className="grid grid-cols-3 gap-2.5">
            {[
              {
                title: 'Entrantes',
                items: ['Clínica San Martín', 'Grupo Solis'],
              },
              {
                title: 'Calificados',
                items: [
                  'Constructora Sur',
                  ...(step === 1 ? ['Distribuidora Norte'] : []),
                ],
              },
              {
                title: 'Cerrados',
                items: [
                  'Óptica Central',
                  ...(step === 2 ? ['Distribuidora Norte'] : []),
                ],
              },
            ].map((col, idx) => (
              <div key={col.title} className="rounded-lg bg-white border border-[#E2DED5] p-2.5 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#5F6B7E] border-b border-[#F5F3EE] pb-1.5">
                  {col.title}
                </p>
                {col.items.map((card) => (
                  <motion.div
                    layout
                    key={card}
                    className={`rounded-md p-2 border text-[11px] font-medium ${
                      idx === step
                        ? 'border-[#0E9886] bg-[#ECFDF5] text-[#0B1B3A]'
                        : 'border-[#E2DED5] bg-[#FAF9F6] text-[#334155]'
                    }`}
                  >
                    {card}
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        )}

        {styleId === 'dashboard' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Procesos al día', val: '99.4%' },
                { label: 'Ahorro operativo', val: '-42%' },
                { label: 'Reportes automáticos', val: '24/7' },
              ].map((m) => (
                <div key={m.label} className="rounded-lg bg-white border border-[#E2DED5] p-3">
                  <p className="text-[10px] text-[#5F6B7E]">{m.label}</p>
                  <p className="font-display text-base font-bold text-[#0B1B3A] mt-0.5">{m.val}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-white border border-[#E2DED5] p-4">
              <p className="text-[11px] font-semibold text-[#0B1B3A] mb-3">Productividad semanal por área</p>
              <div className="flex items-end gap-2 h-24">
                {[42, 55, 62, 70, 82, 91].map((h, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <motion.div
                      animate={{ height: `${idx === step + 2 ? Math.min(98, h + 6) : h}%` }}
                      transition={{ duration: 0.5 }}
                      className="w-full rounded-t bg-[#0B1B3A]"
                      style={{ opacity: idx >= 4 ? 1 : 0.72 }}
                    />
                    <span className="text-[9px] text-[#5F6B7E]">S{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {styleId === 'flujos' && (
          <div className="space-y-3 py-2">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { title: '1. Captura', sub: 'Web o WhatsApp', active: step === 0 },
                { title: '2. Validación', sub: 'Base de Datos / Stock', active: step === 1 },
                { title: '3. Ejecución', sub: 'CRM + Factura + Cita', active: step === 2 },
              ].map((node) => (
                <div
                  key={node.title}
                  className={`rounded-lg border p-3.5 transition-colors ${
                    node.active
                      ? 'bg-[#0B1B3A] text-white border-[#0B1B3A]'
                      : 'bg-white text-[#14213D] border-[#E2DED5]'
                  }`}
                >
                  <p className="text-xs font-bold">{node.title}</p>
                  <p className={`text-[11px] mt-1 ${node.active ? 'text-[#4FDCC3]' : 'text-[#5F6B7E]'}`}>
                    {node.sub}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-white border border-[#E2DED5] px-3.5 py-2.5 text-[11px] text-[#5F6B7E]">
              Estado del flujo: <strong className="text-[#0E9886]">Sincronizado automáticamente sin tareas manuales</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
