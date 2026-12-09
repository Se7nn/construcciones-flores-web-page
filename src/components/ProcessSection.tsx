import { PROCESS_STEPS } from '../data/siteData';

export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="py-gutter-xl md:py-section border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md md:pb-gutter-lg">
          <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-secondary uppercase">
              Metodología de trabajo
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Cómo ejecutamos tu obra paso a paso
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
            Trabajamos con acuerdos claros desde el primer día para que tengas
            control total de tu presupuesto y avance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="h-full bg-surface border border-outline-variant rounded p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <span className="font-label text-headline-md text-secondary tabular-nums">
                {step.number}.
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">
                {step.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
