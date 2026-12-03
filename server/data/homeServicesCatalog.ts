export const COOK_SERVICE_WORKER_BASE_PAISE = 37400; // ₹374 base -> displays ₹500 for Home cooking

export interface RepairOptionCatalogItem {
  id: string;
  domain: 'Kitchen' | 'Bathroom' | 'Electrical' | 'Vehicle';
  name: string;
  subLabel: string;
  workerPricePaise: number;
}

export const REPAIR_OPTIONS: RepairOptionCatalogItem[] = [
  // ── 1. Kitchen Repair ──
  {
    id: 'rep-k-mixi',
    domain: 'Kitchen',
    name: 'Mixi Repair',
    subLabel: 'Motor coil, coupler, blades, overload switch & jar servicing',
    workerPricePaise: 15000,
  },
  {
    id: 'rep-k-sink',
    domain: 'Kitchen',
    name: 'Plumbing (Kitchen Sink & Pipe)',
    subLabel: 'Sink drain unclogging, tap leakage & waste pipe fitting',
    workerPricePaise: 20000,
  },
  {
    id: 'rep-k-fridge',
    domain: 'Kitchen',
    name: 'Fridge Repair',
    subLabel: 'Cooling issue, thermostat, compressor, gas & door gasket fix',
    workerPricePaise: 35000,
  },
  {
    id: 'rep-k-beeruva',
    domain: 'Kitchen',
    name: 'Beeruva Repair',
    subLabel: 'Steel almirah door alignment, lock replacement & locker hinges',
    workerPricePaise: 25000,
  },
  {
    id: 'rep-k-stove',
    domain: 'Kitchen',
    name: 'Gas Stove Repair',
    subLabel: 'Burner cleaning, low-flame jet fix, knob & gas pipe leak check',
    workerPricePaise: 20000,
  },
  {
    id: 'rep-k-washing',
    domain: 'Kitchen',
    name: 'Washing Machine Repair',
    subLabel: 'Drum spin issue, drain motor, inlet water valve & belt repair',
    workerPricePaise: 35000,
  },
  {
    id: 'rep-k-ro',
    domain: 'Kitchen',
    name: 'Water Purifier Repair',
    subLabel: 'RO / UV filter change, membrane service & booster pump fix',
    workerPricePaise: 35000,
  },

  // ── 2. Bathroom Repair ──
  {
    id: 'rep-p-tap',
    domain: 'Bathroom',
    name: 'Plumbing',
    subLabel: 'Bathroom tap fitting, mixer repair, shower & jet spray setup',
    workerPricePaise: 15000,
  },
  {
    id: 'rep-p-leak',
    domain: 'Bathroom',
    name: 'Pipe Leakage',
    subLabel: 'Wall/concealed pipe leakage, joint sealing & drain blockage fix',
    workerPricePaise: 25000,
  },
  {
    id: 'rep-p-flush',
    domain: 'Bathroom',
    name: 'Flusher Repair',
    subLabel: 'Flush tank syphon, inlet float valve, handle & seat fixing',
    workerPricePaise: 25000,
  },

  // ── 3. Electrical Repair ──
  {
    id: 'rep-e-bulb',
    domain: 'Electrical',
    name: 'Bulb Board Repair',
    subLabel: 'Bulb holder, tube light, LED fixture & board connection',
    workerPricePaise: 10000, // ₹100 worker price -> ₹207 customer display
  },
  {
    id: 'rep-e-fan',
    domain: 'Electrical',
    name: 'Fan Repair',
    subLabel: 'Ceiling/table fan capacitor, winding, regulator & installation',
    workerPricePaise: 20000,
  },
  {
    id: 'rep-e-switch',
    domain: 'Electrical',
    name: 'Switch Board Repair',
    subLabel: 'Modular switches, burnt sockets, wiring & dimmer replacement',
    workerPricePaise: 20000,
  },
  {
    id: 'rep-e-wiring',
    domain: 'Electrical',
    name: 'MCB Repair',
    subLabel: 'MCB tripping fault, circuit breaker & distribution box fix',
    workerPricePaise: 30000,
  },
  {
    id: 'rep-e-fuse',
    domain: 'Electrical',
    name: 'Fuse Repair',
    subLabel: 'Main fuse wire replacement, overload check & meter board fix',
    workerPricePaise: 15000,
  },
  {
    id: 'rep-e-phone',
    domain: 'Electrical',
    name: 'Phone Repair',
    subLabel: 'Charging port, screen, speaker, mic & battery replacement',
    workerPricePaise: 30000,
  },
  {
    id: 'rep-e-laptop',
    domain: 'Electrical',
    name: 'Laptop Repair',
    subLabel: 'Power adapter, keyboard, fan cleaning, screen & OS troubleshooting',
    workerPricePaise: 40000,
  },
  {
    id: 'rep-e-computer',
    domain: 'Electrical',
    name: 'Computer Repair',
    subLabel: 'SMPS power supply, RAM/SSD check, monitor & desktop repair',
    workerPricePaise: 40000,
  },
  {
    id: 'rep-e-cooler',
    domain: 'Electrical',
    name: 'Cooler Repair',
    subLabel: 'Air cooler water pump, fan motor, swing & cooling pad check',
    workerPricePaise: 25000,
  },
  {
    id: 'rep-e-tv',
    domain: 'Electrical',
    name: 'TV Repair',
    subLabel: 'LED / Smart TV display, power board, HDMI & audio check',
    workerPricePaise: 40000,
  },
  {
    id: 'rep-e-microwave',
    domain: 'Electrical',
    name: 'Microwave Repair',
    subLabel: 'Not heating fix, magnetron, touch keypad & door switch repair',
    workerPricePaise: 35000,
  },
  {
    id: 'rep-e-ac',
    domain: 'Electrical',
    name: 'AC Repair',
    subLabel: 'Split/window AC cooling fix, gas top-up, jet wash & PCB check',
    workerPricePaise: 45000,
  },

  // ── 4. Vehicle Repair ──
  {
    id: 'rep-v-bike',
    domain: 'Vehicle',
    name: 'Bike Repair (Puncture, Brake Fail, Clutch)',
    subLabel: 'Two-wheeler puncture patch, brake fail fix, clutch cable & tuning',
    workerPricePaise: 25000,
  },
  {
    id: 'rep-v-lorry',
    domain: 'Vehicle',
    name: 'Lorry Repair (All Breakdown & Mechanical Works)',
    subLabel: 'Heavy lorry roadside diagnostics, tyre, air brake, battery & engine check',
    workerPricePaise: 60000,
  },
  {
    id: 'rep-v-auto',
    domain: 'Vehicle',
    name: 'Auto Repair',
    subLabel: 'Three-wheeler auto starter, clutch, brake, puncture & engine repair',
    workerPricePaise: 30000,
  },
  {
    id: 'rep-v-cycle',
    domain: 'Vehicle',
    name: 'Cycle Repair (Brake, Chain, Handle)',
    subLabel: 'Bicycle brake adjustment, chain fitting, handle alignment & puncture',
    workerPricePaise: 12000,
  },
  {
    id: 'rep-v-car',
    domain: 'Vehicle',
    name: 'Car Repair (Puncture, Brake Fail, Engine, AC, Steering)',
    subLabel: 'Car puncture, brake fail, engine diagnostics, car AC & steering repairing',
    workerPricePaise: 45000,
  },
];

