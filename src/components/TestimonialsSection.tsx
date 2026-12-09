import { BRAND_CONFIG, TESTIMONIALS } from '../data/siteData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonios"
      className="py-gutter-xl md:py-section border-b border-outline-variant bg-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md md:pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">
              Experiencias en Huacho
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Testimonios de clientes
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            Publicamos únicamente opiniones reales de propietarios y negocios
            que ya ejecutaron su obra con nuestro equipo.
          </p>
        </div>

        {TESTIMONIALS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <p className="font-body text-body-md text-on-surface text-pretty">
                  “{item.quote}”
                </p>
                <footer className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-xs">
                  <span className="font-headline text-title-md text-on-surface">
                    {item.clientName}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    {item.projectType} · {item.district}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <h3 className="font-headline text-headline-sm text-on-surface">
                ¿Ya construiste o remodelaste con Construcciones Flores EIRL?
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Si ya trabajaste con nosotros en Huacho o alrededores, comparte
                tu experiencia por WhatsApp para sumarla a esta sección de
                clientes verificados.
              </p>
            </div>
            <a
              href={BRAND_CONFIG.whatsappReviewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary px-gutter-lg py-3 rounded font-body text-label-lg hover:bg-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                rate_review
              </span>
              <span>Enviar mi testimonio</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
