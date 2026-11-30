import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Info, ShieldCheck, Sprout, Users, Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { Link, useRouter } from '../lib/router.tsx';

export interface AgriWorkTypeOption {
  id: string;
  name: string;
  telugu: string;
  baseAcreRatePaise: number;
  desc: string;
}

export const AGRI_WORK_TYPES: AgriWorkTypeOption[] = [
  {
    id: 'harvesting',
    name: 'Harvesting & Crop Cutting',
    telugu: 'కోత / పంట కోత',
    baseAcreRatePaise: 320000,
    desc: 'Cutting standing crop, gathering bunches, field sorting and bundling.',
  },
  {
    id: 'sowing',
    name: 'Sowing & Transplantation',
    telugu: 'వరి నాట్లు / విత్తనాలు నాటుట',
    baseAcreRatePaise: 280000,
    desc: 'Nursery seedling lifting, row transplantation and seed placement.',
  },
  {
    id: 'weeding',
    name: 'Weeding & Intercultural Operations',
    telugu: 'కలుపు తీత పనులు',
    baseAcreRatePaise: 220000,
    desc: 'Manual weed eradication, inter-row soil aeration and root weeding.',
  },
  {
    id: 'threshing',
    name: 'Threshing, Winnowing & Bagging',
    telugu: 'నూర్పిడి & తూర్పారబట్టుట',
    baseAcreRatePaise: 240000,
    desc: 'Grain separation from husk, winnowing, weighing, and gunny bag packing.',
  },
  {
    id: 'fertilizer',
    name: 'Fertilizer & Chemical Application',
    telugu: 'ఎరువులు / మందుల చల్లుట',
    baseAcreRatePaise: 160000,
    desc: 'Broadcast fertilizer dispersion, urea spreading and manual spray work.',
  },
  {
    id: 'land_prep',
    name: 'Land Preparation & Bund Formation',
    telugu: 'గట్లు వేయుట / మడి కట్టుట',
    baseAcreRatePaise: 250000,
    desc: 'Field bund plastering, ridge formation, channel cutting & water path maintenance.',
  },
  {
    id: 'orchard',
    name: 'Pruning & Orchard Maintenance',
    telugu: 'తోట సంరక్షణ & కత్తిరింపులు',
    baseAcreRatePaise: 260000,
    desc: 'Horticulture pruning, plant staking, weed clearing & fruit picking.',
  },
  {
    id: 'general_labour',
    name: 'General Farm Field Labour',
    telugu: 'సాధారణ వ్యవసాయ పనులు',
    baseAcreRatePaise: 200000,
    desc: 'Farm clearance, manual tractor loading, canal desilting and field support.',
  },
];

export const AGRI_CROP_OPTIONS = [
  'Paddy (Rice)',
  'Cotton',
  'Chilli / Mirchi',
  'Maize (Corn)',
  'Sugarcane',
  'Groundnut & Pulses',
  'Horticulture & Vegetables',
  'Mango & Citrus Orchards',
  'Other Crop',
];

interface AgriServiceOption {
  id: string;
  slug: string;
  name: string;
  category: string;
  ratePaise: number;
  unitLabel: string;
  requiresPesticideNotice?: boolean;
}

interface AgriMachinery {
  id: string;
  name: string;
  hourlyRatePaise: number;
  dailyRatePaise: number;
  perAcreRatePaise: number;
  operatorFeePaise: number;
}

