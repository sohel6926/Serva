export interface WorkerTradeOption {
  id: string;
  name: string;
  dailyRatePaise: number;
  specialty: string;
}

export const DEFAULT_WORKER_TRADES: WorkerTradeOption[] = [
  {
    id: 'cw-mason',
    name: 'Master Mason (Brick & Plaster)',
    dailyRatePaise: 110000,
    specialty: 'Bricklaying, stone cladding, tile installation & fine plastering',
  },
  {
    id: 'cw-helper',
    name: 'Site Labour / Construction Helper',
    dailyRatePaise: 65000,
    specialty: 'Mortar mixing, bricks & sand carrying, site clearance & cleanup',
  },
  {
    id: 'cw-barbender',
    name: 'Steel Bender & Centering Specialist',
    dailyRatePaise: 115000,
    specialty: 'Slab reinforcement, column tying, rebar fabrication & formwork',
  },
  {
    id: 'cw-carpenter',
    name: 'Civil & Shuttering Carpenter',
    dailyRatePaise: 120000,
    specialty: 'Centering, plywood shuttering, beam framing & safety scaffolding',
  },
  {
    id: 'cw-painter',
    name: 'Commercial Site Painter',
    dailyRatePaise: 95000,
    specialty: 'Exterior weatherproof coating, primer & spray painting',
  },
  {
    id: 'cw-plumber',
    name: 'Sanitary & Concealed Pipe Plumber',
    dailyRatePaise: 105000,
    specialty: 'Underground drainage, CPVC conduit lines & overhead tank plumbing',
  },
  {
    id: 'cw-electrician',
    name: 'Site Electrician & Wiring Technician',
    dailyRatePaise: 110000,
    specialty: 'Concealed conduit wiring, DB box setup, earthing & site power supply',
  },
];

export const DEFAULT_WORK_TYPES: string[] = [
  'New Construction',
  'Renovation & Remodelling',
  'Repair & Maintenance',
  'Plastering & Painting',
  'Flooring & Tiling',
  'Plumbing & Electrical Work',
  'Centering & Slab Work',
  'Site Cleanup & Material Shifting',
  'Other',
];

const TRADES_STORAGE_KEY = 'serva_admin_contractor_worker_trades_v1';
const WORK_TYPES_STORAGE_KEY = 'serva_admin_contractor_work_types_v1';
export const CONTRACTOR_WORKERS_EVENT = 'serva:contractor-workers-updated';

function emitUpdate(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CONTRACTOR_WORKERS_EVENT));
  }
}

export function getStoredWorkerTrades(): WorkerTradeOption[] {
  if (typeof window === 'undefined') return DEFAULT_WORKER_TRADES;
  try {
    const raw = window.localStorage.getItem(TRADES_STORAGE_KEY);
    if (!raw) return DEFAULT_WORKER_TRADES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_WORKER_TRADES;
}

export function saveWorkerTrades(trades: WorkerTradeOption[]): WorkerTradeOption[] {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(TRADES_STORAGE_KEY, JSON.stringify(trades));
    emitUpdate();
  }
  return trades;
}

export function addWorkerTrade(input: {
  name: string;
  dailyRateRupees: number;
  specialty: string;
}): WorkerTradeOption[] {
  const current = getStoredWorkerTrades();
  const cleanName = input.name.trim();
  if (!cleanName) return current;
  const slug = cleanName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const id = `cw-${slug || 'custom'}-${Date.now().toString(36).slice(-4)}`;
  const ratePaise = Math.max(100, Math.round(Number(input.dailyRateRupees) || 800)) * 100;
  const next: WorkerTradeOption[] = [
    ...current,
    {
      id,
      name: cleanName,
      dailyRatePaise: ratePaise,
      specialty: input.specialty.trim() || 'Skilled construction work & site support',
    },
  ];
  return saveWorkerTrades(next);
}

export function removeWorkerTrade(id: string): WorkerTradeOption[] {
  const current = getStoredWorkerTrades();
  const next = current.filter((t) => t.id !== id);
  return saveWorkerTrades(next);
}

export function updateWorkerTrade(
  id: string,
  updates: { name: string; dailyRateRupees: number; specialty: string }
): WorkerTradeOption[] {
  const current = getStoredWorkerTrades();
  const cleanName = updates.name.trim();
  if (!cleanName) return current;
  const ratePaise = Math.max(100, Math.round(Number(updates.dailyRateRupees) || 800)) * 100;
  const next = current.map((t) =>
    t.id === id
      ? {
          ...t,
          name: cleanName,
          dailyRatePaise: ratePaise,
          specialty: updates.specialty.trim() || t.specialty,
        }
      : t
  );
  return saveWorkerTrades(next);
}

export function resetWorkerTradesToDefault(): WorkerTradeOption[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(TRADES_STORAGE_KEY);
    emitUpdate();
  }
  return DEFAULT_WORKER_TRADES;
}

export function getStoredWorkTypes(): string[] {
  if (typeof window === 'undefined') return DEFAULT_WORK_TYPES;
  try {
    const raw = window.localStorage.getItem(WORK_TYPES_STORAGE_KEY);
    if (!raw) return DEFAULT_WORK_TYPES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_WORK_TYPES;
}

export function saveWorkTypes(workTypes: string[]): string[] {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(WORK_TYPES_STORAGE_KEY, JSON.stringify(workTypes));
    emitUpdate();
  }
  return workTypes;
}

export function addWorkType(name: string): string[] {
  const current = getStoredWorkTypes();
  const clean = name.trim();
  if (!clean) return current;
  if (current.some((w) => w.toLowerCase() === clean.toLowerCase())) return current;
  // Keep 'Other' at the end if present
  const withoutOther = current.filter((w) => w !== 'Other');
  const hasOther = current.includes('Other');
  const next = hasOther ? [...withoutOther, clean, 'Other'] : [...current, clean];
  return saveWorkTypes(next);
}

export function removeWorkType(name: string): string[] {
  const current = getStoredWorkTypes();
  const next = current.filter((w) => w !== name);
  return saveWorkTypes(next);
}

export function renameWorkType(oldName: string, newName: string): string[] {
  const clean = newName.trim();
  if (!clean) return getStoredWorkTypes();
  const current = getStoredWorkTypes();
  const next = current.map((w) => (w === oldName ? clean : w));
  return saveWorkTypes(next);
}

export function resetWorkTypesToDefault(): string[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(WORK_TYPES_STORAGE_KEY);
    emitUpdate();
  }
  return DEFAULT_WORK_TYPES;
}
