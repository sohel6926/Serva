import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Car,
  Check,
  ChefHat,
  Cpu,
  CreditCard,
  Image as ImageIcon,
  Info,
  Paintbrush,
  Sparkles,
  Utensils,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { PortfolioGallery } from '../components/gallery/PortfolioGallery.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { Link, useRouter } from '../lib/router.tsx';

export type RepairDomain = 'Electrical' | 'Plumbing' | 'Bathroom' | 'Kitchen' | 'Appliance' | 'Vehicle' | 'AC';

export interface ServiceMeta {
  domain: RepairDomain;
  slug: string;
  label: string;
  telugu: string;
  tagline: string;
  title: string;
  description: string;
  icon: React.ElementType;
  defaultOptionId: string;
}

export const SERVICE_METAS: Record<string, ServiceMeta> = {
  Vehicle: {
    domain: 'Vehicle',
    slug: 'vehicle-repair',
    label: 'Vehicle Repair',
    telugu: 'వెహికల్ రిపేర్ & మెకానిక్',
    tagline: 'VEHICLE REPAIR & DOORSTEP MECHANIC',
    title: 'Vehicle Repair & Doorstep Mechanic',
    description: 'Select one or more two-wheeler or car repair & servicing tasks below. Doorstep mechanic will arrive with tools.',
    icon: Car,
    defaultOptionId: 'rep-v-bike',
  },
  Electrical: {
    domain: 'Electrical',
    slug: 'electrician',
    label: 'Electrical',
    telugu: 'ఎలక్ట్రికల్ & ఎలక్ట్రీషియన్',
    tagline: 'ELECTRICAL SERVICES',
    title: 'Electrical Services & Electrician',
    description: 'Select one or more electrical wiring, fixture or switchboard tasks below. Verified electrician deployed.',
    icon: Zap,
    defaultOptionId: 'rep-e-bulb',
  },
  Plumbing: {
    domain: 'Plumbing',
    slug: 'plumbing',
    label: 'Plumbing',
    telugu: 'ప్లంబింగ్ & పైప్ రిపేర్',
    tagline: 'PLUMBING SERVICES',
    title: 'Plumbing Services & Plumber',
    description: 'Select one or more tap, pipe leakage, drain blockage or fitting tasks below. Professional plumber deployed.',
    icon: Wrench,
    defaultOptionId: 'rep-p-tap',
  },
  Bathroom: {
    domain: 'Plumbing',
    slug: 'plumbing',
    label: 'Plumbing',
    telugu: 'ప్లంబింగ్ & పైప్ రిపేర్',
    tagline: 'PLUMBING SERVICES',
    title: 'Plumbing Services & Plumber',
    description: 'Select one or more tap, pipe leakage, drain blockage or fitting tasks below. Professional plumber deployed.',
    icon: Wrench,
    defaultOptionId: 'rep-p-tap',
  },
  AC: {
    domain: 'AC',
    slug: 'ac-service',
    label: 'AC Service',
    telugu: 'ఏసీ సర్వీసింగ్ & రిపేర్',
    tagline: 'AIR CONDITIONER SERVICES',
    title: 'AC Service & Repair',
    description: 'Select one or more AC jet wash, gas refill or cooling diagnostic tasks below. Certified technician deployed.',
    icon: Wind,
    defaultOptionId: 'rep-ac-jet',
  },
  Appliance: {
    domain: 'Appliance',
    slug: 'ac-service',
    label: 'Appliance Repair',
    telugu: 'గృహోపకరణాల రిపేర్',
    tagline: 'APPLIANCE REPAIR SERVICES',
    title: 'Appliance Repair Services',
    description: 'Select one or more washing machine, refrigerator, RO or microwave repair tasks below.',
    icon: Cpu,
    defaultOptionId: 'rep-k-ro',
  },
  Kitchen: {
    domain: 'Appliance',
    slug: 'ac-service',
    label: 'Appliance Repair',
    telugu: 'గృహోపకరణాల రిపేర్',
    tagline: 'APPLIANCE REPAIR SERVICES',
    title: 'Appliance Repair Services',
    description: 'Select one or more washing machine, refrigerator, RO or microwave repair tasks below.',
    icon: Cpu,
    defaultOptionId: 'rep-k-ro',
  },
};

interface RepairOption {
  id: string;
  domain: string;
  name: string;
  subLabel: string;
  estimatedServicePricePaise: number;
}

interface CleaningOption {
  id: string;
  tab: 'Home Cleaning' | 'Vehicle Cleaning' | 'Washing';
  name: string;
  unitLabel: string;
  hasWorkerStepper: boolean;
  estimatedUnitServicePricePaise: number;
}

interface CleaningSupply {
  id: string;
  name: string;
  hint: string;
}

interface CookingDish {
  id: string;
  name: string;
  diet: 'VEG' | 'NON_VEG';
  category: string;
  perPlatePaise: number;
  imageUrl: string;
  ingredients: string[];
  tools: string[];
}

interface CatalogData {
  repairOptions: RepairOption[];
  cleaningOptions: CleaningOption[];
  requiredCleaningItems: CleaningSupply[];
  cookingDishes: CookingDish[];
}

function useHomeCatalog() {
  const [data, setData] = useState<CatalogData | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/api/home-services/catalog')
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);
  return { data, loading };
}

