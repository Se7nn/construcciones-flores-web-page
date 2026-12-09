export type ServiceValue =
  | 'Construcción de vivienda completa'
  | 'Enchapados y revestimientos'
  | 'Remodelación integral'
  | 'Ampliación estructural'
  | 'Construcción industrial y comercial'
  | 'Obras civiles y mantenimiento';

export type ContractModality =
  | 'A todo costo (materiales + mano de obra)'
  | 'Solo mano de obra'
  | 'Por definir en visita técnica';

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  serviceValue: ServiceValue;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  slotCode: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl?: string;
  alt?: string;
  imagePositionClass?: string;
  relatedService: ServiceValue;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  district: string;
  projectType: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_CONFIG = {
  name: 'Construcciones Flores EIRL',
  shortName: 'Construcciones Flores',
  location: 'Huacho · Lima Provincias',
  locationShort: 'Huacho',
  cityFull: 'Huacho, Santa María, Hualmay, Huaura y alrededores',
  whatsappNumber: '+51 947 413 259',
  whatsappHref:
    'https://wa.me/51947413259?text=Estimados%20de%20Construcciones%20Flores%20EIRL%2C%20deseo%20solicitar%20una%20cotizaci%C3%B3n%20para%20un%20proyecto%20de%20construcci%C3%B3n.',
  whatsappHeroHref:
    'https://wa.me/51947413259?text=Estimados%20de%20Construcciones%20Flores%20EIRL%2C%20solicito%20informaci%C3%B3n%20y%20presupuesto%20para%20una%20obra%20en%20Huacho.',
  whatsappReviewHref:
    'https://wa.me/51947413259?text=Hola%20Construcciones%20Flores%20EIRL%2C%20quiero%20compartir%20mi%20testimonio%20sobre%20la%20obra%20que%20realizaron%20para%20m%C3%AD.',
  whatsappDirectBase: 'https://wa.me/51947413259',
  email: 'construcciones.acabados.flores@gmail.com',
  web3formsAccessKey:
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    '361d1714-b650-4901-902e-251dea0dc431',
  facebookHandle: '@constructoracompanyflores',
  facebookHref: 'https://www.facebook.com/constructoracompanyflores/',
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKrfRrfYcA9Rx0_6Nr7_PRbtbCAAdxkutBBnJvn38orEfq9sX3SjZNKpWbnsGjpS8QgNbyUkgXU5NdGWlItLC2VmkDAI0BNJs4t5P2BssqVmnOFgPOBhUIzVd_1BaCl_AecObL92j0xOH1Xjkh9AOs_VGtr3ZB5KAXXv-1iYq8OHQdFMtN3OOWE87O0L-GCCMr1n_Do54NV5Qm6HvGFvu8kFyWCQKP3GEbA_-vENLRdSDeUNk4ia3UB2ce',
};

export const HERO_MEDIA = {
  id: 'hero-interior',
  title: 'Acabados interiores en ladrillo caravista y pisos',
  captionLeft: 'OBRA REAL · LADRILLO CARAVISTA, ARCOS Y PISOS',
  captionRight: 'Huacho, Perú',
  alt: 'Interior residencial terminado por Construcciones Flores con paredes en ladrillo caravista barnizado, arcos enlucidos y piso cerámico tipo madera',
  imageUrl:
    '/assets/aistudio/484041816_122101033658796617_2630069346817374726_n_0d8e442e.jpg',
};

