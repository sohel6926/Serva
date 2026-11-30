export const COOK_SERVICE_WORKER_BASE_PAISE = 37400; // ₹374 base for cook

export interface RepairOptionCatalogItem {
  id: string;
  domain: 'Kitchen' | 'Bathroom' | 'Electrical' | 'Vehicle' | 'Plumbing' | 'AC' | 'Appliance';
  name: string;
  subLabel: string;
  workerPricePaise: number;
}

export const REPAIR_OPTIONS: RepairOptionCatalogItem[] = [
  // ── Electrical ──
  {
    id: 'rep-e-bulb',
    domain: 'Electrical',
    name: 'Light Bulb / Tube Light Replacement',
    subLabel: 'Switchboard, bulb fixture, LED tube & wiring check',
    workerPricePaise: 10000, // ₹100
  },
  {
    id: 'rep-e-fan',
    domain: 'Electrical',
    name: 'Ceiling Fan Installation & Repair',
    subLabel: 'Capacitor replacement, blade balancing, regulator fix',
    workerPricePaise: 25000, // ₹250
  },
  {
    id: 'rep-e-wiring',
    domain: 'Electrical',
    name: 'Short Circuit & MCB Tripping Fix',
    subLabel: 'Trace concealed electrical fault & reset circuit breaker',
    workerPricePaise: 40000, // ₹400
  },
  {
    id: 'rep-e-switch',
    domain: 'Electrical',
    name: 'Switchboard & Socket Replacement',
    subLabel: 'Modular switch repair, burnt plug replacement & dimmer',
    workerPricePaise: 20000,
  },
  {
    id: 'rep-e-inverter',
    domain: 'Electrical',
    name: 'Inverter & UPS Line Wiring',
    subLabel: 'Backup battery line installation & dual circuit check',
    workerPricePaise: 45000,
  },
  {
    id: 'rep-e-inspection',
    domain: 'Electrical',
    name: 'Complete Home Electrical Audit',
    subLabel: 'Earthing check, voltage surge inspection & load balancing',
    workerPricePaise: 50000,
  },

  // ── Plumbing ──
  {
    id: 'rep-p-tap',
    domain: 'Plumbing',
    name: 'Tap / Mixer Repair & Replacement',
    subLabel: 'Leakage fix, ceramic valve replacement, spindle washers',
    workerPricePaise: 15000, // ₹150
  },
  {
    id: 'rep-p-leak',
    domain: 'Plumbing',
    name: 'Drainage Pipe Blockage Removal',
    subLabel: 'Bathroom sink, wash basin, gully trap & drain clearing',
    workerPricePaise: 30000, // ₹300
  },
  {
    id: 'rep-p-flush',
    domain: 'Plumbing',
    name: 'Toilet Flush Tank & Commode Seat Repair',
    subLabel: 'Flush syphon valve, inlet float ball & leakage repair',
    workerPricePaise: 35000,
  },
  {
    id: 'rep-p-concealed',
    domain: 'Plumbing',
    name: 'Concealed Water Pipe Seepage Fix',
    subLabel: 'Wall moisture inspection, joint soldering & sealant',
    workerPricePaise: 45000,
  },
  {
    id: 'rep-p-tank',
    domain: 'Plumbing',
    name: 'Overhead Water Tank Connection & Float Valve',
    subLabel: 'Automatic level controller valve & overflow pipe setup',
    workerPricePaise: 40000,
  },
  {
    id: 'rep-p-pump',
    domain: 'Plumbing',
    name: 'Water Motor Pump Pipeline Air-Lock Fix',
    subLabel: 'Priming, suction pipe inspection & motor valve check',
    workerPricePaise: 35000,
  },

  // ── AC Service ──
  {
    id: 'rep-ac-jet',
    domain: 'AC',
    name: 'AC Jet Pump Foam Servicing',
    subLabel: 'Deep pressure cleaning of indoor cooling coils & outdoor unit',
    workerPricePaise: 45000,
  },
  {
    id: 'rep-ac-gas',
    domain: 'AC',
    name: 'AC Freon Gas Leakage Check & Top-Up',
    subLabel: 'Refrigerant pressure test, copper joint brazing & gas refill',
    workerPricePaise: 120000,
  },
  {
    id: 'rep-ac-cooling',
    domain: 'AC',
    name: 'AC Not Cooling / Compressor Diagnostics',
    subLabel: 'Capacitor testing, thermistor sensor & airflow analysis',
    workerPricePaise: 35000,
  },
  {
    id: 'rep-ac-install',
    domain: 'AC',
    name: 'Split AC Installation / Uninstallation',
    subLabel: 'Wall bracket mounting, copper piping vacuum & testing',
    workerPricePaise: 80000,
  },
  {
    id: 'rep-ac-drain',
    domain: 'AC',
    name: 'Indoor Unit Water Dripping & Drain Pipe Clearing',
    subLabel: 'Condensate tray descaling & drain pipeline unclogging',
    workerPricePaise: 25000,
  },

  // ── Appliance Repair ──
  {
    id: 'rep-k-ro',
    domain: 'Appliance',
    name: 'Water Purifier / RO Filter Service',
    subLabel: 'Sediment, pre-carbon & RO membrane cartridge change',
    workerPricePaise: 35000, // ₹350
  },
  {
    id: 'rep-k-washing',
    domain: 'Appliance',
    name: 'Washing Machine Repair & Diagnostics',
    subLabel: 'Spin drum, drain pump, inlet water valve & motor check',
    workerPricePaise: 35000,
  },
  {
    id: 'rep-k-fridge',
    domain: 'Appliance',
    name: 'Refrigerator Cooling & Compressor Repair',
    subLabel: 'Thermostat sensor, defrost timer & cooling coil fix',
    workerPricePaise: 40000,
  },
  {
    id: 'rep-k-micro',
    domain: 'Appliance',
    name: 'Microwave Oven & OTG Heating Fix',
    subLabel: 'Magnetron replacement, high-voltage diode & heating coil',
    workerPricePaise: 30000,
  },
  {
    id: 'rep-k-sink',
    domain: 'Appliance',
    name: 'Kitchen Sink Waste Pipe & Sealant Fix',
    subLabel: 'Clog clearing, flexi-pipe change & silicone sealing',
    workerPricePaise: 20000, // ₹200
  },
  {
    id: 'rep-k-chimney',
    domain: 'Appliance',
    name: 'Kitchen Chimney & Gas Hob Servicing',
    subLabel: 'Baffle filter degreasing, suction blower & burner unclog',
    workerPricePaise: 35000,
  },

  // ── Vehicle Repair ──
  {
    id: 'rep-v-bike',
    domain: 'Vehicle',
    name: 'Two-Wheeler Doorstep General Service',
    subLabel: 'Engine oil top-up, spark plug, brake shoe adjust & tune',
    workerPricePaise: 35000, // ₹350
  },
  {
    id: 'rep-v-car',
    domain: 'Vehicle',
    name: 'Car Jumpstart & Battery Diagnostics',
    subLabel: 'Heavy-duty booster cable jumpstart & battery load test',
    workerPricePaise: 30000, // ₹300
  },
  {
    id: 'rep-v-puncture',
    domain: 'Vehicle',
    name: 'Tubeless Tyre Puncture Fix & Air Pressure Check',
    subLabel: 'Doorstep puncture patch, valve replacement & inflation',
    workerPricePaise: 20000,
  },
  {
    id: 'rep-v-brake',
    domain: 'Vehicle',
    name: 'Brake Pad / Cable Replacement',
    subLabel: 'Front & rear disc brake pads, drum shoe & cable lube',
    workerPricePaise: 25000,
  },
  {
    id: 'rep-v-chain',
    domain: 'Vehicle',
    name: 'Drive Chain Lubrication & Tightening',
    subLabel: 'Chain degreasing, high-viscosity lube & slack adjustment',
    workerPricePaise: 18000,
  },
  {
    id: 'rep-v-engine',
    domain: 'Vehicle',
    name: 'Engine Tuning & Carburetor / Injector Clean',
    subLabel: 'Air filter clean, idling speed tune & throttle cable check',
    workerPricePaise: 30000,
  },
  {
    id: 'rep-v-carwash',
    domain: 'Vehicle',
    name: 'Doorstep Car Foam Wash & Polish',
    subLabel: 'Exterior pressure foam wash, tyre dressing & dashboard buff',
    workerPricePaise: 40000,
  },
  {
    id: 'rep-v-checkup',
    domain: 'Vehicle',
    name: 'Comprehensive 30-Point Vehicle Health Inspection',
    subLabel: 'Brakes, battery, coolant, suspension, lights & road test',
    workerPricePaise: 35000,
  },
];

