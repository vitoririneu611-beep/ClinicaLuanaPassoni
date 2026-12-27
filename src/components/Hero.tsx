import { useState } from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { CLINIC_INFO, buildWhatsappUrl } from '../data/clinic';
import { EDITORIAL_IMAGES } from '../data/media';
import { WhatsAppLogo } from './WhatsAppLogo';

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const whatsappUrl = buildWhatsappUrl();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-porcelain pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna Editorial Esquerda */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="animate-soft-fade flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-taupe">
              <span>{CLINIC_INFO.brandSubtitle}</span>
              <span aria-hidden="true" className="text-gold">·</span>
              <span>{CLINIC_INFO.locationCityState}</span>
            </div>

            <h1 className="animate-soft-fade-delay mt-5 font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.015em] text-espresso">
              Sua beleza merece cuidado em cada detalhe.
            </h1>

            <p className="animate-soft-fade-delay mt-6 max-w-[540px] text-[16px] md:text-[17px] leading-[1.7] font-light text-taupe">
              Estética avançada, cuidado personalizado e bem-estar para valorizar sua melhor versão.
            </p>

            <div className="animate-soft-fade-slow mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-espresso px-7 py-3.5 text-[14px] font-medium text-alabaster hover:bg-espresso-soft transition-colors duration-200 whitespace-nowrap min-h-[48px]"
              >
                <WhatsAppLogo className="h-[17px] w-[17px] shrink-0" />
                <span>Agendar pelo WhatsApp</span>
              </a>

              <a
                href="#procedimentos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong bg-transparent px-7 py-3.5 text-[14px] font-medium text-espresso hover:bg-linen transition-colors duration-200 whitespace-nowrap min-h-[48px]"
              >
                <span>Conheça os procedimentos</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.6} />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-hairline pt-7 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="font-serif text-[20px] font-medium text-espresso">Facial</p>
                <p className="mt-0.5 text-[13px] text-taupe">12 protocolos de cuidado e pele</p>
              </div>
              <div>
                <p className="font-serif text-[20px] font-medium text-espresso">Corporal</p>
                <p className="mt-0.5 text-[13px] text-taupe">Estética e relaxamento</p>
              </div>
              <div>
                <p className="font-serif text-[20px] font-medium text-espresso">Atendimento</p>
                <p className="mt-0.5 text-[13px] text-taupe">Cuidado individualizado</p>
              </div>
            </div>
          </div>

          {/* Coluna Visual Direita — Moldura em arco para imagem principal */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <figure className="animate-soft-fade-delay relative mx-auto w-full max-w-[440px] lg:max-w-none lg:h-full flex flex-col">
              <div className="relative overflow-hidden rounded-t-[200px] rounded-b-[24px] border border-hairline bg-linen aspect-[3/4] lg:aspect-auto lg:h-full min-h-[380px] lg:min-h-[520px]">
                {!imageError ? (
                  <img
                    src={EDITORIAL_IMAGES.heroStillLife.src}
                    alt={EDITORIAL_IMAGES.heroStillLife.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-linen to-blush p-8 text-center">
                    <Sparkles className="h-7 w-7 text-gold mb-3" strokeWidth={1.3} />
                    <p className="font-serif text-[22px] text-espresso">{CLINIC_INFO.brandFull}</p>
                    <p className="mt-2 text-[13px] text-taupe max-w-[260px]">
                      Espaço reservado para fotografia principal da clínica ou da Dra. Luana.
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="mt-3 text-center text-[12px] text-taupe-light">
                {EDITORIAL_IMAGES.heroStillLife.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
