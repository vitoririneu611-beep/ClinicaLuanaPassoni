import { Instagram, MapPin } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS, buildWhatsappUrl } from '../data/clinic';
import { WhatsAppLogo } from './WhatsAppLogo';

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsappUrl();
  const hasInstagram = Boolean(CLINIC_INFO.instagramUrl);

  return (
    <footer className="border-t border-hairline bg-linen/70 text-espresso">
      <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Identidade */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-serif text-[26px] md:text-[28px] font-medium tracking-[0.01em] text-espresso"
            >
              {CLINIC_INFO.brandFull}
            </a>
            <p className="mt-1 text-[13px] tracking-[0.03em] text-gold-dark">
              {CLINIC_INFO.brandSubtitle}
            </p>
            <p className="mt-4 max-w-[360px] text-[14px] leading-[1.7] font-light text-taupe">
              Cuidado personalizado em estética facial, corporal e bem-estar, em {CLINIC_INFO.locationCityState}.
            </p>
          </div>

          {/* Navegação */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[13px] font-medium text-espresso">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[14px] font-light text-taupe hover:text-espresso transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato e Localização */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[13px] font-medium text-espresso">
              Contato e localização
            </h3>
            <ul className="mt-4 space-y-3.5 text-[14px] font-light text-taupe">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.5} />
                <span>{CLINIC_INFO.locationCityState}</span>
              </li>

              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-espresso transition-colors duration-150 tabular-nums"
                >
                  <WhatsAppLogo className="h-[16px] w-[16px] shrink-0 text-gold-dark" />
                  <span>{CLINIC_INFO.whatsappDisplay}</span>
                </a>
              </li>

              <li>
                {hasInstagram ? (
                  <a
                    href={CLINIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-espresso transition-colors duration-150"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.5} />
                    <span>{CLINIC_INFO.instagramHandle || 'Instagram oficial'}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5 text-taupe-light">
                    <Instagram className="h-4 w-4 shrink-0 text-gold/70" strokeWidth={1.5} />
                    <span>Instagram oficial · espaço reservado</span>
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-7 text-[12px] text-taupe-light sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {CLINIC_INFO.brandFull} – {CLINIC_INFO.brandSubtitle}. Todos os direitos reservados.
          </p>
          <p>{CLINIC_INFO.locationShort}</p>
        </div>
      </div>
    </footer>
  );
}
