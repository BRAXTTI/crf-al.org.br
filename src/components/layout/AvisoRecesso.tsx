import { CalendarClock } from 'lucide-react';
import { AVISO_RECESSO, avisoRecessoAtivo } from '@/config/aviso-recesso';
import { useHojeEmMaceio } from '@/lib/maceio';

/** Faixa fixa no rodapé da tela, em todas as páginas, enquanto durar o recesso. Config em `config/aviso-recesso.ts`. */
export default function AvisoRecesso() {
  const hoje = useHojeEmMaceio();
  if (!avisoRecessoAtivo(hoje)) return null;
  return (
    <div role="region" aria-label="Aviso de recesso" className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-crfal-gold bg-crfal-blue-dark text-white shadow-[0_-8px_24px_-12px_rgba(11,25,44,0.5)]">
      <p className="container-crfal flex items-center gap-3 py-2.5 text-sm font-medium leading-snug">
        <CalendarClock aria-hidden className="h-5 w-5 shrink-0 text-crfal-gold" />
        <span>{AVISO_RECESSO.TEXTO}</span>
      </p>
    </div>
  );
}