export const HERO_HIGHLIGHTS = [
  {
    label: 'Modalidad flexible',
    value: 'A todo costo o solo mano de obra',
  },
  {
    label: 'Atención directa',
    value: 'Trato y supervisión personal en obra',
  },
  {
    label: 'Cobertura local',
    value: 'Huacho, Santa María, Hualmay y Huaura',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'casas-completas',
    icon: 'home_work',
    title: 'Edificación de viviendas',
    subtitle: 'Construcción integral',
    description:
      'Ejecución completa desde la cimentación y casco estructural hasta instalaciones sanitarias, eléctricas y acabados finales listos para habitar.',
    ctaLabel: 'Cotizar vivienda',
    serviceValue: 'Construcción de vivienda completa',
  },
  {
    id: 'enchapados',
    icon: 'grid_view',
    title: 'Enchapados y revestimientos',
    subtitle: 'Acabados de precisión',
    description:
      'Instalación especializada de porcelanato, cerámica y revestimientos con nivelación precisa y juntas uniformes en pisos, baños, cocinas y fachadas.',
    ctaLabel: 'Cotizar enchapado',
    serviceValue: 'Enchapados y revestimientos',
  },
  {
    id: 'remodelaciones',
    icon: 'construction',
    title: 'Remodelaciones integrales',
    subtitle: 'Renovación de espacios',
    description:
      'Redistribución funcional de ambientes interiores y exteriores, modernización de baños y cocinas y renovación completa de superficies.',
    ctaLabel: 'Cotizar remodelación',
    serviceValue: 'Remodelación integral',
  },
  {
    id: 'ampliaciones',
    icon: 'add_home',
    title: 'Ampliaciones estructurales',
    subtitle: 'Crecimiento de inmuebles',
    description:
      'Construcción de segundos niveles, azoteas, techos aligerados y nuevos ambientes integrados cuidando la estabilidad de tu vivienda.',
    ctaLabel: 'Cotizar ampliación',
    serviceValue: 'Ampliación estructural',
  },
  {
    id: 'industrial',
    icon: 'factory',
    title: 'Obras industriales y comerciales',
    subtitle: 'Almacenes y locales',
    description:
      'Construcción de almacenes, locales comerciales, losas de concreto resistentes y cercos perimétricos adaptados a tu operación.',
    ctaLabel: 'Cotizar obra industrial',
    serviceValue: 'Construcción industrial y comercial',
  },
  {
    id: 'todo-tipo',
    icon: 'engineering',
    title: 'Obras civiles y mantenimiento',
    subtitle: 'Trabajos a medida',
    description:
      'Tarrajeos frotachados, albañilería confinada, muros, techos, veredas y trabajos específicos según el requerimiento de tu proyecto.',
    ctaLabel: 'Consultar requerimiento',
    serviceValue: 'Obras civiles y mantenimiento',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Visita y evaluación en obra',
    description:
      'Coordinamos una visita en Huacho o distritos cercanos para revisar el terreno o inmueble, tomar medidas reales y escuchar tus necesidades.',
  },
  {
    number: '02',
    title: 'Presupuesto claro y modalidad',
    description:
      'Te entregamos un presupuesto detallado por partidas y tiempos estimados, ya sea a todo costo (con materiales) o solo mano de obra.',
  },
  {
    number: '03',
    title: 'Ejecución directa y ordenada',
    description:
      'Iniciamos la obra con avances planificados, supervisión directa en campo y comunicación constante sobre cada etapa constructiva.',
  },
  {
    number: '04',
    title: 'Revisión final y entrega',
    description:
      'Verificamos contigo los acabados, nivelación de enchapados, instalaciones y limpieza de obra antes de dar por concluido el proyecto.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'foto-01',
    slotCode: 'Obra 01',
    title: 'Habilitado de acero y estructura',
    subtitle: 'Casco estructural y fierro',
    description:
      'Preparación de fierro corrugado, estribos y armado estructural en obra previa al vaciado de columnas, vigas y losas.',
    imageUrl:
      '/assets/aistudio/481983047_122098080848796617_4189443108357941327_n_daaef089.jpg',
    alt: 'Varillas de acero corrugado, estribos y andamios preparados en obra para estructura de edificación',
    imagePositionClass: 'object-center',
    relatedService: 'Construcción de vivienda completa',
  },
  {
    id: 'foto-02',
    slotCode: 'Obra 02',
    title: 'Enchapado integral de baño',
    subtitle: 'Cerámico, ducha y sanitarios',
    description:
      'Revestimiento completo de ducha con cerámico geométrico, murete divisorio enchapado, piso antideslizante e instalación de aparatos sanitarios.',
    imageUrl:
      '/assets/aistudio/481897619_122098080722796617_4594187664546870179_n_7f0cd1ca.jpg',
    alt: 'Baño terminado con enchape geométrico en ducha, muro divisorio revestido, piso oscuro e inodoro instalado',
    imagePositionClass: 'object-center',
    relatedService: 'Enchapados y revestimientos',
  },
  {
    id: 'foto-03',
    slotCode: 'Obra 03',
    title: 'Enchapado de fachada y pisos',
    subtitle: 'Porcelanato marmolizado exterior',
    description:
      'Revestimiento completo de fachada frontal con porcelanato marmolizado, enmarcado limpio de ventanas y puerta metálica, columna tarrajeada y piso terminado.',
    imageUrl:
      '/assets/aistudio/482071580_122098080968796617_8746380736973118971_n_26b357e5.jpg',
    alt: 'Fachada exterior revestida en porcelanato marmolizado con ventanas, puerta de reja y piso enchapado',
    imagePositionClass: 'object-center',
    relatedService: 'Enchapados y revestimientos',
  },
  {
    id: 'foto-04',
    slotCode: 'Obra 04',
    title: 'Patios adoquinados y muros',
    subtitle: 'Albañilería y obras exteriores',
    description:
      'Ejecución de patio amplio con piso adoquinado nivelado, módulos de concreto, tarrajeo de muros bajos y cerramiento perimétrico.',
    imageUrl:
      '/assets/aistudio/481701395_122098081130796617_7251389253152667523_n_fc084adb.jpg',
    alt: 'Patio exterior con piso adoquinado de concreto, módulos de albañilería y muros perimétricos tarrajeados',
    imagePositionClass: 'object-center',
    relatedService: 'Obras civiles y mantenimiento',
  },
];

