import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCheck, Mic, Image as ImageIcon } from 'lucide-react';

interface ChatMsg {
  sender: 'client' | 'ai';
  kind?: 'audio' | 'image';
  text: string;
}

const CHAT_DATA: Record<string, { channel: string; status: string; messages: ChatMsg[] }> = {
  clinica: {
    channel: 'WhatsApp · Salud & Citas',
    status: 'Cita agendada en calendario',
    messages: [
      { sender: 'client', kind: 'audio', text: 'Nota de voz: "Hola, quisiera agendar valoración mañana en la tarde."' },
      { sender: 'ai', text: '¡Hola! Claro que sí. Tenemos espacio mañana a las 3:30 PM o 5:00 PM. ¿Cuál prefieres?' },
      { sender: 'client', text: 'A las 5:00 PM perfecto.' },
      { sender: 'ai', text: 'Listo, tu cita quedó confirmada para las 5:00 PM con recordatorio automático.' },
    ],
  },
  inmobiliaria: {
    channel: 'WhatsApp + CRM · Bienes Raíces',
    status: 'Prospecto guardado en CRM',
    messages: [
      { sender: 'client', text: 'Buenas noches, busco apartamento de 3 habitaciones en zona norte.' },
      { sender: 'ai', text: 'Tenemos 3 opciones disponibles en Zona Norte. Te comparto el portafolio con precios y planos.' },
      { sender: 'client', text: 'Gracias, me interesa el segundo proyecto.' },
      { sender: 'ai', text: 'Excelente. ¿Agendamos una visita presencial esta semana?' },
    ],
  },
  retail: {
    channel: 'WhatsApp + Tienda Online',
    status: 'Stock verificado + enlace de pago',
    messages: [
      { sender: 'client', kind: 'image', text: 'Imagen enviada: "¿Tienen este modelo disponible en talla 41?"' },
      { sender: 'ai', text: 'Sí, contamos con 4 unidades disponibles en talla 41 para envío hoy mismo.' },
      { sender: 'client', text: 'Perfecto, ¿cómo realizo el pago?' },
      { sender: 'ai', text: 'Te comparto el enlace de pago seguro y los medios habilitados.' },
    ],
  },
};

export function ChatExamples({ styleId }: { styleId: string }) {
  const data = CHAT_DATA[styleId] ?? CHAT_DATA.clinica;
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    setVisible(1);
    const timers: number[] = [];
    data.messages.forEach((_, i) => {
      if (i === 0) return;
      timers.push(window.setTimeout(() => setVisible(i + 1), i * 1000));
    });
    return () => timers.forEach(clearTimeout);
  }, [styleId, data.messages]);

  return (
    <div className="rounded-xl border border-[#E2DED5] bg-[#FAF9F6] overflow-hidden">
      <div className="px-4 py-2.5 bg-[#0B1B3A] text-white flex items-center justify-between text-xs">
        <span className="font-semibold">{data.channel}</span>
        <span className="text-[11px] text-[#4FDCC3]">{data.status}</span>
      </div>

      <div className="p-4 space-y-2.5 min-h-[245px]">
        {data.messages.slice(0, visible).map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`flex ${msg.sender === 'client' ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed border ${
                msg.sender === 'client'
                  ? 'bg-white border-[#E2DED5] text-[#14213D]'
                  : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#0B1B3A]'
              }`}
            >
              {msg.kind === 'audio' && (
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#0E9886] mb-1">
                  <Mic className="w-3 h-3" /> Audio interpretado por IA
                </div>
              )}
              {msg.kind === 'image' && (
                <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#0B1B3A] mb-1">
                  <ImageIcon className="w-3 h-3" /> Imagen interpretada por IA
                </div>
              )}
              <p>{msg.text}</p>
              {msg.sender === 'ai' && (
                <div className="mt-1 flex justify-end text-[#0E9886]">
                  <CheckCheck className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="px-4 py-2 bg-white border-t border-[#E2DED5] flex items-center justify-between text-[11px] text-[#5F6B7E]">
        <span>Atención automática 24/7</span>
        <button
          type="button"
          onClick={() => {
            setVisible(1);
            data.messages.forEach((_, i) => {
              if (i > 0) setTimeout(() => setVisible(i + 1), i * 850);
            });
          }}
          className="font-semibold text-[#0B1B3A] hover:text-[#0E9886] cursor-pointer"
        >
          Repetir ejemplo
        </button>
      </div>
    </div>
  );
}
