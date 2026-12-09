import { BRAND_CONFIG } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  return (
    <footer className="bg-brand-navy text-on-primary py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md md:gap-gutter-lg">
        <div className="flex items-center gap-gutter-sm md:gap-gutter-md">
          <ResilientImage
            src={BRAND_CONFIG.logoUrl}
            alt={BRAND_CONFIG.name}
            className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-sm border border-primary-container shrink-0"
            fallbackLabel="CF"
            fallbackIcon="apartment"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md md:text-title-lg text-on-primary">
              {BRAND_CONFIG.name}
            </span>
            <span className="font-body text-body-md text-on-primary-container">
              Edificación residencial, enchapados, remodelaciones y obras
              industriales en Huacho y Lima Provincias.
            </span>
          </div>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-gutter-xs sm:gap-gutter-lg border-t md:border-t-0 border-primary-container pt-gutter-md md:pt-0">
          <a
            href={BRAND_CONFIG.whatsappDirectBase}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-label-lg text-on-primary hover:text-secondary-container transition-colors duration-150 tabular-nums"
          >
            WhatsApp: {BRAND_CONFIG.whatsappNumber}
          </a>
          <a
            href={`mailto:${BRAND_CONFIG.email}`}
            className="font-body text-label-lg text-on-primary-container hover:text-secondary-container transition-colors duration-150"
          >
            {BRAND_CONFIG.email}
          </a>
          <a
            href={BRAND_CONFIG.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-label-lg text-on-primary-container hover:text-secondary-container transition-colors duration-150"
          >
            Facebook: {BRAND_CONFIG.facebookHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