export interface CleaningOptionCatalogItem {
  id: string;
  tab: 'Home Cleaning' | 'Vehicle Cleaning' | 'Washing';
  name: string;
  questionLabel: string;
  unitLabel: string;
  hasWorkerStepper: boolean;
  workerPricePerUnitPaise: number;
}

export const CLEANING_OPTIONS: CleaningOptionCatalogItem[] = [
  // ── Home Cleaning (9 exact items from PDF) ──
  {
    id: 'clean-door',
    tab: 'Home Cleaning',
    name: 'Door Cleaning',
    questionLabel: 'No. of doors?',
    unitLabel: 'doors',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 10000, // ₹100 / door
  },
  {
    id: 'clean-fan',
    tab: 'Home Cleaning',
    name: 'Fan Cleaning',
    questionLabel: 'No. of fans?',
    unitLabel: 'fans',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 8000, // ₹80 / fan
  },
  {
    id: 'clean-fridge',
    tab: 'Home Cleaning',
    name: 'Fridge Cleaning',
    questionLabel: 'No. of fridges',
    unitLabel: 'fridges',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 25000, // ₹250
  },
  {
    id: 'clean-floor',
    tab: 'Home Cleaning',
    name: 'Floor Cleaning',
    questionLabel: 'No. of rooms?',
    unitLabel: 'rooms',
    hasWorkerStepper: true, // Also asks No. of workers?
    workerPricePerUnitPaise: 25000, // ₹250 / room
  },
  {
    id: 'clean-window',
    tab: 'Home Cleaning',
    name: 'Window Cleaning',
    questionLabel: 'No. of windows?',
    unitLabel: 'windows',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 10000, // ₹100 / window
  },
  {
    id: 'clean-garden',
    tab: 'Home Cleaning',
    name: 'Garden Cleaning',
    questionLabel: 'Garden sections / slots',
    unitLabel: 'slots',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 35000,
  },
  {
    id: 'clean-terrace',
    tab: 'Home Cleaning',
    name: 'Terrace Cleaning',
    questionLabel: 'No. of terraces',
    unitLabel: 'terraces',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 40000,
  },
  {
    id: 'clean-water-tank',
    tab: 'Home Cleaning',
    name: 'Water Tank Cleaning',
    questionLabel: 'No. of tanks',
    unitLabel: 'tanks',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 50000,
  },
  {
    id: 'clean-bathroom',
    tab: 'Home Cleaning',
    name: 'Bathroom Cleaning',
    questionLabel: 'No. of bathrooms',
    unitLabel: 'bathrooms',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 30000,
  },

  // ── Vehicle Cleaning (4 exact items from PDF) ──
  {
    id: 'clean-v-car',
    tab: 'Vehicle Cleaning',
    name: 'Car Cleaning',
    questionLabel: 'No. of cars',
    unitLabel: 'cars',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 35000,
  },
  {
    id: 'clean-v-bike',
    tab: 'Vehicle Cleaning',
    name: 'Bike Cleaning',
    questionLabel: 'No. of bikes',
    unitLabel: 'bikes',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 15000,
  },
  {
    id: 'clean-v-scooty',
    tab: 'Vehicle Cleaning',
    name: 'Scooty Cleaning',
    questionLabel: 'No. of scootys',
    unitLabel: 'scootys',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 15000,
  },
  {
    id: 'clean-v-other',
    tab: 'Vehicle Cleaning',
    name: 'Other Vehicles Cleaning',
    questionLabel: 'Auto, van, SUV & other vehicles',
    unitLabel: 'vehicles',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 30000,
  },

  // ── Washing (5 exact items from PDF) ──
  {
    id: 'wash-dish',
    tab: 'Washing',
    name: 'Dish Wash',
    questionLabel: 'No. of sink loads',
    unitLabel: 'loads',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 15000,
  },
  {
    id: 'wash-shoe',
    tab: 'Washing',
    name: 'Shoe Wash',
    questionLabel: 'No. of pairs?',
    unitLabel: 'pairs',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 12000, // ₹120 / pair
  },
  {
    id: 'wash-bedsheet',
    tab: 'Washing',
    name: 'Bed Sheet Wash',
    questionLabel: 'No. of bed sheets',
    unitLabel: 'sheets',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 15000,
  },
  {
    id: 'wash-cloth',
    tab: 'Washing',
    name: 'Cloth Wash',
    questionLabel: 'No. of cloth loads',
    unitLabel: 'loads',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 20000,
  },
  {
    id: 'wash-other',
    tab: 'Washing',
    name: 'Other Washing Works',
    questionLabel: 'Curtains, blankets, covers & mats',
    unitLabel: 'works',
    hasWorkerStepper: false,
    workerPricePerUnitPaise: 25000,
  },
];

