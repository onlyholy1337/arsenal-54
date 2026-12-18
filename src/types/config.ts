export type ThemePreset = 'cobalt' | 'racing-green' | 'crimson' | 'bronze';

export type VehicleClassKey = 'sedan' | 'suv' | 'premium';

export type ServiceCategory =
  | 'Все работы'
  | 'Ходовая и ТО'
  | 'Двигатель и диагностика'
  | 'Кузов и стапель'
  | 'Выхлоп и сварка';

export type CaseCategory =
  | 'Все кейсы'
  | 'Ходовая и тормоза'
  | 'Двигатель и ТО'
  | 'Кузов и геометрия'
  | 'Выхлоп и диагностика';

export interface HeroSystem {
  id: string;
  tabLabel: string;
  backdropWord: string;
  headline: string;
  subheadline: string;
  image: string;
  imageAlt: string;
  serviceTag: string;
  hotspotTitle: string;
  hotspotMeta: string;
  hotspotPos: {
    top: string;
    right: string;
  };
}

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  featured?: boolean;
  duration: string;
  warranty: string;
  prices: Record<VehicleClassKey, number>;
  includes: string[];
  serviceTag: string;
}

export interface ServiceCatalogItem {
  id: string;
  code: string;
  category: Exclude<ServiceCategory, 'Все работы'>;
  title: string;
  scope: string;
  duration: string;
  priceFrom: number;
  serviceTag: string;
}

export interface BrandGroup {
  id: string;
  region: string;
  brands: string[];
  note: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  spec: string;
  description: string;
}

export interface CalcServiceOption {
  id: string;
  title: string;
  basePrice: number;
  hours: number;
  serviceTag: string;
}

export interface CaseStudy {
  id: string;
  category: Exclude<CaseCategory, 'Все кейсы'>;
  car: string;
  mileage: string;
  title: string;
  problem: string;
  solution: string;
  partsReplaced: string[];
  duration: string;
  cost: number;
  warranty: string;
  image: string;
  imageAlt: string;
  serviceTag: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
  metric: string;
}

export interface InspectionPreviewItem {
  unit: string;
  finding: string;
  status: 'ok' | 'attention' | 'approved';
  priceLabel: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  car: string;
  service: string;
  rating: number;
  date: string;
  platform: '2ГИС' | 'Flamp' | 'Яндекс Карты';
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  district: string;
  address: string;
  landmark: string;
  parkingNote: string;
  paymentNote?: string;
  liftsCount?: number;
  openTime: string;
  closeTime: string;
  hoursLabel: string;
  phone: string;
  phoneHref: string;
  secondaryPhone?: string;
  secondaryPhoneHref?: string;
  yandexMapsUrl: string;
  twoGisUrl: string;
  yandexMapEmbedUrl: string;
  svgCoords: { x: number; y: number };
}

export interface BookingPrefill {
  services?: string[];
  carModel?: string;
  branchId?: string;
  summaryNote?: string;
}

export interface BookingSubmission {
  services: string[];
  carModel: string;
  vinOrPlate: string;
  branchId: string;
  preferredTime: string;
  name: string;
  phone: string;
  summaryNote?: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    subtitle: string;
    city: string;
    themePreset: ThemePreset;
    foundedYear: string;
  };
  contacts: {
    phone: string;
    phoneHref: string;
    secondaryPhone?: string;
    secondaryPhoneHref?: string;
    vkUrl: string;
    whatsappUrl: string;
    maxUrl?: string;
    telegramUrl?: string;
    telegramLabel?: string;
    email?: string;
    webhookUrl: string;
  };
  heroProofLine: string;
  heroSystems: HeroSystem[];
  vehicleClasses: {
    key: VehicleClassKey;
    label: string;
    shortLabel: string;
    calcMultiplier: number;
  }[];
  packages: ServicePackage[];
  serviceCatalog: ServiceCatalogItem[];
  brandGroups: BrandGroup[];
  equipment: EquipmentItem[];
  calculatorOptions: CalcServiceOption[];
  cases: CaseStudy[];
  processSteps: ProcessStep[];
  inspectionPreview: {
    masterTitle: string;
    timestamp: string;
    car: string;
    total: string;
    items: InspectionPreviewItem[];
  };
  reviewsSummary: {
    twoGisRating: string;
    twoGisReviewCount: number;
    twoGisStarsCount: number;
    twoGisUrl: string;
    badge: string;
    subline: string;
  };
  reviews: ReviewItem[];
  faqs: FaqItem[];
  branches: BranchInfo[];
  bookingServicesList: string[];
  legal: {
    companyName: string;
    inn?: string;
    ogrn?: string;
    legalAddress: string;
    privacyEmail?: string;
  };
}
