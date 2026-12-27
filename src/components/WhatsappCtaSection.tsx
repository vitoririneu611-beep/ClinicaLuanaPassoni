import { CLINIC_INFO, buildWhatsappUrl } from '../data/clinic';
import { WhatsAppLogo } from './WhatsAppLogo';

export function WhatsappCtaSection() {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <section
      id="contato"
      className="border-t border-blush-deep/60 bg-blush py-20 md:py-28"
    >
      <div className="mx-auto max-w-[900px] px-5 text-center md:px-8">
        <p className="text-[13px] text-gold-dark">Agendamento pelo WhatsApp</p>

        <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.08] text-espresso">
          Vamos cuidar de você?
        </h2>

        <p className="mx-auto mt-5 max-w-[540px] text-[16px] md:text-[17px] leading-[1.7] font-light text-taupe">
          Entre em contato para conhecer os procedimentos e consultar os horários disponíveis.
        </p>

        <p className="mt-7 font-serif text-[28px] md:text-[32px] font-medium tracking-[0.01em] tabular-nums text-espresso">
          {CLINIC_INFO.whatsappDisplay}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-espresso px-8 py-4 text-[14px] font-medium text-alabaster hover:bg-espresso-soft transition-colors duration-200 min-h-[52px]"
          >
            <WhatsAppLogo className="h-[19px] w-[19px] shrink-0" />
            <span>Agendar pelo WhatsApp</span>
          </a>
        </div>

        <p className="mt-5 text-[13px] text-taupe-light">
          Atendimento com horário agendado · {CLINIC_INFO.locationShort}
        </p>
      </div>
    </section>
  );
}
