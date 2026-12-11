export type PartnerSectionKey =
  | 'overview'
  | 'jobs'
  | 'portfolio'
  | 'wallet'
  | 'profile'
  | 'reviews'
  | 'support';

export interface PartnerFeatureToggle {
  key: string;
  label: string;
  description: string;
  enabled: boolean;
}

export interface PartnerSectionConfig {
  key: PartnerSectionKey;
  icon: string;
  tabLabel: string;
  enabled: boolean;
  sectionTitle: string;
  sectionSubtitle: string;
  noticeText: string;
  features: PartnerFeatureToggle[];
}

export const DEFAULT_PARTNER_PANEL_CONFIG: PartnerSectionConfig[] = [
  {
    key: 'overview',
    icon: '📊',
    tabLabel: 'Overview',
    enabled: true,
    sectionTitle: 'Partner Overview & Duty Status',
    sectionSubtitle: 'Monitor live bookings, online/offline availability, and daily earnings.',
    noticeText: '',
    features: [
      {
        key: 'dutyToggle',
        label: 'Online / Offline Duty Switch',
        description: 'Allow partners to turn availability ON or OFF for incoming jobs.',
        enabled: true,
      },
      {
        key: 'dailyStats',
        label: 'Today Earnings & Active Jobs Cards',
        description: 'Show summary cards for earnings, completed jobs, and rating.',
        enabled: true,
      },
    ],
  },
  {
    key: 'jobs',
    icon: '📋',
    tabLabel: 'Service Jobs',
    enabled: true,
    sectionTitle: 'Service Jobs & Dispatch',
    sectionSubtitle: 'Accept incoming bookings, update job progress, and complete customer visits.',
    noticeText: '',
    features: [
      {
        key: 'acceptRejectJobs',
        label: 'Accept / Decline Incoming Requests',
        description: 'Allow partners to accept or decline newly assigned bookings.',
        enabled: true,
      },
      {
        key: 'statusProgression',
        label: 'Live Job Status Updates',
        description: 'Allow updating status (On the Way, Work Started, Completed).',
        enabled: true,
      },
    ],
  },
  {
    key: 'portfolio',
    icon: '🖼️',
    tabLabel: 'Portfolios & Leads',
    enabled: true,
    sectionTitle: 'Portfolios & Customer Leads',
    sectionSubtitle: 'Showcase past work photos/videos and respond to Interior & Event enquiries.',
    noticeText: '',
    features: [
      {
        key: 'uploadPortfolioMedia',
        label: 'Portfolio Photo & Video Uploads',
        description: 'Allow designers, contractors, and planners to upload project media.',
        enabled: true,
      },
      {
        key: 'respondToLeads',
        label: 'Direct Lead & Quote Responses',
        description: 'Allow partners to reply to customer enquiries with quotes.',
        enabled: true,
      },
    ],
  },
  {
    key: 'wallet',
    icon: '💰',
    tabLabel: 'Wallet & Withdrawals',
    enabled: true,
    sectionTitle: 'Wallet & Payout Withdrawals',
    sectionSubtitle: 'Track settled payouts, commission deductions, and request bank/UPI transfers.',
    noticeText: '',
    features: [
      {
        key: 'instantWithdraw',
        label: 'Bank / UPI Withdrawal Requests',
        description: 'Allow verified partners to request payouts from their wallet balance.',
        enabled: true,
      },
      {
        key: 'transactionHistory',
        label: 'Detailed Payout Ledger',
        description: 'Show completed job payouts and commission breakdown.',
        enabled: true,
      },
    ],
  },
  {
    key: 'profile',
    icon: '👤',
    tabLabel: 'Partner Profile & KYC',
    enabled: true,
    sectionTitle: 'Partner Profile & KYC Verification',
    sectionSubtitle: 'Manage offered services, service city/areas, and KYC verification documents.',
    noticeText: '',
    features: [
      {
        key: 'editOfferedServices',
        label: 'Edit Offered Services & Skills',
        description: 'Allow partners to update the sub-categories they serve.',
        enabled: true,
      },
      {
        key: 'kycDocUpload',
        label: 'KYC Document Upload & Re-verification',
        description: 'Allow uploading Aadhaar, PAN, or Business Trade License.',
        enabled: true,
      },
    ],
  },
  {
    key: 'reviews',
    icon: '⭐',
    tabLabel: 'Reviews',
    enabled: true,
    sectionTitle: 'Customer Ratings & Reviews',
    sectionSubtitle: 'View customer feedback and star ratings across completed bookings.',
    noticeText: '',
    features: [
      {
        key: 'replyToReviews',
        label: 'Reply to Customer Reviews',
        description: 'Allow partners to post public responses to customer feedback.',
        enabled: true,
      },
    ],
  },
  {
    key: 'support',
    icon: '🛟',
    tabLabel: 'Support & Helpdesk',
    enabled: true,
    sectionTitle: 'Partner Support & Helpdesk',
    sectionSubtitle: 'Raise payout or booking support tickets with the SERVA operations team.',
    noticeText: '',
    features: [
      {
        key: 'createSupportTicket',
        label: 'Raise New Support Ticket',
        description: 'Allow partners to submit support issues and track responses.',
        enabled: true,
      },
    ],
  },
];

const STORAGE_KEY = 'serva_admin_partner_panel_config_v1';
export const PARTNER_PANEL_CONFIG_EVENT = 'serva:partner-panel-config-updated';

function emitPartnerConfigUpdate(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PARTNER_PANEL_CONFIG_EVENT));
  }
}

export function getStoredPartnerPanelConfig(): PartnerSectionConfig[] {
  if (typeof window === 'undefined') return DEFAULT_PARTNER_PANEL_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PARTNER_PANEL_CONFIG;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return DEFAULT_PARTNER_PANEL_CONFIG.map((def) => {
        const saved = parsed.find((p: PartnerSectionConfig) => p.key === def.key);
        if (!saved) return def;
        return {
          ...def,
          ...saved,
          features: def.features.map((defFeat) => {
            const savedFeat = Array.isArray(saved.features)
              ? saved.features.find((f: PartnerFeatureToggle) => f.key === defFeat.key)
              : null;
            return savedFeat ? { ...defFeat, enabled: Boolean(savedFeat.enabled) } : defFeat;
          }),
        };
      });
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_PARTNER_PANEL_CONFIG;
}

export function savePartnerPanelConfig(configs: PartnerSectionConfig[]): PartnerSectionConfig[] {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(configs));
    emitPartnerConfigUpdate();
  }
  return configs;
}

export function updatePartnerSectionConfig(
  key: PartnerSectionKey,
  updater: (sec: PartnerSectionConfig) => PartnerSectionConfig
): PartnerSectionConfig[] {
  const current = getStoredPartnerPanelConfig();
  const next = current.map((s) => (s.key === key ? updater(s) : s));
  return savePartnerPanelConfig(next);
}

export function resetPartnerPanelConfigToDefault(): PartnerSectionConfig[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
    emitPartnerConfigUpdate();
  }
  return DEFAULT_PARTNER_PANEL_CONFIG;
}
