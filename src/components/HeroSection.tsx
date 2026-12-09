import { BRAND_CONFIG, HERO_HIGHLIGHTS, HERO_MEDIA } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onInspectHero: () => void;
}

export function HeroSection({ onInspectHero }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="bg-surface-container-lowest border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg lg:py-section flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md md:gap-gutter-lg">
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs bg-secondary-container text-on-secondary-container px-gutter-sm py-gutter-xs rounded-sm font-label text-label-md uppercase"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                location_on
              </span>
              <span className="hidden sm:inline">Construcción y Acabados en Huacho</span>
              <span className="sm:hidden">Construcción en Huacho</span>
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Edificación de viviendas, enchapados y obras en Huacho
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              En{' '}
              <strong className="text-on-surface font-semibold">
                {BRAND_CONFIG.name}
              </strong>{' '}
              ejecutamos casas completas, enchapados en porcelanato,
              remodelaciones, ampliaciones y locales comerciales. Trabajamos{' '}
              <strong className="text-on-surface font-semibold">
                a todo costo o solo mano de obra
              </strong>{' '}
              con atención directa en Huacho y alrededores.
            </p>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
              <a
                href={BRAND_CONFIG.whatsappHeroHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary px-gutter-lg py-3 rounded font-body text-label-lg hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-150 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  chat
                </span>
                <span>Cotizar por WhatsApp</span>
              </a>

              <a
                href="#cotizar"
                className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-3 rounded font-body text-label-lg hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap"
              >
                <span>Solicitar presupuesto</span>
              </a>

              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-gutter-sm bg-surface-container-lowest text-primary border border-outline-variant px-gutter-lg py-3 rounded font-body text-label-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap"
              >
                <span>Ver obras reales</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="border border-outline-variant rounded bg-surface-container-low overflow-hidden">
              <button
                type="button"
                onClick={onInspectHero}
                aria-label="Ampliar fotografía de obra interior terminada"
                className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer group"
              >
                <div className="overflow-hidden">
                  <ResilientImage
                    src={HERO_MEDIA.imageUrl}
                    alt={HERO_MEDIA.alt}
                    className="w-full h-64 sm:h-80 lg:h-96 object-cover transition-transform duration-200 group-hover:scale-[1.01]"
                    fallbackLabel={HERO_MEDIA.title}
                  />
                </div>
              </button>
              <figcaption className="px-gutter-md py-gutter-xs md:py-gutter-sm border-t border-outline-variant bg-surface-container-lowest flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-on-surface-variant">
                  {HERO_MEDIA.captionLeft}
                </span>
                <span className="font-body text-body-md text-secondary font-semibold shrink-0">
                  {HERO_MEDIA.captionRight}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-outline-variant">
          {HERO_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="bg-surface border border-outline-variant rounded px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs"
            >
              <dt className="font-label text-label-md text-secondary uppercase">
                {item.label}
              </dt>
              <dd className="font-body text-title-md text-on-surface">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