export function AgricultureFlowPage({ entryPath }: { entryPath: 'workers' | 'services' | 'machinery' }) {
  const { user } = useAuth();
  const { navigate } = useRouter();

  const [services, setServices] = useState<AgriServiceOption[]>([]);
  const [machinery, setMachinery] = useState<AgriMachinery[]>([]);

  const [mode, setMode] = useState<'WORKERS' | 'SERVICES' | 'MACHINERY'>(
    entryPath === 'workers' ? 'WORKERS' : entryPath === 'machinery' ? 'MACHINERY' : 'SERVICES'
  );
  const [selectedServiceId, setSelectedServiceId] = useState('ag-drone');
  const [cropType, setCropType] = useState('Paddy (Rice)');
  const [customCrop, setCustomCrop] = useState('');
  const [workType, setWorkType] = useState('Harvesting & Crop Cutting');
  const [areaValue, setAreaValue] = useState(2);
  const [areaUnit, setAreaUnit] = useState<'ACRES' | 'GUNTAS' | 'HECTARES'>('ACRES');
  const [workerCount, setWorkerCount] = useState(entryPath === 'workers' ? 5 : 0);
  const [workerDays, setWorkerDays] = useState(1);
  const [combineMachinery, setCombineMachinery] = useState(entryPath === 'machinery');
  const [selectedMachineId, setSelectedMachineId] = useState('m-tractor');
  const [machineryBilling, setMachineryBilling] = useState<'HOURLY' | 'DAILY' | 'PER_ACRE'>('HOURLY');
  const [machineryDuration, setMachineryDuration] = useState(4); // Default 4 hours
  const [includeOperator, setIncludeOperator] = useState(true);
  const [isRecurring, setIsRecurring] = useState(false);

  // Dynamic Agri Wage Settings (Synchronized with Admin Panel)
  const [agriWageSettings, setAgriWageSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('serva_agri_wage_settings');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return {
      workerDailyWagePaise: 60000, // ₹600 / worker / day
      tractorHourlyPaise: 90000, // ₹900 / hr
      droneHourlyPaise: 80000, // ₹800 / hr
      harvesterHourlyPaise: 180000, // ₹1,800 / hr
      operatorHourlyPaise: 30000, // ₹300 / hr
    };
  });

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'serva_agri_wage_settings' && e.newValue) {
        try {
          setAgriWageSettings(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Farm location
  const [village, setVillage] = useState('Miryalaguda');
  const [mandal, setMandal] = useState('Miryalaguda');
  const [district, setDistrict] = useState('Nalgonda');
  const [scheduledDate, setScheduledDate] = useState('2026-11-23');
  const [scheduledTime, setScheduledTime] = useState('07:00 AM');

  // Conditional Service-Specific Extra Questions (Test 11)
  const [sprayMaterial, setSprayMaterial] = useState('Organic Neem & Micronutrient Foliar');
  const [windWindow, setWindWindow] = useState('Early morning calm wind');
  const [cropMoisture, setCropMoisture] = useState('Dry & standing crop');
  const [ploughImplement, setPloughImplement] = useState('Rotavator (2 passes)');
  const [dripSpacing, setDripSpacing] = useState('4 ft row spacing · Borewell supply');
  const [cottonRound, setCottonRound] = useState('1st Picking');
  const [cattleCount, setCattleCount] = useState(12);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(entryPath === 'workers' ? 'WORKERS' : entryPath === 'machinery' ? 'MACHINERY' : 'SERVICES');
    if (entryPath === 'workers' && workerCount === 0) setWorkerCount(5);
    if (entryPath === 'machinery') setCombineMachinery(true);
  }, [entryPath]);

  useEffect(() => {
    fetch('/api/agriculture/catalog')
      .then((r) => r.json())
      .then((d) => {
        setServices(d.services ?? []);
        setMachinery(d.machinery ?? []);
      })
      .catch(() => {});
  }, []);

  const selectedService = useMemo(
    () => services.find((s) => s.id === selectedServiceId) ?? services[0],
    [services, selectedServiceId]
  );

  const selectedWorkTypeObj = useMemo(
    () => AGRI_WORK_TYPES.find((w) => w.name === workType) || AGRI_WORK_TYPES[0],
    [workType]
  );

  // Live area conversion (1 acre = 40 guntas, 1 hectare ≈ 2.47 acres — Test 11)
  const convertedArea = useMemo(() => {
    const val = Math.max(0.1, areaValue || 1);
    const acres = areaUnit === 'GUNTAS' ? val / 40 : areaUnit === 'HECTARES' ? val * 2.47 : val;
    return {
      acres: acres.toFixed(2),
      guntas: (acres * 40).toFixed(0),
      hectares: (acres / 2.47).toFixed(2),
    };
  }, [areaValue, areaUnit]);

  const activeMachine = useMemo(
    () => machinery.find((m) => m.id === selectedMachineId) ?? machinery[0],
    [machinery, selectedMachineId]
  );

  const estimateCalculation = useMemo(() => {
    let workerSubtotal = 0;
    const activeWorkers = mode === 'WORKERS' ? Math.max(5, Math.min(20, workerCount || 5)) : 0;
    const acresNum = Math.max(0.1, Number(convertedArea.acres));
    const baseAcreRatePaise = selectedWorkTypeObj.baseAcreRatePaise;

    if (activeWorkers > 0) {
      // Wages are decided based on team size and plot size, NOT per worker per day
      // 5 workers: base factor (1.0). Scales smoothly with deployed crew size up to 20 workers.
      const crewScaleMultiplier = 1 + ((activeWorkers - 5) * 0.06);
      workerSubtotal = Math.round(baseAcreRatePaise * acresNum * crewScaleMultiplier);
    }

    let serviceSubtotal = 0;
    if (mode === 'SERVICES' && selectedService) {
      const isPerAcre = selectedService.unitLabel.includes('acre');
      serviceSubtotal = Math.round(isPerAcre ? selectedService.ratePaise * Number(convertedArea.acres) : selectedService.ratePaise);
    }

    let machinerySubtotal = 0;
    let operatorSubtotal = 0;
    if (mode === 'MACHINERY') {
      const hourlyRate = activeMachine?.hourlyRatePaise || agriWageSettings.tractorHourlyPaise || 90000;
      if (machineryBilling === 'HOURLY') {
        machinerySubtotal = hourlyRate * machineryDuration;
        if (includeOperator) {
          operatorSubtotal = (activeMachine?.operatorFeePaise || agriWageSettings.operatorHourlyPaise || 30000) * machineryDuration;
        }
      } else if (machineryBilling === 'DAILY') {
        const dailyRate = activeMachine?.dailyRatePaise || 600000;
        machinerySubtotal = dailyRate * machineryDuration;
        if (includeOperator) {
          operatorSubtotal = (activeMachine?.operatorFeePaise || 30000) * 8 * machineryDuration;
        }
      } else {
        const acreRate = activeMachine?.perAcreRatePaise || 85000;
        machinerySubtotal = Math.round(acreRate * Number(convertedArea.acres));
        if (includeOperator) {
          operatorSubtotal = activeMachine?.operatorFeePaise || 30000;
        }
      }
    }

    const travelFee = 15000; // ₹150
    const platformFee = 5000; // ₹50
    const totalPaise = workerSubtotal + serviceSubtotal + machinerySubtotal + operatorSubtotal + travelFee + platformFee;

    return {
      activeWorkers,
      baseAcreRatePaise,
      workerSubtotal,
      serviceSubtotal,
      machinerySubtotal,
      operatorSubtotal,
      travelFee,
      platformFee,
      totalPaise,
    };
  }, [
    workerCount,
    mode,
    selectedWorkTypeObj,
    selectedService,
    convertedArea.acres,
    activeMachine,
    machineryBilling,
    machineryDuration,
    includeOperator,
    agriWageSettings,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      navigate(`/login?next=/agriculture/${entryPath}`);
      return;
    }

    const serviceSpecific: Record<string, unknown> = {};
    if (mode === 'SERVICES' && selectedService) {
      if (selectedService.slug === 'drone-spraying') {
        serviceSpecific.sprayMaterial = sprayMaterial;
        serviceSpecific.windWindow = windWindow;
      } else if (selectedService.slug === 'paddy-harvesting') {
        serviceSpecific.cropMoisture = cropMoisture;
      } else if (selectedService.slug === 'ploughing-rotavator') {
        serviceSpecific.ploughImplement = ploughImplement;
      } else if (selectedService.slug === 'drip-irrigation') {
        serviceSpecific.dripSpacing = dripSpacing;
      } else if (selectedService.slug === 'cotton-picking') {
        serviceSpecific.cottonRound = cottonRound;
      } else if (selectedService.slug === 'dairy-farm-cleaning') {
        serviceSpecific.cattleCount = cattleCount;
      }
    }

    setSubmitting(true);
    try {
      const effectiveCrop = cropType === 'Other Crop' ? (customCrop.trim() || 'Other Crop') : cropType;
      const res = await fetch('/api/agriculture/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          entryMode: mode,
          serviceId: mode === 'SERVICES' ? selectedServiceId : undefined,
          cropType: effectiveCrop,
          workType: mode === 'WORKERS' ? workType : undefined,
          areaValue,
          areaUnit,
          workerCount: mode === 'WORKERS' ? Math.max(5, Math.min(20, workerCount || 5)) : 0,
          workerDays: 1,
          machineId: mode === 'MACHINERY' ? selectedMachineId : undefined,
          machineryBilling: mode === 'MACHINERY' ? machineryBilling : undefined,
          machineryDuration: mode === 'MACHINERY' ? machineryDuration : undefined,
          includeOperator: mode === 'MACHINERY' ? includeOperator : undefined,
          isRecurring,
          location: { village, mandal, district },
          scheduledDate,
          scheduledTime,
          serviceSpecific: mode === 'SERVICES' ? serviceSpecific : undefined,
        }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || 'Could not submit agriculture booking.');
      else navigate(`/book/pay?id=${encodeURIComponent(d.booking.id)}`);
    } catch {
      setError('Network error submitting agriculture request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-[#5B6B8C]">
        <div className="flex items-center gap-2">
          <Link to="/agriculture" className="hover:text-[#0B5FD9] font-medium">
            Agriculture
          </Link>
          <span>/</span>
          <span className="text-[#0A1F5C] font-semibold">
            {mode === 'WORKERS'
              ? 'Book Agricultural Workers'
              : mode === 'MACHINERY'
              ? 'Rent Agricultural Machinery'
              : 'Book Agricultural Services'}
          </span>
        </div>
        <Link to="/agriculture" className="text-xs text-[#0B5FD9] font-bold hover:underline">
          ← Back to Agriculture Overview
        </Link>
      </div>

      {/* Sub-Category Navigation: Distinct Dedicated Pages */}
      <div className="p-1.5 rounded-2xl bg-[#F4F7FC] border border-[#DCE7F9] flex flex-wrap gap-1.5">
        <Link
          to="/agriculture/workers"
          className={`flex-1 min-h-[44px] px-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            mode === 'WORKERS'
              ? 'bg-[#16A34A] text-white shadow-xs'
              : 'bg-white text-[#0A1F5C] hover:bg-green-50/50 border border-transparent'
          }`}
        >
          <Users className="w-4 h-4 shrink-0" />
          <span>1. Book Workers Crew</span>
        </Link>
        <Link
          to="/agriculture/services"
          className={`flex-1 min-h-[44px] px-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            mode === 'SERVICES'
              ? 'bg-[#16A34A] text-white shadow-xs'
              : 'bg-white text-[#0A1F5C] hover:bg-green-50/50 border border-transparent'
          }`}
        >
          <Sprout className="w-4 h-4 shrink-0" />
          <span>2. Book Farm Services</span>
        </Link>
        <Link
          to="/agriculture/machinery"
          className={`flex-1 min-h-[44px] px-3.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
            mode === 'MACHINERY'
              ? 'bg-[#16A34A] text-white shadow-xs'
              : 'bg-white text-[#0A1F5C] hover:bg-green-50/50 border border-transparent'
          }`}
        >
          <Wrench className="w-4 h-4 shrink-0" />
          <span>3. Rent Machinery</span>
        </Link>
      </div>

      {/* Mode Sub-Category Hero Banner */}
      {mode === 'WORKERS' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-green-200 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
            <Users className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h1 className="text-base sm:text-lg font-extrabold text-[#0A1F5C]">
              Book Agricultural Workers Crew
            </h1>
            <p className="text-xs text-[#5B6B8C]">
              Hire verified farm labour teams for harvesting, sowing, weeding, and farm operations. Wages are decided strictly on plot size and team size contract (Min 5, Max 20 workers).
            </p>
          </div>
        </div>
      )}

      {mode === 'SERVICES' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-green-200 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
            <Sprout className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h1 className="text-base sm:text-lg font-extrabold text-[#0A1F5C]">
              Book Agricultural Farm Services
            </h1>
            <p className="text-xs text-[#5B6B8C]">
              Precision drone spraying, rotavator ploughing, drip irrigation, and mechanised farm services with upfront per-acre transparent pricing.
            </p>
          </div>
        </div>
      )}

      {mode === 'MACHINERY' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-green-200 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
            <Wrench className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h1 className="text-base sm:text-lg font-extrabold text-[#0A1F5C]">
              Rent Agricultural Machinery & Implements
            </h1>
            <p className="text-xs text-[#5B6B8C]">
              Rent tractors, combine harvesters, agricultural spraying drones, and rotavators with certified operators on hourly, daily, or per-acre basis.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 serva-card p-6 space-y-5">
          {error && (
            <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-[#DC2626] font-semibold">
              {error}
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              MODE 1: WORKERS ONLY (Dedicated Field Workers Crew Flow)
             ════════════════════════════════════════════════════════════════ */}
          {mode === 'WORKERS' && (
            <div className="space-y-5">
              {/* Crop & Work Type */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold text-[#0A1F5C] flex items-center gap-1.5 uppercase tracking-wide">
                    <Sprout className="w-4 h-4 text-[#16A34A]" />
                    <span>Crop & Farm Operation</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#16A34A] bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                    1 Acre = 40 Guntas = 0.405 Hectare
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Type of Crop */}
                  <div>
                    <label htmlFor="ag-crop" className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                      Type of Crop (పంట రకం) *
                    </label>
                    <select
                      id="ag-crop"
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                    >
                      {AGRI_CROP_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {cropType === 'Other Crop' && (
                      <input
                        type="text"
                        value={customCrop}
                        onChange={(e) => setCustomCrop(e.target.value)}
                        placeholder="Enter crop name (e.g. Turmeric, Chilli, Soyabean)"
                        className="w-full mt-2 min-h-[40px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white"
                      />
                    )}
                  </div>

                  {/* Type of Work */}
                  <div>
                    <label htmlFor="ag-work-type" className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                      Type of Work (పని రకం) *
                    </label>
                    <select
                      id="ag-work-type"
                      value={workType}
                      onChange={(e) => setWorkType(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                    >
                      {AGRI_WORK_TYPES.map((w) => (
                        <option key={w.id} value={w.name}>
                          {w.name} ({w.telugu})
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-[#5B6B8C] mt-1 font-medium">
                      {selectedWorkTypeObj.desc}
                    </p>
                  </div>
                </div>

                {/* Farm Area & Unit */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#EAF2FF]">
                  <div className="sm:col-span-2">
                    <label htmlFor="ag-area-val" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Farm Plot Size *
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="ag-area-val"
                        type="number"
                        step="0.1"
                        min="0.1"
                        value={areaValue}
                        onChange={(e) => setAreaValue(Math.max(0.1, Number(e.target.value)))}
                        className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm font-mono-num font-bold text-[#0A1F5C] bg-white"
                      />
                      <div className="flex gap-1">
                        {[1, 2, 5, 10].map((ac) => (
                          <button
                            key={ac}
                            type="button"
                            onClick={() => {
                              setAreaValue(ac);
                              setAreaUnit('ACRES');
                            }}
                            className={`min-h-[44px] px-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                              areaValue === ac && areaUnit === 'ACRES'
                                ? 'bg-[#16A34A] text-white shadow-xs'
                                : 'bg-white border border-[#DCE7F9] text-[#5B6B8C] hover:text-[#0A1F5C]'
                            }`}
                          >
                            {ac} ac
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ag-area-unit" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                      Area Unit
                    </label>
                    <select
                      id="ag-area-unit"
                      value={areaUnit}
                      onChange={(e) => setAreaUnit(e.target.value as 'ACRES' | 'GUNTAS' | 'HECTARES')}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                    >
                      <option value="ACRES">Acres</option>
                      <option value="GUNTAS">Guntas (40 / acre)</option>
                      <option value="HECTARES">Hectares (2.47 ac)</option>
                    </select>
                  </div>
                </div>

                <p className="text-xs font-mono-num text-[#16A34A] font-semibold bg-white p-2.5 rounded-xl border border-green-100 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>
                    Equivalent Area: <strong>{convertedArea.acres} acres</strong> = {convertedArea.guntas} guntas ={' '}
                    {convertedArea.hectares} hectares
                  </span>
                </p>
              </div>

              {/* Workers Team Size Dropdown & Contract Pricing */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <label htmlFor="ag-workers-dropdown" className="text-xs font-bold text-[#0A1F5C] flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#16A34A]" />
                      <span>Number of Workers Needed (Min 5 to Max 20 Personals)</span>
                    </label>
                    <p className="text-[11px] text-[#5B6B8C]">
                      Wages are decided based on team size and plot size. It is not based on per worker per day.
                    </p>
                  </div>

                  <span className="px-2.5 py-1 rounded-xl bg-green-50 border border-green-200 text-xs font-bold text-[#16A34A]">
                    ₹{Math.round(selectedWorkTypeObj.baseAcreRatePaise / 100).toLocaleString('en-IN')} / acre (Base Rate)
                  </span>
                </div>

                {/* Dropdown Button for Worker Team Size (Min 5, Max 20) */}
                <div className="space-y-3 p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                    <div>
                      <label htmlFor="ag-workers-dropdown" className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                        Select Number of Workers (Dropdown) *
                      </label>
                      <select
                        id="ag-workers-dropdown"
                        value={Math.max(5, Math.min(20, workerCount || 5))}
                        onChange={(e) => setWorkerCount(Number(e.target.value))}
                        className="w-full min-h-[46px] px-3.5 rounded-xl border-2 border-[#16A34A] bg-white text-sm font-bold text-[#0A1F5C] shadow-xs cursor-pointer focus:ring-2 focus:ring-[#16A34A]"
                      >
                        {Array.from({ length: 16 }, (_, i) => i + 5).map((num) => (
                          <option key={num} value={num}>
                            {num} Workers {num === 5 ? '(Minimum - 5 Workers)' : num === 10 ? '(Standard Farm Crew)' : num === 15 ? '(Heavy Harvest Crew)' : num === 20 ? '(Maximum - 20 Workers)' : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Quick Selection Pills */}
                    <div>
                      <span className="block text-xs font-semibold text-[#5B6B8C] mb-1.5">Quick Select Team Size:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {[5, 8, 10, 15, 20].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setWorkerCount(preset)}
                            className={`min-h-[36px] px-3 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                              workerCount === preset
                                ? 'bg-[#16A34A] text-white shadow-xs'
                                : 'bg-white border border-[#DCE7F9] text-[#0A1F5C] hover:bg-slate-100'
                            }`}
                          >
                            {preset} workers
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Plot Size & Team Size Contract Card */}
                  <div className="p-4 rounded-xl bg-white border border-green-200 shadow-xs space-y-2.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
                        <span className="text-xs font-bold text-[#0A1F5C]">
                          Agricultural Labour Contract Package
                        </span>
                      </div>
                      <span className="font-mono-num font-extrabold text-[#16A34A] text-base">
                        ₹{(estimateCalculation.workerSubtotal / 100).toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-[#5B6B8C] pt-2 border-t border-slate-100">
                      <div>
                        <span className="block text-[#0A1F5C] font-semibold">Crop & Work</span>
                        <span>{cropType === 'Other Crop' ? (customCrop || 'Other') : cropType} &bull; {selectedWorkTypeObj.name}</span>
                      </div>
                      <div>
                        <span className="block text-[#0A1F5C] font-semibold">Plot Size</span>
                        <span>{convertedArea.acres} Acres ({convertedArea.guntas} Guntas)</span>
                      </div>
                      <div>
                        <span className="block text-[#0A1F5C] font-semibold">Team Size</span>
                        <span>{estimateCalculation.activeWorkers} Workers Crew (Min 5, Max 20)</span>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-green-50/70 border border-green-100 text-[11px] text-green-900 flex items-start gap-2">
                      <Info className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                      <span>
                        Wages are calibrated strictly based on your plot size ({convertedArea.acres} acres) and team size ({estimateCalculation.activeWorkers} workers). Not based on per worker per day wages.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              MODE 2: SERVICES ONLY (Dedicated Farm Services Flow)
             ════════════════════════════════════════════════════════════════ */}
          {mode === 'SERVICES' && (
            <div className="space-y-4">
              <div>
                <label htmlFor="ag-svc" className="block text-xs font-bold uppercase text-[#5B6B8C] mb-1.5">
                  Select Agricultural Operation
                </label>
                <select
                  id="ag-svc"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — Est. ₹{Math.round(s.ratePaise / 100)} {s.unitLabel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Service-specific conditional fields ONLY for chosen service (Test 11) */}
              {selectedService?.slug === 'drone-spraying' && (
                <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9] space-y-3">
                  <p className="text-xs font-bold text-[#0A1F5C]">Drone Spraying Details</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="ag-spray" className="block text-xs font-semibold text-[#5B6B8C] mb-1">
                        Spray Material / Pesticide / Nutrient
                      </label>
                      <input
                        id="ag-spray"
                        type="text"
                        value={sprayMaterial}
                        onChange={(e) => setSprayMaterial(e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="ag-wind" className="block text-xs font-semibold text-[#5B6B8C] mb-1">
                        Preferred Spraying Window
                      </label>
                      <input
                        id="ag-wind"
                        type="text"
                        value={windWindow}
                        onChange={(e) => setWindWindow(e.target.value)}
                        className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white"
                      />
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      Pesticide Safety Notice: All drone spraying follows DGCA & CIB&RC safety regulations, approved dosage guidelines, and protective gear protocols.
                    </span>
                  </div>
                </div>
              )}

              {selectedService?.slug === 'paddy-harvesting' && (
                <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9]">
                  <label htmlFor="ag-moist" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Paddy Field & Moisture Condition
                  </label>
                  <input
                    id="ag-moist"
                    type="text"
                    value={cropMoisture}
                    onChange={(e) => setCropMoisture(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white"
                  />
                </div>
              )}

              {selectedService?.slug === 'ploughing-rotavator' && (
                <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9]">
                  <label htmlFor="ag-plough" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Soil Type & Implement Preference
                  </label>
                  <input
                    id="ag-plough"
                    type="text"
                    value={ploughImplement}
                    onChange={(e) => setPloughImplement(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white"
                  />
                </div>
              )}

              {selectedService?.slug === 'drip-irrigation' && (
                <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9]">
                  <label htmlFor="ag-drip" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Row Spacing & Water Source
                  </label>
                  <input
                    id="ag-drip"
                    type="text"
                    value={dripSpacing}
                    onChange={(e) => setDripSpacing(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white"
                  />
                </div>
              )}

              {selectedService?.slug === 'cotton-picking' && (
                <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9]">
                  <label htmlFor="ag-cotton" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Cotton Picking Round
                  </label>
                  <input
                    id="ag-cotton"
                    type="text"
                    value={cottonRound}
                    onChange={(e) => setCottonRound(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white"
                  />
                </div>
              )}

              {selectedService?.slug === 'dairy-farm-cleaning' && (
                <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9]">
                  <label htmlFor="ag-cattle" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Cattle / Livestock Count
                  </label>
                  <input
                    id="ag-cattle"
                    type="number"
                    min={1}
                    max={500}
                    value={cattleCount}
                    onChange={(e) => setCattleCount(Math.max(1, Number(e.target.value)))}
                    className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm font-mono-num bg-white"
                  />
                </div>
              )}

              {/* Crop & Land Size for Service */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold text-[#0A1F5C] flex items-center gap-1.5 uppercase tracking-wide">
                    <Sprout className="w-4 h-4 text-[#16A34A]" />
                    <span>Crop & Farm Land Size</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#16A34A] bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                    1 Acre = 40 Guntas = 0.405 Hectare
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="ag-svc-crop" className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                      Type of Crop (పంట రకం) *
                    </label>
                    <select
                      id="ag-svc-crop"
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                    >
                      {AGRI_CROP_OPTIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ag-svc-area" className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                      Farm Area Value *
                    </label>
                    <input
                      id="ag-svc-area"
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={areaValue}
                      onChange={(e) => setAreaValue(Math.max(0.1, Number(e.target.value)))}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm font-mono-num font-bold text-[#0A1F5C] bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="ag-svc-unit" className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                      Area Unit
                    </label>
                    <select
                      id="ag-svc-unit"
                      value={areaUnit}
                      onChange={(e) => setAreaUnit(e.target.value as 'ACRES' | 'GUNTAS' | 'HECTARES')}
                      className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                    >
                      <option value="ACRES">Acres</option>
                      <option value="GUNTAS">Guntas (40 / acre)</option>
                      <option value="HECTARES">Hectares (2.47 ac)</option>
                    </select>
                  </div>
                </div>

                <p className="text-xs font-mono-num text-[#16A34A] font-semibold bg-white p-2.5 rounded-xl border border-green-100 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>
                    Equivalent Area: <strong>{convertedArea.acres} acres</strong> = {convertedArea.guntas} guntas ={' '}
                    {convertedArea.hectares} hectares
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              MODE 3: MACHINERY ONLY (Dedicated Machinery & Equipment Flow)
             ════════════════════════════════════════════════════════════════ */}
          {mode === 'MACHINERY' && (
            <div className="space-y-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F5F9FF] border border-[#DCE7F9] space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold text-[#0A1F5C] flex items-center gap-1.5 uppercase tracking-wide">
                    <Wrench className="w-4 h-4 text-[#16A34A]" />
                    <span>Machinery Model & Hourly Billing</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0B5FD9] text-[11px] font-bold">
                    Hourly Basis Preferred
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="ag-mach" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
                      Machinery Model
                    </label>
                    <select
                      id="ag-mach"
                      value={selectedMachineId}
                      onChange={(e) => setSelectedMachineId(e.target.value)}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                    >
                      {machinery.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} — ₹{Math.round(m.hourlyRatePaise / 100)}/hr (Hourly Basis)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ag-mbill" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
                      Billing Basis
                    </label>
                    <select
                      id="ag-mbill"
                      value={machineryBilling}
                      onChange={(e) => setMachineryBilling(e.target.value as 'HOURLY' | 'DAILY' | 'PER_ACRE')}
                      className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                    >
                      <option value="HOURLY">Hourly Basis (Recommended)</option>
                      <option value="DAILY">Daily Basis</option>
                      <option value="PER_ACRE">Per Acre Basis</option>
                    </select>
                  </div>
                </div>

                {/* Hourly Duration Selector */}
                {machineryBilling === 'HOURLY' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <label htmlFor="ag-mdur" className="text-xs font-bold text-[#0A1F5C]">
                        Machinery Hours (Hourly Basis)
                      </label>
                      <div className="flex gap-1.5">
                        {[2, 4, 6, 8].map((hrs) => (
                          <button
                            key={hrs}
                            type="button"
                            onClick={() => setMachineryDuration(hrs)}
                            className={`min-h-[32px] px-2.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                              machineryDuration === hrs
                                ? 'bg-[#0B5FD9] text-white shadow-xs'
                                : 'bg-white border border-[#DCE7F9] text-[#5B6B8C] hover:text-[#0A1F5C]'
                            }`}
                          >
                            {hrs} Hours
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        id="ag-mdur"
                        type="number"
                        min={1}
                        max={100}
                        value={machineryDuration}
                        onChange={(e) => setMachineryDuration(Math.max(1, Number(e.target.value)))}
                        className="w-32 min-h-[42px] px-3 rounded-xl border border-[#DCE7F9] text-sm font-mono-num font-bold text-[#0A1F5C] bg-white"
                      />
                      <span className="text-xs text-[#5B6B8C]">
                        operational hours @ ₹{Math.round((activeMachine?.hourlyRatePaise || 90000) / 100)} / hr
                      </span>
                    </div>
                  </div>
                )}

                {machineryBilling === 'DAILY' && (
                  <div>
                    <label htmlFor="ag-mdur-daily" className="block text-xs font-semibold text-[#0A1F5C] mb-1">
                      Machinery Duration (Days)
                    </label>
                    <input
                      id="ag-mdur-daily"
                      type="number"
                      min={1}
                      max={60}
                      value={machineryDuration}
                      onChange={(e) => setMachineryDuration(Math.max(1, Number(e.target.value)))}
                      className="w-32 min-h-[42px] px-3 rounded-xl border border-[#DCE7F9] text-sm font-mono-num font-bold text-[#0A1F5C] bg-white"
                    />
                  </div>
                )}

                {/* Operator Checkbox with Hourly Operator Rate */}
                <div className="pt-2 border-t border-blue-100 flex items-center justify-between flex-wrap gap-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#0A1F5C] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeOperator}
                      onChange={(e) => setIncludeOperator(e.target.checked)}
                      className="w-4 h-4 accent-[#0B5FD9]"
                    />
                    <span>Include Trained Machine Operator / Driver</span>
                  </label>
                  <span className="text-xs font-bold text-[#0B5FD9]">
                    +₹{Math.round((activeMachine?.operatorFeePaise || 30000) / 100)} / hr operator wage
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-blue-100">
                  <span className="text-[#5B6B8C]">Machinery + Operator Subtotal:</span>
                  <span className="font-mono-num font-extrabold text-[#0B5FD9] text-sm">
                    ₹{((estimateCalculation.machinerySubtotal + estimateCalculation.operatorSubtotal) / 100).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Crop & Land Details for Machinery */}
              <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ag-m-crop" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Type of Crop (పంట రకం)
                  </label>
                  <select
                    id="ag-m-crop"
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#DCE7F9] text-sm bg-white font-semibold text-[#0A1F5C]"
                  >
                    {AGRI_CROP_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="ag-m-area" className="block text-xs font-bold text-[#0A1F5C] mb-1">
                    Plot Size (Acres)
                  </label>
                  <input
                    id="ag-m-area"
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={areaValue}
                    onChange={(e) => setAreaValue(Math.max(0.1, Number(e.target.value)))}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#DCE7F9] text-sm font-mono-num bg-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              COMMON: Location & Schedule (Village, Mandal, District & Date)
             ════════════════════════════════════════════════════════════════ */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-3 pt-3">
            <span className="text-xs font-bold uppercase text-[#5B6B8C] block">
              Farm Location & Schedule
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                aria-label="Village"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder="Village"
                className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-medium"
              />
              <input
                type="text"
                aria-label="Mandal"
                value={mandal}
                onChange={(e) => setMandal(e.target.value)}
                placeholder="Mandal"
                className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-medium"
              />
              <input
                type="text"
                aria-label="District"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="District"
                className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center pt-1">
              <input
                type="date"
                aria-label="Scheduled Date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-medium"
              />
              <select
                aria-label="Time Window"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="min-h-[44px] px-3.5 rounded-xl border border-[#DCE7F9] text-sm bg-white font-medium"
              >
                {['06:00 AM', '07:00 AM', '09:00 AM', '03:00 PM', '05:00 PM'].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#0A1F5C] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isRecurring}
                  onChange={(e) => setIsRecurring(e.target.checked)}
                  className="w-4 h-4 accent-[#16A34A]"
                />
                <span>Recurring seasonal booking</span>
              </label>
            </div>
          </div>

          <button type="submit" disabled={submitting} className="w-full serva-pill-btn">
            <span>
              {submitting
                ? 'Submitting Request...'
                : mode === 'WORKERS'
                ? `Review Worker Crew Estimate (₹${(estimateCalculation.totalPaise / 100).toLocaleString('en-IN')}) & Submit`
                : mode === 'MACHINERY'
                ? `Review Machinery Rental Estimate (₹${(estimateCalculation.totalPaise / 100).toLocaleString('en-IN')}) & Submit`
                : `Review Farm Service Estimate (₹${(estimateCalculation.totalPaise / 100).toLocaleString('en-IN')}) & Submit`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* ── Farm Estimate Itemized Sidebar (Dedicated per Mode) ── */}
        <aside className="lg:col-span-4 serva-card p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#EAF2FF] pb-3">
            <div>
              <h2 className="text-lg font-bold text-[#0A1F5C]">
                {mode === 'WORKERS'
                  ? 'Crew Estimate'
                  : mode === 'MACHINERY'
                  ? 'Machinery Estimate'
                  : 'Service Estimate'}
              </h2>
              <p className="text-[11px] text-[#5B6B8C]">
                {mode === 'WORKERS'
                  ? 'Plot & team size contract calculation'
                  : mode === 'MACHINERY'
                  ? 'Hourly equipment & operator fee'
                  : 'Transparent per-acre rate calculation'}
              </p>
            </div>
            <span className="text-xs font-extrabold text-[#16A34A] bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
              Live Total
            </span>
          </div>

          <p className="text-xs text-[#5B6B8C]">
            Crop: <strong className="text-[#0A1F5C]">{cropType === 'Other Crop' ? (customCrop || 'Other') : cropType}</strong>
            {mode === 'WORKERS' && (
              <>
                {' '}&bull; Work: <strong className="text-[#0A1F5C]">{selectedWorkTypeObj.name}</strong>
              </>
            )}
            {mode === 'SERVICES' && selectedService && (
              <>
                {' '}&bull; Service: <strong className="text-[#0A1F5C]">{selectedService.name}</strong>
              </>
            )}
            {mode === 'MACHINERY' && activeMachine && (
              <>
                {' '}&bull; Model: <strong className="text-[#0A1F5C]">{activeMachine.name}</strong>
              </>
            )}
            {' '}&bull; Area:{' '}
            <strong className="text-[#0A1F5C]">
              {convertedArea.acres} ac ({convertedArea.guntas} guntas)
            </strong>
          </p>

          {/* Itemized Line Items for Dedicated Mode */}
          <div className="space-y-3 pt-2 text-xs">
            {mode === 'WORKERS' && (
              <div className="p-3 rounded-xl bg-[#F8FAFD] border border-[#EAF2FF] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0A1F5C]">Agricultural Field Labour</span>
                  <span className="font-bold text-[#16A34A] font-mono-num">
                    ₹{(estimateCalculation.workerSubtotal / 100).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[11px] text-[#5B6B8C]">
                  {selectedWorkTypeObj.name} &bull; {convertedArea.acres} ac &bull; {estimateCalculation.activeWorkers} workers team (Plot & Team Size Contract)
                </p>
              </div>
            )}

            {mode === 'SERVICES' && selectedService && (
              <div className="p-3 rounded-xl bg-[#F8FAFD] border border-[#EAF2FF] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0A1F5C]">Farm Service ({selectedService.name})</span>
                  <span className="font-bold text-[#0B5FD9] font-mono-num">
                    ₹{(estimateCalculation.serviceSubtotal / 100).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[11px] text-[#5B6B8C]">
                  {convertedArea.acres} acres @ ₹{Math.round(selectedService.ratePaise / 100)} {selectedService.unitLabel}
                </p>
              </div>
            )}

            {mode === 'MACHINERY' && (
              <div className="p-3 rounded-xl bg-[#F8FAFD] border border-[#EAF2FF] space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0A1F5C]">Machinery Rental ({machineryBilling === 'HOURLY' ? 'Hourly Basis' : machineryBilling})</span>
                  <span className="font-bold text-[#0B5FD9] font-mono-num">
                    ₹{((estimateCalculation.machinerySubtotal + estimateCalculation.operatorSubtotal) / 100).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[11px] text-[#5B6B8C]">
                  {activeMachine?.name} &bull; {machineryDuration} {machineryBilling === 'HOURLY' ? 'hours' : 'units'} @ ₹{Math.round((activeMachine?.hourlyRatePaise || 90000) / 100)}/hr
                  {includeOperator && ` (+ ₹${Math.round((activeMachine?.operatorFeePaise || 30000) / 100)}/hr operator)`}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between text-[#5B6B8C] px-1">
              <span>Farm Mobilization & Transport</span>
              <span className="font-mono-num">₹{estimateCalculation.travelFee / 100}</span>
            </div>

            <div className="flex items-center justify-between text-[#5B6B8C] px-1">
              <span>Platform Safety & Verification Fee</span>
              <span className="font-mono-num">₹{estimateCalculation.platformFee / 100}</span>
            </div>

            {/* Total Estimated Cost */}
            <div className="pt-3 border-t border-[#EAF2FF] flex items-center justify-between">
              <div>
                <span className="text-xs uppercase font-extrabold text-[#0A1F5C] block">Total Estimated Cost</span>
                <span className="text-[10px] text-[#5B6B8C]">
                  {mode === 'WORKERS'
                    ? 'Plot & team size contract wages'
                    : mode === 'MACHINERY'
                    ? 'Hourly equipment & operator'
                    : 'Per-acre service calculation'}
                </span>
              </div>
              <span className="text-2xl font-black text-[#16A34A] font-mono-num">
                ₹{(estimateCalculation.totalPaise / 100).toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F5F9FF] border border-[#DCE7F9] text-[11px] text-[#5B6B8C] flex items-start gap-2">
            <Info className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
            <span>
              {mode === 'WORKERS'
                ? 'Agricultural labour wages are decided strictly on plot size and deployed team size contract (not per worker per day).'
                : mode === 'MACHINERY'
                ? 'Farm machinery is billed by operating hour with verified machine operator support.'
                : 'Agricultural services are billed on transparent verified per-acre rates and field conditions.'}
            </span>
          </div>
        </aside>
      </form>
    </div>
  );
}
