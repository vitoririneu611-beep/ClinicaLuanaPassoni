import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type MediaAsset } from '../data/media';

type FilterOption = 'Todas' | GalleryCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'Todas',
  'Salas de atendimento',
  'Clínica',
  'Recepção',
  'Detalhes do ambiente',
  'Referência estética',
];

function GalleryCard({
  item,
  index,
  onOpen,
}: {
  item: MediaAsset;
  index: number;
  onOpen: (item: MediaAsset) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(item.src) && !imgError;

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative flex flex-col text-left rounded-[20px] border border-hairline bg-porcelain overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-hairline-strong focus-visible:outline-gold"
    >
      <div className="relative w-full overflow-hidden aspect-[4/3] bg-linen">
        {showImage && item.src ? (
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-br from-porcelain via-linen to-blush p-6 text-center transition-colors duration-200 group-hover:from-linen group-hover:to-blush">
            <span className="font-serif text-[15px] tabular-nums text-gold/80">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="flex flex-col items-center">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong bg-alabaster/75 text-gold-dark">
                <Camera className="h-[18px] w-[18px]" strokeWidth={1.4} />
              </div>
              <p className="font-serif text-[21px] font-medium text-espresso leading-snug">
                {item.title}
              </p>
              <p className="mt-1 text-[12px] text-taupe-light">
                Espaço reservado para foto real
              </p>
            </div>

            <span className="text-[11px] tracking-[0.03em] text-taupe-light">
              Clique para ampliar detalhes
            </span>
          </div>
        )}

        <span
          aria-hidden="true"
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-alabaster/85 text-espresso opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
        >
          <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
        </span>
      </div>

      <div className="flex items-baseline justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <h3 className="font-serif text-[20px] font-medium text-espresso truncate">
            {item.title}
          </h3>
          <p className="mt-0.5 text-[12px] text-taupe-light truncate">
            {item.category}
            {item.isEditorialReference
              ? ' · Ilustrativa'
              : item.src
                ? ' · Foto real'
                : ' · Foto real pendente'}
          </p>
        </div>
        <span className="text-[12px] tabular-nums text-gold-dark shrink-0">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </button>
  );
}

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Todas');
  const [selectedItem, setSelectedItem] = useState<MediaAsset | null>(null);
  const [lightboxImgError, setLightboxImgError] = useState(false);

  const visibleItems =
    activeFilter === 'Todas'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const selectedIndex = selectedItem
    ? visibleItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  useEffect(() => {
    setLightboxImgError(false);
  }, [selectedItem?.id]);

  useEffect(() => {
    if (!selectedItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowRight' && visibleItems.length > 1) {
        const nextIndex = (selectedIndex + 1) % visibleItems.length;
        setSelectedItem(visibleItems[nextIndex]);
      } else if (event.key === 'ArrowLeft' && visibleItems.length > 1) {
        const prevIndex = (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
        setSelectedItem(visibleItems[prevIndex]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem, selectedIndex, visibleItems]);

  const handlePrev = () => {
    if (visibleItems.length < 2) return;
    const prevIndex = (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
    setSelectedItem(visibleItems[prevIndex]);
  };

  const handleNext = () => {
    if (visibleItems.length < 2) return;
    const nextIndex = (selectedIndex + 1) % visibleItems.length;
    setSelectedItem(visibleItems[nextIndex]);
  };

  return (
    <section
      id="galeria"
      className="border-t border-hairline bg-alabaster py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] text-gold-dark">Galeria de fotos</p>
            <h2 className="mt-2.5 font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] font-medium leading-[1.1] text-espresso">
              Nosso ambiente e identidade
            </h2>
            <p className="mt-3 max-w-[580px] text-[15px] md:text-[16px] leading-[1.7] font-light text-taupe">
              Espaços organizados para receber as fotografias reais da clínica, da recepção, das salas de atendimento e da Dra. Luana Passoni, junto a referências visuais ilustrativas.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[13px] text-taupe-light">
              Clique em qualquer item para visualizar em tamanho maior
            </p>
          </div>
        </div>

        {/* Filtros de galeria */}
        <div
          role="tablist"
          aria-label="Filtrar galeria de fotos"
          className="mt-9 flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(option)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] ${
                  active
                    ? 'bg-espresso text-alabaster'
                    : 'border border-hairline bg-porcelain text-taupe hover:border-hairline-strong hover:text-espresso'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Grade responsiva */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={setSelectedItem}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/85 p-4 md:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[920px] overflow-hidden rounded-[24px] bg-porcelain shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4 md:px-7">
              <div className="min-w-0">
                <p className="text-[12px] text-gold-dark">{selectedItem.category}</p>
                <h3 className="font-serif text-[22px] font-medium text-espresso truncate">
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar visualização"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-espresso hover:bg-linen transition-colors duration-150 shrink-0"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative bg-linen aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
              {selectedItem.src && !lightboxImgError ? (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setLightboxImgError(true)}
                  className="h-full w-full object-contain bg-espresso/5"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-porcelain via-linen to-blush p-8 text-center">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-hairline-strong bg-alabaster text-gold-dark">
                    <Camera className="h-6 w-6" strokeWidth={1.4} />
                  </div>
                  <p className="font-serif text-[28px] font-medium text-espresso">
                    {selectedItem.title}
                  </p>
                  <p className="mt-2 max-w-[420px] text-[14px] leading-[1.6] text-taupe">
                    {selectedItem.caption}
                  </p>
                </div>
              )}

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Imagem anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-alabaster/90 text-espresso border border-hairline hover:bg-alabaster transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima imagem"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-alabaster/90 text-espresso border border-hairline hover:bg-alabaster transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-7">
              <p className="text-[13px] md:text-[14px] text-taupe">
                {selectedItem.caption}
              </p>
              <p className="text-[12px] tabular-nums text-taupe-light shrink-0">
                {selectedIndex + 1} / {visibleItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
