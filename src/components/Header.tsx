import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO, NAV_ITEMS, buildWhatsappUrl } from '../data/clinic';
import { WhatsAppLogo } from './WhatsAppLogo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const whatsappUrl = buildWhatsappUrl();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-porcelain/95 backdrop-blur-md border-b border-hairline'
          : 'bg-porcelain/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1240px] items-center justify-between gap-6 px-5 md:px-8 lg:gap-8">
        {/* Zona 1: Wordmark em linha única */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-[22px] md:text-[25px] font-medium tracking-[0.01em] text-espresso whitespace-nowrap shrink-0"
        >
          {CLINIC_INFO.brandShort}
        </a>

        {/* Zona 2: Links de navegação (desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[14px] font-normal text-taupe"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-underline hover:text-espresso transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal + gatilho de menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] text-alabaster hover:bg-espresso-soft transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <WhatsAppLogo className="h-[15px] w-[15px] shrink-0" />
            <span>Agendar atendimento</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-hairline text-espresso hover:bg-linen transition-colors duration-200"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-hairline bg-porcelain px-5 pb-6 pt-4 shadow-sm"
        >
          <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-hairline/70">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[16px] font-normal text-espresso hover:text-gold-dark transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-espresso px-6 py-3.5 text-[14px] font-medium text-alabaster hover:bg-espresso-soft transition-colors duration-200 min-h-[48px]"
          >
            <WhatsAppLogo className="h-[17px] w-[17px] shrink-0" />
            <span>Agendar atendimento</span>
          </a>
        </div>
      )}
    </header>
  );
}
