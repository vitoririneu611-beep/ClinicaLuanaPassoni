import { buildWhatsappUrl } from '../data/clinic';
import { WhatsAppLogo } from './WhatsAppLogo';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar atendimento pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-sage text-alabaster shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-hover h-[52px] w-[52px] justify-center sm:w-auto sm:px-5"
    >
      <WhatsAppLogo className="h-[23px] w-[23px] shrink-0" />
      <span className="hidden sm:inline text-[13px] font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
