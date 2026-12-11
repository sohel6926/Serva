import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Car,
  ChefHat,
  Cpu,
  HardHat,
  Info,
  Layers,
  MessageSquare,
  Paintbrush,
  Sparkles,
  Sprout,
  Truck,
  Users,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { PortfolioGallery } from '../components/gallery/PortfolioGallery.tsx';
import { getServicePath } from '../components/search/SearchBar.tsx';
import { Link } from '../lib/router.tsx';
import { EnquiryModal } from '../components/common/EnquiryModal.tsx';
import { EventPlannersDirectory } from '../components/events/EventPlannersDirectory.tsx';
import { PorterMovingPage } from './PorterMovingPage.tsx';
import {
  getSitePageConfig,
  SITE_PAGES_EVENT,
  type SitePageConfig,
  type SitePageKey,
} from '../data/sitePagesConfigData.ts';

function useLiveSitePageConfig(pageKey: SitePageKey): SitePageConfig {
  const [config, setConfig] = useState<SitePageConfig>(() => getSitePageConfig(pageKey));
  useEffect(() => {
    const sync = () => setConfig(getSitePageConfig(pageKey));
    window.addEventListener(SITE_PAGES_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SITE_PAGES_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [pageKey]);
  return config;
}

function isFeatureOn(cfg: SitePageConfig, featureKey: string): boolean {
  const found = cfg.features.find((f) => f.key === featureKey);
  return found ? found.enabled : true;
}

function PageNoticeBanner({ notice }: { notice?: string }) {
  if (!notice || !notice.trim()) return null;
  return (
    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-semibold flex items-center gap-2.5">
      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
      <span>{notice}</span>
    </div>
  );
}

interface ServiceRecord {
  id: string;
  category_slug: string;
  slug: string;
  name: string;
  sub_category: string | null;
  description: string;
  base_price_paise: number;
  unit_label: string;
  image_url: string;
  online_payment_only: number;
  is_free_enquiry: number;
}

function useCategoryServices(categorySlug: string) {
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    fetch(`/api/services?category=${encodeURIComponent(categorySlug)}`)
      .then((r) => r.json())
      .then((d) => setServices(d.services ?? []))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, [categorySlug]);
  return { services, loading };
}

function CategoryHero({
  title,
  subtitle,
  image,
  ctaLabel,
  ctaTo,
  enquireLabel = 'Enquire Now',
}: {
  title: string;
  subtitle: string;
  image: string;
  ctaLabel?: string;
  ctaTo?: string;
  enquireLabel?: string;
}) {
  const [showEnquiry, setShowEnquiry] = useState(false);

  return (
    <>
      <section className="serva-card overflow-hidden relative min-h-[220px] flex items-end">
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F5C]/90 via-[#0A1F5C]/55 to-black/20" />
        <div className="relative z-10 p-5 sm:p-8 text-white w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-sm">{title}</h1>
            <p className="text-sm sm:text-base text-blue-100 drop-shadow-sm">{subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {ctaLabel && ctaTo && (
              <Link
                to={ctaTo}
                className="min-h-[42px] px-5 py-2.5 rounded-full bg-white text-[#0B5FD9] font-bold text-sm inline-flex items-center gap-2 hover:bg-blue-50 shadow-md active:scale-95 transition-all"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setShowEnquiry(true)}
              className="min-h-[42px] px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/40 font-bold text-sm inline-flex items-center gap-2 shadow-md active:scale-95 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{enquireLabel}</span>
            </button>
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={showEnquiry}
        onClose={() => setShowEnquiry(false)}
        initialCategory={title}
      />
    </>
  );
}

function ServiceCardMedia({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  FallbackIcon = Wrench,
}: {
  src?: string;
  alt: string;
  aspectClass?: string;
  FallbackIcon?: React.ComponentType<{ className?: string }>;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${aspectClass} w-full bg-gradient-to-br from-[#EAF2FF] to-[#DCE7F9] overflow-hidden relative shrink-0`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-[#0B5FD9] p-3 text-center">
          <FallbackIcon className="w-7 h-7" />
          <span className="text-xs font-semibold text-[#0A1F5C] line-clamp-1">{alt}</span>
        </div>
      )}
    </div>
  );
}

function SeededServicesGrid({
  services,
  loading,
  hidePrice,
}: {
  services: ServiceRecord[];
  loading: boolean;
  hidePrice?: boolean;
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((k) => (
          <div key={k} className="serva-card h-64 animate-pulse bg-[#F5F9FF]" />
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((s) => (
        <Link
          key={s.id}
          to={getServicePath(s.category_slug, s.slug)}
          className="serva-card serva-card-press overflow-hidden flex flex-col hover:border-[#0B5FD9] transition-colors group"
        >
          <ServiceCardMedia src={s.image_url} alt={s.name} />
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs text-[#5B6B8C]">
                {s.sub_category || s.category_slug} · Sample Listing
              </p>
              <h3 className="text-base font-bold text-[#0A1F5C]">{s.name}</h3>
              <p className="text-xs text-[#5B6B8C] leading-relaxed">{s.description}</p>
            </div>
            <div className="pt-3 border-t border-[#EAF2FF] flex items-center justify-between text-xs">
              {hidePrice || s.is_free_enquiry ? (
                <span className="font-semibold text-[#16A34A]">
                  {s.is_free_enquiry ? 'Free Enquiry · No Payment' : 'Request Quote'}
                </span>
              ) : (
                <span className="font-semibold text-[#0B5FD9] font-mono-num">
                  {s.base_price_paise > 0
                    ? `Est. ₹${Math.round(s.base_price_paise / 100).toLocaleString('en-IN')}`
                    : 'Custom Quote'}{' '}
                  · {s.unit_label}
                </span>
              )}
              <span className="font-semibold text-[#0A1F5C] inline-flex items-center gap-1">
                Open <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* 1. HOME SERVICES */
interface HomeSubService {
  label: string;
  tag: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  badge?: string;
  startingPrice?: string;
}

interface HomeCategoryGroup {
  id: string;
  title: string;
  shortName: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconFg: string;
  description: string;
  badge: string;
  items: HomeSubService[];
}

const HOME_SERVICE_GROUPS: HomeCategoryGroup[] = [
  {
    id: 'repairing',
    title: '1. Repairing',
    shortName: '1. Repairing (4)',
    icon: Wrench,
    iconBg: 'bg-blue-50 border border-blue-200',
    iconFg: 'text-[#0B5FD9]',
    badge: '4 Sub-Categories',
    description: 'Kitchen, Bathroom, Electrical & Vehicle repairing services',
    items: [
      {
        label: 'Kitchen Repair',
        tag: 'Mixi, Plumbing, Fridge, Beeruva, Gas Stove, Washing Machine, Water Purifier',
        to: '/home-services/kitchen',
        icon: Wrench,
        image: '/src/assets/images/svc_ac_appliance_1794825492024.jpg',
        badge: '7 Works',
        startingPrice: 'From ₹261',
      },
      {
        label: 'Bathroom Repair',
        tag: 'Plumbing, Pipe Leakage & Flusher Repair',
        to: '/home-services/bathroom',
        icon: Wrench,
        image: '/src/assets/images/svc_plumbing_1794825491603.jpg',
        badge: '3 Works',
        startingPrice: 'From ₹261',
      },
      {
        label: 'Electrical & Electronics Repair',
        tag: 'Bulb/Switch Board, Fan, MCB, Fuse, Phone, Laptop, PC, Cooler, TV, Microwave, AC',
        to: '/home-services/electrical',
        icon: Zap,
        image: '/src/assets/images/svc_electrician_1794825491346.jpg',
        badge: '12 Works',
        startingPrice: 'From ₹207',
      },
      {
        label: 'Vehicle Repair',
        tag: 'Bike, Lorry, Auto, Cycle & Car Repair',
        to: '/home-services/vehicle-repair',
        icon: Car,
        image: '/src/assets/images/svc_vehicle_repair_1794825492574.jpg',
        badge: '5 Vehicles',
        startingPrice: 'From ₹229',
      },
    ],
  },
  {
    id: 'cleaning',
    title: '2. Cleaning',
    shortName: '2. Cleaning (2)',
    icon: Sparkles,
    iconBg: 'bg-cyan-50 border border-cyan-200',
    iconFg: 'text-cyan-700',
    badge: '2 Sub-Categories',
    description: 'Home Cleaning (Door, Fan, Floor, Tank, Bathroom) & Vehicle Cleaning',
    items: [
      {
        label: 'Home Cleaning',
        tag: 'Door, Fan, Fridge, Floor, Window, Garden, Terrace, Water Tank & Bathroom',
        to: '/home-services/cleaning',
        icon: Sparkles,
        image: '/src/assets/images/svc_home_cleaning_1794825493004.jpg',
        badge: '9 Works',
        startingPrice: 'From ₹186',
      },
      {
        label: 'Vehicle Cleaning',
        tag: 'Car, Bike, Scooty & Other Vehicles',
        to: '/home-services/vehicle-cleaning',
        icon: Car,
        image: '/src/assets/images/svc_washing_1794825492995.jpg',
        badge: '4 Vehicles',
        startingPrice: 'From ₹261',
      },
    ],
  },
  {
    id: 'washing',
    title: '3. Washing',
    shortName: '3. Washing (1)',
    icon: Cpu,
    iconBg: 'bg-sky-50 border border-sky-200',
    iconFg: 'text-sky-700',
    badge: '5 Works',
    description: 'Dish wash, Shoe wash (by pair), Bed sheet wash, Cloth wash & more',
    items: [
      {
        label: 'Washing Services',
        tag: 'Dish, Shoe (Pairs), Bed Sheet, Cloth & More',
        to: '/home-services/washing',
        icon: Cpu,
        image: '/src/assets/images/svc_washing_1794825492995.jpg',
        badge: '5 Works',
        startingPrice: 'From ₹229',
      },
    ],
  },
  {
    id: 'cooking',
    title: '4. Cooking',
    shortName: '4. Cooking (1)',
    icon: ChefHat,
    iconBg: 'bg-amber-50 border border-amber-200',
    iconFg: 'text-amber-700',
    badge: 'Online Payment Only',
    description: 'Veg & Non-Veg home chefs — chef buys fresh cooking items (No Cash on Delivery)',
    items: [
      {
        label: 'Cooking (Veg & Non-Veg)',
        tag: 'Veg & Non-Veg Dishes · Fresh Items by Chef',
        to: '/home-services/cooking',
        icon: ChefHat,
        image: '/src/assets/images/svc_cooking_1794825494618.jpg',
        badge: 'Online Only',
        startingPrice: 'From ₹30/plate',
      },
    ],
  },
  {
    id: 'painting',
    title: '5. Painting',
    shortName: '5. Painting (1)',
    icon: Paintbrush,
    iconBg: 'bg-purple-50 border border-purple-200',
    iconFg: 'text-purple-700',
    badge: 'Online Payment Only',
    description: 'Wall Painting & 3D Printing works — browse real worker photos & videos',
    items: [
      {
        label: 'Wall Painting & 3D Printing',
        tag: 'Past Worker Photos & Videos · No COD',
        to: '/home-services/painting',
        icon: Paintbrush,
        image: '/src/assets/images/svc_wall_painting_1794825494920.jpg',
        badge: 'Online Only',
        startingPrice: 'View Works',
      },
    ],
  },
];

export function HomeServicesLandingPage() {
  const { services, loading } = useCategoryServices('home-services');
  const [activeTab, setActiveTab] = useState<string>('all');
  const pageCfg = useLiveSitePageConfig('home-services');

  const groupFeatureMap: Record<string, string> = {
    repairing: 'enableRepairing',
    cleaning: 'enableCleaning',
    washing: 'enableWashing',
    cooking: 'enableCooking',
    painting: 'enablePainting',
  };

  const enabledGroups = HOME_SERVICE_GROUPS.filter((g) =>
    isFeatureOn(pageCfg, groupFeatureMap[g.id] || '')
  );

  const totalServices = enabledGroups.reduce((acc, g) => acc + g.items.length, 0);
  const activeGroup = enabledGroups.find((g) => g.id === activeTab);

  return (
    <div className="space-y-8 pb-16">
      <PageNoticeBanner notice={pageCfg.noticeText} />
      <CategoryHero
        title={pageCfg.navLabel || 'Home Services'}
        subtitle="All essential home services at your doorstep"
        image="/src/assets/images/hero_home_services_1794821794674.jpg"
        ctaLabel={pageCfg.ctaLabel || 'Book a Service'}
        ctaTo="/home-services/repairing"
      />

      {/* ── Choose a Home Service (Categorized) ── */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#0B5FD9] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                Categorized Directory
              </span>
              <span className="text-xs text-[#5B6B8C] font-semibold">
                {totalServices} Verified Services
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0A1F5C] mt-1.5 tracking-tight">
              {pageCfg.pageTitle || 'Choose a Home Service'}
            </h2>
            <p className="text-xs sm:text-sm text-[#5B6B8C] mt-0.5 font-medium">
              {pageCfg.pageSubtitle || 'Cleanly separated by category for easy, smooth navigation'}
            </p>
          </div>

          {activeTab !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className="self-start sm:self-auto text-xs font-bold text-[#0B5FD9] bg-blue-50 hover:bg-blue-100 px-3.5 py-1.5 rounded-xl border border-blue-200 transition-colors cursor-pointer"
            >
              ← View All Categories
            </button>
          )}
        </div>

        {/* ── Category Filter Pills Bar ── */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar -mx-1 px-1">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#0B5FD9] text-white shadow-sm ring-2 ring-[#0B5FD9]/20'
                : 'bg-white text-[#5B6B8C] border border-[#EAF2FF] hover:border-[#BED5FA] hover:text-[#0A1F5C] hover:bg-[#F8FAFD]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>All Categories</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                activeTab === 'all' ? 'bg-white/20 text-white' : 'bg-[#EAF2FF] text-[#0B5FD9]'
              }`}
            >
              {totalServices}
            </span>
          </button>

          {enabledGroups.map((group) => {
            const isActive = activeTab === group.id;
            const Icon = group.icon;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveTab(group.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0B5FD9] text-white shadow-sm ring-2 ring-[#0B5FD9]/20'
                    : 'bg-white text-[#5B6B8C] border border-[#EAF2FF] hover:border-[#BED5FA] hover:text-[#0A1F5C] hover:bg-[#F8FAFD]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{group.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* ── Categorized Content ── */}
        {activeTab === 'all' ? (
          <div className="space-y-7">
            {enabledGroups.map((group) => (
              <div key={group.id} className="space-y-3.5">
                {/* Clean Category Group Header */}
                <div className="flex items-center justify-between pb-2 border-b border-[#EAF2FF]">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${group.iconBg} ${group.iconFg}`}
                    >
                      <group.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm sm:text-base font-extrabold text-[#0A1F5C] leading-snug">
                          {group.title}
                        </h3>
                        <span className="text-[10px] font-bold text-[#0B5FD9] bg-[#EAF2FF] px-2 py-0.5 rounded-full border border-blue-100 hidden sm:inline-block">
                          {group.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#5B6B8C] font-medium leading-tight">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab(group.id)}
                    className="text-xs font-bold text-[#0B5FD9] hover:underline flex items-center gap-1 cursor-pointer shrink-0 pl-2"
                  >
                    <span>Filter ({group.items.length})</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  {group.items.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      className="serva-card serva-card-press overflow-hidden flex flex-col hover:border-[#0B5FD9] transition-all group bg-white shadow-2xs hover:shadow-md"
                    >
                      <div className="relative">
                        <ServiceCardMedia
                          src={item.image}
                          alt={item.label}
                          aspectClass="aspect-[16/10]"
                          FallbackIcon={item.icon}
                        />
                        {item.badge && (
                          <span className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm text-[#0A1F5C] text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-xs border border-slate-200/60">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-3 sm:p-3.5 flex flex-col justify-between flex-1 gap-1">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-[#EAF2FF] text-[#0B5FD9] flex items-center justify-center shrink-0 group-hover:bg-[#0B5FD9] group-hover:text-white transition-colors">
                            <item.icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-sm font-extrabold text-[#0A1F5C] leading-tight truncate group-hover:text-[#0B5FD9] transition-colors">
                            {item.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5B6B8C] font-medium leading-tight truncate pl-0.5">
                          {item.tag}
                        </p>
                        <div className="mt-1.5 pt-1.5 border-t border-[#F1F6FF] flex items-center justify-between text-[11px]">
                          <span className="font-bold text-[#0B5FD9] font-mono-num">
                            {item.startingPrice}
                          </span>
                          <span className="text-[#0B5FD9] font-bold group-hover:translate-x-0.5 transition-transform flex items-center">
                            Book <ArrowRight className="w-2.5 h-2.5 ml-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Single Selected Category View */
          activeGroup && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-xs ${activeGroup.iconBg} ${activeGroup.iconFg}`}
                  >
                    <activeGroup.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#0A1F5C]">{activeGroup.title}</h3>
                    <p className="text-xs text-[#5B6B8C] font-medium">{activeGroup.description}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0B5FD9] bg-blue-50 px-3 py-1 rounded-full border border-blue-200 shrink-0">
                  {activeGroup.items.length} {activeGroup.items.length === 1 ? 'Service' : 'Services'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {activeGroup.items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="serva-card serva-card-press overflow-hidden flex flex-col hover:border-[#0B5FD9] transition-all group bg-white shadow-2xs hover:shadow-md"
                  >
                    <div className="relative">
                      <ServiceCardMedia
                        src={item.image}
                        alt={item.label}
                        aspectClass="aspect-[16/10]"
                        FallbackIcon={item.icon}
                      />
                      {item.badge && (
                        <span className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm text-[#0A1F5C] text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-xs border border-slate-200/60">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-3 sm:p-3.5 flex flex-col justify-between flex-1 gap-1">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-[#EAF2FF] text-[#0B5FD9] flex items-center justify-center shrink-0 group-hover:bg-[#0B5FD9] group-hover:text-white transition-colors">
                          <item.icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-extrabold text-[#0A1F5C] leading-tight truncate group-hover:text-[#0B5FD9] transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#5B6B8C] font-medium leading-tight truncate pl-0.5">
                        {item.tag}
                      </p>
                      <div className="mt-1.5 pt-1.5 border-t border-[#F1F6FF] flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#0B5FD9] font-mono-num">
                          {item.startingPrice}
                        </span>
                        <span className="text-[#0B5FD9] font-bold group-hover:translate-x-0.5 transition-transform flex items-center">
                          Book <ArrowRight className="w-2.5 h-2.5 ml-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0A1F5C]">Available Services ({services.length})</h2>
        <SeededServicesGrid services={services} loading={loading} />
      </section>

      <PortfolioGallery
        category="home-services"
        subCategory="painting"
        heading="Wall Painting & 3D Art Portfolio"
        subtitle="Browse completed painting and 3D wall art work by verified partners"
      />

      {/* Sticky Book a Service CTA */}
      <div className="fixed bottom-16 md:bottom-6 right-4 sm:right-8 z-30">
        <Link to="/home-services/repairing" className="serva-pill-btn shadow-xl">
          <span>Book a Service</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

/* 2. CONTRACTORS */
export function ContractorsLandingPage() {
  const { services, loading } = useCategoryServices('contractors');
  const pageCfg = useLiveSitePageConfig('contractors');

  const allSections = [
    {
      featureKey: 'enableInteriorDesign',
      title: 'Interior Design',
      desc: 'Photos and videos of residential and commercial interiors uploaded by designers.',
      to: '/contractors/interior-design',
      image: '/src/assets/images/svc_interior_design_1794825494857.jpg',
    },
    {
      featureKey: 'enableFurnitureDesign',
      title: 'Furniture Design',
      desc: 'Chairs, Sofas, Beds, Tables, Wardrobes, and TV Units with custom build quotes.',
      to: '/contractors/furniture',
      image: '/src/assets/images/svc_furniture_design_1794825495056.jpg',
    },
    {
      featureKey: 'enableSkilledWorkers',
      title: 'Workers',
      desc: 'Book painters, masons, general labour, electricians, and carpenters by count & days.',
      to: '/contractors/workers',
      image: '/src/assets/images/svc_site_workers_1794825495047.jpg',
    },
    {
      featureKey: 'enableVehiclesMachinery',
      title: 'Vehicles & Machinery',
      desc: 'Earth-moving, material transport, concrete, and road construction vehicles.',
      to: '/contractors/vehicles',
      image: '/src/assets/images/svc_jcb_machinery_1794825496052.jpg',
    },
    {
      featureKey: 'enableHomeConstruction',
      title: 'Home Construction (Free Promotion)',
      desc: 'Explore past residential & apartment builds and send a free project enquiry.',
      to: '/contractors/home-construction',
      image: '/src/assets/images/svc_home_construction_1794825495507.jpg',
    },
  ];

  const sections = allSections.filter((s) => isFeatureOn(pageCfg, s.featureKey));

  return (
    <div className="space-y-8">
      <PageNoticeBanner notice={pageCfg.noticeText} />
      <CategoryHero
        title={pageCfg.pageTitle || 'Contractors'}
        subtitle={
          pageCfg.pageSubtitle ||
          'Interior design, furniture, skilled site workers, heavy machinery & free home construction enquiries.'
        }
        image="/src/assets/images/hero_contractors_1794821794462.jpg"
        ctaLabel={pageCfg.ctaLabel || 'Explore Interiors'}
        ctaTo="/contractors/interior-design"
      />

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((sec) => (
          <Link
            key={sec.to}
            to={sec.to}
            className="serva-card serva-card-press overflow-hidden flex flex-col justify-between hover:border-[#0B5FD9] group"
          >
            <ServiceCardMedia src={sec.image} alt={sec.title} FallbackIcon={HardHat} />
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <h2 className="text-base font-bold text-[#0A1F5C]">{sec.title}</h2>
                <p className="text-xs text-[#5B6B8C] leading-relaxed">{sec.desc}</p>
              </div>
              <span className="text-xs font-semibold text-[#0B5FD9] inline-flex items-center gap-1">
                Open Section <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0A1F5C]">Contractors Directory ({services.length})</h2>
        <SeededServicesGrid services={services} loading={loading} />
      </section>

      <PortfolioGallery
        category="contractors"
        heading="Interior, Furniture & Construction Gallery"
        subtitle="Inspect designer and contractor photos & project walkthrough videos"
      />
    </div>
  );
}

/* 3. EVENTS */
const EVENT_TYPES = [
  'Marriage / Wedding',
  'Birthday Parties',
  'Haldi',
  'Engagement',
  'Anniversary',
  'Wedding Reception',
  'Pooja & Religious Functions',
  'Baby Shower / Seemantham',
  'Naming Ceremony',
  'Housewarming',
  'Farewell',
  'Graduation',
  'Retirement',
  'Corporate Events',
  'Family Gatherings',
  'Cultural Programmes',
];

const OTHER_EVENT_SERVICES = [
  'Anchors & Emcees',
  'Invitation Cards',
  'Event Planning',
  'Stage & Tent',
  'Generator',
  'Security',
  'Registration',
  'Valet Parking',
  'Return Gifts',
  'LED Screens & Live Streaming',
  'Fireworks (subject to permissions)',
  'Photo Booths',
  'Makeup Artists',
  'Mehndi Artists',
  'Content Creators',
  'Guest Accommodation',
];

export function EventsLandingPage() {
  const { services, loading } = useCategoryServices('events');
  const [selectedEventType, setSelectedEventType] = useState(EVENT_TYPES[0]);
  const pageCfg = useLiveSitePageConfig('events');

  return (
    <div className="space-y-8">
      <PageNoticeBanner notice={pageCfg.noticeText} />
      <CategoryHero
        title={pageCfg.pageTitle || 'Events'}
        subtitle={
          pageCfg.pageSubtitle ||
          'Book one individual specialist or combine multiple launch services into one event quotation.'
        }
        image="/src/assets/images/hero_events_1794821796128.jpg"
        ctaLabel={pageCfg.ctaLabel || 'Multi-Service Event Planner'}
        ctaTo="/events/plan"
      />

      {/* Event Type Picker */}
      <section className="serva-card p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-lg font-bold text-[#0A1F5C]">1. Select Your Event Type</h2>
          <span className="text-xs font-semibold text-[#0B5FD9]">Selected: {selectedEventType}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {EVENT_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedEventType(type)}
              className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold border cursor-pointer ${
                selectedEventType === type
                  ? 'bg-[#0B5FD9] text-white border-[#0B5FD9]'
                  : 'bg-white text-[#0A1F5C] border-[#DCE7F9] hover:bg-[#F5F9FF]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Verified Nearby Event Planners, Portfolios & Pre-Decided Event Packages */}
      {isFeatureOn(pageCfg, 'enableEventPlanners') && (
        <EventPlannersDirectory selectedEventType={selectedEventType} />
      )}

      {/* Six Launch Services (DJ is standalone with no subcategories) */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-[#0A1F5C]">2. Six Launch Event Services</h2>
          <Link to="/events/plan" className="text-sm font-semibold text-[#0B5FD9] hover:underline">
            Combine multiple services in one quote →
          </Link>
        </div>
        <SeededServicesGrid services={services} loading={loading} />
      </section>

      {/* Secondary More Event Services */}
      <section className="serva-card p-5 sm:p-6 space-y-3">
        <h2 className="text-base font-bold text-[#0A1F5C]">More Event Services (Add-ons)</h2>
        <p className="text-xs text-[#5B6B8C]">
          Available as add-ons alongside our six main launch services:
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#0A1F5C]">
          {OTHER_EVENT_SERVICES.map((item, i) => (
            <span key={item}>
              {i > 0 && <span className="text-[#DCE7F9] mr-4">·</span>}
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Advance Payment Notice */}
      <div className="serva-card p-5 bg-[#EAF2FF]/60 flex items-start gap-3">
        <Calendar className="w-5 h-5 text-[#0B5FD9] shrink-0 mt-0.5" />
        <div className="text-xs text-[#0A1F5C] space-y-1">
          <p className="font-bold">Advance Payment Policy</p>
          <p className="text-[#5B6B8C]">
            No advance payment = No confirmed booking. Default schedule: 30% advance at booking,
            40% before the event milestone, and 30% after completion.
          </p>
        </div>
      </div>

      <PortfolioGallery
        category="events"
        heading="Event Decoration & Live DJ Reels"
        subtitle="Watch live DJ performance reels and mandap setup showcases"
      />
    </div>
  );
}

/* 4. AGRICULTURE */
export function AgricultureLandingPage() {
  const { services, loading } = useCategoryServices('agriculture');
  const pageCfg = useLiveSitePageConfig('agriculture');

  const allEntryPaths = [
    {
      featureKey: 'enableBookWorkers',
      num: '01',
      title: 'Book Agricultural Workers',
      desc: 'Hire individual farm workers or teams of 5, 10, 20, or custom counts.',
      to: '/agriculture/workers',
      icon: Users,
      image: '/src/assets/images/svc_agri_workers_1794825499110.jpg',
    },
    {
      featureKey: 'enableBookServices',
      num: '02',
      title: 'Book Agricultural Services',
      desc: 'Land preparation, harvesting, drone spraying, weeding, irrigation, dairy & sorting.',
      to: '/agriculture/services',
      icon: Sprout,
      image: '/src/assets/images/svc_agri_drone_irrigation_1794825499973.jpg',
    },
    {
      featureKey: 'enableRentMachinery',
      num: '03',
      title: 'Rent Agricultural Machinery',
      desc: 'Tractors, land levellers, combine harvesters, agricultural drones & sprayers.',
      to: '/agriculture/machinery',
      icon: TractorIcon,
      image: '/src/assets/images/svc_agri_tractor_harvest_1794825499106.jpg',
    },
  ];

  const entryPaths = allEntryPaths.filter((p) => isFeatureOn(pageCfg, p.featureKey));

  return (
    <div className="space-y-8">
      <PageNoticeBanner notice={pageCfg.noticeText} />
      <CategoryHero
        title={pageCfg.pageTitle || 'Agriculture'}
        subtitle={
          pageCfg.pageSubtitle ||
          'Connect with verified agricultural worker teams, farm service specialists, and machinery owners.'
        }
        image="/src/assets/images/hero_agriculture_1794821795928.jpg"
        ctaLabel={pageCfg.ctaLabel || 'Book Farm Services'}
        ctaTo="/agriculture/services"
      />

      {/* Three Main Entry Options */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0A1F5C]">Three Ways to Book</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {entryPaths.map((path) => (
            <Link
              key={path.to}
              to={path.to}
              className="serva-card serva-card-press overflow-hidden flex flex-col justify-between hover:border-[#16A34A] group"
            >
              <ServiceCardMedia src={path.image} alt={path.title} FallbackIcon={path.icon} />
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-[#16A34A]">{path.num}</span>
                  <h3 className="text-lg font-bold text-[#0A1F5C]">{path.title}</h3>
                  <p className="text-xs text-[#5B6B8C] leading-relaxed">{path.desc}</p>
                </div>
                <span className="text-sm font-semibold text-[#16A34A] inline-flex items-center gap-1">
                  Continue <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#0A1F5C]">
          Agriculture Services & Machinery ({services.length})
        </h2>
        <SeededServicesGrid services={services} loading={loading} />
      </section>
    </div>
  );
}

function TractorIcon({ className }: { className?: string }) {
  return <Sprout className={className} />;
}

/* 5. MOVING AND SHIFTING - Porter Logistics & Packers Format */
export function MovingLandingPage() {
  const pageCfg = useLiveSitePageConfig('moving');
  return (
    <div className="space-y-4">
      <PageNoticeBanner notice={pageCfg.noticeText} />
      <PorterMovingPage />
    </div>
  );
}

/* Sub-route Detail Page for Phase 2 (every tile opens a real page with portfolio / details) */
export function SubServiceDetailPage({
  categoryTitle,
  categoryPath,
  subTitle,
  description,
  portfolioCategory,
  portfolioSubCategory,
  notice,
  bookTo,
}: {
  categoryTitle: string;
  categoryPath: string;
  subTitle: string;
  description: string;
  portfolioCategory?: string;
  portfolioSubCategory?: string;
  notice?: string;
  bookTo?: string;
}) {
  return (
    <div className="space-y-6">
      <div className="serva-card p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs text-[#5B6B8C]">
          <Link to={categoryPath} className="text-[#0B5FD9] font-semibold hover:underline">
            {categoryTitle}
          </Link>
          <span>/</span>
          <span>{subTitle}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1F5C]">{subTitle}</h1>
        <p className="text-sm sm:text-base text-[#5B6B8C] max-w-2xl">{description}</p>
        {notice && (
          <div className="p-4 rounded-xl bg-[#EAF2FF] border border-[#C7DCFF] flex items-start gap-2.5 text-xs text-[#0A1F5C]">
            <Info className="w-4 h-4 text-[#0B5FD9] shrink-0 mt-0.5" />
            <span>{notice}</span>
          </div>
        )}
        <div className="pt-2 flex flex-wrap gap-3">
          {bookTo && (
            <Link to={bookTo} className="serva-pill-btn">
              <span>Book Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
          <Link to={categoryPath} className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#DCE7F9] text-sm font-semibold text-[#0A1F5C] hover:bg-[#F5F9FF] inline-flex items-center gap-2">
            Back to {categoryTitle}
          </Link>
        </div>
      </div>

      {portfolioCategory && (
        <PortfolioGallery
          category={portfolioCategory}
          subCategory={portfolioSubCategory}
          heading={`${subTitle} — Verified Portfolio`}
        />
      )}
    </div>
  );
}