export interface RequiredCleaningItem {
  id: string;
  name: string;
  hint: string;
  imageUrl?: string;
}

export const REQUIRED_CLEANING_ITEMS: RequiredCleaningItem[] = [
  {
    id: 'sup-scrubber',
    name: 'Scrubber',
    hint: 'Heavy-duty scrub pad for tiles, dishes & tough stains',
  },
  {
    id: 'sup-liquid',
    name: 'Dishwashing Liquid',
    hint: 'Liquid cleaner for kitchenware, sink & degreasing',
  },
  {
    id: 'sup-bar',
    name: 'Dishwash Bar',
    hint: 'Compact wash bar for dishes, stains & wash basins',
  },
  {
    id: 'item-water-elec',
    name: 'Water & Power Supply',
    hint: 'Running water & power plug point at your home',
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
    id: 'dish-dosa',
    name: 'South Indian Dosa, Idli & Chutneys',
    diet: 'VEG',
    category: 'Breakfast',
    perPlatePaise: 4000, // ₹40 (Required by Test 5)
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Dosa Batter', 'Green Chilli', 'Coconut', 'Onions', 'Oil & Mustard Seeds'],
    tools: ['Dosa Tawa', 'Ladle', 'Mixing Bowl', 'Serving Plates'],
  },
  {
    id: 'dish-upma',
    name: 'Hot Rava Upma & Chutney',
    diet: 'VEG',
    category: 'Breakfast',
    perPlatePaise: 3500, // ₹35
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Upma Ravva', 'Green Chilli', 'Chana & Urad Dal', 'Curry Leaves', 'Oil / Ghee'],
    tools: ['Kadhai', 'Cooking Spoon', 'Serving Bowls'],
  },
  {
    id: 'dish-paneer',
    name: 'Paneer Curry & Roti / Rice',
    diet: 'VEG',
    category: 'Curries',
    perPlatePaise: 9000, // ₹90
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Fresh Paneer', 'Chilli Powder', 'Green Chilli', 'Tomatoes & Onions', 'Spices & Oil'],
    tools: ['Kadhai', 'Tawa / Cooker', 'Serving Spoon'],
  },
  {
    id: 'dish-thali',
    name: 'Traditional Full Meals Thali',
    diet: 'VEG',
    category: 'Lunch',
    perPlatePaise: 8000, // ₹80
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Rice & Wheat Flour', 'Dal', 'Paneer / Veg Curry', 'Green Chilli', 'Curd & Spices'],
    tools: ['Pressure Cooker', 'Kadhai', 'Rolling Pin & Board'],
  },
  {
    id: 'dish-biryani',
    name: 'Hyderabadi Dum Biryani (Chicken/Mutton)',
    diet: 'NON_VEG',
    category: 'Rice Items',
    perPlatePaise: 12000, // ₹120
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Basmati Rice', 'Chicken / Mutton', 'Green Chilli', 'Red Chilli & Spices', 'Curd & Fried Onions'],
    tools: ['Heavy Bottom Handi', 'Dum Cloth', 'Large Serving Spoon'],
  },
  {
    id: 'dish-chicken-curry',
    name: 'Homestyle Chicken Curry & Steamed Rice',
    diet: 'NON_VEG',
    category: 'Dinner',
    perPlatePaise: 10000, // ₹100
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Chicken', 'Red Chilli Powder', 'Green Chilli', 'Ginger-Garlic Paste', 'Onions & Tomatoes'],
    tools: ['Pressure Cooker / Pan', 'Knife & Chopping Board', 'Serving Bowl'],
  },
  {
    id: 'dish-chinese',
    name: 'Indo-Chinese Fried Rice & Chicken / Paneer',
    diet: 'NON_VEG',
    category: 'Snacks',
    perPlatePaise: 7000, // ₹70
    imageUrl: '/src/assets/images/svc_cooking_1794825494618.jpg',
    ingredients: ['Steamed Rice', 'Chicken / Paneer', 'Green Chilli & Capsicum', 'Spring Onions', 'Chilli & Soy Sauces'],
    tools: ['Wok / Frying Pan', 'High-Flame Burner', 'Spatula'],
  },
];
