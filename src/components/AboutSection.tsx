import { Camera } from 'lucide-react';
import {
  CLINIC_INFO,
  PROFESSIONAL_INFO_SLOTS,
  buildWhatsappUrl,
} from '../data/clinic';
import { DRA_LUANA_PORTRAIT } from '../data/media';
import { WhatsAppLogo } from './WhatsAppLogo';

export function AboutSection() {
  const hasRealPhoto = Boolean(DRA_LUANA_PORTRAIT.src);
  const whatsappUrl = buildWhatsappUrl(
    'Olá! Gostaria de agendar uma avaliação personalizada com a Dra. Luana Passoni.'
  );

  return (
    <section
      id="sobre"
      className="border-t border-hairline bg-alabaster py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Fotografia da Dra. Luana */}
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-[440px]">
              <div className="overflow-hidden rounded-[24px] border border-hairline bg-linen p-3 md:p-4">
                <div className="relative overflow-hidden rounded-[16px] bg-porcelain aspect-[3/2]">
                  {hasRealPhoto && DRA_LUANA_PORTRAIT.src ? (
                    <img
                      src={DRA_LUANA_PORTRAIT.src}
                      alt={DRA_LUANA_PORTRAIT.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-porcelain via-linen to-blush p-6 text-center">
                      <span className="font-serif text-[52px] font-normal leading-none tracking-[0.04em] text-gold/55 select-none">
                        LP
                      </span>
                      <div className="my-4 h-px w-10 bg-gold/40" />
                      <p className="font-serif text-[20px] font-medium text-espresso">
                        {CLINIC_INFO.brandShort}
                      </p>
                      <div className="mt-3 flex items-center gap-1.5 text-taupe-light">
                        <Camera className="h-3.5 w-3.5 text-gold-dark" strokeWidth={1.5} />
                        <span className="text-[12px]">Espaço reservado</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <figcaption className="mt-3 text-center text-[12px] text-taupe-light">
                {DRA_LUANA_PORTRAIT.caption}
              </figcaption>
            </figure>
          </div>

          {/* Conteúdo Editorial */}
          <div className="lg:col-span-7">
            <p className="text-[13px] text-gold-dark">Sobre a Dra. Luana Passoni</p>

            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-espresso">
              Um cuidado especial para você.
            </h2>

            <p className="mt-6 max-w-[600px] text-[16px] md:text-[17px] leading-[1.75] font-light text-taupe">
              Na Clínica Dra. Luana Passoni, cada atendimento é pensado de forma personalizada, com atenção à beleza, à saúde e ao bem-estar de cada pessoa.
            </p>

            <p className="mt-4 max-w-[600px] text-[15px] leading-[1.75] font-light text-taupe">
              Em {CLINIC_INFO.locationCityState}, a clínica oferece um ambiente acolhedor, reservado e estruturado para que cada etapa da sua avaliação seja conduzida com tranquilidade e escuta atenta.
            </p>

            {/* Espaços estruturados para informações profissionais futuras */}
            <div className="mt-9 border-t border-hairline">
              {PROFESSIONAL_INFO_SLOTS.map((slot) => (
                <div
                  key={slot.label}
                  className="grid grid-cols-1 gap-1 border-b border-hairline py-4 sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="text-[13px] font-medium text-espresso sm:col-span-5">
                    {slot.label}
                  </dt>
                  <dd className="text-[14px] font-light text-taupe-light sm:col-span-7">
                    {slot.value}
                  </dd>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-espresso px-6 py-3 text-[14px] font-medium text-espresso hover:bg-espresso hover:text-alabaster transition-colors duration-200 min-h-[46px]"
              >
                <WhatsAppLogo className="h-[17px] w-[17px] shrink-0" />
                <span>Conversar sobre sua avaliação</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
