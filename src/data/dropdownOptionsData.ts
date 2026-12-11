export interface DropdownFieldConfig {
  id: string;
  categoryId: string;
  subCategoryLabel: string;
  label: string;
  options: string[];
}

export const DEFAULT_DROPDOWN_FIELDS: DropdownFieldConfig[] = [
  // Home Services
  {
    id: 'hs_time_slots',
    categoryId: 'home-services',
    subCategoryLabel: 'All Home Services',
    label: 'Time Slot (12-hour)',
    options: ['08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'],
  },

  // Contractors & Construction
  {
    id: 'con_building_types',
    categoryId: 'contractors',
    subCategoryLabel: 'Home Construction',
    label: 'Project / Building Type',
    options: [
      'Residential Independent House (G+1)',
      'Duplex Villa',
      'Apartment Block (G+4 / G+5)',
      'Renovation & Floor Extension',
    ],
  },
  {
    id: 'con_interior_scopes',
    categoryId: 'contractors',
    subCategoryLabel: 'Interior Design',
    label: 'Interior Scope',
    options: [
      'Full 3 BHK Home',
      'Modular Kitchen Only',
      'Living & Dining Room',
      'Office / Commercial Interior',
    ],
  },
  {
    id: 'con_time_slots',
    categoryId: 'contractors',
    subCategoryLabel: 'All Contractor Bookings',
    label: 'Time Slot (12-hour)',
    options: ['08:00 AM', '09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'],
  },

  // Agriculture Services
  {
    id: 'ag_crop_types',
    categoryId: 'agriculture',
    subCategoryLabel: 'Book Services & Workers',
    label: 'Type of Crop (పంట రకం)',
    options: [
      'Paddy (Rice)',
      'Cotton',
      'Maize (Corn)',
      'Chilli',
      'Turmeric',
      'Sugarcane',
      'Groundnut',
      'Vegetables',
      'Other Crop',
    ],
  },
  {
    id: 'ag_time_slots',
    categoryId: 'agriculture',
    subCategoryLabel: 'All Agriculture Bookings',
    label: 'Preferred Time Slot',
    options: ['06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'],
  },

  // Event Services
  {
    id: 'ev_event_types',
    categoryId: 'events',
    subCategoryLabel: 'Event Planning & Services',
    label: 'Event Type',
    options: [
      'Wedding',
      'Reception',
      'Birthday Party',
      'Housewarming',
      'Engagement',
      'Corporate Event',
      'Festival / Pooja',
    ],
  },
  {
    id: 'ev_time_slots',
    categoryId: 'events',
    subCategoryLabel: 'All Event Bookings',
    label: 'Event Time Slot',
    options: ['07:00 AM', '09:00 AM', '11:00 AM', '01:00 PM', '04:00 PM', '06:00 PM', '07:30 PM'],
  },

  // Moving & Shifting
  {
    id: 'mv_cities',
    categoryId: 'moving',
    subCategoryLabel: 'Moving & Logistics',
    label: 'Service City',
    options: ['Hyderabad, TG', 'Warangal, TG', 'Nalgonda, TG', 'Vijayawada, AP', 'Visakhapatnam, AP'],
  },
  {
    id: 'mv_item_categories',
    categoryId: 'moving',
    subCategoryLabel: 'Item Inventory',
    label: 'Item Category',
    options: ['Furniture', 'Appliances', 'Electronics', 'Kitchen & Fragile', 'Boxes & Bags'],
  },

  // Partner Panel
  {
    id: 'partner_experience_levels',
    categoryId: 'partner-panel',
    subCategoryLabel: 'Partner Registration & Profile',
    label: 'Experience Level',
    options: ['0–1 Years (Beginner)', '1–3 Years', '3–5 Years', '5–10 Years', '10+ Years (Master)'],
  },
  {
    id: 'partner_payout_methods',
    categoryId: 'partner-panel',
    subCategoryLabel: 'Wallet & Withdrawals',
    label: 'Payout / Withdrawal Method',
    options: ['UPI Instant Transfer', 'IMPS Bank Transfer', 'NEFT Settlement', 'Weekly Auto-Payout'],
  },
  {
    id: 'partner_vehicle_types',
    categoryId: 'partner-panel',
    subCategoryLabel: 'Partner Fleet & Tools',
    label: 'Vehicle / Tool Ownership',
    options: ['Own Two-Wheeler', 'Own Tool Kit Only', 'Own Goods Auto / Mini Truck', 'Team / Crew Leader'],
  },
];

