import { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, ShoppingBag, ArrowRight } from 'lucide-react';

export function WebExamples({ styleId }: { styleId: string }) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [bagCount, setBagCount] = useState(1);

  const url =
    styleId === 'landing'
      ? 'clinicaodontologica.com/valoracion'
      : styleId === 'corporativa'
      ? 'constructoraandina.com'
      : 'tiendamoda.com/catalogo';

  return (
    <div className="rounded-xl border border-[#E2DED5] bg-[#FAF9F6] overflow-hidden">
      {/* Clean Browser Bar */}
      <div className="px-4 py-2.5 bg-white border-b border-[#E2DED5] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E2DED5]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E2DED5]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E2DED5]" />
        </div>

        <div className="flex-1 max-w-xs mx-auto rounded-md bg-[#F5F3EE] border border-[#E2DED5] px-3 py-1 text-[11px] text-[#5F6B7E] text-center truncate">
          https://{url}
        </div>

        <div className="flex items-center gap-1 bg-[#F5F3EE] p-0.5 rounded-md border border-[#E2DED5]">
          <button
            type="button"
            onClick={() => setDevice('desktop')}
            aria-label="Vista Escritorio"
            className={`p-1 rounded transition cursor-pointer ${
              device === 'desktop' ? 'bg-white text-[#0B1B3A] shadow-xs' : 'text-[#5F6B7E]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDevice('mobile')}
            aria-label="Vista Móvil"
            className={`p-1 rounded transition cursor-pointer ${
              device === 'mobile' ? 'bg-white text-[#0B1B3A] shadow-xs' : 'text-[#5F6B7E]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Rendered Clean Site Preview */}
      <div className="p-4 flex justify-center">
        <motion.div
          layout
          transition={{ duration: 0.28 }}
          className={`rounded-xl border border-[#E2DED5] bg-white shadow-sm overflow-hidden ${
            device === 'mobile' ? 'w-[265px]' : 'w-full'
          }`}
        >
          {styleId === 'landing' && (
            <div className="p-5 space-y-4">
              <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#0E9886] bg-[#ECFDF5] px-2.5 py-1 rounded">
                Landing Page de Captación
              </span>
              <h4 className="font-display text-base sm:text-lg font-bold text-[#0B1B3A] leading-snug">
                Agenda tu valoración profesional hoy sin filas ni esperas
              </h4>
              <p className="text-xs text-[#5F6B7E] leading-relaxed">
                Página diseñada para convertir tráfico de anuncios en conversaciones directas de WhatsApp con asistente IA.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1B3A] text-white px-4 py-2 text-xs font-semibold">
                  Escribir por WhatsApp
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[11px] text-[#5F6B7E]">Respuesta inmediata 24/7</span>
              </div>
            </div>
          )}

          {styleId === 'corporativa' && (
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2DED5] pb-2.5">
                <span className="font-display text-xs font-bold text-[#0B1B3A]">CONSTRUCTORA ANDINA</span>
                <div className="hidden sm:flex gap-3 text-[11px] text-[#5F6B7E]">
                  <span>Empresa</span>
                  <span>Proyectos</span>
                  <span className="text-[#0E9886] font-semibold">Contacto</span>
                </div>
              </div>
              <div className={`grid gap-3 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'}`}>
                <div className="sm:col-span-2 space-y-1.5">
                  <h4 className="font-display text-sm sm:text-base font-bold text-[#0B1B3A]">
                    Trayectoria y respaldo para licitaciones y clientes B2B
                  </h4>
                  <p className="text-xs text-[#5F6B7E]">
                    Secciones institucionales, portafolio de servicios, testimonios y asistente de atención integrado.
                  </p>
                </div>
                <div className="rounded-lg bg-[#0B1B3A] text-white p-3 flex flex-col justify-between">
                  <span className="text-[10px] text-[#4FDCC3] font-semibold">RESPALDO</span>
                  <p className="text-sm font-bold mt-2">+15 años</p>
                </div>
              </div>
            </div>
          )}

          {styleId === 'ecommerce' && (
            <div className="p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-[#0B1B3A]">TIENDA OFICIAL</span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#F5F3EE] border border-[#E2DED5] px-2.5 py-1 text-[11px] font-semibold text-[#0B1B3A]">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#0E9886]" />
                  Carrito ({bagCount})
                </span>
              </div>

              <div className={`grid gap-2.5 ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
                {[
                  { name: 'Producto Destacado A', price: '$120 USD', stock: 'En stock' },
                  { name: 'Colección Premium B', price: '$185 USD', stock: 'Envío hoy' },
                ].map((prod) => (
                  <div
                    key={prod.name}
                    className="rounded-lg border border-[#E2DED5] bg-[#FAF9F6] p-3 flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#0E9886] font-medium">{prod.stock}</span>
                      <span className="font-bold text-[#0B1B3A]">{prod.price}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#14213D]">{prod.name}</p>
                    <button
                      type="button"
                      onClick={() => setBagCount((c) => c + 1)}
                      className="w-full rounded-md bg-[#0B1B3A] hover:bg-[#14213D] text-white py-1.5 text-[11px] font-semibold transition cursor-pointer"
                    >
                      + Agregar al Carrito
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
