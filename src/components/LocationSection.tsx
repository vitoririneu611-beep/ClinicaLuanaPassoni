import { ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO, buildWhatsappUrl } from '../data/clinic';
import { WhatsAppLogo } from './WhatsAppLogo';

export function LocationSection() {
  const hasMap = Boolean(CLINIC_INFO.googleMapsEmbedUrl);
  const hasDirectMapLink = Boolean(CLINIC_INFO.googleMapsDirectUrl);
  const whatsappUrl = buildWhatsappUrl(
    'Olá! Acessei o site da Clínica Dra. Luana Passoni e gostaria de confirmar o endereço e os horários disponíveis em Cafelândia – PR.'
  );

  return (
    <section
      id="localizacao"
      className="border-t border-hairline bg-alabaster py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Informações de Localização */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-[13px] text-gold-dark">Localização</p>

            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-espresso">
              Estamos esperando por você.
            </h2>

            <div className="mt-8 space-y-5 border-t border-hairline pt-7">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush/80 text-gold-dark">
                  <MapPin className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-serif text-[22px] font-medium leading-snug text-espresso">
                    {CLINIC_INFO.locationCityState}
                  </p>
                  <p className="mt-0.5 text-[15px] text-taupe">
                    Atendimento com horário agendado
                  </p>
                </div>
              </div>

              <p className="text-[15px] leading-[1.7] font-light text-taupe">
                Para receber a confirmação do endereço completo e orientações de chegada à{' '}
                <strong className="font-medium text-espresso">{CLINIC_INFO.brandFull}</strong>, entre em contato diretamente pelo WhatsApp ao agendar seu horário.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3 text-[13px] font-medium text-alabaster hover:bg-espresso-soft transition-colors duration-200 whitespace-nowrap min-h-[46px]"
              >
                <WhatsAppLogo className="h-[16px] w-[16px] shrink-0" />
                <span>Solicitar endereço pelo WhatsApp</span>
              </a>

              {hasDirectMapLink && (
                <a
                  href={CLINIC_INFO.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-hairline-strong px-6 py-3 text-[13px] font-medium text-espresso hover:bg-linen transition-colors duration-200 whitespace-nowrap min-h-[46px]"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                </a>
              )}
            </div>
          </div>

          {/* Espaço reservado para mapa oficial ou iframe quando confirmado */}
          <div className="lg:col-span-7 flex flex-col">
            {hasMap ? (
              <div className="relative flex-1 overflow-hidden rounded-[24px] border border-hairline bg-linen min-h-[340px] lg:min-h-[420px]">
                <iframe
                  title={`Mapa de localização – ${CLINIC_INFO.brandFull}, ${CLINIC_INFO.locationCityState}`}
                  src={CLINIC_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 min-h-[340px] lg:min-h-[420px]"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center rounded-[24px] border border-hairline bg-gradient-to-br from-porcelain via-linen to-blush p-8 text-center min-h-[320px] lg:min-h-[400px]">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-hairline-strong bg-alabaster/90 text-gold-dark">
                  <MapPin className="h-6 w-6" strokeWidth={1.4} />
                </div>
                <p className="text-[12px] tracking-[0.04em] text-gold-dark">
                  {CLINIC_INFO.brandFull}
                </p>
                <p className="mt-2 font-serif text-[30px] md:text-[34px] font-medium leading-tight text-espresso">
                  {CLINIC_INFO.locationCityState}
                </p>
                <div className="my-5 h-px w-12 bg-gold/40" />
                <p className="max-w-[380px] text-[14px] leading-[1.65] font-light text-taupe">
                  O endereço completo e o mapa serão disponibilizados aqui assim que forem confirmados. Enquanto isso, consulte a localização diretamente pelo WhatsApp.
                </p>
              </div>
            )}
            <p className="mt-3 text-[12px] text-taupe-light">
              {CLINIC_INFO.brandFull} · {CLINIC_INFO.locationCityState}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