export interface CleaningOptionCatalogItem {
  id: string;
  tab: 'Home Cleaning' | 'Vehicle Cleaning' | 'Washing';
  name: string;
  unitLabel: string;
  hasWorkerStepper: boolean;
  workerPricePerUnitPaise: number;
}

export const CLEANING_OPTIONS: CleaningOptionCatalogItem[] = [
  {
    id: 'clean-deep-home',
    tab: 'Home Cleaning',
    name: 'Full Home Deep Cleaning',
    unitLabel: 'per BHK',
    hasWorkerStepper: true,
    workerPricePerUnitPaise: 80000, // ₹800/BHK
  },
  {
    id: 'clean-bathroom',
    tab: 'Home Cleaning',
    name: 'Intense Bathroom Descaling & Tile Scrub',
    unitLabel: 'per Bathroom',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 35000, // ₹350
  },
  {
    id: 'clean-kitchen',
    tab: 'Home Cleaning',
    name: 'Kitchen Chimney & Degreasing Cleaning',
    unitLabel: 'per Kitchen',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 45000, // ₹450
  },
  {
    id: 'clean-sofa',
    tab: 'Home Cleaning',
    name: 'Fabric & Leather Sofa Shampooing',
    unitLabel: 'per Seat',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 15000, // ₹150/seat
  },
  {
    id: 'clean-floor',
    tab: 'Home Cleaning',
    name: 'Floor Scrubbing, Buffing & Disinfection',
    unitLabel: 'per Room',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 25000, // ₹250
  },
  {
    id: 'clean-balcony',
    tab: 'Home Cleaning',
    name: 'Balcony & Window Glass Deep Washing',
    unitLabel: 'per Balcony',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 30000, // ₹300
  },
  {
    id: 'clean-water-tank',
    tab: 'Home Cleaning',
    name: 'Overhead Water Tank Deep Scrub & UV Clean',
    unitLabel: 'per Tank',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 50000, // ₹500
  },

  // ── Washing & Laundry (Home Clothes & Fabrics) ──
  {
    id: 'clean-clothes-laundry',
    tab: 'Washing',
    name: 'Clothes Washing, Drying & Folding',
    unitLabel: 'per Load (10 clothes)',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 25000, // ₹250
  },
  {
    id: 'clean-curtain-wash',
    tab: 'Washing',
    name: 'Curtains & Drapes Steam Wash & Press',
    unitLabel: 'per Window Set',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 20000, // ₹200
  },
  {
    id: 'clean-blanket-quilt',
    tab: 'Washing',
    name: 'Heavy Blanket & Quilt Laundry Wash',
    unitLabel: 'per Quilt',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 25000, // ₹250
  },

  // ── Vehicle Cleaning & Washing ──
  {
    id: 'clean-car-foam',
    tab: 'Vehicle Cleaning',
    name: 'Hatchback / Sedan Doorstep Foam Wash & Wax',
    unitLabel: 'per Car',
    hasWorkerStepper: true,
    workerPricePerUnitPaise: 35000, // ₹350
  },
  {
    id: 'clean-suv-foam',
    tab: 'Vehicle Cleaning',
    name: 'SUV / Luxury Car Deep Foam Wash & Detailing',
    unitLabel: 'per SUV',
    hasWorkerStepper: true,
    workerPricePerUnitPaise: 50000, // ₹500
  },
  {
    id: 'clean-bike-wash',
    tab: 'Vehicle Cleaning',
    name: 'Two-Wheeler / Bike Pressure Wash & Polish',
    unitLabel: 'per Bike',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 20000, // ₹200
  },
  {
    id: 'clean-car-interior',
    tab: 'Vehicle Cleaning',
    name: 'Car Interior Deep Vacuuming & Dashboard Buff',
    unitLabel: 'per Car',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 30000, // ₹300
  },
  {
    id: 'clean-engine-bay',
    tab: 'Vehicle Cleaning',
    name: 'Engine Bay Degreasing & Underbody Spray',
    unitLabel: 'per Vehicle',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 25000, // ₹250
  },
  {
    id: 'clean-windshield-polish',
    tab: 'Vehicle Cleaning',
    name: 'Glass Watermark Removal & Rain Repellent Polish',
    unitLabel: 'per Car',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 20000, // ₹200
  },
];

