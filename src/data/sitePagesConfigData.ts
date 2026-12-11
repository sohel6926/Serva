export type SitePageKey =
  | 'home'
  | 'home-services'
  | 'contractors'
  | 'events'
  | 'agriculture'
  | 'moving';

export interface SitePageFeatureToggle {
  key: string;
  label: string;
  description: string;
  enabled: boolean;
}

export interface SitePageConfig {
  key: SitePageKey;
  route: string;
  icon: string;
  navLabel: string;
  enabled: boolean;
  pageTitle: string;
  pageSubtitle: string;
  ctaLabel: string;
  noticeText: string;
  features: SitePageFeatureToggle[];
}

export const DEFAULT_SITE_PAGES_CONFIG: SitePageConfig[] = [
  {
    key: 'home',
    route: '/',
    icon: '🏠',
    navLabel: 'Home',
    enabled: true,
    pageTitle: 'Book Trusted Local Services at Your Doorstep',
    pageSubtitle: 'Home Services, Contractors, Events, Agriculture & Moving in one place.',
    ctaLabel: 'Explore Services',
    noticeText: '',
    features: [
      {
        key: 'showHeroSearch',
        label: 'Search Bar on Home Page',
        description: 'Allow customers to search services right from the top hero section.',
        enabled: true,
      },
      {
        key: 'showCategoryGrid',
        label: 'Service Categories Grid',
        description: 'Display Home Services, Contractors, Events, Agriculture & Moving cards.',
        enabled: true,
      },
      {
        key: 'showOffersStrip',
        label: 'Offers & Deals Banner',
        description: 'Show promotional discounts and seasonal offers banner.',
        enabled: true,
      },
      {
        key: 'showPartnerCta',
        label: 'Join as Partner Card',
        description: 'Show partner registration call-to-action on the sidebar and home page.',
        enabled: true,
      },
    ],
  },
  {
    key: 'home-services',
    route: '/home-services',
    icon: '🔧',
    navLabel: 'Home Services',
    enabled: true,
    pageTitle: 'Choose a Home Service',
    pageSubtitle: 'Cleanly separated by category for easy, smooth navigation',
    ctaLabel: 'Book a Service',
    noticeText: '',
    features: [
      {
        key: 'enableRepairing',
        label: '1. Repairing (Kitchen, Bathroom, Electrical & Vehicle)',
        description: 'Show the Repairing category and all 4 repair service cards.',
        enabled: true,
      },
      {
        key: 'enableCleaning',
        label: '2. Cleaning (Home Cleaning & Vehicle Cleaning)',
        description: 'Show Home Cleaning and Vehicle Cleaning cards.',
        enabled: true,
      },
      {
        key: 'enableWashing',
        label: '3. Washing Services',
        description: 'Show Washing Services card and booking page.',
        enabled: true,
      },
      {
        key: 'enableCooking',
        label: '4. Cooking (Veg & Non-Veg)',
        description: 'Show Cooking card and dish selection flow.',
        enabled: true,
      },
      {
        key: 'enablePainting',
        label: '5. Wall Painting & 3D Printing',
        description: 'Show Painting & 3D Printing card and booking flow.',
        enabled: true,
      },
      {
        key: 'showCleaningItemsChecklist',
        label: 'Required Cleaning Items Checklist',
        description: 'Allow customers to select cleaning supplies/items during Cleaning booking.',
        enabled: true,
      },
      {
        key: 'showDiscountNotice',
        label: '₹20–₹50 Special Offer Notice',
        description: 'Show automatic special offer discount message on estimate cards.',
        enabled: true,
      },
    ],
  },
  {
    key: 'contractors',
    route: '/contractors',
    icon: '👷',
    navLabel: 'Contractors',
    enabled: true,
    pageTitle: 'Contractors & Construction Services',
    pageSubtitle: 'Interior design, custom furniture, skilled construction workers, machinery & home building.',
    ctaLabel: 'Request Quote',
    noticeText: '',
    features: [
      {
        key: 'enableInteriorDesign',
        label: 'Interior Design & Verified Designers',
        description: 'Show Interior Design portfolios and designer consultation booking.',
        enabled: true,
      },
      {
        key: 'enableFurnitureDesign',
        label: 'Furniture Design & Carpentry',
        description: 'Show Chair, Sofa, Bed, Table, Wardrobe & TV Unit booking.',
        enabled: true,
      },
      {
        key: 'enableSkilledWorkers',
        label: 'Skilled Construction Workers',
        description: 'Show Skilled Construction Workers booking (/contractors/workers).',
        enabled: true,
      },
      {
        key: 'enableVehiclesMachinery',
        label: 'Vehicles & Construction Machinery',
        description: 'Show JCB, Tipper, Concrete & Road machinery rentals.',
        enabled: true,
      },
      {
        key: 'enableHomeConstruction',
        label: 'Home Construction (Free Enquiry)',
        description: 'Show free residential/apartment construction enquiry section.',
        enabled: true,
      },
    ],
  },
  {
    key: 'events',
    route: '/events',
    icon: '🎉',
    navLabel: 'Events',
    enabled: true,
    pageTitle: 'Events & Celebration Services',
    pageSubtitle: 'Verified event planners, catering, decoration, photography & DJ setup.',
    ctaLabel: 'Plan Event',
    noticeText: '',
    features: [
      {
        key: 'enableEventPlanners',
        label: 'Verified Event Planners Directory',
        description: 'Show curated event planners and portfolio packages.',
        enabled: true,
      },
      {
        key: 'enableCatering',
        label: 'Catering & Food Service',
        description: 'Allow veg/non-veg catering menu and guest count selection.',
        enabled: true,
      },
      {
        key: 'enableDecoration',
        label: 'Stage, Mandap & Lighting Decor',
        description: 'Allow wedding, birthday & corporate decoration options.',
        enabled: true,
      },
      {
        key: 'enablePhotographyDj',
        label: 'Photography & DJ Sound Setup',
        description: 'Allow photo/video coverage and sound equipment add-ons.',
        enabled: true,
      },
    ],
  },
  {
    key: 'agriculture',
    route: '/agriculture',
    icon: '🌱',
    navLabel: 'Agriculture',
    enabled: true,
    pageTitle: 'Agriculture & Farm Services',
    pageSubtitle: 'Book farm workers, crop operations, and agricultural machinery.',
    ctaLabel: 'Book Farm Service',
    noticeText: '',
    features: [
      {
        key: 'enableBookWorkers',
        label: '1. Book Farm Workers',
        description: 'Allow booking skilled farm labourers by worker count and days.',
        enabled: true,
      },
      {
        key: 'enableBookServices',
        label: '2. Book Crop & Land Services',
        description: 'Allow booking crop-specific operations (harvesting, sowing, spraying).',
        enabled: true,
      },
      {
        key: 'enableRentMachinery',
        label: '3. Rent Agricultural Machinery',
        description: 'Allow renting tractors, harvesters, rotavators & agri drones.',
        enabled: true,
      },
      {
        key: 'showAcreConversionBadge',
        label: 'Acre / Gunta Conversion Helper',
        description: 'Display the "1 Acre = 40 Guntas = 0.405 Hectare" guide badge.',
        enabled: true,
      },
    ],
  },
  {
    key: 'moving',
    route: '/moving',
    icon: '🚚',
    navLabel: 'Moving and Shifting',
    enabled: true,
    pageTitle: 'Moving and Shifting Support',
    pageSubtitle: 'Trained loading, unloading, and safe packing crews for homes and offices.',
    ctaLabel: 'Book Moving Crew',
    noticeText: '',
    features: [
      {
        key: 'enableHomeShifting',
        label: 'Home Shifting Crew',
        description: 'Allow booking packing & loading crews for 1 BHK – 4 BHK homes.',
        enabled: true,
      },
      {
        key: 'enableOfficeRelocation',
        label: 'Office & Shop Shifting Crew',
        description: 'Allow booking commercial & office shifting support.',
        enabled: true,
      },
      {
        key: 'enablePackingSupport',
        label: 'Packing Material & Unpacking Add-on',
        description: 'Allow customers to request carton boxes, bubble wrap & unpacking.',
        enabled: true,
      },
      {
        key: 'showNoVehicleNotice',
        label: 'Crew-Only Notice (No Vehicles)',
        description: 'Show clear notice that SERVA provides skilled crew support without vehicles.',
        enabled: true,
      },
    ],
  },
];

