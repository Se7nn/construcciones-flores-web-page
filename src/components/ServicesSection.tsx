import { SERVICES, type ServiceValue } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceValue) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="servicios"
      className="py-gutter-xl md:py-section border-b border-outline-variant bg-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md md:pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">
              Nuestras especialidades
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Soluciones constructivas para proyectos residenciales e industriales
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            Supervisión técnica permanente, mano de obra calificada y acabados
            garantizados en Huacho y la provincia de Huaura.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-label text-label-md text-secondary uppercase">
                    {service.subtitle}
                  </p>
                </header>
                <p className="font-body text-body-md text-on-surface-variant">
                  {service.description}
                </p>
              </div>
              <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectService(service.serviceValue)}
                  className="w-full flex items-center justify-between font-body text-label-lg text-secondary hover:text-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded cursor-pointer text-left"
                >
                  <span>{service.ctaLabel}</span>
                  <span
                    className="material-symbols-outlined text-secondary text-title-lg"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
