import { useEffect, useState } from 'react';
import { PhoneCall, Volume2, Square } from 'lucide-react';

interface VoiceScript {
  title: string;
  tone: string;
  sampleAudioText: string;
  lines: { who: 'Cliente' | 'Agente Voz'; text: string }[];
  result: string;
}

const VOICE_SCRIPTS: Record<string, VoiceScript> = {
  recepcion: {
    title: 'Recepcionista IA 24/7',
    tone: 'Tono cordial y natural',
    sampleAudioText:
      'Buenas noches, habla con la recepción inteligente de BlessiaTech. Tenemos agenda disponible mañana a las diez de la mañana. Con gusto le confirmo su cita por WhatsApp.',
    lines: [
      { who: 'Cliente', text: '"Buenas noches, ¿tienen disponibilidad mañana en la mañana?"' },
      { who: 'Agente Voz', text: '"Sí, contamos con horario a las 9:30 AM y a las 11:00 AM. ¿Cuál prefiere?"' },
      { who: 'Cliente', text: '"A las 9:30 AM por favor."' },
      { who: 'Agente Voz', text: '"Perfecto, su cita quedó agendada y le enviamos el recordatorio a su WhatsApp."' },
    ],
    result: 'Cita agendada en calendario',
  },
  calificador: {
    title: 'Calificador Comercial B2B',
    tone: 'Tono consultivo ejecutivo',
    sampleAudioText:
      'Gracias por comunicarse con nuestro equipo comercial. Para asignarle la solución adecuada, ¿cuántos asesores atienden sus canales digitales actualmente?',
    lines: [
      { who: 'Cliente', text: '"Necesitamos automatizar nuestra atención comercial."' },
      { who: 'Agente Voz', text: '"Con gusto. ¿Actualmente reciben sus consultas por WhatsApp, web o llamadas?"' },
      { who: 'Cliente', text: '"Principalmente WhatsApp y página web."' },
      { who: 'Agente Voz', text: '"Excelente, nuestro Agente Master cubre ambos canales. Le programo una reunión breve."' },
    ],
    result: 'Prospecto calificado y transferido',
  },
  confirmacion: {
    title: 'Confirmación & Seguimiento',
    tone: 'Tono claro y cercano',
    sampleAudioText:
      'Hola, le llamamos para confirmar su cita programada para mañana y enviarle la ubicación actualizada a su WhatsApp.',
    lines: [
      { who: 'Agente Voz', text: '"Hola, le llamamos para confirmar su cita de mañana a las 3:00 PM."' },
      { who: 'Cliente', text: '"Sí, allí estaré sin falta."' },
      { who: 'Agente Voz', text: '"Muchas gracias, ya queda confirmada su asistencia."' },
    ],
    result: 'Asistencia confirmada automáticamente',
  },
};

export function VoiceExamples({ styleId }: { styleId: string }) {
  const script = VOICE_SCRIPTS[styleId] ?? VOICE_SCRIPTS.recepcion;
  const [speaking, setSpeaking] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setSpeaking(false);
    setActiveIdx(0);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % script.lines.length);
    }, 2400);
    return () => {
      clearInterval(timer);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [styleId, script.lines.length]);

  const toggleAudio = () => {
    if (speaking) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(script.sampleAudioText);
      u.lang = 'es-CO';
      u.rate = 1;
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    } else {
      setTimeout(() => setSpeaking(false), 4500);
    }
  };

  return (
    <div className="rounded-xl border border-[#E2DED5] bg-[#FAF9F6] overflow-hidden">
      <div className="px-4 py-2.5 bg-white border-b border-[#E2DED5] flex items-center justify-between text-xs">
        <span className="font-semibold text-[#0B1B3A] flex items-center gap-2">
          <PhoneCall className="w-4 h-4 text-[#0E9886]" />
          {script.title}
        </span>
        <span className="text-[11px] text-[#5F6B7E]">{script.tone}</span>
      </div>

      <div className="p-4 space-y-3.5">
        {/* Subtle Waveform Bar */}
        <div className="rounded-lg bg-[#0B1B3A] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 h-7">
            {[10, 20, 14, 24, 16, 22, 12, 26, 18, 14, 22, 10, 18, 24, 12].map((h, i) => (
              <span
                key={i}
                style={{
                  height: `${h}px`,
                  animationDelay: `${i * 0.08}s`,
                  animationDuration: speaking ? '0.6s' : '1.5s',
                }}
                className="w-1 rounded-full bg-[#4FDCC3] wave-bar"
              />
            ))}
          </div>

          <button
            type="button"
            onClick={toggleAudio}
            className="inline-flex items-center gap-1.5 rounded-md bg-white text-[#0B1B3A] px-3 py-1.5 text-xs font-semibold hover:bg-[#F5F3EE] transition cursor-pointer"
          >
            {speaking ? (
              <>
                <Square className="w-3 h-3 fill-current" />
                Detener demo
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#0E9886]" />
                Escuchar ejemplo
              </>
            )}
          </button>
        </div>

        {/* Transcript */}
        <div className="space-y-2">
          {script.lines.map((line, i) => (
            <div
              key={i}
              className={`rounded-lg px-3 py-2 text-xs border transition-colors ${
                i === activeIdx
                  ? 'bg-white border-[#0E9886] text-[#0B1B3A]'
                  : 'bg-white/60 border-[#E2DED5] text-[#5F6B7E]'
              }`}
            >
              <span className="font-semibold text-[#0B1B3A] mr-1.5">{line.who}:</span>
              <span>{line.text}</span>
            </div>
          ))}
        </div>

        <p className="text-[11px] font-medium text-[#0E9886]">{script.result}</p>
      </div>
    </div>
  );
}