function ScheduleAddressFields({
  date,
  setDate,
  time,
  setTime,
  line1,
  setLine1,
  area,
  setArea,
  pincode,
  setPincode,
}: {
  date: string;
  setDate: (v: string) => void;
  time: string;
  setTime: (v: string) => void;
  line1: string;
  setLine1: (v: string) => void;
  area: string;
  setArea: (v: string) => void;
  pincode: string;
  setPincode: (v: string) => void;
}) {
  return (
    <div className="space-y-3 pt-2 border-t border-[#EAF2FF]">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="hs-date" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
            Preferred Date
          </label>
          <input
            id="hs-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white"
          />
        </div>
        <div>
          <label htmlFor="hs-time" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
            Time Slot (12-hour)
          </label>
          <select
            id="hs-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white"
          >
            {['08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="hs-address" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
          Service Address
        </label>
        <input
          id="hs-address"
          type="text"
          value={line1}
          onChange={(e) => setLine1(e.target.value)}
          placeholder="House / Flat / Street"
          className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          aria-label="Area or Locality"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="Area"
          className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white"
        />
        <input
          type="text"
          aria-label="PIN code"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          placeholder="PIN code"
          className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm font-mono-num bg-white"
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 1. REPAIRING & SPECIALIZED HOME SERVICES PAGE (Spec §6.2)
 * ========================================================================== */
export const FALLBACK_REPAIR_OPTIONS: RepairOption[] = [
  // Electrical
  { id: 'rep-e-bulb', domain: 'Electrical', name: 'Light Bulb / Tube Light Replacement', subLabel: 'Switchboard, bulb fixture, LED tube & wiring check', estimatedServicePricePaise: 20700 },
  { id: 'rep-e-fan', domain: 'Electrical', name: 'Ceiling Fan Installation & Repair', subLabel: 'Capacitor replacement, blade balancing, regulator fix', estimatedServicePricePaise: 36800 },
  { id: 'rep-e-wiring', domain: 'Electrical', name: 'Short Circuit & MCB Tripping Fix', subLabel: 'Trace concealed electrical fault & reset circuit breaker', estimatedServicePricePaise: 52800 },
  { id: 'rep-e-switch', domain: 'Electrical', name: 'Switchboard & Socket Replacement', subLabel: 'Modular switch repair, burnt plug replacement & dimmer', estimatedServicePricePaise: 31400 },
  { id: 'rep-e-inverter', domain: 'Electrical', name: 'Inverter & UPS Line Wiring', subLabel: 'Backup battery line installation & dual circuit check', estimatedServicePricePaise: 58200 },
  { id: 'rep-e-inspection', domain: 'Electrical', name: 'Complete Home Electrical Audit', subLabel: 'Earthing check, voltage surge inspection & load balancing', estimatedServicePricePaise: 63500 },

  // Plumbing
  { id: 'rep-p-tap', domain: 'Plumbing', name: 'Tap / Mixer Repair & Replacement', subLabel: 'Leakage fix, ceramic valve replacement, spindle washers', estimatedServicePricePaise: 26100 },
  { id: 'rep-p-leak', domain: 'Plumbing', name: 'Drainage Pipe Blockage Removal', subLabel: 'Bathroom sink, wash basin, gully trap & drain clearing', estimatedServicePricePaise: 42100 },
  { id: 'rep-p-flush', domain: 'Plumbing', name: 'Toilet Flush Tank & Commode Seat Repair', subLabel: 'Flush syphon valve, inlet float ball & leakage repair', estimatedServicePricePaise: 47500 },
  { id: 'rep-p-concealed', domain: 'Plumbing', name: 'Concealed Water Pipe Seepage Fix', subLabel: 'Wall moisture inspection, joint soldering & sealant', estimatedServicePricePaise: 58200 },
  { id: 'rep-p-tank', domain: 'Plumbing', name: 'Overhead Water Tank Connection & Float Valve', subLabel: 'Automatic level controller valve & overflow pipe setup', estimatedServicePricePaise: 52800 },
  { id: 'rep-p-pump', domain: 'Plumbing', name: 'Water Motor Pump Pipeline Air-Lock Fix', subLabel: 'Priming, suction pipe inspection & motor valve check', estimatedServicePricePaise: 47500 },

  // AC Service
  { id: 'rep-ac-jet', domain: 'AC', name: 'Split / Window AC Deep Jet Foam Wash', subLabel: 'Indoor cooling coil, blower wheel, filter & drain tray wash', estimatedServicePricePaise: 58200 },
  { id: 'rep-ac-gas', domain: 'AC', name: 'AC Gas Top-up & Refrigerant Leak Check', subLabel: 'R32 / R410A / R22 refrigerant charging & flare joint leak test', estimatedServicePricePaise: 90300 },
  { id: 'rep-ac-cooling', domain: 'AC', name: 'AC Not Cooling Diagnostic & Capacitor Fix', subLabel: 'Compressor relay check, cooling sensor & run capacitor', estimatedServicePricePaise: 36800 },
  { id: 'rep-ac-install', domain: 'AC', name: 'AC Uninstallation & Wall Re-Installation', subLabel: 'Copper pipe flare fitting, outdoor bracket mount & vacuuming', estimatedServicePricePaise: 84900 },
  { id: 'rep-ac-drain', domain: 'AC', name: 'Water Leakage & Drain Pipe De-clogging', subLabel: 'Indoor unit water dripping fix, level align & drain line clear', estimatedServicePricePaise: 31400 },

  // Appliance Repair
  { id: 'rep-k-ro', domain: 'Appliance', name: 'RO Water Purifier Filter & Membrane Service', subLabel: 'Sediment filter, carbon block & RO pump pressure check', estimatedServicePricePaise: 47500 },
  { id: 'rep-k-washing', domain: 'Appliance', name: 'Washing Machine Drum & Motor Repair', subLabel: 'Spin cycle vibration, drain motor, belt & inlet valve fix', estimatedServicePricePaise: 47500 },
  { id: 'rep-k-fridge', domain: 'Appliance', name: 'Refrigerator Cooling & Compressor Repair', subLabel: 'Thermostat sensor, defrost timer & cooling coil fix', estimatedServicePricePaise: 52800 },
  { id: 'rep-k-micro', domain: 'Appliance', name: 'Microwave Oven & OTG Heating Fix', subLabel: 'Magnetron replacement, high-voltage diode & heating coil', estimatedServicePricePaise: 42100 },
  { id: 'rep-k-sink', domain: 'Appliance', name: 'Kitchen Sink Waste Pipe & Sealant Fix', subLabel: 'Clog clearing, flexi-pipe change & silicone sealing', estimatedServicePricePaise: 31400 },
  { id: 'rep-k-chimney', domain: 'Appliance', name: 'Kitchen Chimney & Gas Hob Servicing', subLabel: 'Baffle filter degreasing, suction blower & burner unclog', estimatedServicePricePaise: 47500 },

  // Vehicle Repair
  { id: 'rep-v-bike', domain: 'Vehicle', name: 'Two-Wheeler Doorstep General Service', subLabel: 'Engine oil top-up, spark plug, brake shoe adjust & tune', estimatedServicePricePaise: 47500 },
  { id: 'rep-v-car', domain: 'Vehicle', name: 'Car Jumpstart & Battery Diagnostics', subLabel: 'Heavy-duty booster cable jumpstart & battery load test', estimatedServicePricePaise: 42100 },
  { id: 'rep-v-puncture', domain: 'Vehicle', name: 'Tubeless Tyre Puncture Fix & Air Pressure Check', subLabel: 'Doorstep puncture patch, valve replacement & inflation', estimatedServicePricePaise: 31400 },
  { id: 'rep-v-brake', domain: 'Vehicle', name: 'Brake Pad / Cable Replacement', subLabel: 'Front & rear disc brake pads, drum shoe & cable lube', estimatedServicePricePaise: 36800 },
  { id: 'rep-v-chain', domain: 'Vehicle', name: 'Drive Chain Lubrication & Tightening', subLabel: 'Chain degreasing, high-viscosity lube & slack adjustment', estimatedServicePricePaise: 29300 },
  { id: 'rep-v-engine', domain: 'Vehicle', name: 'Engine Tuning & Carburetor / Injector Clean', subLabel: 'Air filter clean, idling speed tune & throttle cable check', estimatedServicePricePaise: 42100 },
  { id: 'rep-v-carwash', domain: 'Vehicle', name: 'Doorstep Car Foam Wash & Polish', subLabel: 'Exterior pressure foam wash, tyre dressing & dashboard buff', estimatedServicePricePaise: 52800 },
  { id: 'rep-v-checkup', domain: 'Vehicle', name: 'Comprehensive 30-Point Vehicle Health Inspection', subLabel: 'Brakes, battery, coolant, suspension, lights & road test', estimatedServicePricePaise: 47500 },
];

export function RepairingPage({ initialDomain }: { initialDomain?: RepairDomain }) {
  const { user, city } = useAuth();
  const { navigate } = useRouter();
  const { data: catalog, loading } = useHomeCatalog();

  const [domain, setDomain] = useState<RepairDomain>(() => {
    if (initialDomain) return initialDomain;
    if (typeof window !== 'undefined') {
      const sp = new URLSearchParams(window.location.search);
      const d = sp.get('domain');
      if (d && (d in SERVICE_METAS || d === 'Bathroom' || d === 'Kitchen')) {
        return (d === 'Bathroom' ? 'Plumbing' : d === 'Kitchen' ? 'Appliance' : d) as RepairDomain;
      }
    }
    return 'Electrical';
  });

  useEffect(() => {
    if (initialDomain) {
      setDomain(initialDomain);
      return;
    }
    if (typeof window !== 'undefined') {
      const sp = new URLSearchParams(window.location.search);
      const d = sp.get('domain');
      if (d && (d in SERVICE_METAS || d === 'Bathroom' || d === 'Kitchen')) {
        setDomain((d === 'Bathroom' ? 'Plumbing' : d === 'Kitchen' ? 'Appliance' : d) as RepairDomain);
      }
    }
  }, [initialDomain]);

  const currentMeta = SERVICE_METAS[domain] || SERVICE_METAS.Electrical;

  const [selectedIds, setSelectedIds] = useState<string[]>(() => [currentMeta.defaultOptionId || 'rep-e-bulb']);
  const [units, setUnits] = useState(1);
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState('2026-11-18');
  const [time, setTime] = useState('10:00 AM');
  const [line1, setLine1] = useState('Flat 402, Sri Sai Residency, Madhapur');
  const [area, setArea] = useState('Madhapur');
  const [pincode, setPincode] = useState('500081');
  const [estimatePaise, setEstimatePaise] = useState<number>(20700);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // When domain switches, select default option for that service domain
  useEffect(() => {
    if (currentMeta?.defaultOptionId) {
      setSelectedIds([currentMeta.defaultOptionId]);
    }
  }, [domain, currentMeta]);

  const domainOptions = useMemo(() => {
    const all = catalog?.repairOptions?.length ? catalog.repairOptions : FALLBACK_REPAIR_OPTIONS;
    const norm = domain.toLowerCase();
    return all.filter((o) => {
      const oNorm = o.domain.toLowerCase();
      if (norm === 'plumbing' || norm === 'bathroom') {
        return oNorm === 'plumbing' || oNorm === 'bathroom';
      }
      if (norm === 'appliance' || norm === 'kitchen') {
        return oNorm === 'appliance' || oNorm === 'kitchen';
      }
      return oNorm === norm;
    });
  }, [catalog, domain]);

  useEffect(() => {
    if (selectedIds.length === 0) {
      setEstimatePaise(0);
      return;
    }
    const targetSlug =
      domain === 'Plumbing' || domain === 'Bathroom'
        ? 'plumbing'
        : domain === 'Vehicle'
        ? 'vehicle-repair'
        : domain === 'AC' || domain === 'Appliance' || domain === 'Kitchen'
        ? 'ac-service'
        : 'electrician';

    fetch('/api/home-services/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceSlug: targetSlug,
        quantity: units,
        details: { subFlow: 'repairing', selectedOptionIds: selectedIds, units },
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.estimate?.servicePricePaise !== undefined) {
          setEstimatePaise(d.estimate.servicePricePaise);
        }
      })
      .catch(() => {});
  }, [selectedIds, units, domain]);

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      navigate(`/login?next=/home-services/${currentMeta.slug}`);
      return;
    }
    if (selectedIds.length === 0) {
      setError(`Select at least one ${currentMeta.label.toLowerCase()} task to continue.`);
      return;
    }
    const serviceSlug =
      domain === 'Plumbing' || domain === 'Bathroom'
        ? 'plumbing'
        : domain === 'Vehicle'
        ? 'vehicle-repair'
        : domain === 'AC' || domain === 'Appliance' || domain === 'Kitchen'
        ? 'ac-service'
        : 'electrician';

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          categorySlug: 'home-services',
          serviceSlug,
          quantity: units,
          scheduledDate: date,
          scheduledTime: time,
          address: { line1: line1.trim(), area: area.trim(), city, pincode: pincode.trim() },
          details: { subFlow: 'repairing', domain, selectedOptionIds: selectedIds, units, notes },
        }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || 'Booking failed.');
      else navigate(`/book/pay?id=${encodeURIComponent(d.booking.id)}`);
    } catch {
      setError('Network error submitting booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-[#5B6B8C]">
        <div className="flex items-center gap-2">
          <Link to="/home-services" className="hover:text-[#0B5FD9] font-medium">
            Home Services
          </Link>
          <span>/</span>
          <span className="text-[#0A1F5C] font-semibold">{currentMeta.label}</span>
        </div>
        <Link to="/home-services" className="text-xs text-[#0B5FD9] hover:underline font-semibold">
          &larr; All Home Services
        </Link>
      </div>

      <section className="serva-card p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FD9] uppercase tracking-wide">
            <currentMeta.icon className="w-4 h-4" /> {currentMeta.tagline}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1F5C] mt-1">
            {currentMeta.title}
          </h1>
          <p className="text-sm text-[#5B6B8C] mt-1">
            {currentMeta.description}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleBook} className="lg:col-span-8 serva-card p-6 space-y-5">
          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-[#DC2626] font-semibold">
              {error}
            </div>
          )}

          {/* Dedicated Category Header - Clean & 100% Focused on Current Domain Only */}
          <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-[#EAF2FF]">
            <span className="text-xs font-bold text-[#0A1F5C] uppercase tracking-wide flex items-center gap-1.5">
              <span>{currentMeta.label} Tasks ({domainOptions.length} available)</span>
            </span>
            <span className="text-xs font-semibold text-[#16A34A] bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
              Verified {currentMeta.label} Specialist
            </span>
          </div>

          {loading && !catalog ? (
            <div className="h-44 rounded-2xl bg-[#F5F9FF] animate-pulse" />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {domainOptions.map((opt) => {
                const active = selectedIds.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleId(opt.id)}
                    className={`serva-card-press min-h-[68px] p-4 rounded-2xl border text-left flex items-start justify-between gap-3 cursor-pointer transition-colors ${
                      active
                        ? 'border-[#0B5FD9] bg-[#EAF2FF]/70'
                        : 'border-[#DCE7F9] bg-white hover:bg-[#F5F9FF]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0A1F5C]">{opt.name}</p>
                      <p className="text-xs text-[#5B6B8C] mt-0.5">{opt.subLabel}</p>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                        active ? 'bg-[#0B5FD9] text-white' : 'border border-[#DCE7F9] bg-white'
                      }`}
                    >
                      {active && <Check className="w-4 h-4" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <span className="text-sm font-semibold text-[#0A1F5C]">Units / Appliances / Tasks</span>
            <div className="inline-flex items-center gap-3 border border-[#DCE7F9] rounded-xl p-1">
              <button
                type="button"
                aria-label="Decrease units"
                onClick={() => setUnits((u) => Math.max(1, u - 1))}
                className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer"
              >
                -
              </button>
              <span className="w-8 text-center font-mono-num font-bold text-[#0A1F5C]">{units}</span>
              <button
                type="button"
                aria-label="Increase units"
                onClick={() => setUnits((u) => Math.min(20, u + 1))}
                className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="rep-notes" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
              Describe the problem (optional)
            </label>
            <textarea
              id="rep-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Specific details, brand model, or emergency requirement..."
              className="w-full p-3 rounded-xl border border-[#DCE7F9] text-sm"
            />
          </div>

          <ScheduleAddressFields
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
            line1={line1}
            setLine1={setLine1}
            area={area}
            setArea={setArea}
            pincode={pincode}
            setPincode={setPincode}
          />

          <button type="submit" disabled={submitting} className="w-full serva-pill-btn">
            <span>{submitting ? 'Creating Booking...' : `Book ${currentMeta.label} Service`}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <aside className="lg:col-span-4 serva-card p-6 space-y-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0A1F5C]">{currentMeta.label} Estimate</h2>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
              Estimated
            </span>
          </div>
          <p className="text-xs text-[#5B6B8C]">
            Selected tasks: <strong className="text-[#0A1F5C]">{selectedIds.length}</strong> · Units:{' '}
            <strong className="text-[#0A1F5C]">{units}</strong>
          </p>
          <div className="pt-3 border-t border-[#EAF2FF] flex justify-between items-baseline">
            <span className="text-sm font-bold text-[#0A1F5C]">Service price</span>
            <span className="text-2xl font-bold text-[#0B5FD9] font-mono-num">
              ₹{Math.round(estimatePaise / 100).toLocaleString('en-IN')}
            </span>
          </div>
          <p className="text-xs text-[#16A34A] font-medium">
            Special offer discount (₹20–₹50) applies automatically on the payment summary.
          </p>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. CLEANING & WASHING PAGE (Dedicated Home vs. Vehicle Wash Flows)
 * ========================================================================== */
export function CleaningPage({ initialMode = 'home' }: { initialMode?: 'home' | 'vehicle' }) {
  const { user, city } = useAuth();
  const { navigate } = useRouter();
  const { data: catalog, loading } = useHomeCatalog();

  const [mode, setMode] = useState<'home' | 'vehicle'>(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const defaultItem = mode === 'vehicle' ? 'clean-car-foam' : 'clean-deep-home';
  const [quantities, setQuantities] = useState<Record<string, number>>({ [defaultItem]: 1 });

  useEffect(() => {
    const item = mode === 'vehicle' ? 'clean-car-foam' : 'clean-deep-home';
    setQuantities({ [item]: 1 });
  }, [mode]);

  const [workers, setWorkers] = useState(1);
  const [selectedSupplies, setSelectedSupplies] = useState<string[]>(['sup-scrubber', 'sup-liquid']);
  const [date, setDate] = useState('2026-11-19');
  const [time, setTime] = useState('09:00 AM');
  const [line1, setLine1] = useState('Flat 402, Sri Sai Residency, Madhapur');
  const [area, setArea] = useState('Madhapur');
  const [pincode, setPincode] = useState('500081');
  const [estimatePaise, setEstimatePaise] = useState(mode === 'vehicle' ? 44000 : 38000);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dedicated options per mode (Home Cleaning & Clothes Washing vs. Vehicle Wash & Detailing)
  const tabOptions = useMemo(() => {
    if (!catalog?.cleaningOptions) return [];
    if (mode === 'vehicle') {
      return catalog.cleaningOptions.filter((o) => o.tab === 'Vehicle Cleaning');
    }
    return catalog.cleaningOptions.filter((o) => o.tab === 'Home Cleaning' || o.tab === 'Washing');
  }, [catalog, mode]);

  const currentServiceSlug = mode === 'vehicle' ? 'washing-service' : 'home-cleaning';

  useEffect(() => {
    fetch('/api/home-services/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceSlug: currentServiceSlug,
        quantity: 1,
        details: { subFlow: 'cleaning', quantities, workers },
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.estimate?.servicePricePaise !== undefined) {
          setEstimatePaise(d.estimate.servicePricePaise);
        }
      })
      .catch(() => {});
  }, [quantities, workers, currentServiceSlug]);

  const setQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(30, (prev[id] ?? 0) + delta)),
    }));
  };

  const toggleSupply = (id: string) => {
    setSelectedSupplies((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalCount = Object.values(quantities).reduce((s, n) => s + n, 0);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      navigate(`/login?next=/home-services/${mode === 'vehicle' ? 'vehicle-wash' : 'cleaning'}`);
      return;
    }
    if (totalCount === 0) {
      setError(`Please select at least 1 ${mode === 'vehicle' ? 'vehicle wash item' : 'cleaning task or room'} using the steppers.`);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          categorySlug: 'home-services',
          serviceSlug: currentServiceSlug,
          quantity: 1,
          scheduledDate: date,
          scheduledTime: time,
          address: { line1: line1.trim(), area: area.trim(), city, pincode: pincode.trim() },
          details: {
            subFlow: 'cleaning',
            tab: mode === 'vehicle' ? 'Vehicle Cleaning' : 'Home Cleaning',
            quantities,
            workers,
            selectedSupplies,
          },
        }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || 'Booking failed.');
      else navigate(`/book/pay?id=${encodeURIComponent(d.booking.id)}`);
    } catch {
      setError(`Network error submitting ${mode === 'vehicle' ? 'vehicle wash' : 'cleaning'} booking.`);
    } finally {
      setSubmitting(false);
    }
  };

  const vehicleSupplies = [
    { id: 'v-water', name: 'Running Water Tap Connection', hint: 'Required for high-pressure foam wash machine hookup' },
    { id: 'v-power', name: 'Standard 16A Power Socket', hint: 'For high-pressure motor and deep vacuum cleaner' },
    { id: 'v-space', name: 'Driveway / Open Parking Space', hint: 'Adequate space to open vehicle doors and drain water' },
    { id: 'v-safe', name: 'Secure Vehicle Personal Items', hint: 'Remove loose cash, parking tags, and fragile items' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-[#5B6B8C]">
        <div className="flex items-center gap-2">
          <Link to="/home-services" className="hover:text-[#0B5FD9] font-medium">
            Home Services
          </Link>
          <span>/</span>
          <span className="text-[#0A1F5C] font-semibold">
            {mode === 'vehicle' ? 'Vehicle Cleaning & Washing' : 'Home Cleaning & Washing'}
          </span>
        </div>
        <Link to="/home-services" className="text-xs text-[#0B5FD9] hover:underline font-semibold">
          &larr; All Home Services
        </Link>
      </div>

      {/* Sub-Category Switcher: Dedicated Cards & Routes */}
      <div className="p-1.5 rounded-2xl bg-[#F4F7FC] border border-[#DCE7F9] flex flex-wrap gap-1.5">
        <Link
          to="/home-services/cleaning"
          className={`flex-1 min-h-[44px] px-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            mode === 'home'
              ? 'bg-[#0B5FD9] text-white shadow-xs'
              : 'bg-white text-[#0A1F5C] hover:bg-blue-50/50 border border-transparent'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>1. Home Cleaning & Washing</span>
        </Link>
        <Link
          to="/home-services/vehicle-wash"
          className={`flex-1 min-h-[44px] px-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            mode === 'vehicle'
              ? 'bg-[#0B5FD9] text-white shadow-xs'
              : 'bg-white text-[#0A1F5C] hover:bg-blue-50/50 border border-transparent'
          }`}
        >
          <Car className="w-4 h-4 shrink-0" />
          <span>2. Vehicle Cleaning & Washing</span>
        </Link>
      </div>

      {/* Hero Header */}
      <section className="serva-card p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FD9] uppercase tracking-wide">
          {mode === 'vehicle' ? (
            <>
              <Car className="w-4 h-4" /> Doorstep Vehicle Wash & Pressure Detailing
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" /> Home Deep Cleaning & Clothes Washing
            </>
          )}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1F5C] mt-1">
          {mode === 'vehicle' ? 'Vehicle Cleaning & Pressure Foam Wash' : 'Home Cleaning & Clothes Washing'}
        </h1>
        <p className="text-sm text-[#5B6B8C] mt-1">
          {mode === 'vehicle'
            ? 'Adjust vehicle wash and detailing quantities below with the steppers. Professional doorstep washers will arrive with pressure washers and foam equipment.'
            : 'Adjust room, bathroom, sofa, and laundry quantities below with the steppers. Professional hygiene specialists will arrive with verified supplies.'}
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleBook} className="lg:col-span-8 serva-card p-6 space-y-6">
          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-[#DC2626] font-semibold">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between pb-2 border-b border-[#EAF2FF]">
            <span className="text-xs font-bold text-[#0A1F5C] uppercase tracking-wide">
              {mode === 'vehicle'
                ? `Vehicle Wash Tasks (${tabOptions.length} available)`
                : `Home Cleaning & Laundry Tasks (${tabOptions.length} available)`}
            </span>
            <span className="text-xs font-semibold text-[#16A34A] bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
              {mode === 'vehicle' ? 'Professional Detailing' : 'Hygiene Certified'}
            </span>
          </div>

          {loading ? (
            <div className="h-48 rounded-2xl bg-[#F5F9FF] animate-pulse" />
          ) : (
            <div className="space-y-3">
              {tabOptions.map((opt) => {
                const qty = quantities[opt.id] ?? 0;
                return (
                  <div
                    key={opt.id}
                    className="p-4 rounded-2xl border border-[#DCE7F9] flex flex-wrap items-center justify-between gap-3 bg-white"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#0A1F5C]">{opt.name}</p>
                      <p className="text-xs text-[#5B6B8C]">Count in {opt.unitLabel}</p>
                    </div>
                    <div className="inline-flex items-center gap-2 border border-[#DCE7F9] rounded-xl p-1">
                      <button
                        type="button"
                        aria-label={`Decrease ${opt.name}`}
                        onClick={() => setQty(opt.id, -1)}
                        className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer hover:bg-[#E2ECFC]"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-mono-num font-bold text-[#0A1F5C]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${opt.name}`}
                        onClick={() => setQty(opt.id, 1)}
                        className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer hover:bg-[#E2ECFC]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9] flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#0A1F5C]">
                    {mode === 'vehicle' ? 'Number of Wash Technicians' : 'Number of Cleaning Workers'}
                  </p>
                  <p className="text-xs text-[#5B6B8C]">
                    {mode === 'vehicle'
                      ? 'Recommended 1-2 technicians for car & bike detailing'
                      : 'Recommended 2+ workers for multi-room deep clean'}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 border border-[#DCE7F9] rounded-xl p-1 bg-white">
                  <button
                    type="button"
                    aria-label="Decrease workers"
                    onClick={() => setWorkers((w) => Math.max(1, w - 1))}
                    className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer hover:bg-[#E2ECFC]"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-mono-num font-bold text-[#0A1F5C]">
                    {workers}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase workers"
                    onClick={() => setWorkers((w) => Math.min(6, w + 1))}
                    className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer hover:bg-[#E2ECFC]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Required Cleaning / Wash Items Card Grid */}
          <div className="space-y-3 pt-2">
            <h2 className="text-base font-bold text-[#0A1F5C]">
              {mode === 'vehicle' ? 'Required Wash Site Checklist' : 'Required Cleaning Items'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(mode === 'vehicle' ? vehicleSupplies : (catalog?.requiredCleaningItems ?? [])).map((item) => {
                const checked = selectedSupplies.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`p-3.5 rounded-2xl border cursor-pointer flex flex-col justify-between gap-2 transition-colors min-h-[84px] ${
                      checked
                        ? 'border-[#0B5FD9] bg-[#EAF2FF]/60'
                        : 'border-[#DCE7F9] bg-white hover:bg-[#F5F9FF]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-[#0A1F5C] leading-snug">{item.name}</span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleSupply(item.id)}
                        className="w-4 h-4 accent-[#0B5FD9] shrink-0"
                      />
                    </div>
                    <span className="text-[11px] text-[#5B6B8C]">{item.hint}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <ScheduleAddressFields
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
            line1={line1}
            setLine1={setLine1}
            area={area}
            setArea={setArea}
            pincode={pincode}
            setPincode={setPincode}
          />

          <button type="submit" disabled={submitting} className="w-full serva-pill-btn">
            <span>
              {submitting
                ? 'Creating Booking...'
                : mode === 'vehicle'
                ? `Review Vehicle Wash Estimate (₹${Math.round(estimatePaise / 100).toLocaleString('en-IN')}) & Pay`
                : `Review Cleaning Estimate (₹${Math.round(estimatePaise / 100).toLocaleString('en-IN')}) & Pay`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <aside className="lg:col-span-4 serva-card p-6 space-y-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0A1F5C]">
              {mode === 'vehicle' ? 'Vehicle Wash Summary' : 'Cleaning Summary'}
            </h2>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
              Estimated
            </span>
          </div>
          <p className="text-xs text-[#5B6B8C]">
            Selected units: <strong className="text-[#0A1F5C]">{totalCount}</strong> ·{' '}
            {mode === 'vehicle' ? 'Technicians' : 'Workers'}:{' '}
            <strong className="text-[#0A1F5C]">{workers}</strong> · Checklist:{' '}
            <strong className="text-[#0A1F5C]">{selectedSupplies.length}</strong>
          </p>
          <div className="pt-3 border-t border-[#EAF2FF] flex justify-between items-baseline">
            <span className="text-sm font-bold text-[#0A1F5C]">Service price</span>
            <span className="text-2xl font-bold text-[#0B5FD9] font-mono-num">
              ₹{Math.round(estimatePaise / 100).toLocaleString('en-IN')}
            </span>
          </div>
          <p className="text-xs text-[#16A34A] font-medium">
            Special offer discount applies automatically on checkout.
          </p>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. COOKING PAGE (Spec §6.4 + Test 5: Online Payment Only)
 * ========================================================================== */
const DISH_CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Curries', 'Rice Items', 'Snacks', 'Sweets'];

export function CookingPage() {
  const { user, city } = useAuth();
  const { navigate } = useRouter();
  const { data: catalog, loading } = useHomeCatalog();

  const [diet, setDiet] = useState<'VEG' | 'NON_VEG'>('VEG');
  const [cookingType, setCookingType] = useState<'HOME' | 'EVENT' | 'BULK'>('HOME');
  const [dishCategory, setDishCategory] = useState<string>('All');
  const [selectedDishId, setSelectedDishId] = useState<string>('dish-dosa');
  const [people, setPeople] = useState<number>(10);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [checkedTools, setCheckedTools] = useState<Record<string, boolean>>({});
  const [date, setDate] = useState('2026-11-20');
  const [time, setTime] = useState('08:00 AM');
  const [line1, setLine1] = useState('Flat 402, Sri Sai Residency, Madhapur');
  const [area, setArea] = useState('Madhapur');
  const [pincode, setPincode] = useState('500081');
  const [estimate, setEstimate] = useState<{
    servicePricePaise: number;
    cookingBreakdown?: { dishSubtotalPaise: number; cookServiceChargePaise: number; perPlatePaise: number; people: number };
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const matchingDishes = useMemo(() => {
    const all = (catalog?.cookingDishes ?? []).filter((d) => d.diet === diet);
    return dishCategory === 'All' ? all : all.filter((d) => d.category === dishCategory);
  }, [catalog, diet, dishCategory]);

  const activeDish = useMemo(() => {
    const all = catalog?.cookingDishes ?? [];
    return all.find((d) => d.id === selectedDishId) ?? matchingDishes[0] ?? null;
  }, [catalog, selectedDishId, matchingDishes]);

  useEffect(() => {
    if (activeDish) {
      const ing: Record<string, boolean> = {};
      activeDish.ingredients.forEach((x) => {
        ing[x] = true;
      });
      const tls: Record<string, boolean> = {};
      activeDish.tools.forEach((x) => {
        tls[x] = true;
      });
      setCheckedIngredients(ing);
      setCheckedTools(tls);
    }
  }, [activeDish?.id]);

  useEffect(() => {
    const firstMatching = matchingDishes[0];
    if (firstMatching && !matchingDishes.some((d) => d.id === selectedDishId)) {
      setSelectedDishId(firstMatching.id);
    }
  }, [diet, matchingDishes, selectedDishId]);

  useEffect(() => {
    fetch('/api/home-services/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceSlug: 'home-cooking',
        quantity: 1,
        details: { subFlow: 'cooking', dishId: selectedDishId, cookingType, people },
      }),
    })
      .then((r) => r.json())
      .then((d) => setEstimate(d.estimate ?? null))
      .catch(() => {});
  }, [selectedDishId, cookingType, people]);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      navigate('/login?next=/home-services/cooking');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          categorySlug: 'home-services',
          serviceSlug: 'home-cooking',
          quantity: 1,
          scheduledDate: date,
          scheduledTime: time,
          address: { line1: line1.trim(), area: area.trim(), city, pincode: pincode.trim() },
          details: {
            subFlow: 'cooking',
            diet,
            cookingType,
            dishId: selectedDishId,
            people,
            selectedIngredients: Object.keys(checkedIngredients).filter((k) => checkedIngredients[k]),
            selectedTools: Object.keys(checkedTools).filter((k) => checkedTools[k]),
          },
        }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || 'Booking failed.');
      else navigate(`/book/pay?id=${encodeURIComponent(d.booking.id)}`);
    } catch {
      setError('Network error creating cooking booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-[#5B6B8C]">
        <Link to="/home-services" className="hover:text-[#0B5FD9] font-medium">
          Home Services
        </Link>
        <span>/</span>
        <span className="text-[#0A1F5C] font-semibold">Cooking</span>
      </div>

      <section className="serva-card p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FD9] uppercase tracking-wide">
            <ChefHat className="w-4 h-4" /> Home, Event & Bulk Cooking
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1F5C] mt-1">
            {diet === 'VEG' ? 'Veg Cooking – Dishes Booking' : 'Non-Veg Cooking – Dishes Booking'}
          </h1>
          <p className="text-sm text-[#5B6B8C] mt-1">
            Accepted chef purchases fresh ingredients and cooks at your home.
          </p>
        </div>
        <span className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 inline-flex items-center gap-1.5">
          <CreditCard className="w-4 h-4" /> Online payment only (No COD)
        </span>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Diet, Cooking Type, Dish Grid, Stepper, Schedule */}
        <form onSubmit={handleBook} className="lg:col-span-7 serva-card p-6 space-y-5">
          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-[#DC2626] font-semibold">
              {error}
            </div>
          )}

          {/* 1. Veg / Non-Veg first */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B6B8C]">
              1. Select Diet Preference
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setDiet('VEG');
                  setDishCategory('All');
                }}
                className={`min-h-[46px] rounded-xl font-bold text-sm border cursor-pointer ${
                  diet === 'VEG'
                    ? 'border-[#16A34A] bg-green-50 text-[#16A34A]'
                    : 'border-[#DCE7F9] text-[#0A1F5C]'
                }`}
              >
                Veg Dishes
              </button>
              <button
                type="button"
                onClick={() => {
                  setDiet('NON_VEG');
                  setDishCategory('All');
                }}
                className={`min-h-[46px] rounded-xl font-bold text-sm border cursor-pointer ${
                  diet === 'NON_VEG'
                    ? 'border-[#DC2626] bg-red-50 text-[#DC2626]'
                    : 'border-[#DCE7F9] text-[#0A1F5C]'
                }`}
              >
                Non-Veg Dishes
              </button>
            </div>
          </div>

          {/* 2. Cooking Type */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B6B8C]">
              2. Cooking Type
            </p>
            <div className="grid grid-cols-3 gap-2">
              {([
                { id: 'HOME', label: 'Home Cooking' },
                { id: 'EVENT', label: 'Event Cooking' },
                { id: 'BULK', label: 'Bulk Cooking' },
              ] as const).map((ct) => (
                <button
                  key={ct.id}
                  type="button"
                  onClick={() => setCookingType(ct.id)}
                  className={`min-h-[44px] px-2 rounded-xl text-xs font-bold cursor-pointer ${
                    cookingType === ct.id
                      ? 'bg-[#0B5FD9] text-white'
                      : 'bg-[#F1F6FF] text-[#0A1F5C]'
                  }`}
                >
                  {ct.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Category Chips & Dish Grid */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B6B8C]">
              3. Choose Dish
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DISH_CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setDishCategory(c)}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold cursor-pointer ${
                    dishCategory === c
                      ? 'bg-[#0A1F5C] text-white'
                      : 'bg-[#F1F6FF] text-[#5B6B8C]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="h-44 rounded-2xl bg-[#F5F9FF] animate-pulse" />
            ) : matchingDishes.length === 0 ? (
              <p className="text-sm text-[#5B6B8C] py-4">No dishes in this filter. Try &ldquo;All&rdquo;.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingDishes.map((dish) => {
                  const selected = activeDish?.id === dish.id;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => setSelectedDishId(dish.id)}
                      className={`p-3 rounded-2xl border text-left flex items-center gap-3 cursor-pointer transition-all ${
                        selected
                          ? 'border-[#0B5FD9] bg-[#EAF2FF]/70 shadow-sm'
                          : 'border-[#DCE7F9] bg-white hover:bg-[#F5F9FF]'
                      }`}
                    >
                      <img
                        src={dish.imageUrl}
                        alt={dish.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0A1F5C] truncate">{dish.name}</p>
                        <p className="text-xs text-[#5B6B8C]">{dish.category}</p>
                        <p className="text-xs font-bold text-[#0B5FD9] font-mono-num mt-0.5">
                          ₹{Math.round(dish.perPlatePaise / 100)} / plate
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4. Number of People Stepper */}
          <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9] flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-[#0A1F5C]">Number of People</p>
              <p className="text-xs text-[#5B6B8C]">Drives fresh ingredient quantities</p>
            </div>
            <div className="inline-flex items-center gap-2 border border-[#DCE7F9] rounded-xl p-1 bg-white">
              <button
                type="button"
                aria-label="Decrease people"
                onClick={() => setPeople((p) => Math.max(1, p - 1))}
                className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer"
              >
                -
              </button>
              <span className="w-10 text-center font-mono-num font-bold text-[#0A1F5C]">{people}</span>
              <button
                type="button"
                aria-label="Increase people"
                onClick={() => setPeople((p) => Math.min(200, p + 1))}
                className="w-10 h-10 rounded-lg bg-[#F1F6FF] font-bold text-[#0A1F5C] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <ScheduleAddressFields
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
            line1={line1}
            setLine1={setLine1}
            area={area}
            setArea={setArea}
            pincode={pincode}
            setPincode={setPincode}
          />

          <button type="submit" disabled={submitting} className="w-full serva-pill-btn">
            <span>{submitting ? 'Creating Cooking Booking...' : 'Continue to Online Payment'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Right Panel: Selected Dish Required Items (Ingredients + Tools & Utensils) + Price Estimate */}
        <aside className="lg:col-span-5 serva-card p-6 space-y-5 lg:sticky lg:top-24">
          {activeDish && (
            <>
              <div className="flex items-center gap-3 pb-4 border-b border-[#EAF2FF]">
                <img
                  src={activeDish.imageUrl}
                  alt={activeDish.name}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#0B5FD9]">Required Items</span>
                  <h2 className="text-lg font-bold text-[#0A1F5C]">{activeDish.name}</h2>
                  <p className="text-xs text-[#5B6B8C] font-mono-num">
                    ₹{Math.round(activeDish.perPlatePaise / 100)} × {people} people
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-[#0A1F5C] uppercase tracking-wide">
                  Ingredients (Chef purchases fresh)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {activeDish.ingredients.map((ing) => (
                    <label key={ing} className="flex items-center gap-2 text-xs text-[#0A1F5C] cursor-pointer py-1">
                      <input
                        type="checkbox"
                        checked={checkedIngredients[ing] ?? true}
                        onChange={(e) =>
                          setCheckedIngredients((prev) => ({ ...prev, [ing]: e.target.checked }))
                        }
                        className="w-4 h-4 accent-[#0B5FD9]"
                      />
                      <span>{ing}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#EAF2FF]">
                <p className="text-xs font-bold text-[#0A1F5C] uppercase tracking-wide flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#0B5FD9]" /> Tools & Utensils (Kitchen)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {activeDish.tools.map((tool) => (
                    <label key={tool} className="flex items-center gap-2 text-xs text-[#0A1F5C] cursor-pointer py-1">
                      <input
                        type="checkbox"
                        checked={checkedTools[tool] ?? true}
                        onChange={(e) =>
                          setCheckedTools((prev) => ({ ...prev, [tool]: e.target.checked }))
                        }
                        className="w-4 h-4 accent-[#0B5FD9]"
                      />
                      <span>{tool}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {estimate?.cookingBreakdown && (
            <div className="pt-4 border-t border-[#EAF2FF] space-y-2 text-sm">
              <div className="flex justify-between text-[#5B6B8C]">
                <span>
                  Dishes (₹{Math.round(estimate.cookingBreakdown.perPlatePaise / 100)} ×{' '}
                  {estimate.cookingBreakdown.people})
                </span>
                <span className="font-mono-num font-semibold text-[#0A1F5C]">
                  ₹{Math.round(estimate.cookingBreakdown.dishSubtotalPaise / 100).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#5B6B8C]">
                <span>Cook service charge</span>
                <span className="font-mono-num font-semibold text-[#0A1F5C]">
                  ₹{Math.round(estimate.cookingBreakdown.cookServiceChargePaise / 100).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="pt-2 border-t border-[#EAF2FF] flex justify-between items-baseline">
                <span className="font-bold text-[#0A1F5C]">Estimated Total</span>
                <span className="text-2xl font-bold text-[#0B5FD9] font-mono-num">
                  ₹{Math.round(estimate.servicePricePaise / 100).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#F5F9FF] border border-[#DCE7F9] text-xs text-[#5B6B8C] flex items-start gap-2">
            <Info className="w-4 h-4 text-[#0B5FD9] shrink-0 mt-0.5" />
            <span>
              Online payment only. Cash and COD are disabled for Cooking so your chef can procure fresh ingredients immediately upon acceptance.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. WALL PAINTING & 3D WALL ART PAGE (Spec §6.5: Portfolio + Online Only)
 * ========================================================================== */
export function PaintingPage() {
  const { user, city } = useAuth();
  const { navigate } = useRouter();

  const [areaSqft, setAreaSqft] = useState(350);
  const [rooms, setRooms] = useState(2);
  const [finish, setFinish] = useState<'MATTE' | 'SATIN' | 'ROYAL_WASHABLE' | 'TEXTURE_3D'>('ROYAL_WASHABLE');
  const [referencePhotoUrl, setReferencePhotoUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [date, setDate] = useState('2026-11-21');
  const [time, setTime] = useState('10:00 AM');
  const [line1, setLine1] = useState('Flat 402, Sri Sai Residency, Madhapur');
  const [area, setArea] = useState('Madhapur');
  const [pincode, setPincode] = useState('500081');
  const [estimatePaise, setEstimatePaise] = useState(960000);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/home-services/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceSlug: 'wall-painting',
        quantity: 1,
        details: { subFlow: 'painting', areaSqft, rooms, finish },
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.estimate?.servicePricePaise !== undefined) {
          setEstimatePaise(d.estimate.servicePricePaise);
        }
      })
      .catch(() => {});
  }, [areaSqft, rooms, finish]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Reference photo must be under 5 MB.');
      return;
    }
    setUploading(true);
    setError(null);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch('/api/uploads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ dataUrl: reader.result, prefix: 'paint' }),
        });
        const d = await res.json();
        if (!res.ok) setError(d.error || 'Upload failed.');
        else setReferencePhotoUrl(d.url);
      } catch {
        setError('Could not upload photo.');
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      navigate('/login?next=/home-services/painting');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          categorySlug: 'home-services',
          serviceSlug: 'wall-painting',
          quantity: 1,
          scheduledDate: date,
          scheduledTime: time,
          address: { line1: line1.trim(), area: area.trim(), city, pincode: pincode.trim() },
          details: { subFlow: 'painting', areaSqft, rooms, finish, referencePhotoUrl },
        }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || 'Booking failed.');
      else navigate(`/book/pay?id=${encodeURIComponent(d.booking.id)}`);
    } catch {
      setError('Network error submitting painting booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 text-xs text-[#5B6B8C]">
        <Link to="/home-services" className="hover:text-[#0B5FD9] font-medium">
          Home Services
        </Link>
        <span>/</span>
        <span className="text-[#0A1F5C] font-semibold">Wall Painting & 3D Wall Art</span>
      </div>

      <section className="serva-card p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FD9] uppercase tracking-wide">
            <Paintbrush className="w-4 h-4" /> Wall Painting & 3D Printing
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0A1F5C] mt-1">
            Wall Painting & 3D Wall Art
          </h1>
          <p className="text-sm text-[#5B6B8C] mt-1">
            Browse real artist photos and walkthrough videos, pick a finish, and pay the full amount online.
          </p>
        </div>
        <span className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 inline-flex items-center gap-1.5">
          <CreditCard className="w-4 h-4" /> Full online payment only (No COD)
        </span>
      </section>

      <PortfolioGallery
        category="home-services"
        subCategory="painting"
        heading="Painter & 3D Wall Art Showcase"
        subtitle="Browse real photos and walkthrough videos from verified wall painters"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleBook} className="lg:col-span-7 serva-card p-6 space-y-5">
          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-[#DC2626] font-semibold">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="paint-sqft" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
                Estimated Wall Area (sq. ft.)
              </label>
              <input
                id="paint-sqft"
                type="number"
                min={50}
                max={20000}
                value={areaSqft}
                onChange={(e) => setAreaSqft(Math.max(50, Number(e.target.value)))}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm font-mono-num"
              />
            </div>

            <div>
              <label htmlFor="paint-rooms" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
                Number of Rooms / Accent Walls
              </label>
              <input
                id="paint-rooms"
                type="number"
                min={1}
                max={30}
                value={rooms}
                onChange={(e) => setRooms(Math.max(1, Number(e.target.value)))}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm font-mono-num"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#0A1F5C] mb-2">Paint Type / Finish</p>
            <div className="grid grid-cols-2 gap-2.5">
              {([
                { id: 'MATTE', label: 'Matte Interior' },
                { id: 'SATIN', label: 'Satin Sheen' },
                { id: 'ROYAL_WASHABLE', label: 'Royal Washable' },
                { id: 'TEXTURE_3D', label: '3D Wall Art / Texture' },
              ] as const).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFinish(f.id)}
                  className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                    finish === f.id
                      ? 'border-[#0B5FD9] bg-[#EAF2FF] text-[#0B5FD9]'
                      : 'border-[#DCE7F9] text-[#0A1F5C]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="paint-ref" className="block text-xs font-semibold text-[#0A1F5C] mb-1.5">
              Reference Wall Photo (optional, max 5 MB)
            </label>
            <label
              htmlFor="paint-ref"
              className="min-h-[46px] px-4 rounded-xl border border-dashed border-[#0B5FD9] bg-[#F5F9FF] flex items-center gap-2 text-xs font-semibold text-[#0B5FD9] cursor-pointer"
            >
              <ImageIcon className="w-4 h-4" />
              <span>
                {uploading
                  ? 'Uploading photo...'
                  : referencePhotoUrl
                  ? 'Reference photo uploaded ✓'
                  : 'Upload wall or design inspiration photo'}
              </span>
            </label>
            <input
              id="paint-ref"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoUpload}
              className="sr-only"
            />
          </div>

          <ScheduleAddressFields
            date={date}
            setDate={setDate}
            time={time}
            setTime={setTime}
            line1={line1}
            setLine1={setLine1}
            area={area}
            setArea={setArea}
            pincode={pincode}
            setPincode={setPincode}
          />

          <button type="submit" disabled={submitting} className="w-full serva-pill-btn">
            <span>{submitting ? 'Creating Painting Booking...' : 'Proceed to Online Payment'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <aside className="lg:col-span-5 serva-card p-6 space-y-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0A1F5C]">Painting Estimate</h2>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
              Estimated
            </span>
          </div>
          <p className="text-xs text-[#5B6B8C]">
            {areaSqft} sq. ft. · {rooms} room(s) · {finish.replace(/_/g, ' ')}
          </p>
          <div className="pt-3 border-t border-[#EAF2FF] flex justify-between items-baseline">
            <span className="text-sm font-bold text-[#0A1F5C]">Service price</span>
            <span className="text-2xl font-bold text-[#0B5FD9] font-mono-num">
              ₹{Math.round(estimatePaise / 100).toLocaleString('en-IN')}
            </span>
          </div>
          <p className="text-xs text-[#5B6B8C]">
            Full online payment required; no cash or cash on delivery accepted.
          </p>
        </aside>
      </div>
    </div>
  );
}