export interface RequiredCleaningItem {
  id: string;
  name: string;
  hint: string;
}

export const REQUIRED_CLEANING_ITEMS: RequiredCleaningItem[] = [
  {
    id: 'item-water-elec',
    name: 'Running Water & Power Supply',
    hint: 'Required for pressure washers, vacuums, and steam irons',
  },
  {
    id: 'item-bucket-stool',
    name: 'Ladder / Stool & Bucket Access',
    hint: 'For ceiling fan, high wall tile, and chandelier reaches',
  },
  {
    id: 'item-safe-storage',
    name: 'Secure Delicate Items Prior to Arrival',
    hint: 'Keep jewelry, cash, and high-value documents safely stored',
  },
];

export interface CookingDishCatalogItem {
  id: string;
  name: string;
  diet: 'VEG' | 'NON_VEG';
  category: string;
  perPlatePaise: number;
  imageUrl: string;
  ingredients: string[];
  tools: string[];
}

export const COOKING_DISHES: CookingDishCatalogItem[] = [
  {
    id: 'dish-biryani',
    name: 'Hyderabadi Dum Biryani (Chicken/Mutton)',
    diet: 'NON_VEG',
    category: 'Main Course / Biryani',
    perPlatePaise: 12000, // ₹120
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Basmati Rice', 'Chicken / Mutton', 'Yogurt', 'Saffron & Spices', 'Fried Onions'],
    tools: ['Heavy Bottom Handi', 'Dum Sealing Cloth / Dough', 'Large Serving Spoon'],
  },
  {
    id: 'dish-dosa',
    name: 'South Indian Dosa, Idli & Chutneys',
    diet: 'VEG',
    category: 'Breakfast / Tiffin',
    perPlatePaise: 4000, // ₹40 (Test 5 expects 4000 paise per plate)
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Fermented Batter', 'Potatoes & Onions', 'Coconut', 'Mustard Seeds', 'Lentils'],
    tools: ['Cast Iron Dosa Tawa', 'Ladle', 'Blender / Mixer'],
  },
  {
    id: 'dish-thali',
    name: 'Traditional North/South Indian Full Meals Thali',
    diet: 'VEG',
    category: 'Full Meals',
    perPlatePaise: 8000, // ₹80
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Rice & Roti', 'Dal Tadka', 'Paneer Curry', 'Raita', 'Papad & Pickle'],
    tools: ['Pressure Cooker', 'Kadhai', 'Rolling Pin & Board'],
  },
  {
    id: 'dish-chinese',
    name: 'Indo-Chinese Fried Rice & Chilli Paneer/Chicken',
    diet: 'NON_VEG',
    category: 'Snacks & Starters',
    perPlatePaise: 7000, // ₹70
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Steamed Rice', 'Spring Onions', 'Capsicum', 'Soy & Chilli Sauces', 'Chicken/Paneer'],
    tools: ['Carbon Steel Wok', 'High-Flame Burner', 'Wok Spatula'],
  },
];