const STORAGE_KEY = 'serva_admin_dropdown_fields_v1';
export const DROPDOWN_OPTIONS_EVENT = 'serva:dropdown-options-updated';

function emitDropdownUpdate(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(DROPDOWN_OPTIONS_EVENT));
  }
}

export function getStoredDropdownFields(): DropdownFieldConfig[] {
  if (typeof window === 'undefined') return DEFAULT_DROPDOWN_FIELDS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DROPDOWN_FIELDS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const mergedDefaults = DEFAULT_DROPDOWN_FIELDS.map((def) => {
        const saved = parsed.find((f: DropdownFieldConfig) => f.id === def.id);
        return saved
          ? {
              ...def,
              label: saved.label || def.label,
              options: Array.isArray(saved.options) && saved.options.length > 0 ? saved.options : def.options,
            }
          : def;
      });
      const customFields = parsed.filter(
        (f: DropdownFieldConfig) => !DEFAULT_DROPDOWN_FIELDS.some((def) => def.id === f.id)
      );
      return [...mergedDefaults, ...customFields];
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_DROPDOWN_FIELDS;
}

export function getDropdownField(fieldId: string): DropdownFieldConfig {
  const all = getStoredDropdownFields();
  return (
    all.find((f) => f.id === fieldId) ||
    DEFAULT_DROPDOWN_FIELDS.find((f) => f.id === fieldId) || {
      id: fieldId,
      categoryId: 'custom',
      subCategoryLabel: 'Custom',
      label: 'Select Option',
      options: [],
    }
  );
}

export function saveDropdownFields(fields: DropdownFieldConfig[]): DropdownFieldConfig[] {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fields));
    emitDropdownUpdate();
  }
  return fields;
}

export function renameDropdownFieldLabel(fieldId: string, newLabel: string): DropdownFieldConfig[] {
  const clean = newLabel.trim();
  if (!clean) return getStoredDropdownFields();
  const current = getStoredDropdownFields();
  const next = current.map((f) => (f.id === fieldId ? { ...f, label: clean } : f));
  return saveDropdownFields(next);
}

export function addDropdownOption(fieldId: string, optionValue: string): DropdownFieldConfig[] {
  const clean = optionValue.trim();
  if (!clean) return getStoredDropdownFields();
  const current = getStoredDropdownFields();
  const next = current.map((f) => {
    if (f.id !== fieldId) return f;
    if (f.options.some((o) => o.toLowerCase() === clean.toLowerCase())) return f;
    return { ...f, options: [...f.options, clean] };
  });
  return saveDropdownFields(next);
}

export function renameDropdownOption(
  fieldId: string,
  oldOption: string,
  newOption: string
): DropdownFieldConfig[] {
  const clean = newOption.trim();
  if (!clean) return getStoredDropdownFields();
  const current = getStoredDropdownFields();
  const next = current.map((f) => {
    if (f.id !== fieldId) return f;
    return { ...f, options: f.options.map((o) => (o === oldOption ? clean : o)) };
  });
  return saveDropdownFields(next);
}

export function removeDropdownOption(fieldId: string, optionValue: string): DropdownFieldConfig[] {
  const current = getStoredDropdownFields();
  const next = current.map((f) => {
    if (f.id !== fieldId) return f;
    return { ...f, options: f.options.filter((o) => o !== optionValue) };
  });
  return saveDropdownFields(next);
}

export function addCustomDropdownField(input: {
  categoryId: string;
  subCategoryLabel: string;
  label: string;
  options: string[];
}): DropdownFieldConfig[] {
  const current = getStoredDropdownFields();
  const cleanLabel = input.label.trim();
  if (!cleanLabel) return current;
  const slug = cleanLabel
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/(^_|_$)/g, '');
  const id = `custom_${slug}_${Date.now().toString(36).slice(-4)}`;
  const next: DropdownFieldConfig[] = [
    ...current,
    {
      id,
      categoryId: input.categoryId,
      subCategoryLabel: input.subCategoryLabel.trim() || 'General',
      label: cleanLabel,
      options: input.options.filter((o) => o.trim().length > 0),
    },
  ];
  return saveDropdownFields(next);
}

export function resetDropdownField(fieldId: string): DropdownFieldConfig[] {
  const def = DEFAULT_DROPDOWN_FIELDS.find((f) => f.id === fieldId);
  if (!def) return getStoredDropdownFields();
  const current = getStoredDropdownFields();
  const next = current.map((f) => (f.id === fieldId ? def : f));
  return saveDropdownFields(next);
}