const STORAGE_KEY = 'serva_admin_site_pages_config_v1';
export const SITE_PAGES_EVENT = 'serva:site-pages-updated';

function emitSitePagesUpdate(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SITE_PAGES_EVENT));
  }
}

export function getStoredSitePagesConfig(): SitePageConfig[] {
  if (typeof window === 'undefined') return DEFAULT_SITE_PAGES_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_PAGES_CONFIG;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Merge with defaults in case new keys or features were added
      return DEFAULT_SITE_PAGES_CONFIG.map((def) => {
        const saved = parsed.find((p: SitePageConfig) => p.key === def.key);
        if (!saved) return def;
        return {
          ...def,
          ...saved,
          features: def.features.map((defFeat) => {
            const savedFeat = Array.isArray(saved.features)
              ? saved.features.find((f: SitePageFeatureToggle) => f.key === defFeat.key)
              : null;
            return savedFeat ? { ...defFeat, enabled: Boolean(savedFeat.enabled) } : defFeat;
          }),
        };
      });
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_SITE_PAGES_CONFIG;
}

export function getSitePageConfig(key: SitePageKey): SitePageConfig {
  const all = getStoredSitePagesConfig();
  return all.find((p) => p.key === key) || DEFAULT_SITE_PAGES_CONFIG.find((p) => p.key === key)!;
}

export function isPageFeatureEnabled(pageKey: SitePageKey, featureKey: string): boolean {
  const page = getSitePageConfig(pageKey);
  const feat = page.features.find((f) => f.key === featureKey);
  return feat ? feat.enabled : true;
}

export function saveSitePagesConfig(configs: SitePageConfig[]): SitePageConfig[] {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(configs));
    emitSitePagesUpdate();
  }
  return configs;
}

export function updateSitePageConfig(
  key: SitePageKey,
  updater: (page: SitePageConfig) => SitePageConfig
): SitePageConfig[] {
  const current = getStoredSitePagesConfig();
  const next = current.map((p) => (p.key === key ? updater(p) : p));
  return saveSitePagesConfig(next);
}

export function resetSitePagesConfigToDefault(): SitePageConfig[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
    emitSitePagesUpdate();
  }
  return DEFAULT_SITE_PAGES_CONFIG;
}
