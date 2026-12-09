import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="py-gutter-xl md:py-section border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        <div className="lg:col-span-4 flex flex-col gap-gutter-xs md:gap-gutter-sm">
          <span className="font-label text-label-md text-secondary uppercase">
            Preguntas frecuentes
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Dudas comunes antes de iniciar tu obra
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Respuestas claras sobre modalidades de contrato, pagos por avance y
            zonas de atención.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col border border-outline-variant rounded bg-surface-container-lowest divide-y divide-outline-variant">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-gutter-md md:px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-surface-container-low transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                >
                  <span className="font-headline text-title-md md:text-title-lg text-on-surface">
                    {item.question}
                  </span>
                  <span
                    className="material-symbols-outlined text-primary shrink-0"
                    aria-hidden="true"
                  >
                    {isOpen ? 'remove' : 'add'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="px-gutter-md md:px-gutter-lg pb-gutter-md pt-gutter-xs"
                  >
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
