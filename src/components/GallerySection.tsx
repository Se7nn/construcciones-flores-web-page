import { GALLERY_ITEMS, type GalleryItem, type ServiceValue } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onSelectItem: (item: GalleryItem) => void;
  onQuoteService: (service: ServiceValue) => void;
}

export function GallerySection({
  onSelectItem,
  onQuoteService,
}: GallerySectionProps) {
  return (
    <section
      id="proyectos"
      className="py-gutter-xl md:py-section border-b border-outline-variant bg-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md md:pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">
              Portafolio de obras reales
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Trabajos ejecutados por nuestro equipo
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            Fotografías reales de estructuras, enchapados en baños y fachadas,
            acabados interiores y patios adoquinados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {GALLERY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded overflow-hidden flex flex-col justify-between"
            >
              {item.imageUrl ? (
                <button
                  type="button"
                  onClick={() => onSelectItem(item)}
                  aria-label={`Ampliar fotografía de ${item.title}`}
                  className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer group border-b border-outline-variant overflow-hidden bg-surface-container-low"
                >
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.alt || item.title}
                    className={`w-full h-64 md:h-72 object-cover transition-transform duration-200 group-hover:scale-[1.02] ${item.imagePositionClass || 'object-center'}`}
                    fallbackLabel={item.title}
                  />
                </button>
              ) : null}

              <div className="p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-sm">
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-secondary uppercase">
                        {item.slotCode} · {item.subtitle}
                      </span>
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="text-left hover:text-secondary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h3>
                    </div>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </div>

                <footer className="pt-gutter-md border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => onQuoteService(item.relatedService)}
                    className="w-full flex items-center justify-between font-body text-label-lg text-secondary hover:text-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded cursor-pointer text-left"
                  >
                    <span>Solicitar presupuesto para esta obra</span>
                    <span
                      className="material-symbols-outlined text-secondary text-title-lg"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
