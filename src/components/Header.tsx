import { useState } from 'react';
import { BRAND_CONFIG } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        <a
          href="#inicio"
          onClick={closeMobileMenu}
          className="flex items-center gap-gutter-sm md:gap-gutter-md min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <div className="bg-brand-navy p-0.5 md:p-1 rounded border border-outline-variant shrink-0">
            <ResilientImage
              src={BRAND_CONFIG.logoUrl}
              alt="Logotipo oficial de Construcciones Flores EIRL"
              className="w-9 h-9 md:w-11 md:h-11 object-cover rounded-sm"
              fallbackLabel="CF"
              fallbackIcon="apartment"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md md:text-title-lg text-on-surface leading-tight truncate">
              <span className="hidden sm:inline">{BRAND_CONFIG.name}</span>
              <span className="sm:hidden">{BRAND_CONFIG.shortName}</span>
            </span>
            <span className="font-label text-label-md text-on-surface-variant uppercase truncate">
              <span className="hidden sm:inline">{BRAND_CONFIG.location}</span>
              <span className="sm:hidden">{BRAND_CONFIG.locationShort}</span>
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          <a
            href="#servicios"
            className="font-body text-label-lg text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Especialidades
          </a>
          <a
            href="#proceso"
            className="font-body text-label-lg text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Proceso
          </a>
          <a
            href="#proyectos"
            className="font-body text-label-lg text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Obras
          </a>
          <a
            href="#faq"
            className="font-body text-label-lg text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Preguntas
          </a>
          <a
            href="#cotizar"
            className="font-body text-label-lg text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Presupuesto
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={BRAND_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm bg-secondary text-on-secondary px-gutter-lg py-2.5 rounded font-body text-label-lg hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              chat
            </span>
            <span>WhatsApp directo</span>
          </a>

          <button
            id="mobile-menu-btn"
            type="button"
            aria-label={
              mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-surface-container-lowest text-on-surface border border-outline-variant rounded hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-md md:px-gutter-lg py-gutter-md"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-gutter-sm">
            <a
              href="#servicios"
              onClick={closeMobileMenu}
              className="font-body text-label-lg text-on-surface py-1.5 hover:text-secondary"
            >
              Especialidades
            </a>
            <a
              href="#proceso"
              onClick={closeMobileMenu}
              className="font-body text-label-lg text-on-surface py-1.5 hover:text-secondary"
            >
              Proceso de trabajo
            </a>
            <a
              href="#proyectos"
              onClick={closeMobileMenu}
              className="font-body text-label-lg text-on-surface py-1.5 hover:text-secondary"
            >
              Obras y alcances
            </a>
            <a
              href="#faq"
              onClick={closeMobileMenu}
              className="font-body text-label-lg text-on-surface py-1.5 hover:text-secondary"
            >
              Preguntas frecuentes
            </a>
            <a
              href="#cotizar"
              onClick={closeMobileMenu}
              className="font-body text-label-lg text-on-surface py-1.5 hover:text-secondary"
            >
              Solicitar presupuesto
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
