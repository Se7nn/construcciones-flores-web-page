import { useMemo, useRef, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  PhotoPreviewModal,
  type InspectablePhoto,
} from './components/PhotoPreviewModal';
import { ProcessSection } from './components/ProcessSection';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  GALLERY_ITEMS,
  HERO_MEDIA,
  type ServiceValue,
} from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceValue>(
    'Construcción de vivienda completa',
  );
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const inspectablePhotos: InspectablePhoto[] = useMemo(() => {
    const heroPhoto: InspectablePhoto = {
      id: HERO_MEDIA.id,
      slotCode: 'Obra Destacada',
      title: HERO_MEDIA.title,
      alt: HERO_MEDIA.alt,
      description:
        'Acabados interiores con muros en ladrillo caravista barnizado, arco de medio punto y pisos cerámicos tipo madera.',
      imageUrl: HERO_MEDIA.imageUrl,
      relatedService: 'Remodelación integral',
    };

    const galleryPhotos: InspectablePhoto[] = GALLERY_ITEMS.filter(
      (item): item is typeof item & { imageUrl: string } => Boolean(item.imageUrl),
    ).map((item) => ({
      id: item.id,
      slotCode: item.slotCode,
      title: item.title,
      alt: item.alt || item.title,
      description: item.description,
      imageUrl: item.imageUrl,
      relatedService: item.relatedService,
    }));

    return [heroPhoto, ...galleryPhotos];
  }, []);

  const activePhoto = useMemo(
    () => inspectablePhotos.find((p) => p.id === activePhotoId) ?? null,
    [inspectablePhotos, activePhotoId],
  );

  const handleSelectServiceForQuote = (service: ServiceValue) => {
    setSelectedService(service);
    const target = document.getElementById('cotizar');
    target?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const handlePrevPhoto = () => {
    if (!activePhotoId || inspectablePhotos.length === 0) return;
    const idx = inspectablePhotos.findIndex((p) => p.id === activePhotoId);
    const prevIdx =
      (idx - 1 + inspectablePhotos.length) % inspectablePhotos.length;
    setActivePhotoId(inspectablePhotos[prevIdx].id);
  };

  const handleNextPhoto = () => {
    if (!activePhotoId || inspectablePhotos.length === 0) return;
    const idx = inspectablePhotos.findIndex((p) => p.id === activePhotoId);
    const nextIdx = (idx + 1) % inspectablePhotos.length;
    setActivePhotoId(inspectablePhotos[nextIdx].id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header />

      <main className="flex-1">
        <HeroSection onInspectHero={() => setActivePhotoId(HERO_MEDIA.id)} />

        <ServicesSection onSelectService={handleSelectServiceForQuote} />

        <ProcessSection />

        <GallerySection
          onSelectItem={(item) => setActivePhotoId(item.id)}
          onQuoteService={handleSelectServiceForQuote}
        />

        <TestimonialsSection />

        <FaqSection />

        <QuoteSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />

      <PhotoPreviewModal
        item={activePhoto}
        onClose={() => setActivePhotoId(null)}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
        onQuoteService={handleSelectServiceForQuote}
      />
    </div>
  );
}
