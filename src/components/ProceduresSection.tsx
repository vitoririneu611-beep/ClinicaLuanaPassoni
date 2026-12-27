import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BODY_PROCEDURES,
  FACIAL_CATEGORIES,
  FACIAL_PROCEDURES,
  buildProcedureWhatsappUrl,
  type FacialCategory,
  type ProcedureItem,
} from '../data/clinic';
import { EDITORIAL_IMAGES } from '../data/media';
import { ProcedureIcon } from './ProcedureIcon';
import { WhatsAppLogo } from './WhatsAppLogo';

function ProcedureCard({
  item,
  buttonLabel,
  variant = 'light',
}: {
  item: ProcedureItem;
  buttonLabel: string;
  variant?: 'light' | 'linen';
}) {
  const href = buildProcedureWhatsappUrl(item.name);

  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-[20px] border border-hairline p-6 md:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-hairline-strong ${
        variant === 'light' ? 'bg-alabaster' : 'bg-porcelain'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush/80 text-gold-dark transition-colors duration-200 group-hover:bg-blush">
            <ProcedureIcon iconKey={item.iconKey} className="h-[19px] w-[19px]" />
          </div>
          {item.facialCategory && (
            <span className="text-[12px] text-taupe-light text-right leading-snug pt-1">
              {item.facialCategory}
            </span>
          )}
        </div>

        <h3 className="mt-5 font-serif text-[25px] font-medium leading-[1.18] text-espresso">
          {item.name}
        </h3>

        <p className="mt-3 text-[14px] md:text-[15px] leading-[1.68] font-light text-taupe">
          {item.description}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-hairline/80">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-between gap-2 text-[13px] font-medium text-espresso transition-colors duration-200 hover:text-gold-dark min-h-[40px]"
        >
          <span className="inline-flex items-center gap-2 whitespace-nowrap">
            <WhatsAppLogo className="h-[15px] w-[15px] shrink-0 text-sage" />
            <span>{buttonLabel}</span>
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.6}
          />
        </a>
      </div>
    </article>
  );
}

export function ProceduresSection() {
  const [facialFilter, setFacialFilter] = useState<FacialCategory>('Todos');
  const [facialBannerError, setFacialBannerError] = useState(false);
  const [bodyBannerError, setBodyBannerError] = useState(false);

  const visibleFacial =
    facialFilter === 'Todos'
      ? FACIAL_PROCEDURES
      : FACIAL_PROCEDURES.filter((proc) => proc.facialCategory === facialFilter);

  return (
    <div id="procedimentos">
      {/* Seção 4: Estética Facial */}
      <section className="border-t border-hairline bg-porcelain py-20 md:py-28">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] text-gold-dark">Procedimentos faciais</p>
              <h2 className="mt-2.5 font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-medium leading-[1.1] text-espresso">
                Estética Facial
              </h2>
              <p className="mt-3 max-w-[540px] text-[16px] leading-[1.7] font-light text-taupe">
                Cuidados e tratamentos para valorizar sua beleza e autoestima.
              </p>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[13px] text-taupe-light">
                12 procedimentos · Indicação definida em avaliação individual
              </p>
            </div>
          </div>

          {/* Banner editorial ilustrativo */}
          <figure className="mt-10 overflow-hidden rounded-[24px] border border-hairline bg-linen">
            <div className="aspect-[16/7] min-h-[200px] max-h-[380px] w-full overflow-hidden">
              {!facialBannerError ? (
                <img
                  src={EDITORIAL_IMAGES.facialMood.src}
                  alt={EDITORIAL_IMAGES.facialMood.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setFacialBannerError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-linen via-blush to-linen p-8 text-center">
                  <p className="font-serif text-[26px] text-espresso">
                    Estética Facial · Cuidado e naturalidade
                  </p>
                </div>
              )}
            </div>
          </figure>

          {/* Filtro interativo por categoria */}
          <div
            role="tablist"
            aria-label="Filtrar procedimentos faciais"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {FACIAL_CATEGORIES.map((category) => {
              const active = facialFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFacialFilter(category)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] ${
                    active
                      ? 'bg-espresso text-alabaster'
                      : 'border border-hairline bg-alabaster text-taupe hover:border-hairline-strong hover:text-espresso'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Grade dos 12 cards faciais */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleFacial.map((procedure) => (
              <ProcedureCard
                key={procedure.id}
                item={procedure}
                buttonLabel="Consultar procedimento"
                variant="light"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Seção 5: Estética Corporal e Bem-Estar */}
      <section className="border-t border-hairline bg-linen/55 py-20 md:py-28">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] text-gold-dark">Corpo e relaxamento</p>
              <h2 className="mt-2.5 font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-medium leading-[1.1] text-espresso">
                Estética Corporal e Bem-Estar
              </h2>
              <p className="mt-3 max-w-[540px] text-[16px] leading-[1.7] font-light text-taupe">
                Tratamentos corporais e pausas terapêuticas pensados para cuidado, leveza e equilíbrio.
              </p>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="text-[13px] text-taupe-light">
                7 procedimentos · Atendimento personalizado
              </p>
            </div>
          </div>

          <figure className="mt-10 overflow-hidden rounded-[24px] border border-hairline bg-porcelain">
            <div className="aspect-[16/7] min-h-[200px] max-h-[380px] w-full overflow-hidden">
              {!bodyBannerError ? (
                <img
                  src={EDITORIAL_IMAGES.bodyMood.src}
                  alt={EDITORIAL_IMAGES.bodyMood.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setBodyBannerError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-porcelain via-blush to-porcelain p-8 text-center">
                  <p className="font-serif text-[26px] text-espresso">
                    Estética Corporal e Bem-Estar
                  </p>
                </div>
              )}
            </div>
          </figure>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BODY_PROCEDURES.map((procedure) => (
              <ProcedureCard
                key={procedure.id}
                item={procedure}
                buttonLabel="Consultar pelo WhatsApp"
                variant="linen"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