// Agrega aquí testimonios reales verificados (nombre, distrito, obra y cita)
export const TESTIMONIALS: TestimonialItem[] = [];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-modalidad',
    question: '¿Trabajan a todo costo o solo mano de obra?',
    answer:
      'Trabajamos bajo ambas modalidades según tu preferencia. Podemos encargarnos a todo costo (gestionando materiales y mano de obra) o ejecutar únicamente la mano de obra si prefieres adquirir los materiales por tu cuenta.',
  },
  {
    id: 'faq-visita',
    question: '¿Cómo coordinan la evaluación y el presupuesto en Huacho?',
    answer:
      'Escríbenos por WhatsApp al +51 947 413 259 o completa el formulario web. Coordinamos una visita al lugar de la obra para revisar las medidas, el estado del terreno o ambiente y entregarte un presupuesto claro.',
  },
  {
    id: 'faq-pagos',
    question: '¿Cómo se manejan los pagos durante la ejecución?',
    answer:
      'Los pagos se programan por avances o etapas de obra claramente definidas antes de comenzar (por ejemplo: cimentación, levantamiento de muros, techado y acabados), para tu total tranquilidad.',
  },
  {
    id: 'faq-trabajos-pequenos',
    question: '¿Atienden trabajos puntuales como enchapado de un baño o cocina?',
    answer:
      'Sí. Además de construir casas completas o ampliaciones, realizamos trabajos específicos como enchapados de baños, cocinas, pisos, tarrajeos, veredas y remodelaciones parciales.',
  },
  {
    id: 'faq-cobertura',
    question: '¿En qué distritos trabajan además de Huacho centro?',
    answer:
      'Atendemos proyectos en Huacho, Santa María, Hualmay, Huaura, Carquín, Végueta y zonas aledañas de la provincia de Huaura.',
  },
];

export const SERVICE_OPTIONS: ServiceValue[] = [
  'Construcción de vivienda completa',
  'Enchapados y revestimientos',
  'Remodelación integral',
  'Ampliación estructural',
  'Construcción industrial y comercial',
  'Obras civiles y mantenimiento',
];

export const MODALITY_OPTIONS: ContractModality[] = [
  'A todo costo (materiales + mano de obra)',
  'Solo mano de obra',
  'Por definir en visita técnica',
];

export const SERVICE_CONTEXTS: Record<ServiceValue, string> = {
  'Construcción de vivienda completa':
    'Obra desde cero: incluye excavación, cimentación, columnas, losas, muros, instalaciones sanitarias/eléctricas y acabados finales listos para habitar.',
  'Enchapados y revestimientos':
    'Instalación de porcelanato, cerámica rectificada o piedra decorativa en pisos, paredes, baños, cocinas y fachadas con nivelación y fraguado profesional.',
  'Remodelación integral':
    'Renovación de espacios existentes: redistribución de ambientes, demoliciones controladas, cambio de pisos, modernización de baños o cocinas y pintura.',
  'Ampliación estructural':
    'Crecimiento de una edificación actual: construcción de segundos o terceros niveles, techos aligerados, azoteas y habitaciones adicionales.',
  'Construcción industrial y comercial':
    'Obras de mayor envergadura: almacenes, naves, locales comerciales, losas de concreto armado de alta resistencia, rampas y cercos perimétricos.',
  'Obras civiles y mantenimiento':
    'Trabajos puntuales o a medida: tarrajeos, muros de contención, veredas, techos, reparaciones estructurales y acabados específicos.',
};
