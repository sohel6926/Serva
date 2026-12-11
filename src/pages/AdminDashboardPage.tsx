import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Ban,
  Bell,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  CreditCard,
  DollarSign,
  Download,
  Edit3,
  Eye,
  FileCheck,
  FileSpreadsheet,
  FileText,
  Filter,
  Hammer,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Percent,
  Phone,
  Power,
  RefreshCw,
  Search,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Tag,
  Trash2,
  TrendingUp,
  Unlock,
  User,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  X,
  Play,
  Image as ImageIcon,
  Plus,
  CheckSquare,
  ArrowLeft,
  Key,
} from 'lucide-react';
import {
  type StaffMember,
  ADMIN_MODULES,
  STAFF_DIVISIONS,
  STAFF_ROLES,
  getStoredStaff,
  addStaffMember,
  removeStaffMember,
  toggleStaffStatus,
} from '../data/staffRolesData.ts';
import {
  type BannerItem,
  getStoredBanners,
  addBanner as addPlatformBanner,
  removeBanner as removePlatformBanner,
  toggleBannerStatus as togglePlatformBannerStatus,
  resetBannersToDefault,
} from '../data/bannersData.ts';
import {
  type PartnerCategoryConfig,
  getStoredCategories,
  addCategory as addPlatformCategory,
  removeCategory as removePlatformCategory,
  renameCategory as renamePlatformCategory,
  addSubCategory as addPlatformSubCategory,
  removeSubCategory as removePlatformSubCategory,
  renameSubCategory as renamePlatformSubCategory,
  resetCategoriesToDefault,
} from '../data/partnerCategoriesData.ts';
import {
  type WorkerTradeOption,
  getStoredWorkerTrades,
  addWorkerTrade as addPlatformWorkerTrade,
  updateWorkerTrade as updatePlatformWorkerTrade,
  removeWorkerTrade as removePlatformWorkerTrade,
  resetWorkerTradesToDefault,
  getStoredWorkTypes,
  addWorkType as addPlatformWorkType,
  renameWorkType as renamePlatformWorkType,
  removeWorkType as removePlatformWorkType,
  resetWorkTypesToDefault,
} from '../data/contractorWorkersData.ts';
import {
  type SitePageConfig,
  type SitePageKey,
  getStoredSitePagesConfig,
  updateSitePageConfig,
  resetSitePagesConfigToDefault,
} from '../data/sitePagesConfigData.ts';
import {
  type PartnerSectionConfig,
  type PartnerSectionKey,
  getStoredPartnerPanelConfig,
  updatePartnerSectionConfig,
  resetPartnerPanelConfigToDefault,
} from '../data/partnerPanelConfigData.ts';
import {
  type DropdownFieldConfig,
  DROPDOWN_OPTIONS_EVENT,
  getStoredDropdownFields,
  renameDropdownFieldLabel,
  addDropdownOption,
  renameDropdownOption,
  removeDropdownOption,
  addCustomDropdownField,
  resetDropdownField,
} from '../data/dropdownOptionsData.ts';
import { EditableDropdown } from '../components/common/EditableDropdown.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { Link, useRouter } from '../lib/router.tsx';
import { BrandLogo } from '../components/common/BrandLogo.tsx';
import {
  INTERIOR_DESIGNERS_DATA,
  INITIAL_DESIGNER_INQUIRIES,
  type InteriorDesigner,
  type DesignerPortfolioMedia,
  type DesignerInquiry,
} from '../data/interiorDesignersData.ts';
import {
  EVENT_PLANNERS_DATA,
  INITIAL_EVENT_INQUIRIES,
  type EventPlanner,
  type EventPortfolioMedia,
  type EventInquiry,
} from '../data/eventPlannersData.ts';

/* Types for Admin Panel */
type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'kyc'
  | 'categories'
  | 'pages'
  | 'partner-control'
  | 'banners'
  | 'roles'
  | 'commission'
  | 'coupons'
  | 'users'
  | 'partners'
  | 'withdrawals'
  | 'support'
  | 'announcements'
  | 'reports';

interface PartnerKYCRequest {
  id: string;
  partnerType: 'SHOP_BUSINESS' | 'INDIVIDUAL';
  businessName: string;
  ownerName: string;
  email: string;
  mobile: string;
  categories: string[];
  services: string[];
  serviceArea: string;
  experienceYears: number;
  submittedAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'RESUBMIT';
  rejectionReason?: string;
  agriWorkforceType?: 'INDIVIDUAL' | 'TEAM';
  teamSize?: number;
  // Documents
  panNumber?: string;
  panImageUrl?: string;
  gstNumber?: string;
  tradeLicenseUrl?: string;
  shopPhotoUrl?: string;
  // Payout Details
  payoutMode: 'BANK' | 'UPI';
  bankAccount?: {
    accountNumber: string;
    ifsc: string;
    bankName: string;
    holderName: string;
  };
  upiId?: string;
}

interface AdminCoupon {
  id: string;
  code: string;
  discountType: 'PERCENT' | 'FLAT';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  usageCount: number;
  usageLimit: number;
  validUntil: string;
  status: 'ACTIVE' | 'EXPIRED' | 'PAUSED';
  category?: string;
}

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  mobile: string;
  city: string;
  totalBookings: number;
  totalSpendPaise: number;
  joinedDate: string;
  status: 'ACTIVE' | 'BLOCKED';
}

interface PlatformPartner {
  id: string;
  businessName: string;
  ownerName: string;
  mobile: string;
  category: string;
  serviceArea: string;
  completedJobs: number;
  totalSalesPaise: number;
  commissionPaidPaise: number;
  rating: number;
  status: 'ACTIVE' | 'SUSPENDED';
  joinedDate: string;
  partnerType?: 'INDIVIDUAL' | 'SHOP_BUSINESS';
  agriWorkforceType?: 'INDIVIDUAL' | 'TEAM';
  teamSize?: number;
  wageBasis?: 'DAILY' | 'HOURLY' | 'PER_SERVICE';
  dailyWagePaise?: number;
  hourlyWagePaise?: number;
  operatorHourlyWagePaise?: number;
  skillTrade?: string;
}

interface WithdrawalRequest {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerMobile: string;
  amountPaise: number;
  payoutMode: 'BANK' | 'UPI';
  destination: string;
  requestedAt: string;
  status: 'PENDING' | 'PAID' | 'REJECTED';
  transactionRef?: string;
  notes?: string;
}

interface AdminSupportTicket {
  id: string;
  reporterType: 'PARTNER' | 'CUSTOMER';
  reporterName: string;
  reporterMobile: string;
  category: 'PAYOUT' | 'KYC' | 'BOOKING_ISSUE' | 'COMMISSION' | 'OTHER';
  subject: string;
  message: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  createdAt: string;
  adminReply?: string;
}

export interface AdminOrder {
  id: string;
  serviceName: string;
  category: string;
  customerName: string;
  customerMobile: string;
  customerAddress: string;
  customerNote?: string;
  scheduledTime: string;
  amountPaise: number;
  commissionPaise: number;
  partnerPayoutPaise: number;
  status: 'PENDING_ASSIGNMENT' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  assignedPartnerId: string;
  assignedPartnerName: string;
  assignedPartnerBusiness: string;
  assignedPartnerMobile: string;
  otpCode: string;
  isOtpVerified: boolean;
  createdAt: string;
}

/* Sample Initial Data for Admin Panel */
const INITIAL_KYC_REQUESTS: PartnerKYCRequest[] = [
  {
    id: 'KYC-881',
    partnerType: 'SHOP_BUSINESS',
    businessName: 'Telangana Electricals & Home Appliance Care',
    ownerName: 'Kishore Kumar',
    email: 'kishore.appliances@gmail.com',
    mobile: '9849012345',
    categories: ['Home Services'],
    services: ['Electrician & Wiring', 'AC Repair & Servicing', 'Geyser Installation'],
    serviceArea: 'Jubilee Hills, Banjara Hills, Madhapur, Hyderabad',
    experienceYears: 7,
    submittedAt: 'Today, 09:40 AM',
    status: 'PENDING',
    gstNumber: '36AAAAA0000A1Z5',
    tradeLicenseUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
    payoutMode: 'BANK',
    bankAccount: {
      accountNumber: 'â€¢â€¢â€¢â€¢ â€¢â€¢â€¢â€¢ 4892',
      ifsc: 'HDFC0001234',
      bankName: 'HDFC Bank, Banjara Hills',
      holderName: 'Telangana Electricals',
    },
  },
  {
    id: 'KYC-882',
    partnerType: 'INDIVIDUAL',
    businessName: 'Venkat Tractor Rentals & Harvester Fleet',
    ownerName: 'Venkataiah G.',
    email: 'venkat.agri77@gmail.com',
    mobile: '9701234567',
    categories: ['Agriculture Services'],
    services: ['Tractor Rental with Operator', 'Harvester Machine', 'Farm Labor Team'],
    serviceArea: 'Warangal Rural, Nalgonda, Suryapet',
    experienceYears: 12,
    agriWorkforceType: 'TEAM',
    teamSize: 8,
    submittedAt: 'Today, 11:15 AM',
    status: 'PENDING',
    panNumber: 'ABCDE1234F',
    panImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
    payoutMode: 'UPI',
    upiId: 'venkat.agri@okaxis',
  },
  {
    id: 'KYC-883',
    partnerType: 'SHOP_BUSINESS',
    businessName: 'Royal Grand Event Decorators & Sound',
    ownerName: 'Syed Mansoor',
    email: 'royalgrand.events@gmail.com',
    mobile: '9988776655',
    categories: ['Event Services'],
    services: ['Wedding Stage Decoration', 'Live DJ Sound Setup', 'Event Catering Support'],
    serviceArea: 'Hyderabad, Secunderabad, Cyberabad',
    experienceYears: 9,
    submittedAt: 'Yesterday, 04:30 PM',
    status: 'PENDING',
    gstNumber: '36ABCDE5678F1Z2',
    tradeLicenseUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
    payoutMode: 'BANK',
    bankAccount: {
      accountNumber: 'â€¢â€¢â€¢â€¢ â€¢â€¢â€¢â€¢ 9921',
      ifsc: 'SBIN0005678',
      bankName: 'State Bank of India',
      holderName: 'Royal Grand Events',
    },
  },
  {
    id: 'KYC-879',
    partnerType: 'INDIVIDUAL',
    businessName: 'Sri Balaji Deep Cleaning & Painting Experts',
    ownerName: 'Ramesh Reddy',
    email: 'ramesh.clean@gmail.com',
    mobile: '9876543210',
    categories: ['Home Services'],
    services: ['Full House Deep Cleaning', 'Bathroom Deep Cleaning', 'Interior Wall Painting'],
    serviceArea: 'Hyderabad (All Zones)',
    experienceYears: 6,
    submittedAt: '12 Nov 2026',
    status: 'APPROVED',
    panNumber: 'BPZPR4521K',
    panImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
    payoutMode: 'BANK',
    bankAccount: {
      accountNumber: 'â€¢â€¢â€¢â€¢ â€¢â€¢â€¢â€¢ 3412',
      ifsc: 'ICIC0000123',
      bankName: 'ICICI Bank, Hyderabad',
      holderName: 'Ramesh Reddy',
    },
  },
  {
    id: 'KYC-875',
    partnerType: 'INDIVIDUAL',
    businessName: 'FastMove Packers & Movers',
    ownerName: 'G. Naresh',
    email: 'fastmove.hyd@gmail.com',
    mobile: '9652011223',
    categories: ['Moving & Shifting'],
    services: ['1 BHK / 2 BHK Home Relocation', 'Mini Truck Rental', 'Packing & Loading Crew'],
    serviceArea: 'Hyderabad to Vijayawada, Warangal',
    experienceYears: 4,
    submittedAt: '10 Nov 2026',
    status: 'RESUBMIT',
    rejectionReason: 'The uploaded PAN image was blurred and unreadable. Please upload a clear photo or PDF scan.',
    panNumber: 'XYZPR9988M',
    panImageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
    payoutMode: 'UPI',
    upiId: 'fastmove@ybl',
  },
];

const INITIAL_COUPONS: AdminCoupon[] = [
  {
    id: 'CPN-1',
    code: 'SERVA200',
    discountType: 'FLAT',
    discountValue: 200,
    minOrderValue: 999,
    usageCount: 428,
    usageLimit: 1000,
    validUntil: '31 Dec 2026',
    status: 'ACTIVE',
  },
  {
    id: 'CPN-2',
    code: 'FESTIVE15',
    discountType: 'PERCENT',
    discountValue: 15,
    minOrderValue: 1499,
    maxDiscount: 400,
    usageCount: 782,
    usageLimit: 2000,
    validUntil: '30 Nov 2026',
    status: 'ACTIVE',
  },
  {
    id: 'CPN-3',
    code: 'AGRIBOOST',
    discountType: 'FLAT',
    discountValue: 500,
    minOrderValue: 2999,
    usageCount: 154,
    usageLimit: 500,
    validUntil: '15 Jan 2027',
    status: 'ACTIVE',
    category: 'Agriculture Services',
  },
  {
    id: 'CPN-4',
    code: 'WELCOME50',
    discountType: 'PERCENT',
    discountValue: 20,
    minOrderValue: 499,
    maxDiscount: 150,
    usageCount: 1200,
    usageLimit: 1200,
    validUntil: '01 Nov 2026',
    status: 'EXPIRED',
  },
];

const INITIAL_USERS: PlatformUser[] = [
  {
    id: 'USR-101',
    name: 'Ananya Reddy',
    email: 'ananya.reddy@gmail.com',
    mobile: '9876543210',
    city: 'Hyderabad, TG',
    totalBookings: 8,
    totalSpendPaise: 1845000, // â‚¹18,450
    joinedDate: '15 Aug 2026',
    status: 'ACTIVE',
  },
  {
    id: 'USR-102',
    name: 'Rajesh Goud',
    email: 'rajesh.goud@yahoo.com',
    mobile: '9848011223',
    city: 'Warangal, TG',
    totalBookings: 3,
    totalSpendPaise: 620000, // â‚¹6,200
    joinedDate: '02 Sep 2026',
    status: 'ACTIVE',
  },
  {
    id: 'USR-103',
    name: 'Pooja Varma',
    email: 'pooja.varma@outlook.com',
    mobile: '9966332211',
    city: 'Hyderabad, TG',
    totalBookings: 12,
    totalSpendPaise: 3450000, // â‚¹34,500
    joinedDate: '10 Jun 2026',
    status: 'ACTIVE',
  },
  {
    id: 'USR-104',
    name: 'Chandra Shekar Rao',
    email: 'csrao.agri@gmail.com',
    mobile: '9700112233',
    city: 'Nalgonda, TG',
    totalBookings: 5,
    totalSpendPaise: 2450000, // â‚¹24,500
    joinedDate: '20 Jul 2026',
    status: 'ACTIVE',
  },
  {
    id: 'USR-105',
    name: 'Fake Account Test',
    email: 'spammer99@test.com',
    mobile: '9123456780',
    city: 'Hyderabad, TG',
    totalBookings: 0,
    totalSpendPaise: 0,
    joinedDate: '14 Nov 2026',
    status: 'BLOCKED',
  },
];

const INITIAL_PARTNERS: PlatformPartner[] = [
  {
    id: 'PTR-501',
    businessName: 'Sri Balaji Deep Cleaning & Painting',
    ownerName: 'Ramesh Reddy',
    mobile: '9876543210',
    category: 'Home Services',
    serviceArea: 'Hyderabad (All Zones)',
    completedJobs: 94,
    totalSalesPaise: 28400000, // â‚¹2,84,000
    commissionPaidPaise: 2840000, // â‚¹28,400
    rating: 4.9,
    status: 'ACTIVE',
    joinedDate: '12 Nov 2026',
    wageBasis: 'DAILY',
    dailyWagePaise: 70000,
    skillTrade: 'Deep Cleaning, Painting & Sanitization',
  },
  {
    id: 'PTR-502',
    businessName: 'Deccan Heavy Machinery & Tractor Hire',
    ownerName: 'Venkatesh Rao',
    mobile: '9849112233',
    category: 'Agriculture & Construction',
    serviceArea: 'Warangal, Nalgonda, Hyderabad',
    completedJobs: 62,
    totalSalesPaise: 38900000, // â‚¹3,89,000
    commissionPaidPaise: 2334000, // â‚¹23,340
    rating: 4.8,
    status: 'ACTIVE',
    joinedDate: '28 Aug 2026',
    wageBasis: 'HOURLY',
    hourlyWagePaise: 90000,
    operatorHourlyWagePaise: 30000,
    skillTrade: '45-55 HP 4WD Tractor & Heavy Earthmoving',
  },
  {
    id: 'PTR-AGRI-101',
    businessName: 'Rythu Seva Farm Labour Group',
    ownerName: 'Mallaiah Goud',
    mobile: '9848099887',
    category: 'Agriculture',
    serviceArea: 'Nalgonda, Miryalaguda, Suryapet',
    completedJobs: 88,
    totalSalesPaise: 42000000,
    commissionPaidPaise: 2520000,
    rating: 4.9,
    status: 'ACTIVE',
    partnerType: 'INDIVIDUAL',
    agriWorkforceType: 'TEAM',
    teamSize: 12,
    joinedDate: '10 Sep 2026',
    wageBasis: 'DAILY',
    dailyWagePaise: 60000, // â‚¹600/day
    skillTrade: 'Paddy Harvesting, Weeding & Sowing Field Labour',
  },
  {
    id: 'PTR-AGRI-102',
    businessName: 'Kisan Harvester & Drone Hub',
    ownerName: 'Srinivasulu Naik',
    mobile: '9701122334',
    category: 'Agriculture',
    serviceArea: 'Warangal & Khammam Farm Belt',
    completedJobs: 54,
    totalSalesPaise: 51200000,
    commissionPaidPaise: 3072000,
    rating: 4.85,
    status: 'ACTIVE',
    partnerType: 'INDIVIDUAL',
    agriWorkforceType: 'INDIVIDUAL',
    teamSize: 1,
    joinedDate: '04 Oct 2026',
    wageBasis: 'HOURLY',
    hourlyWagePaise: 180000, // â‚¹1,800/hr
    operatorHourlyWagePaise: 40000, // â‚¹400/hr
    skillTrade: 'Multi-Crop Combine Harvester & Spraying Drone',
  },
  {
    id: 'PTR-503',
    businessName: 'Classic Event Sound & DJ Works',
    ownerName: 'Mirza Baig',
    mobile: '9900112244',
    category: 'Event Services',
    serviceArea: 'Hyderabad & Secunderabad',
    completedJobs: 45,
    totalSalesPaise: 22500000, // â‚¹2,25,000
    commissionPaidPaise: 2700000, // â‚¹27,000
    rating: 4.7,
    status: 'ACTIVE',
    joinedDate: '15 Sep 2026',
    wageBasis: 'PER_SERVICE',
    dailyWagePaise: 80000,
    skillTrade: 'Sound & Audio Rigging Specialist',
  },
  {
    id: 'PTR-504',
    businessName: 'QuickRelocate Movers',
    ownerName: 'Sunil Kumar',
    mobile: '9888771122',
    category: 'Moving & Shifting',
    serviceArea: 'Telangana & Andhra Pradesh',
    completedJobs: 38,
    totalSalesPaise: 19400000, // â‚¹1,94,000
    commissionPaidPaise: 1746000, // â‚¹17,460
    rating: 4.6,
    status: 'ACTIVE',
    joinedDate: '01 Oct 2026',
    wageBasis: 'DAILY',
    dailyWagePaise: 65000,
    skillTrade: 'Trained Heavy Lifting & Shifting Crew',
  },
];

const INITIAL_WITHDRAWALS: WithdrawalRequest[] = [
  {
    id: 'WTH-901',
    partnerId: 'PTR-501',
    partnerName: 'Sri Balaji Deep Cleaning (Ramesh Reddy)',
    partnerMobile: '9876543210',
    amountPaise: 650000, // â‚¹6,500
    payoutMode: 'BANK',
    destination: 'HDFC Bank A/C â€¢â€¢â€¢â€¢ 3412',
    requestedAt: 'Today, 10:15 AM',
    status: 'PENDING',
  },
  {
    id: 'WTH-902',
    partnerId: 'PTR-502',
    partnerName: 'Deccan Heavy Machinery (Venkatesh Rao)',
    partnerMobile: '9849112233',
    amountPaise: 1200000, // â‚¹12,000
    payoutMode: 'UPI',
    destination: 'deccan.fleet@okaxis',
    requestedAt: 'Today, 08:30 AM',
    status: 'PENDING',
  },
  {
    id: 'WTH-898',
    partnerId: 'PTR-503',
    partnerName: 'Classic Event Sound (Mirza Baig)',
    partnerMobile: '9900112244',
    amountPaise: 840000, // â‚¹8,400
    payoutMode: 'BANK',
    destination: 'ICICI Bank A/C â€¢â€¢â€¢â€¢ 9921',
    requestedAt: '15 Nov 2026',
    status: 'PAID',
    transactionRef: 'UPI/2611158912384',
  },
];

const AVAILABLE_PARTNERS_POOL = [
  {
    id: 'PTR-8821',
    ownerName: 'Ramesh Kumar',
    businessName: 'Electrician & Home Appliance Specialist',
    mobile: '9876543210',
    category: 'Home Services',
    rating: 4.9,
  },
  {
    id: 'PTR-8840',
    ownerName: 'Suresh Varma',
    businessName: 'Varma Plumbing & Sanitary Solutions',
    mobile: '9848099887',
    category: 'Home Services',
    rating: 4.8,
  },
  {
    id: 'PTR-501',
    ownerName: 'Ramesh Reddy',
    businessName: 'Sri Balaji Deep Cleaning & Painting',
    mobile: '9876543210',
    category: 'Home Services',
    rating: 4.9,
  },
  {
    id: 'PTR-502',
    ownerName: 'Venkatesh Rao',
    businessName: 'Deccan Heavy Machinery & Tractor Hire',
    mobile: '9849112233',
    category: 'Agriculture Services',
    rating: 4.8,
  },
  {
    id: 'PTR-503',
    ownerName: 'Mirza Baig',
    businessName: 'Classic Event Sound & DJ Works',
    mobile: '9900112244',
    category: 'Event Services',
    rating: 4.7,
  },
  {
    id: 'PTR-504',
    ownerName: 'Sunil Kumar',
    businessName: 'QuickRelocate Movers',
    mobile: '9888771122',
    category: 'Moving & Shifting',
    rating: 4.6,
  },
  {
    id: 'PTR-505',
    ownerName: 'G. Naresh',
    businessName: 'FastMove Packers & Movers',
    mobile: '9652011223',
    category: 'Moving & Shifting',
    rating: 4.7,
  },
  {
    id: 'PTR-506',
    ownerName: 'Arvind Sharma',
    businessName: 'Arvind Infra & Civil Contractors',
    mobile: '9811223344',
    category: 'Contractors & Construction',
    rating: 4.8,
  },
];

const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: 'SRV-9821',
    serviceName: 'Electrician & Switchboard Repair',
    category: 'Home Services',
    customerName: 'Ananya Reddy',
    customerMobile: '9876543210',
    customerAddress: 'Plot 42, Jubilee Hills, Road No. 36, Hyderabad (2.4 km away)',
    customerNote: '2 switchboards sparking and 1 ceiling fan speed regulator replacement.',
    scheduledTime: 'Today at 11:30 AM',
    amountPaise: 45000,
    commissionPaise: 4500,
    partnerPayoutPaise: 40500,
    status: 'IN_PROGRESS',
    assignedPartnerId: 'PTR-8821',
    assignedPartnerName: 'Ramesh Kumar',
    assignedPartnerBusiness: 'Electrician & Home Appliance Specialist',
    assignedPartnerMobile: '9876543210',
    otpCode: '4821',
    isOtpVerified: true,
    createdAt: '22 Nov 2026, 10:15 AM',
  },
  {
    id: 'SRV-9844',
    serviceName: 'Kitchen & Bathroom Plumbing Leakage Fix',
    category: 'Home Services',
    customerName: 'Vikram Joshi',
    customerMobile: '9848011223',
    customerAddress: 'Flat 304, Rainbow Towers, Madhapur, Hyderabad (4.1 km away)',
    customerNote: 'Kitchen sink drain pipe blocked and bathroom tap leaking continuously.',
    scheduledTime: 'Today at 02:00 PM',
    amountPaise: 65000,
    commissionPaise: 6500,
    partnerPayoutPaise: 58500,
    status: 'ASSIGNED',
    assignedPartnerId: 'PTR-8840',
    assignedPartnerName: 'Suresh Varma',
    assignedPartnerBusiness: 'Varma Plumbing & Sanitary Solutions',
    assignedPartnerMobile: '9848099887',
    otpCode: '7192',
    isOtpVerified: false,
    createdAt: '22 Nov 2026, 11:30 AM',
  },
  {
    id: 'SRV-9850',
    serviceName: 'Full House Deep Cleaning & Sanitization',
    category: 'Home Services',
    customerName: 'Sneha Kapoor',
    customerMobile: '9876543299',
    customerAddress: 'Villa 12, Palm Meadows, Gachibowli, Hyderabad (5.8 km away)',
    customerNote: 'Pre-move deep cleaning: 3 bathrooms, kitchen chimneys and balcony wash.',
    scheduledTime: 'Tomorrow at 09:30 AM',
    amountPaise: 280000,
    commissionPaise: 28000,
    partnerPayoutPaise: 252000,
    status: 'ASSIGNED',
    assignedPartnerId: 'PTR-501',
    assignedPartnerName: 'Ramesh Reddy',
    assignedPartnerBusiness: 'Sri Balaji Deep Cleaning & Painting',
    assignedPartnerMobile: '9876543210',
    otpCode: '5531',
    isOtpVerified: false,
    createdAt: '22 Nov 2026, 12:45 PM',
  },
  {
    id: 'SRV-9875',
    serviceName: 'Tractor Rental & Rotary Tiller Field Prep',
    category: 'Agriculture Services',
    customerName: 'K. Srinivas Rao',
    customerMobile: '9944556677',
    customerAddress: 'Survey 142, Peddashapur Village, Shamshabad, Hyderabad',
    customerNote: 'Require 45HP tractor with rotavator for 3 acres soil plowing.',
    scheduledTime: 'Tomorrow at 07:00 AM',
    amountPaise: 420000,
    commissionPaise: 25200,
    partnerPayoutPaise: 394800,
    status: 'ASSIGNED',
    assignedPartnerId: 'PTR-502',
    assignedPartnerName: 'Venkatesh Rao',
    assignedPartnerBusiness: 'Deccan Heavy Machinery & Tractor Hire',
    assignedPartnerMobile: '9849112233',
    otpCode: '8840',
    isOtpVerified: false,
    createdAt: '22 Nov 2026, 01:20 PM',
  },
  {
    id: 'SRV-9889',
    serviceName: 'Wedding Reception Sound, DJ & Ambient Lighting',
    category: 'Event Services',
    customerName: 'Meera Nair',
    customerMobile: '9789012345',
    customerAddress: 'Taj Krishna Banquets, Banjara Hills, Road No. 1, Hyderabad',
    customerNote: '4 top speakers, wireless mics, subwoofers and stage spotlight setup.',
    scheduledTime: '24 Nov 2026, 05:00 PM',
    amountPaise: 1250000,
    commissionPaise: 150000,
    partnerPayoutPaise: 1100000,
    status: 'IN_PROGRESS',
    assignedPartnerId: 'PTR-503',
    assignedPartnerName: 'Mirza Baig',
    assignedPartnerBusiness: 'Classic Event Sound & DJ Works',
    assignedPartnerMobile: '9900112244',
    otpCode: '3419',
    isOtpVerified: true,
    createdAt: '22 Nov 2026, 02:10 PM',
  },
  {
    id: 'SRV-9894',
    serviceName: '3BHK Complete Home Shifting & Packing Crew',
    category: 'Moving & Shifting',
    customerName: 'Harish Patel',
    customerMobile: '9654321098',
    customerAddress: 'B-402, Aparna Sarovar, Nallagandla, Hyderabad',
    customerNote: 'Household goods packing, heavy furniture dismantling and fragile item bubble wrapping.',
    scheduledTime: '25 Nov 2026, 08:00 AM',
    amountPaise: 850000,
    commissionPaise: 76500,
    partnerPayoutPaise: 773500,
    status: 'ASSIGNED',
    assignedPartnerId: 'PTR-504',
    assignedPartnerName: 'Sunil Kumar',
    assignedPartnerBusiness: 'QuickRelocate Movers',
    assignedPartnerMobile: '9888771122',
    otpCode: '9023',
    isOtpVerified: false,
    createdAt: '22 Nov 2026, 03:00 PM',
  },
  {
    id: 'SRV-9712',
    serviceName: 'Main MCB & Inverter Backup Setup',
    category: 'Home Services',
    customerName: 'Dr. K. Pradeep',
    customerMobile: '9849023456',
    customerAddress: 'House 8-2-293, Jubilee Hills, Hyderabad',
    customerNote: 'New Luminous inverter installation and MCB box rewiring.',
    scheduledTime: '16 Nov 2026, 11:45 AM',
    amountPaise: 120000,
    commissionPaise: 12000,
    partnerPayoutPaise: 108000,
    status: 'COMPLETED',
    assignedPartnerId: 'PTR-8821',
    assignedPartnerName: 'Ramesh Kumar',
    assignedPartnerBusiness: 'Electrician & Home Appliance Specialist',
    assignedPartnerMobile: '9876543210',
    otpCode: '2914',
    isOtpVerified: true,
    createdAt: '16 Nov 2026, 09:30 AM',
  },
  {
    id: 'SRV-9905',
    serviceName: 'Emergency Water Motor Replacement',
    category: 'Home Services',
    customerName: 'Farhan Ahmed',
    customerMobile: '9700112233',
    customerAddress: 'Mehdipatnam, Pillar 48, Hyderabad',
    customerNote: 'Overhead tank not filling, motor burning smell.',
    scheduledTime: 'Immediate Dispatch',
    amountPaise: 80000,
    commissionPaise: 8000,
    partnerPayoutPaise: 72000,
    status: 'PENDING_ASSIGNMENT',
    assignedPartnerId: '',
    assignedPartnerName: '',
    assignedPartnerBusiness: '',
    assignedPartnerMobile: '',
    otpCode: '6149',
    isOtpVerified: false,
    createdAt: 'Today, 04:15 PM',
  },
];

const INITIAL_TICKETS: AdminSupportTicket[] = [
  {
    id: 'TKT-701',
    reporterType: 'PARTNER',
    reporterName: 'Ramesh Reddy (Sri Balaji Cleaning)',
    reporterMobile: '9876543210',
    category: 'PAYOUT',
    subject: 'Request for instant withdrawal verification',
    message: 'Hello Admin team, I initiated a withdrawal for â‚¹6,500 this morning. Could you please approve it before banking cut-off?',
    status: 'OPEN',
    createdAt: 'Today, 10:20 AM',
  },
  {
    id: 'TKT-702',
    reporterType: 'CUSTOMER',
    reporterName: 'Ananya Reddy',
    reporterMobile: '9876543210',
    category: 'BOOKING_ISSUE',
    subject: 'Rescheduling requested for AC servicing',
    message: 'Can I shift my booking from Saturday to Sunday 11 AM due to sudden travel?',
    status: 'IN_PROGRESS',
    createdAt: 'Today, 09:10 AM',
    adminReply: 'Hi Ananya, our support team has updated the partner. They will confirm the Sunday 11 AM slot shortly.',
  },
  {
    id: 'TKT-699',
    reporterType: 'PARTNER',
    reporterName: 'G. Naresh (FastMove Movers)',
    reporterMobile: '9652011223',
    category: 'KYC',
    subject: 'Re-uploaded PAN card image for verification',
    message: 'I have uploaded the scan of my original PAN card as requested. Please check and approve my profile.',
    status: 'RESOLVED',
    createdAt: '13 Nov 2026',
    adminReply: 'Checked and verified. Your profile is now approved.',
  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   ADMIN AUTHENTICATION GATE
   Displayed when visiting /admin before authenticating as Admin
   â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function AdminAuthGate() {
  const { loginAsDemo } = useAuth();
  const [email, setEmail] = useState('admin@serva.demo');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await loginAsDemo('admin');
    } catch {
      setError('Invalid admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#071330] text-white flex flex-col admin-portal">
      {/* Standalone Admin Header */}
      <header className="sticky top-0 z-40 bg-[#0A1F5C]/90 backdrop-blur-md border-b border-blue-900/80 px-4 sm:px-6 h-16 shadow-md">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="SERVA Home">
              <BrandLogo variant="horizontal" />
            </Link>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
              <Shield className="w-3.5 h-3.5 text-blue-400" />
              ADMIN PORTAL
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/partner/panel"
              className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white flex items-center gap-1.5 transition-all"
            >
              <Building2 className="w-3.5 h-3.5 text-blue-300" />
              <span>Partner Panel</span>
            </Link>
            <Link
              to="/"
              className="text-xs font-semibold px-3 py-1.5 rounded-xl text-blue-200 hover:text-white transition-all"
            >
              Customer Site &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6">
        <div className="max-w-md w-full">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0B5FD9] to-[#0A1F5C] text-white flex items-center justify-center mx-auto mb-4 shadow-xl border border-blue-400/30">
              <Shield className="w-8 h-8 text-blue-300" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              SERVA Admin Console
            </h1>
            <p className="text-xs sm:text-sm text-blue-200/70 mt-1.5">
              Restricted management console for KYC approvals, commission configuration, user directories, and financial payouts.
            </p>
          </div>

          <div className="bg-[#0D2253] rounded-3xl border border-blue-800/60 p-6 sm:p-7 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-200 text-xs font-semibold">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-blue-200 mb-1.5">Admin Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-blue-300/60 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#09183C] border border-blue-700/60 text-xs text-white placeholder-blue-300/40 focus:outline-none focus:border-[#0B5FD9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-200 mb-1.5">Admin Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-blue-300/60 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#09183C] border border-blue-700/60 text-xs text-white placeholder-blue-300/40 focus:outline-none focus:border-[#0B5FD9]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#0B5FD9] hover:bg-[#094FB6] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer mt-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{loading ? 'Authenticating...' : 'Sign In as Super Admin'}</span>
              </button>

              <div className="pt-4 border-t border-blue-900/60 text-center">
                <p className="text-[11px] text-blue-300/70 mb-2">Evaluator / Demo Access:</p>
                <button
                  type="button"
                  onClick={async () => {
                    await loginAsDemo('admin');
                  }}
                  className="w-full py-2.5 rounded-xl bg-amber-500/15 text-amber-300 hover:bg-amber-500/25 border border-amber-500/30 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>âš¡ 1-Click Sign In as Operations Super Admin</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export function AdminDashboardPage() {
  const { user, loginAsDemo, logout } = useAuth();
  const { navigate } = useRouter();

  if (user?.role !== 'ADMIN') {
    return <AdminAuthGate />;
  }

  // Navigation tab
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Role: Super Admin
  const adminRole = 'SUPER_ADMIN';

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Persisted state
  const [kycRequests, setKycRequests] = useState<PartnerKYCRequest[]>(() => {
    const saved = localStorage.getItem('serva_admin_kyc');
    let list: PartnerKYCRequest[] = saved ? JSON.parse(saved) : INITIAL_KYC_REQUESTS;
    try {
      const liveSubmitted = localStorage.getItem('serva_partner_kyc');
      if (liveSubmitted) {
        const parsed = JSON.parse(liveSubmitted);
        if (parsed && !list.some((k) => k.mobile === parsed.mobile || k.id === 'live-partner-1')) {
          const newKyc: PartnerKYCRequest = {
            id: 'live-partner-1',
            partnerType: parsed.partnerType || 'INDIVIDUAL',
            businessName: parsed.shopName || `${parsed.fullName} Services`,
            ownerName: parsed.fullName,
            email: parsed.email || `${parsed.fullName.toLowerCase().replace(/\s+/g, '.')}@partner.demo`,
            mobile: parsed.mobile,
            categories: [parsed.category || 'Home Services'],
            services: Array.isArray(parsed.subCategories) && parsed.subCategories.length > 0
              ? parsed.subCategories
              : (parsed.servicesOffered ? parsed.servicesOffered.split(', ') : ['Electrician & Wiring', 'AC Repair']),
            serviceArea: parsed.serviceArea || 'Hyderabad (All Zones)',
            experienceYears: 4,
            submittedAt: parsed.submittedAt || 'Today, Just now',
            status: 'PENDING',
            panNumber: parsed.panNumber,
            panImageUrl: '/src/assets/images/hero_home_services_1794821794674.jpg',
            gstNumber: parsed.gstNumber,
            tradeLicenseUrl: parsed.gstNumber ? '/src/assets/images/hero_contractors_1794821794939.jpg' : undefined,
            payoutMode: parsed.payoutMode || 'UPI',
            upiId: parsed.payoutDest?.includes('@') ? parsed.payoutDest : 'partner@okhdfcbank',
          };
          list = [newKyc, ...list];
        }
      }
    } catch { }
    return list;
  });

  // Categories & Sub-Categories Management State
  const [managedCategories, setManagedCategories] = useState<PartnerCategoryConfig[]>(() => getStoredCategories());
  const [selectedAdminCategory, setSelectedAdminCategory] = useState<string>('ALL');
  const [newCatModalOpen, setNewCatModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('ðŸ ');
  const [newCatIndividualInit, setNewCatIndividualInit] = useState('Standard Service & Inspection, Emergency Repair');
  const [newCatBusinessInit, setNewCatBusinessInit] = useState('Turnkey Contracting Agency, Commercial Fleet Services');
  const [catSearchQuery, setCatSearchQuery] = useState('');
  const [subCatDrafts, setSubCatDrafts] = useState<Record<string, string>>({});
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [editingSubKey, setEditingSubKey] = useState<string | null>(null);
  const [editingSubValue, setEditingSubValue] = useState('');
  const [categoryFeedback, setCategoryFeedback] = useState<string | null>(null);

  useEffect(() => {
    const handleCategoryUpdate = (e: any) => {
      if (e.detail && Array.isArray(e.detail)) {
        setManagedCategories(e.detail);
      }
    };
    window.addEventListener('serva:categories-updated', handleCategoryUpdate);
    return () => window.removeEventListener('serva:categories-updated', handleCategoryUpdate);
  }, []);

  const handleAddCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const slug = newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newCat: PartnerCategoryConfig = {
      id: slug || `cat-${Date.now()}`,
      name: newCatName.trim(),
      icon: newCatIcon || 'ðŸ“¦',
      subCategories: {
        INDIVIDUAL: newCatIndividualInit
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        SHOP_BUSINESS: newCatBusinessInit
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      },
    };
    const updated = addPlatformCategory(newCat);
    setManagedCategories(updated);
    setSelectedAdminCategory(newCat.id);
    setNewCatName('');
    setNewCatModalOpen(false);
    setCategoryFeedback(`Category "${newCat.name}" created successfully.`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleRemoveCategory = (catId: string, catName: string) => {
    if (managedCategories.length <= 1) {
      alert('You must have at least one active category on the platform.');
      return;
    }
    if (!window.confirm(`Are you sure you want to remove the category "${catName}" and all its sub-categories?`)) {
      return;
    }
    const updated = removePlatformCategory(catId);
    setManagedCategories(updated);
    if (selectedAdminCategory === catId && updated.length > 0) {
      setSelectedAdminCategory(updated[0].id);
    }
    setCategoryFeedback(`Category "${catName}" removed.`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleAddSubCategoryFor = (catId: string, targetType: 'INDIVIDUAL' | 'SHOP_BUSINESS') => {
    const draftKey = `${catId}:${targetType}`;
    const text = subCatDrafts[draftKey] || '';
    if (!text.trim()) return;
    const updated = addPlatformSubCategory(catId, targetType, text.trim());
    setManagedCategories(updated);
    setSubCatDrafts((prev) => ({ ...prev, [draftKey]: '' }));
    setCategoryFeedback(`Added "${text.trim()}" to ${targetType === 'INDIVIDUAL' ? 'Individual Workers' : 'Shops & Agencies'}.`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleRemoveSubCategoryFor = (catId: string, targetType: 'INDIVIDUAL' | 'SHOP_BUSINESS', subName: string) => {
    const updated = removePlatformSubCategory(catId, targetType, subName);
    setManagedCategories(updated);
    setCategoryFeedback(`Removed "${subName}".`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleSaveCategoryRename = (catId: string) => {
    if (!editingCatName.trim()) return;
    const updated = renamePlatformCategory(catId, editingCatName);
    setManagedCategories(updated);
    setEditingCatId(null);
    setCategoryFeedback(`Renamed category to "${editingCatName.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleSaveSubCategoryRename = (
    catId: string,
    targetType: 'INDIVIDUAL' | 'SHOP_BUSINESS',
    oldName: string
  ) => {
    if (!editingSubValue.trim()) return;
    const updated = renamePlatformSubCategory(catId, targetType, oldName, editingSubValue);
    setManagedCategories(updated);
    setEditingSubKey(null);
    setCategoryFeedback(`Updated "${oldName}" to "${editingSubValue.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleResetCategories = () => {
    if (!window.confirm('Reset all categories and sub-categories to platform defaults? Any custom items will be replaced.')) {
      return;
    }
    const defaults = resetCategoriesToDefault();
    setManagedCategories(defaults);
    setSelectedAdminCategory('ALL');
    setCategoryFeedback('Reset all categories and sub-categories to platform defaults.');
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  // Skilled Construction Workers (/contractors/workers) Options State
  const [contractorWorkerTrades, setContractorWorkerTrades] = useState<WorkerTradeOption[]>(() =>
    getStoredWorkerTrades()
  );
  const [newWorkerTradeName, setNewWorkerTradeName] = useState('');
  const [newWorkerTradeRate, setNewWorkerTradeRate] = useState('1000');
  const [newWorkerTradeSpecialty, setNewWorkerTradeSpecialty] = useState('');
  const [editingWorkerId, setEditingWorkerId] = useState<string | null>(null);
  const [editingWorkerName, setEditingWorkerName] = useState('');
  const [editingWorkerRate, setEditingWorkerRate] = useState('1000');
  const [editingWorkerSpecialty, setEditingWorkerSpecialty] = useState('');

  const [contractorWorkTypes, setContractorWorkTypes] = useState<string[]>(() => getStoredWorkTypes());
  const [newWorkTypeName, setNewWorkTypeName] = useState('');
  const [editingWorkTypeOld, setEditingWorkTypeOld] = useState<string | null>(null);
  const [editingWorkTypeValue, setEditingWorkTypeValue] = useState('');

  const handleAddWorkerTrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkerTradeName.trim()) return;
    const updated = addPlatformWorkerTrade({
      name: newWorkerTradeName,
      dailyRateRupees: Number(newWorkerTradeRate) || 800,
      specialty: newWorkerTradeSpecialty,
    });
    setContractorWorkerTrades(updated);
    setCategoryFeedback(`Added worker type "${newWorkerTradeName.trim()}" to Skilled Construction Workers.`);
    setNewWorkerTradeName('');
    setNewWorkerTradeSpecialty('');
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleRemoveWorkerTrade = (id: string, name: string) => {
    const updated = removePlatformWorkerTrade(id);
    setContractorWorkerTrades(updated);
    setCategoryFeedback(`Removed worker type "${name}" from Skilled Construction Workers.`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleSaveWorkerTrade = (id: string) => {
    if (!editingWorkerName.trim()) return;
    const updated = updatePlatformWorkerTrade(id, {
      name: editingWorkerName,
      dailyRateRupees: Number(editingWorkerRate) || 800,
      specialty: editingWorkerSpecialty,
    });
    setContractorWorkerTrades(updated);
    setEditingWorkerId(null);
    setCategoryFeedback(`Updated worker type "${editingWorkerName.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleResetWorkerTrades = () => {
    const defaults = resetWorkerTradesToDefault();
    setContractorWorkerTrades(defaults);
    setCategoryFeedback('Reset worker types to platform defaults.');
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleAddWorkType = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkTypeName.trim()) return;
    const updated = addPlatformWorkType(newWorkTypeName);
    setContractorWorkTypes(updated);
    setCategoryFeedback(`Added work type "${newWorkTypeName.trim()}" to Skilled Construction Workers.`);
    setNewWorkTypeName('');
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleRemoveWorkType = (name: string) => {
    const updated = removePlatformWorkType(name);
    setContractorWorkTypes(updated);
    setCategoryFeedback(`Removed work type "${name}" from Skilled Construction Workers.`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleSaveWorkType = (oldName: string) => {
    if (!editingWorkTypeValue.trim()) return;
    const updated = renamePlatformWorkType(oldName, editingWorkTypeValue);
    setContractorWorkTypes(updated);
    setEditingWorkTypeOld(null);
    setCategoryFeedback(`Updated work type "${editingWorkTypeValue.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleResetWorkTypes = () => {
    const defaults = resetWorkTypesToDefault();
    setContractorWorkTypes(defaults);
    setCategoryFeedback('Reset work types to platform defaults.');
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  // Customer Site Pages & Features Control State (Home, Home Services, Contractors, Events, Agriculture, Moving)
  const [sitePagesConfig, setSitePagesConfig] = useState<SitePageConfig[]>(() => getStoredSitePagesConfig());
  const [selectedPageControlKey, setSelectedPageControlKey] = useState<SitePageKey>('home');
  const [pageSubTab, setPageSubTab] = useState<'text' | 'features' | 'fields'>('text');
  const [pageControlFeedback, setPageControlFeedback] = useState<string | null>(null);

  // Partner Panel Control State
  const [partnerPanelConfig, setPartnerPanelConfig] = useState<PartnerSectionConfig[]>(() =>
    getStoredPartnerPanelConfig()
  );
  const [selectedPartnerSecKey, setSelectedPartnerSecKey] = useState<PartnerSectionKey>('overview');
  const [partnerBuilderSubTab, setPartnerBuilderSubTab] = useState<'text' | 'features' | 'fields'>('text');
  const [partnerControlFeedback, setPartnerControlFeedback] = useState<string | null>(null);

  const handleTogglePartnerSecEnabled = (secKey: PartnerSectionKey) => {
    const updated = updatePartnerSectionConfig(secKey, (s) => ({ ...s, enabled: !s.enabled }));
    setPartnerPanelConfig(updated);
    const target = updated.find((s) => s.key === secKey);
    setPartnerControlFeedback(
      `${target?.tabLabel || secKey} is now ${target?.enabled ? 'Visible' : 'Hidden'} in Partner Panel.`
    );
    setTimeout(() => setPartnerControlFeedback(null), 3000);
  };

  const handleUpdatePartnerSecField = (
    secKey: PartnerSectionKey,
    field: 'tabLabel' | 'sectionTitle' | 'sectionSubtitle' | 'noticeText',
    value: string
  ) => {
    const updated = updatePartnerSectionConfig(secKey, (s) => ({ ...s, [field]: value }));
    setPartnerPanelConfig(updated);
  };

  const handleTogglePartnerFeature = (secKey: PartnerSectionKey, featureKey: string) => {
    const updated = updatePartnerSectionConfig(secKey, (s) => ({
      ...s,
      features: s.features.map((f) => (f.key === featureKey ? { ...f, enabled: !f.enabled } : f)),
    }));
    setPartnerPanelConfig(updated);
    const sec = updated.find((s) => s.key === secKey);
    const feat = sec?.features.find((f) => f.key === featureKey);
    setPartnerControlFeedback(
      `${feat?.label || 'Feature'} is now ${feat?.enabled ? 'ON' : 'OFF'}.`
    );
    setTimeout(() => setPartnerControlFeedback(null), 2500);
  };

  const handleResetPartnerPanel = () => {
    if (!window.confirm('Reset all Partner Panel sections, labels, and feature switches to defaults?')) return;
    const defaults = resetPartnerPanelConfigToDefault();
    setPartnerPanelConfig(defaults);
    setPartnerControlFeedback('Partner Panel settings reset to defaults.');
    setTimeout(() => setPartnerControlFeedback(null), 3000);
  };

  const handleTogglePageEnabled = (pageKey: SitePageKey) => {
    const updated = updateSitePageConfig(pageKey, (p) => ({ ...p, enabled: !p.enabled }));
    setSitePagesConfig(updated);
    const target = updated.find((p) => p.key === pageKey);
    setPageControlFeedback(
      `${target?.navLabel || pageKey} page is now ${target?.enabled ? 'Visible' : 'Hidden'} in customer navigation.`
    );
    setTimeout(() => setPageControlFeedback(null), 3000);
  };

  const handleUpdatePageField = (
    pageKey: SitePageKey,
    field: 'navLabel' | 'pageTitle' | 'pageSubtitle' | 'ctaLabel' | 'noticeText',
    value: string
  ) => {
    const updated = updateSitePageConfig(pageKey, (p) => ({ ...p, [field]: value }));
    setSitePagesConfig(updated);
  };

  const handleTogglePageFeature = (pageKey: SitePageKey, featureKey: string) => {
    const updated = updateSitePageConfig(pageKey, (p) => ({
      ...p,
      features: p.features.map((f) => (f.key === featureKey ? { ...f, enabled: !f.enabled } : f)),
    }));
    setSitePagesConfig(updated);
    const page = updated.find((p) => p.key === pageKey);
    const feat = page?.features.find((f) => f.key === featureKey);
    setPageControlFeedback(
      `${feat?.label || 'Feature'} on ${page?.navLabel || pageKey} is now ${feat?.enabled ? 'ON' : 'OFF'}.`
    );
    setTimeout(() => setPageControlFeedback(null), 2500);
  };

  const handleResetSitePages = () => {
    if (!window.confirm('Reset all 6 page titles, labels, and feature switches to defaults?')) return;
    const defaults = resetSitePagesConfigToDefault();
    setSitePagesConfig(defaults);
    setPageControlFeedback('All page settings and features reset to defaults.');
    setTimeout(() => setPageControlFeedback(null), 3000);
  };

  // Editable Fields & Dropdown Options per Category & Sub-Category
  const [dropdownFields, setDropdownFields] = useState<DropdownFieldConfig[]>(() => getStoredDropdownFields());
  const [dropdownOptionDrafts, setDropdownOptionDrafts] = useState<Record<string, string>>({});
  const [dropdownPreviewValues, setDropdownPreviewValues] = useState<Record<string, string>>({});
  const [editingFieldLabelId, setEditingFieldLabelId] = useState<string | null>(null);
  const [editingFieldLabelVal, setEditingFieldLabelVal] = useState('');
  const [editingOptionKey, setEditingOptionKey] = useState<string | null>(null);
  const [editingOptionVal, setEditingOptionVal] = useState('');
  const [addingFieldForCat, setAddingFieldForCat] = useState<string | null>(null);
  const [newFieldLabel, setNewFieldLabel] = useState('');
  const [newFieldSubCat, setNewFieldSubCat] = useState('');
  const [newFieldOptionsText, setNewFieldOptionsText] = useState('');

  useEffect(() => {
    const syncFields = () => setDropdownFields(getStoredDropdownFields());
    window.addEventListener(DROPDOWN_OPTIONS_EVENT, syncFields);
    window.addEventListener('storage', syncFields);
    return () => {
      window.removeEventListener(DROPDOWN_OPTIONS_EVENT, syncFields);
      window.removeEventListener('storage', syncFields);
    };
  }, []);

  const handleSaveFieldLabel = (fieldId: string) => {
    if (!editingFieldLabelVal.trim()) return;
    const updated = renameDropdownFieldLabel(fieldId, editingFieldLabelVal);
    setDropdownFields(updated);
    setEditingFieldLabelId(null);
    setCategoryFeedback(`Renamed field to "${editingFieldLabelVal.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  const handleAddFieldOption = (fieldId: string) => {
    const draft = dropdownOptionDrafts[fieldId] || '';
    if (!draft.trim()) return;
    const updated = addDropdownOption(fieldId, draft);
    setDropdownFields(updated);
    setDropdownOptionDrafts((prev) => ({ ...prev, [fieldId]: '' }));
    setCategoryFeedback(`Added option "${draft.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 2500);
  };

  const handleSaveDropdownOption = (fieldId: string, oldOpt: string) => {
    if (!editingOptionVal.trim()) return;
    const updated = renameDropdownOption(fieldId, oldOpt, editingOptionVal);
    setDropdownFields(updated);
    setEditingOptionKey(null);
    setCategoryFeedback(`Updated option "${oldOpt}" to "${editingOptionVal.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 2500);
  };

  const handleRemoveDropdownOption = (fieldId: string, opt: string) => {
    const updated = removeDropdownOption(fieldId, opt);
    setDropdownFields(updated);
    setCategoryFeedback(`Removed option "${opt}".`);
    setTimeout(() => setCategoryFeedback(null), 2500);
  };

  const handleCreateCustomField = (e: React.FormEvent, categoryId: string) => {
    e.preventDefault();
    if (!newFieldLabel.trim()) return;
    const opts = newFieldOptionsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const updated = addCustomDropdownField({
      categoryId,
      subCategoryLabel: newFieldSubCat || 'General',
      label: newFieldLabel,
      options: opts.length > 0 ? opts : ['Option 1', 'Option 2'],
    });
    setDropdownFields(updated);
    setAddingFieldForCat(null);
    setNewFieldLabel('');
    setNewFieldSubCat('');
    setNewFieldOptionsText('');
    setCategoryFeedback(`Added field "${newFieldLabel.trim()}".`);
    setTimeout(() => setCategoryFeedback(null), 3000);
  };

  // Staff & Roles State
  const [staffList, setStaffList] = useState<StaffMember[]>(() => getStoredStaff());
  const [staffViewMode, setStaffViewMode] = useState<'list' | 'add'>('list');
  const [staffSearchQuery, setStaffSearchQuery] = useState('');
  const [staffDivisionFilter, setStaffDivisionFilter] = useState('ALL');
  const [staffFeedback, setStaffFeedback] = useState<string | null>(null);

  // Form State for Add Staff Member (per uploaded screenshot)
  const [newStaffFirstName, setNewStaffFirstName] = useState('Rajesh');
  const [newStaffLastName, setNewStaffLastName] = useState('Kumar');
  const [newStaffEmail, setNewStaffEmail] = useState('rajesh@serva.in');
  const [newStaffPhone, setNewStaffPhone] = useState('9985955533');
  const [newStaffPassword, setNewStaffPassword] = useState('â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢');
  const [newStaffDivision, setNewStaffDivision] = useState(STAFF_DIVISIONS[0]);
  const [newStaffRole, setNewStaffRole] = useState(STAFF_ROLES[0]);
  const [newStaffPermissions, setNewStaffPermissions] = useState<string[]>(() => ADMIN_MODULES.map((m) => m.id));

  // Banners State
  const [bannersList, setBannersList] = useState<BannerItem[]>(() => getStoredBanners());
  const [bannerModalOpen, setBannerModalOpen] = useState(false);
  const [newBannerTitle, setNewBannerTitle] = useState('');
  const [newBannerSubtitle, setNewBannerSubtitle] = useState('');
  const [newBannerImage, setNewBannerImage] = useState('/src/assets/images/hero_home_services_1794821794674.jpg');
  const [newBannerTo, setNewBannerTo] = useState('/home-services');
  const [newBannerCta, setNewBannerCta] = useState('Book Now');
  const [newBannerPlacement, setNewBannerPlacement] = useState<'HERO_CAROUSEL' | 'PROMO_STRIP' | 'TOP_BANNER'>('HERO_CAROUSEL');
  const [bannerFeedback, setBannerFeedback] = useState<string | null>(null);

  useEffect(() => {
    const handleStaffUpdate = (e: any) => {
      if (e.detail && Array.isArray(e.detail)) setStaffList(e.detail);
    };
    const handleBannersUpdate = (e: any) => {
      if (e.detail && Array.isArray(e.detail)) setBannersList(e.detail);
    };
    window.addEventListener('serva:staff-updated', handleStaffUpdate);
    window.addEventListener('serva:banners-updated', handleBannersUpdate);
    return () => {
      window.removeEventListener('serva:staff-updated', handleStaffUpdate);
      window.removeEventListener('serva:banners-updated', handleBannersUpdate);
    };
  }, []);

  const handleCreateStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffFirstName.trim() || !newStaffEmail.trim()) {
      alert('First Name and Email are required.');
      return;
    }
    const updated = addStaffMember({
      firstName: newStaffFirstName.trim(),
      lastName: newStaffLastName.trim(),
      email: newStaffEmail.trim(),
      phone: newStaffPhone.trim() || 'â€”',
      division: newStaffDivision,
      role: newStaffRole,
      permissions: newStaffPermissions,
      status: 'ACTIVE',
      lastLogin: 'Never logged in',
    });
    setStaffList(updated);
    setStaffFeedback(`Staff member ${newStaffFirstName} ${newStaffLastName} added with ${newStaffPermissions.length} module permissions.`);
    setStaffViewMode('list');
    setTimeout(() => setStaffFeedback(null), 3500);
  };

  const handleDeleteStaff = (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove staff member "${name}"?`)) return;
    const updated = removeStaffMember(id);
    setStaffList(updated);
    setStaffFeedback(`Staff member "${name}" removed.`);
    setTimeout(() => setStaffFeedback(null), 3000);
  };

  const handleToggleStaff = (id: string) => {
    const updated = toggleStaffStatus(id);
    setStaffList(updated);
  };

  const handleAddBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBannerTitle.trim() || !newBannerImage.trim()) {
      alert('Title and Image URL are required.');
      return;
    }
    const updated = addPlatformBanner({
      title: newBannerTitle.trim(),
      subtitle: newBannerSubtitle.trim() || 'Explore verified doorstep professionals',
      image: newBannerImage.trim(),
      to: newBannerTo.trim() || '/services',
      cta: newBannerCta.trim() || 'Book Now',
      placement: newBannerPlacement,
      active: true,
    });
    setBannersList(updated);
    setBannerModalOpen(false);
    setNewBannerTitle('');
    setNewBannerSubtitle('');
    setBannerFeedback(`Banner "${newBannerTitle.trim()}" created successfully and active on site.`);
    setTimeout(() => setBannerFeedback(null), 3500);
  };

  const handleDeleteBanner = (id: string, title: string) => {
    if (!window.confirm(`Delete banner "${title}"?`)) return;
    const updated = removePlatformBanner(id);
    setBannersList(updated);
    setBannerFeedback(`Banner "${title}" removed.`);
    setTimeout(() => setBannerFeedback(null), 3000);
  };

  const handleToggleBanner = (id: string) => {
    const updated = togglePlatformBannerStatus(id);
    setBannersList(updated);
  };

  const handleResetBanners = () => {
    if (!window.confirm('Reset all promotional banners to platform defaults?')) return;
    const defaults = resetBannersToDefault();
    setBannersList(defaults);
    setBannerFeedback('All banners reset to platform defaults.');
    setTimeout(() => setBannerFeedback(null), 3000);
  };

  const [coupons, setCoupons] = useState<AdminCoupon[]>(() => {
    const saved = localStorage.getItem('serva_admin_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  const [usersList, setUsersList] = useState<PlatformUser[]>(() => {
    const saved = localStorage.getItem('serva_admin_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [partnersList, setPartnersList] = useState<PlatformPartner[]>(() => {
    const saved = localStorage.getItem('serva_admin_partners');
    return saved ? JSON.parse(saved) : INITIAL_PARTNERS;
  });

  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(() => {
    const saved = localStorage.getItem('serva_admin_withdrawals');
    return saved ? JSON.parse(saved) : INITIAL_WITHDRAWALS;
  });

  const [tickets, setTickets] = useState<AdminSupportTicket[]>(() => {
    const saved = localStorage.getItem('serva_admin_tickets');
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  // Orders & Partner Assignment State
  const [ordersList, setOrdersList] = useState<AdminOrder[]>(() => {
    const saved = localStorage.getItem('serva_admin_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<'ALL' | 'PENDING_ASSIGNMENT' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED'>('ALL');
  const [orderCategoryFilter, setOrderCategoryFilter] = useState<string>('ALL');
  const [selectedOrderForDetail, setSelectedOrderForDetail] = useState<AdminOrder | null>(null);
  const [reassignModalOrder, setReassignModalOrder] = useState<AdminOrder | null>(null);
  const [selectedNewPartnerId, setSelectedNewPartnerId] = useState<string>('');

  // Interior Designers & Inquiries State
  const [designerInquiries, setDesignerInquiries] = useState<DesignerInquiry[]>(() => {
    try {
      const saved = localStorage.getItem('serva_designer_inquiries');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_DESIGNER_INQUIRIES;
  });

  const [partnerSubTab, setPartnerSubTab] = useState<'all' | 'wages' | 'interior_design' | 'event_planners'>('all');
  const [eventInquiries, setEventInquiries] = useState<EventInquiry[]>(() => {
    try {
      const saved = localStorage.getItem('serva_event_inquiries');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_EVENT_INQUIRIES;
  });
  const [selectedPlannerForPortfolioModal, setSelectedPlannerForPortfolioModal] = useState<EventPlanner | null>(null);
  const [adminEventInquiryFilter, setAdminEventInquiryFilter] = useState<string>('ALL');

  const handleAdminUpdateEventInquiry = (id: string, updates: Partial<EventInquiry>) => {
    const updated = eventInquiries.map((inq) =>
      inq.id === id ? { ...inq, ...updates } : inq
    );
    setEventInquiries(updated);
    try {
      localStorage.setItem('serva_event_inquiries', JSON.stringify(updated));
      window.dispatchEvent(new Event('storage'));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const handleStorage = () => {
      try {
        const saved = localStorage.getItem('serva_event_inquiries');
        if (saved) setEventInquiries(JSON.parse(saved));
      } catch {
        // ignore
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);
  const [selectedPartnerForWageEdit, setSelectedPartnerForWageEdit] = useState<PlatformPartner | null>(null);
  const [editWageBasis, setEditWageBasis] = useState<'DAILY' | 'HOURLY' | 'PER_SERVICE'>('DAILY');
  const [editDailyWage, setEditDailyWage] = useState<number>(600);
  const [editHourlyWage, setEditHourlyWage] = useState<number>(900);
  const [editOperatorWage, setEditOperatorWage] = useState<number>(300);
  const [editAgriWorkforceType, setEditAgriWorkforceType] = useState<'INDIVIDUAL' | 'TEAM'>('TEAM');
  const [editTeamSize, setEditTeamSize] = useState<number>(8);
  const [wageSuccessMsg, setWageSuccessMsg] = useState<string | null>(null);

  const handleOpenWageModal = (partner: PlatformPartner) => {
    setSelectedPartnerForWageEdit(partner);
    setEditWageBasis(partner.wageBasis || (partner.category.toLowerCase().includes('machinery') ? 'HOURLY' : 'DAILY'));
    setEditDailyWage(partner.dailyWagePaise ? partner.dailyWagePaise / 100 : 600);
    setEditHourlyWage(partner.hourlyWagePaise ? partner.hourlyWagePaise / 100 : 900);
    setEditOperatorWage(partner.operatorHourlyWagePaise ? partner.operatorHourlyWagePaise / 100 : 300);
    setEditAgriWorkforceType(partner.agriWorkforceType || (partner.teamSize && partner.teamSize > 1 ? 'TEAM' : 'INDIVIDUAL'));
    setEditTeamSize(partner.teamSize || 8);
  };

  const handleSaveWageProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPartnerForWageEdit) return;

    const updated = partnersList.map((p) =>
      p.id === selectedPartnerForWageEdit.id
        ? {
          ...p,
          wageBasis: editWageBasis,
          dailyWagePaise: editDailyWage * 100,
          hourlyWagePaise: editHourlyWage * 100,
          operatorHourlyWagePaise: editOperatorWage * 100,
          agriWorkforceType: editAgriWorkforceType,
          teamSize: editAgriWorkforceType === 'TEAM' ? editTeamSize : 1,
        }
        : p
    );
    setPartnersList(updated);
    try {
      localStorage.setItem('serva_admin_partners', JSON.stringify(updated));
      const currentWageSettings = {
        workerDailyWagePaise: editDailyWage * 100,
        tractorHourlyPaise: editHourlyWage * 100,
        operatorHourlyPaise: editOperatorWage * 100,
        droneHourlyPaise: 80000,
        harvesterHourlyPaise: 180000,
      };
      localStorage.setItem('serva_agri_wage_settings', JSON.stringify(currentWageSettings));
      window.dispatchEvent(new Event('storage'));
    } catch {
      // ignore
    }

    setWageSuccessMsg(`Wage settings successfully updated for ${selectedPartnerForWageEdit.ownerName} (${selectedPartnerForWageEdit.businessName})!`);
    setTimeout(() => setWageSuccessMsg(null), 4000);
    setSelectedPartnerForWageEdit(null);
  };
  const [selectedDesignerForPortfolioModal, setSelectedDesignerForPortfolioModal] = useState<InteriorDesigner | null>(null);
  const [adminInquiryStatusFilter, setAdminInquiryStatusFilter] = useState<string>('ALL');

  const handleAdminUpdateInquiry = (id: string, updates: Partial<DesignerInquiry>) => {
    const updated = designerInquiries.map((inq) =>
      inq.id === id ? { ...inq, ...updates } : inq
    );
    setDesignerInquiries(updated);
    try {
      localStorage.setItem('serva_designer_inquiries', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  // Commission Setup State
  const [globalCommissionPercent, setGlobalCommissionPercent] = useState<number>(10);
  const [categoryCommissions, setCategoryCommissions] = useState<Record<string, number>>({
    'Home Services': 10,
    'Contractors & Construction': 8,
    'Agriculture Services': 6,
    'Event Services': 12,
    'Moving & Shifting': 9,
  });
  const [commissionSavedNotice, setCommissionSavedNotice] = useState(false);

  // Modals & Inspection
  const [selectedKyc, setSelectedKyc] = useState<PartnerKYCRequest | null>(null);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [rejectionActionType, setRejectionActionType] = useState<'REJECT' | 'RESUBMIT'>('RESUBMIT');
  const [rejectionReasonText, setRejectionReasonText] = useState('');

  // Create Coupon Modal
  const [showCreateCoupon, setShowCreateCoupon] = useState(false);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState<'PERCENT' | 'FLAT'>('FLAT');
  const [newCouponValue, setNewCouponValue] = useState('250');
  const [newCouponMinOrder, setNewCouponMinOrder] = useState('999');
  const [newCouponLimit, setNewCouponLimit] = useState('500');
  const [newCouponDate, setNewCouponDate] = useState('31 Dec 2026');

  // Payout Approval Modal
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<WithdrawalRequest | null>(null);
  const [payoutTxnRef, setPayoutTxnRef] = useState('UPI/' + Date.now().toString().slice(-9));

  // Broadcast Announcement State
  const [announcementAudience, setAnnouncementAudience] = useState<'ALL' | 'USERS' | 'PARTNERS'>('ALL');
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementBody, setAnnouncementBody] = useState('');
  const [announcementSentNotice, setAnnouncementSentNotice] = useState(false);

  // Ticket Reply State
  const [replyTicketId, setReplyTicketId] = useState<string | null>(null);
  const [replyTicketText, setReplyTicketText] = useState('');

  // Sync to localStorage
  const saveKyc = (updated: PartnerKYCRequest[]) => {
    setKycRequests(updated);
    localStorage.setItem('serva_admin_kyc', JSON.stringify(updated));
  };
  const saveWithdrawals = (updated: WithdrawalRequest[]) => {
    setWithdrawals(updated);
    localStorage.setItem('serva_admin_withdrawals', JSON.stringify(updated));
  };
  const saveCoupons = (updated: AdminCoupon[]) => {
    setCoupons(updated);
    localStorage.setItem('serva_admin_coupons', JSON.stringify(updated));
  };
  const saveUsers = (updated: PlatformUser[]) => {
    setUsersList(updated);
    localStorage.setItem('serva_admin_users', JSON.stringify(updated));
  };
  const savePartners = (updated: PlatformPartner[]) => {
    setPartnersList(updated);
    localStorage.setItem('serva_admin_partners', JSON.stringify(updated));
  };
  const saveTickets = (updated: AdminSupportTicket[]) => {
    setTickets(updated);
    localStorage.setItem('serva_admin_tickets', JSON.stringify(updated));
  };
  const saveOrders = (updated: AdminOrder[]) => {
    setOrdersList(updated);
    localStorage.setItem('serva_admin_orders', JSON.stringify(updated));
  };

  const handleAssignPartner = (orderId: string, partnerId: string) => {
    const partner = AVAILABLE_PARTNERS_POOL.find((p) => p.id === partnerId);
    if (!partner) return;
    const updated = ordersList.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          assignedPartnerId: partner.id,
          assignedPartnerName: partner.ownerName,
          assignedPartnerBusiness: partner.businessName,
          assignedPartnerMobile: partner.mobile,
          status: (order.status === 'PENDING_ASSIGNMENT' ? 'ASSIGNED' : order.status) as AdminOrder['status'],
        };
      }
      return order;
    });
    saveOrders(updated);
    setReassignModalOrder(null);
    setSelectedNewPartnerId('');
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: AdminOrder['status']) => {
    const updated = ordersList.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          status: newStatus,
          isOtpVerified: newStatus === 'COMPLETED' ? true : order.isOtpVerified,
        };
      }
      return order;
    });
    saveOrders(updated);
  };

  /* Helper Functions */
  const formatInr = (paise: number) => {
    return 'â‚¹' + (paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  };

  const handleApproveKyc = (id: string) => {
    const updated = kycRequests.map((k) => (k.id === id ? { ...k, status: 'APPROVED' as const } : k));
    saveKyc(updated);
    if (selectedKyc?.id === id) setSelectedKyc(null);
  };

  const handleConfirmRejectionOrResubmit = () => {
    if (!selectedKyc) return;
    const updated = kycRequests.map((k) =>
      k.id === selectedKyc.id
        ? {
          ...k,
          status: rejectionActionType === 'RESUBMIT' ? ('RESUBMIT' as const) : ('REJECTED' as const),
          rejectionReason: rejectionReasonText.trim() || 'Please verify and re-upload the requested documentation.',
        }
        : k
    );
    saveKyc(updated);
    setRejectionModalOpen(false);
    setSelectedKyc(null);
    setRejectionReasonText('');
  };

  const handleApprovePayout = (wthId: string) => {
    const updated = withdrawals.map((w) =>
      w.id === wthId
        ? {
          ...w,
          status: 'PAID' as const,
          transactionRef: payoutTxnRef.trim() || `BANK/REF/${Date.now().toString().slice(-8)}`,
        }
        : w
    );
    saveWithdrawals(updated);
    setSelectedWithdrawal(null);
  };

  const handleRejectPayout = (wthId: string, reason: string) => {
    const updated = withdrawals.map((w) =>
      w.id === wthId
        ? {
          ...w,
          status: 'REJECTED' as const,
          notes: reason,
        }
        : w
    );
    saveWithdrawals(updated);
    setSelectedWithdrawal(null);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    const item: AdminCoupon = {
      id: `CPN-${Date.now().toString().slice(-4)}`,
      code: newCouponCode.trim().toUpperCase(),
      discountType: newCouponType,
      discountValue: parseFloat(newCouponValue) || 100,
      minOrderValue: parseFloat(newCouponMinOrder) || 499,
      usageCount: 0,
      usageLimit: parseInt(newCouponLimit, 10) || 500,
      validUntil: newCouponDate || '31 Dec 2026',
      status: 'ACTIVE',
    };
    saveCoupons([item, ...coupons]);
    setShowCreateCoupon(false);
    setNewCouponCode('');
  };

  const handleToggleCoupon = (id: string) => {
    const updated = coupons.map((c) =>
      c.id === id ? { ...c, status: c.status === 'ACTIVE' ? ('EXPIRED' as const) : ('ACTIVE' as const) } : c
    );
    saveCoupons(updated);
  };

  const handleToggleUserBlock = (id: string) => {
    const updated = usersList.map((u) =>
      u.id === id ? { ...u, status: u.status === 'ACTIVE' ? ('BLOCKED' as const) : ('ACTIVE' as const) } : u
    );
    saveUsers(updated);
  };

  const handleTogglePartnerBlock = (id: string) => {
    const updated = partnersList.map((p) =>
      p.id === id ? { ...p, status: p.status === 'ACTIVE' ? ('SUSPENDED' as const) : ('ACTIVE' as const) } : p
    );
    savePartners(updated);
  };

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementTitle.trim() || !announcementBody.trim()) return;
    setAnnouncementSentNotice(true);
    setTimeout(() => {
      setAnnouncementSentNotice(false);
      setAnnouncementTitle('');
      setAnnouncementBody('');
    }, 3000);
  };

  const handleReplyTicket = (ticketId: string) => {
    if (!replyTicketText.trim()) return;
    const updated = tickets.map((t) =>
      t.id === ticketId
        ? {
          ...t,
          status: 'RESOLVED' as const,
          adminReply: replyTicketText.trim(),
        }
        : t
    );
    saveTickets(updated);
    setReplyTicketId(null);
    setReplyTicketText('');
  };

  const exportCsv = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const pendingKycCount = kycRequests.filter((k) => k.status === 'PENDING').length;
  const pendingPayoutCount = withdrawals.filter((w) => w.status === 'PENDING').length;
  const openTicketCount = tickets.filter((t) => t.status === 'OPEN').length;
  const pendingAssignmentOrdersCount = ordersList.filter((o) => o.status === 'PENDING_ASSIGNMENT').length;

  const adminNavTabs: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    group: 'Operations' | 'Website & Partner Control' | 'Settings & Reports';
    count?: number;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'Operations' },
    { id: 'orders', label: 'Orders & Dispatch', icon: ClipboardList, group: 'Operations', count: pendingAssignmentOrdersCount },
    { id: 'kyc', label: 'Partner KYC', icon: FileCheck, group: 'Operations', count: pendingKycCount },
    { id: 'users', label: 'Users', icon: Users, group: 'Operations' },
    { id: 'partners', label: 'Partners', icon: Building2, group: 'Operations' },
    { id: 'withdrawals', label: 'Withdrawals', icon: Wallet, group: 'Operations', count: pendingPayoutCount },
    { id: 'support', label: 'Support Tickets', icon: HelpCircle, group: 'Operations', count: openTicketCount },
    { id: 'pages', label: 'Customer Website', icon: FileText, group: 'Website & Partner Control' },
    { id: 'partner-control', label: 'Partner Panel', icon: UserCheck, group: 'Website & Partner Control' },
    { id: 'categories', label: 'Categories & Sub-Categories', icon: Layers, group: 'Website & Partner Control' },
    { id: 'banners', label: 'Manage Banners', icon: ImageIcon, group: 'Website & Partner Control' },
    { id: 'commission', label: 'Commission Setup', icon: Percent, group: 'Settings & Reports' },
    { id: 'coupons', label: 'Coupons & Deals', icon: Tag, group: 'Settings & Reports' },
    { id: 'roles', label: 'Staff & Roles', icon: ShieldCheck, group: 'Settings & Reports' },
    { id: 'announcements', label: 'Broadcast', icon: Bell, group: 'Settings & Reports' },
    { id: 'reports', label: 'Reports', icon: FileSpreadsheet, group: 'Settings & Reports' },
  ];

  const renderDropdownFieldManager = (targetCategoryId: string, sectionTitle: string) => {
    const matchingFields = dropdownFields.filter((f) => {
      if (f.categoryId === targetCategoryId) return true;
      const lower = targetCategoryId.toLowerCase();
      if (f.categoryId === 'home-services' && lower.includes('home-service')) return true;
      if (f.categoryId === 'contractors' && lower.includes('contractor')) return true;
      if (f.categoryId === 'agriculture' && lower.includes('agri')) return true;
      if (f.categoryId === 'events' && lower.includes('event')) return true;
      if (f.categoryId === 'moving' && lower.includes('mov')) return true;
      return false;
    });

    return (
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-[#0A1F5C]">
              Dropdowns &amp; Form Fields ({matchingFields.length})
            </h4>
            <p className="text-[11px] text-[#5B6B8C]">
              Edit field names, add/edit/remove options, or add more options directly from any dropdown button.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAddingFieldForCat(addingFieldForCat === targetCategoryId ? null : targetCategoryId);
              setNewFieldLabel('');
              setNewFieldSubCat('');
              setNewFieldOptionsText('');
            }}
            className="px-3 py-1.5 rounded-xl bg-[#EBF2FE] hover:bg-[#DCE7F9] text-[#0B5FD9] text-xs font-bold flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Dropdown Field</span>
          </button>
        </div>

        {addingFieldForCat === targetCategoryId && (
          <form
            onSubmit={(e) => handleCreateCustomField(e, targetCategoryId)}
            className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#0B5FD9]/40 space-y-3"
          >
            <p className="text-xs font-bold text-[#0A1F5C]">New Dropdown Field for {sectionTitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={newFieldLabel}
                onChange={(e) => setNewFieldLabel(e.target.value)}
                placeholder="Field Label (e.g. Service Priority)"
                className="px-3 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-white"
                required
              />
              <input
                type="text"
                value={newFieldSubCat}
                onChange={(e) => setNewFieldSubCat(e.target.value)}
                placeholder="Sub-Category / Area (e.g. Kitchen Repair)"
                className="px-3 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-white"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newFieldOptionsText}
                onChange={(e) => setNewFieldOptionsText(e.target.value)}
                placeholder="Initial options separated by comma (e.g. Standard, Express, Same-Day)"
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-white"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-bold cursor-pointer"
                >
                  Save Field
                </button>
                <button
                  type="button"
                  onClick={() => setAddingFieldForCat(null)}
                  className="px-3 py-2 rounded-xl border border-[#DCE7F9] bg-white text-xs font-semibold text-[#5B6B8C] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        {matchingFields.length === 0 ? (
          <div className="p-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] text-center space-y-1">
            <p className="text-xs font-bold text-[#0A1F5C]">No custom dropdowns yet on this page.</p>
            <p className="text-[11px] text-[#5B6B8C]">
              Click &ldquo;Add New Dropdown Field&rdquo; above to add one anytime.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {matchingFields.map((field) => {
              const isEditingLabel = editingFieldLabelId === field.id;
              const previewVal = dropdownPreviewValues[field.id] || field.options[0] || '';
              return (
                <div
                  key={field.id}
                  className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      {isEditingLabel ? (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <input
                            type="text"
                            value={editingFieldLabelVal}
                            onChange={(e) => setEditingFieldLabelVal(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleSaveFieldLabel(field.id);
                              }
                            }}
                            className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[#0B5FD9] bg-white"
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveFieldLabel(field.id)}
                            className="px-2.5 py-1 rounded-lg bg-[#0B5FD9] text-white text-[11px] font-bold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingFieldLabelId(null)}
                            className="px-2 py-1 rounded-lg border border-[#DCE7F9] bg-white text-[11px] text-[#5B6B8C] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <h5 className="text-xs sm:text-sm font-bold text-[#0A1F5C] truncate">
                            {field.label}
                          </h5>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingFieldLabelId(field.id);
                              setEditingFieldLabelVal(field.label);
                            }}
                            className="p-1 rounded-lg text-[#5B6B8C] hover:text-[#0B5FD9] hover:bg-white cursor-pointer"
                            title="Edit field label"
                          >
                            <Edit3 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                      <p className="text-[11px] text-[#5B6B8C]">
                        Area: {field.subCategoryLabel} &middot; {field.options.length} options
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDropdownFields(resetDropdownField(field.id))}
                      className="px-2 py-1 rounded-lg border border-[#DCE7F9] bg-white hover:bg-[#EBF2FE] text-[10px] font-bold text-[#0A1F5C] flex items-center gap-1 shrink-0 cursor-pointer"
                      title="Reset field options to default"
                    >
                      <RefreshCw className="w-2.5 h-2.5 text-[#5B6B8C]" />
                      <span>Reset</span>
                    </button>
                  </div>

                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#5B6B8C] mb-1">
                      Dropdown Button (select &ldquo;+ Add more option...&rdquo; to add directly)
                    </span>
                    <EditableDropdown
                      fieldId={field.id}
                      value={previewVal}
                      onChange={(val) =>
                        setDropdownPreviewValues((prev) => ({ ...prev, [field.id]: val }))
                      }
                      className="w-full min-h-[38px] px-3 rounded-xl border border-[#DCE7F9] text-xs bg-white font-semibold text-[#0A1F5C]"
                    />
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={dropdownOptionDrafts[field.id] || ''}
                      onChange={(e) =>
                        setDropdownOptionDrafts((prev) => ({
                          ...prev,
                          [field.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddFieldOption(field.id);
                        }
                      }}
                      placeholder={`Add option to ${field.label}...`}
                      className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-[#DCE7F9] bg-white focus:outline-none focus:border-[#0B5FD9]"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddFieldOption(field.id)}
                      className="px-3 py-1.5 rounded-xl bg-[#0B5FD9] hover:bg-[#094FB6] text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>

                  <div className="space-y-1 max-h-40 overflow-y-auto pr-1">
                    {field.options.map((opt) => {
                      const optKey = `${field.id}:${opt}`;
                      const isEditingOpt = editingOptionKey === optKey;
                      return (
                        <div
                          key={opt}
                          className="px-3 py-1.5 rounded-xl bg-white border border-[#EAF2FF] flex items-center justify-between gap-2 text-xs"
                        >
                          {isEditingOpt ? (
                            <div className="flex items-center gap-1.5 flex-1">
                              <input
                                type="text"
                                value={editingOptionVal}
                                onChange={(e) => setEditingOptionVal(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleSaveDropdownOption(field.id, opt);
                                  }
                                }}
                                className="flex-1 px-2 py-1 text-xs rounded-lg border border-[#0B5FD9]"
                                autoFocus
                              />
                              <button
                                type="button"
                                onClick={() => handleSaveDropdownOption(field.id, opt)}
                                className="px-2 py-1 rounded-lg bg-[#0B5FD9] text-white text-[11px] font-bold cursor-pointer"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingOptionKey(null)}
                                className="px-2 py-1 rounded-lg border border-[#DCE7F9] text-[11px] text-[#5B6B8C] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <>
                              <span className="font-medium text-[#0A1F5C] truncate">{opt}</span>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingOptionKey(optKey);
                                    setEditingOptionVal(opt);
                                  }}
                                  className="p-1 rounded-lg text-[#5B6B8C] hover:text-[#0B5FD9] hover:bg-[#EBF2FE] cursor-pointer"
                                  title={`Edit ${opt}`}
                                >
                                  <Edit3 className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveDropdownOption(field.id, opt)}
                                  className="p-1 rounded-lg text-[#5B6B8C] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                  title={`Remove ${opt}`}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F9FD] text-[#0A1F5C] admin-portal pb-16">
      {/* Top Admin Bar & Role Switcher */}
      <div className="bg-[#0A1F5C] text-white border-b border-[#1E3A8A] px-4 py-2.5">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0B5FD9] flex items-center justify-center font-bold text-white shadow">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-wide">SERVA ADMIN CONSOLE</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  LIVE SYSTEM
                </span>
              </div>
              <p className="text-[11px] text-blue-200/80">
                Centralized Control: Users, Partners, KYC, Commission, Coupons & Payouts
              </p>
            </div>
          </div>

          {/* Desktop Top Admin Actions (hidden on mobile, moved into hamburger menu) */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Link to Customer Site */}
            <Link
              to="/"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg text-blue-200 hover:text-white transition-all"
            >
              Customer Site &rarr;
            </Link>

            {/* Sign Out Button */}
            <button
              type="button"
              onClick={() => logout()}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg text-rose-300 hover:text-white hover:bg-rose-500/20 flex items-center gap-1 border border-rose-500/30 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-6">
        <div className="flex flex-col lg:flex-row items-start gap-6">
          {/* â”€â”€ Left Sidebar Navigation (Desktop) â”€â”€ */}
          <aside className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-4 z-20">
            <div className="bg-white rounded-2xl p-3 shadow-sm border border-[#DCE7F9] space-y-1">
              <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-[#5B6B8C] border-b border-[#EAF2FF] mb-1 flex items-center justify-between">
                <span>Admin Navigation</span>
                <span className="text-[10px] font-bold text-[#0B5FD9] bg-[#EBF2FE] px-2 py-0.5 rounded-full">
                  {adminRole === 'SUPER_ADMIN' ? 'Super Admin' : 'Sub-Admin'}
                </span>
              </div>
              {(['Operations', 'Website & Partner Control', 'Settings & Reports'] as const).map((groupName) => (
                <div key={groupName} className="pt-2 first:pt-0 space-y-1">
                  <p className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#8FA0C0]">
                    {groupName}
                  </p>
                  {adminNavTabs
                    .filter((tab) => tab.group === groupName)
                    .map((tab) => {
                      const Icon = tab.icon;
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setActiveTab(tab.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0B5FD9] text-white shadow-sm font-bold'
                              : 'text-[#5B6B8C] hover:bg-[#F1F6FF] hover:text-[#0A1F5C]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="truncate">{tab.label}</span>
                          </div>
                          {typeof tab.count === 'number' && tab.count > 0 && (
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                                active ? 'bg-white text-[#0B5FD9]' : 'bg-[#EF4444] text-white'
                              }`}
                            >
                              {tab.count}
                            </span>
                          )}
                        </button>
                      );
                    })}
                </div>
              ))}
            </div>
          </aside>

          {/* â”€â”€ Mobile / Tablet Navigation via Hamburger Accordion (lg:hidden) â”€â”€ */}
          <div className="lg:hidden w-full bg-white rounded-2xl p-3 shadow-sm border border-[#DCE7F9] mb-4">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer flex-1"
                aria-expanded={isMobileNavOpen}
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0B5FD9] flex items-center justify-center shrink-0">
                  {React.createElement(
                    adminNavTabs.find((t) => t.id === activeTab)?.icon || LayoutDashboard,
                    { className: 'w-4.5 h-4.5' }
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#5B6B8C]">
                      Admin Section
                    </span>
                    <span className="text-[10px] font-bold text-[#0B5FD9] bg-[#EBF2FE] px-1.5 py-0.2 rounded">
                      {adminRole === 'SUPER_ADMIN' ? 'Super Admin' : 'Sub-Admin'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-sm font-black text-[#0A1F5C] truncate">
                      {adminNavTabs.find((t) => t.id === activeTab)?.label || 'Dashboard'}
                    </span>
                    {(() => {
                      const currentTab = adminNavTabs.find((t) => t.id === activeTab);
                      return typeof currentTab?.count === 'number' && currentTab.count > 0 ? (
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#EF4444] text-white">
                          {currentTab.count}
                        </span>
                      ) : null;
                    })()}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F1F6FF] text-[#0B5FD9] hover:bg-[#E1EDFF] font-bold text-xs border border-[#DCE7F9] transition-all cursor-pointer shrink-0"
                aria-label="Toggle navigation menu"
              >
                {isMobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                <span>{isMobileNavOpen ? 'Close' : 'Menu'}</span>
              </button>
            </div>

            {/* Collapsible Mobile Menu List */}
            {isMobileNavOpen && (
              <div className="mt-3 pt-3 border-t border-[#EAF2FF] space-y-1 animate-in fade-in slide-in-from-top-1 duration-150">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#5B6B8C] px-2 pb-1">
                  Select Console Tab
                </p>
                {adminNavTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        setIsMobileNavOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${active
                        ? 'bg-[#0B5FD9] text-white shadow-sm font-bold'
                        : 'text-[#5B6B8C] hover:bg-[#F1F6FF] hover:text-[#0A1F5C]'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </div>
                      {typeof tab.count === 'number' && tab.count > 0 && (
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${active ? 'bg-white text-[#0B5FD9]' : 'bg-[#EF4444] text-white'
                            }`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* Mobile Admin Actions & Sign Out inside Hamburger */}
                <div className="pt-3 mt-2 border-t border-[#EAF2FF] space-y-2">
                  <Link
                    to="/"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl bg-[#F8FAFD] hover:bg-[#F1F6FF] text-[#0A1F5C] flex items-center justify-center gap-1 border border-[#DCE7F9]"
                  >
                    <span>Customer Site &rarr;</span>
                  </Link>

                  {/* Sign Out Button in Hamburger Menu */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileNavOpen(false);
                      logout();
                    }}
                    className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 transition-all cursor-pointer mt-1"
                  >
                    <LogOut className="w-4 h-4 text-rose-500" />
                    <span>Sign Out of Admin Console</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* â”€â”€ Main Content Area (Right Column) â”€â”€ */}
          <main className="flex-1 min-w-0 w-full space-y-6">

            {/* ===================== TAB 1: DASHBOARD ===================== */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Metric KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-[#DCE7F9] shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#5B6B8C] uppercase tracking-wider">Total Users</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#0A1F5C] mt-1">14,820</p>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+12.4% this month</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0B5FD9] flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-[#DCE7F9] shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#5B6B8C] uppercase tracking-wider">Total Partners</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#0A1F5C] mt-1">342</p>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-600 mt-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{pendingKycCount} pending verification</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Building2 className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-[#DCE7F9] shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#5B6B8C] uppercase tracking-wider">Total Platform GMV</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#0A1F5C] mt-1">â‚¹48,24,600</p>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+18.9% QoQ</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                      <DollarSign className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-[#DCE7F9] shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#5B6B8C] uppercase tracking-wider">Admin Commission</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#0B5FD9] mt-1">â‚¹4,82,460</p>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 mt-1">
                        <Percent className="w-3.5 h-3.5" />
                        <span>Avg 10.0% take rate</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#0B5FD9] flex items-center justify-center">
                      <Wallet className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Graphs & Analytics Visualizers */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Earnings & Commission Chart */}
                  <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-base font-bold text-[#0A1F5C]">Platform Sales & Commission Trends</h3>
                        <p className="text-xs text-[#5B6B8C]">Weekly gross sales vs net admin commission retained</p>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EBF2FE] text-[#0B5FD9]">
                        Nov 2026
                      </span>
                    </div>

                    {/* SVG Mockup Chart */}
                    <div className="space-y-3 pt-2">
                      {[
                        { label: 'Week 1', gmv: 980000, comm: 98000, pct: 60 },
                        { label: 'Week 2', gmv: 1240000, comm: 124000, pct: 78 },
                        { label: 'Week 3 (Diwali)', gmv: 1580000, comm: 158000, pct: 100 },
                        { label: 'Week 4 (Current)', gmv: 1024600, comm: 102460, pct: 65 },
                      ].map((bar) => (
                        <div key={bar.label} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold text-[#0A1F5C]">
                            <span>{bar.label}</span>
                            <span>
                              GMV {formatInr(bar.gmv * 100)} &bull;{' '}
                              <strong className="text-[#0B5FD9]">Comm {formatInr(bar.comm * 100)}</strong>
                            </span>
                          </div>
                          <div className="w-full bg-[#F1F6FF] rounded-full h-3 overflow-hidden flex">
                            <div
                              className="bg-[#0B5FD9] h-full rounded-full transition-all duration-500"
                              style={{ width: `${bar.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Category Breakdown */}
                  <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm">
                    <h3 className="text-base font-bold text-[#0A1F5C] mb-1">Category Share</h3>
                    <p className="text-xs text-[#5B6B8C] mb-4">Gross booking volume by category</p>
                    <div className="space-y-3">
                      {[
                        { name: 'Home Services', share: '38%', color: 'bg-blue-600' },
                        { name: 'Contractors & Machinery', share: '24%', color: 'bg-emerald-600' },
                        { name: 'Agriculture Services', share: '18%', color: 'bg-amber-500' },
                        { name: 'Event Services', share: '12%', color: 'bg-purple-600' },
                        { name: 'Moving & Shifting', share: '8%', color: 'bg-sky-500' },
                      ].map((cat) => (
                        <div key={cat.name} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <span className={`w-3 h-3 rounded-full ${cat.color}`} />
                            <span className="font-semibold text-[#0A1F5C]">{cat.name}</span>
                          </div>
                          <span className="font-bold text-[#5B6B8C]">{cat.share}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EAF2FF]">
                      <button
                        type="button"
                        onClick={() => setActiveTab('commission')}
                        className="text-xs font-semibold text-[#0B5FD9] hover:underline flex items-center justify-between w-full"
                      >
                        <span>Configure Category Commissions</span>
                        <span>&rarr;</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quick Actions & Recent Actionable Items */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Urgent Partner Verification Requests */}
                  <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <FileCheck className="w-5 h-5 text-[#0B5FD9]" />
                        <h3 className="text-sm font-bold text-[#0A1F5C]">Pending KYC Verifications</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('kyc')}
                        className="text-xs font-semibold text-[#0B5FD9] hover:underline"
                      >
                        View All ({kycRequests.length})
                      </button>
                    </div>

                    <div className="space-y-3">
                      {kycRequests
                        .filter((k) => k.status === 'PENDING')
                        .slice(0, 3)
                        .map((item) => (
                          <div
                            key={item.id}
                            className="p-3.5 rounded-xl border border-[#DCE7F9] bg-[#F9FBFF] flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-xs font-bold text-[#0A1F5C]">{item.businessName}</p>
                              <p className="text-[11px] text-[#5B6B8C]">
                                {item.ownerName} &bull; {item.partnerType === 'SHOP_BUSINESS' ? 'Shop/Business' : 'Individual'}
                              </p>
                              <p className="text-[10px] text-blue-700 font-semibold mt-0.5">
                                {item.categories.join(', ')}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedKyc(item);
                                setActiveTab('kyc');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6] shrink-0"
                            >
                              Review KYC
                            </button>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Pending Withdrawals */}
                  <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Wallet className="w-5 h-5 text-emerald-600" />
                        <h3 className="text-sm font-bold text-[#0A1F5C]">Pending Partner Payout Requests</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('withdrawals')}
                        className="text-xs font-semibold text-[#0B5FD9] hover:underline"
                      >
                        View All ({withdrawals.length})
                      </button>
                    </div>

                    <div className="space-y-3">
                      {withdrawals
                        .filter((w) => w.status === 'PENDING')
                        .map((wth) => (
                          <div
                            key={wth.id}
                            className="p-3.5 rounded-xl border border-[#DCE7F9] bg-[#F9FBFF] flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-xs font-bold text-[#0A1F5C]">{wth.partnerName}</p>
                              <p className="text-[11px] text-[#5B6B8C]">
                                {wth.destination} &bull; {wth.requestedAt}
                              </p>
                              <p className="text-xs font-extrabold text-emerald-600 mt-0.5">
                                {formatInr(wth.amountPaise)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedWithdrawal(wth);
                                setActiveTab('withdrawals');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 shrink-0"
                            >
                              Process Payout
                            </button>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ===================== TAB: ORDERS & PARTNER ASSIGNMENT ===================== */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                {/* Header & Quick Stats */}
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-xl bg-blue-50 text-[#0B5FD9]">
                        <ClipboardList className="w-5 h-5" />
                      </span>
                      <div>
                        <h2 className="text-lg font-bold text-[#0A1F5C]">Orders & Partner Assignment</h2>
                        <p className="text-xs text-[#5B6B8C]">
                          Monitor customer service bookings, track assigned execution partners, and reassign dispatch in real-time.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const csvRows = [
                          ['Order ID', 'Service', 'Category', 'Customer', 'Phone', 'Address', 'Status', 'Partner ID', 'Partner Name', 'Partner Business', 'Partner Mobile', 'Amount (Rs)', 'Admin Commission (Rs)', 'Partner Payout (Rs)'],
                          ...ordersList.map((o) => [
                            o.id,
                            `"${o.serviceName.replace(/"/g, '""')}"`,
                            `"${o.category}"`,
                            `"${o.customerName}"`,
                            o.customerMobile,
                            `"${o.customerAddress.replace(/"/g, '""')}"`,
                            o.status,
                            o.assignedPartnerId || 'UNASSIGNED',
                            `"${o.assignedPartnerName || 'N/A'}"`,
                            `"${o.assignedPartnerBusiness || 'N/A'}"`,
                            o.assignedPartnerMobile || 'N/A',
                            (o.amountPaise / 100).toFixed(2),
                            (o.commissionPaise / 100).toFixed(2),
                            (o.partnerPayoutPaise / 100).toFixed(2),
                          ]),
                        ];
                        exportCsv('SERVA_Orders_Partner_Dispatch_Ledger.csv', csvRows.map((r) => r.join(',')).join('\n'));
                      }}
                      className="px-3.5 py-2 rounded-xl border border-[#DCE7F9] bg-white text-[#0A1F5C] text-xs font-semibold hover:bg-[#F9FBFF] flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5 text-[#0B5FD9]" />
                      <span>Export Dispatch CSV</span>
                    </button>
                  </div>
                </div>

                {/* Orders KPI Quick Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-white rounded-2xl p-4 border border-[#DCE7F9] shadow-xs">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B8C]">Total Bookings</p>
                    <p className="text-2xl font-black text-[#0A1F5C] mt-1">{ordersList.length}</p>
                    <p className="text-[11px] text-[#5B6B8C] mt-0.5">Across all categories</p>
                  </div>

                  <div className={`bg-white rounded-2xl p-4 border shadow-xs ${pendingAssignmentOrdersCount > 0 ? 'border-amber-300 bg-amber-50/30' : 'border-[#DCE7F9]'}`}>
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Needs Partner</p>
                      {pendingAssignmentOrdersCount > 0 && (
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
                      )}
                    </div>
                    <p className="text-2xl font-black text-amber-600 mt-1">{pendingAssignmentOrdersCount}</p>
                    <p className="text-[11px] text-amber-700/80 mt-0.5">Awaiting partner dispatch</p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-[#DCE7F9] shadow-xs">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">Active / In Progress</p>
                    <p className="text-2xl font-black text-[#0B5FD9] mt-1">
                      {ordersList.filter((o) => o.status === 'ASSIGNED' || o.status === 'IN_PROGRESS').length}
                    </p>
                    <p className="text-[11px] text-blue-600 mt-0.5">Currently on field</p>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-[#DCE7F9] shadow-xs">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Completed Orders</p>
                    <p className="text-2xl font-black text-emerald-600 mt-1">
                      {ordersList.filter((o) => o.status === 'COMPLETED').length}
                    </p>
                    <p className="text-[11px] text-emerald-600 mt-0.5">OTP verified & settled</p>
                  </div>
                </div>

                {/* Filter & Search Bar */}
                <div className="bg-white rounded-2xl p-4 border border-[#DCE7F9] shadow-sm space-y-3">
                  <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                    {/* Search Input */}
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-[#5B6B8C] absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Search by Order ID (#SRV-9821), Customer, Partner, Service or Mobile..."
                        value={orderSearch}
                        onChange={(e) => setOrderSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#DCE7F9] text-xs text-[#0A1F5C] placeholder-[#5B6B8C]/60 bg-[#F9FBFF] focus:outline-none focus:border-[#0B5FD9]"
                      />
                    </div>

                    {/* Category Dropdown */}
                    <div className="flex items-center gap-2">
                      <select
                        value={orderCategoryFilter}
                        onChange={(e) => setOrderCategoryFilter(e.target.value)}
                        className="px-3 py-2.5 rounded-xl border border-[#DCE7F9] bg-[#F9FBFF] text-xs font-semibold text-[#0A1F5C] focus:outline-none focus:border-[#0B5FD9]"
                      >
                        <option value="ALL">All Categories</option>
                        <option value="Home Services">Home Services</option>
                        <option value="Agriculture Services">Agriculture Services</option>
                        <option value="Event Services">Event Services</option>
                        <option value="Moving & Shifting">Moving & Shifting</option>
                        <option value="Contractors & Construction">Contractors & Construction</option>
                      </select>
                    </div>
                  </div>

                  {/* Status Filter Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#EAF2FF]">
                    <span className="text-[11px] font-bold text-[#5B6B8C] mr-1">Status:</span>
                    {[
                      { id: 'ALL', label: `All (${ordersList.length})` },
                      { id: 'PENDING_ASSIGNMENT', label: `Unassigned (${pendingAssignmentOrdersCount})` },
                      { id: 'ASSIGNED', label: `Assigned (${ordersList.filter((o) => o.status === 'ASSIGNED').length})` },
                      { id: 'IN_PROGRESS', label: `In Progress (${ordersList.filter((o) => o.status === 'IN_PROGRESS').length})` },
                      { id: 'COMPLETED', label: `Completed (${ordersList.filter((o) => o.status === 'COMPLETED').length})` },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setOrderStatusFilter(tab.id as typeof orderStatusFilter)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${orderStatusFilter === tab.id
                          ? 'bg-[#0B5FD9] text-white shadow-xs'
                          : 'bg-[#F1F6FF] text-[#5B6B8C] hover:text-[#0A1F5C] hover:bg-[#E5EFFE]'
                          }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Orders List Container */}
                {(() => {
                  const filtered = ordersList.filter((order) => {
                    const q = orderSearch.trim().toLowerCase();
                    const matchesSearch = q
                      ? order.id.toLowerCase().includes(q) ||
                      order.serviceName.toLowerCase().includes(q) ||
                      order.customerName.toLowerCase().includes(q) ||
                      order.customerMobile.includes(q) ||
                      order.assignedPartnerName.toLowerCase().includes(q) ||
                      order.assignedPartnerBusiness.toLowerCase().includes(q) ||
                      order.assignedPartnerId.toLowerCase().includes(q)
                      : true;
                    const matchesStatus = orderStatusFilter === 'ALL' ? true : order.status === orderStatusFilter;
                    const matchesCategory = orderCategoryFilter === 'ALL' ? true : order.category === orderCategoryFilter;
                    return matchesSearch && matchesStatus && matchesCategory;
                  });

                  if (filtered.length === 0) {
                    return (
                      <div className="bg-white rounded-2xl p-12 text-center border border-[#DCE7F9] shadow-sm">
                        <ClipboardList className="w-12 h-12 text-blue-300 mx-auto mb-3 opacity-60" />
                        <h3 className="text-base font-bold text-[#0A1F5C]">No Orders Found</h3>
                        <p className="text-xs text-[#5B6B8C] mt-1">
                          No service bookings matched your search or status filter. Try clearing filters.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setOrderSearch('');
                            setOrderStatusFilter('ALL');
                            setOrderCategoryFilter('ALL');
                          }}
                          className="mt-4 px-4 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6]"
                        >
                          Reset Filters
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-4">
                      {/* Desktop Table View (lg:block) */}
                      <div className="hidden lg:block bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse min-w-[1100px]">
                            <thead>
                              <tr className="bg-[#F8FAFD] border-b border-[#DCE7F9] text-[11px] font-bold text-[#5B6B8C] uppercase tracking-wider">
                                <th className="py-3.5 px-4">Order ID & Service</th>
                                <th className="py-3.5 px-4">Customer Details</th>
                                <th className="py-3.5 px-4 bg-blue-50/40 text-[#0B5FD9]">
                                  Assigned Partner (Dispatch)
                                </th>
                                <th className="py-3.5 px-4">Schedule & OTP</th>
                                <th className="py-3.5 px-4">Payout Math</th>
                                <th className="py-3.5 px-4">Status</th>
                                <th className="py-3.5 px-4 text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EAF2FF] text-xs">
                              {filtered.map((order) => {
                                const isAssigned = Boolean(order.assignedPartnerId);
                                return (
                                  <tr key={order.id} className="hover:bg-[#F9FBFF] transition-colors">
                                    {/* Order & Service */}
                                    <td className="py-4 px-4 align-top">
                                      <div className="flex items-center gap-1.5 mb-1">
                                        <span className="font-extrabold text-[#0B5FD9] bg-[#EBF2FE] px-2 py-0.5 rounded-md font-mono text-[11px]">
                                          #{order.id}
                                        </span>
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-[#5B6B8C]">
                                          {order.category}
                                        </span>
                                      </div>
                                      <p className="font-bold text-[#0A1F5C] leading-snug line-clamp-2">
                                        {order.serviceName}
                                      </p>
                                      <p className="text-[11px] text-[#5B6B8C] mt-1 flex items-center gap-1">
                                        <Clock className="w-3 h-3 text-[#5B6B8C]" />
                                        <span>Booked: {order.createdAt}</span>
                                      </p>
                                    </td>

                                    {/* Customer Details */}
                                    <td className="py-4 px-4 align-top max-w-[220px]">
                                      <p className="font-bold text-[#0A1F5C]">{order.customerName}</p>
                                      <a
                                        href={`tel:${order.customerMobile}`}
                                        className="text-[11px] font-semibold text-[#0B5FD9] hover:underline flex items-center gap-1 mt-0.5"
                                      >
                                        <Phone className="w-3 h-3 text-[#0B5FD9]" />
                                        <span>+91 {order.customerMobile}</span>
                                      </a>
                                      <p className="text-[11px] text-[#5B6B8C] mt-1 line-clamp-2 leading-relaxed flex items-start gap-1">
                                        <MapPin className="w-3 h-3 text-[#5B6B8C] shrink-0 mt-0.5" />
                                        <span>{order.customerAddress}</span>
                                      </p>
                                      {order.customerNote && (
                                        <div className="mt-1.5 p-1.5 rounded-lg bg-amber-50/70 border border-amber-200/60 text-[10px] text-amber-800 line-clamp-2">
                                          &ldquo;{order.customerNote}&rdquo;
                                        </div>
                                      )}
                                    </td>

                                    {/* Assigned Partner (Dispatch) - Highlighted Column */}
                                    <td className="py-4 px-4 align-top bg-blue-50/20 border-x border-blue-100/50">
                                      {isAssigned ? (
                                        <div className="space-y-1.5">
                                          <div className="flex items-center justify-between gap-1">
                                            <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-[#0B5FD9]">
                                              #{order.assignedPartnerId}
                                            </span>
                                            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                              <span>Assigned</span>
                                            </span>
                                          </div>
                                          <p className="font-extrabold text-[#0A1F5C] text-xs">
                                            {order.assignedPartnerName}
                                          </p>
                                          <p className="text-[11px] text-[#5B6B8C] line-clamp-1">
                                            {order.assignedPartnerBusiness}
                                          </p>
                                          <a
                                            href={`tel:${order.assignedPartnerMobile}`}
                                            className="text-[11px] font-semibold text-emerald-700 hover:underline flex items-center gap-1"
                                          >
                                            <Phone className="w-3 h-3 text-emerald-600" />
                                            <span>+91 {order.assignedPartnerMobile}</span>
                                          </a>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setReassignModalOrder(order);
                                              setSelectedNewPartnerId(order.assignedPartnerId);
                                            }}
                                            className="mt-1 w-full py-1 px-2 rounded-lg bg-white border border-[#DCE7F9] hover:border-[#0B5FD9] text-[#0B5FD9] text-[11px] font-bold shadow-2xs hover:bg-[#F1F6FF] transition-all flex items-center justify-center gap-1 cursor-pointer"
                                          >
                                            <RefreshCw className="w-3 h-3 text-[#0B5FD9]" />
                                            <span>Change Partner</span>
                                          </button>
                                        </div>
                                      ) : (
                                        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center space-y-2">
                                          <div className="flex items-center justify-center gap-1 text-amber-800 text-[11px] font-bold">
                                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                                            <span>Not Assigned Yet</span>
                                          </div>
                                          <p className="text-[10px] text-amber-700/80">
                                            Order is awaiting dispatch to an authorized partner.
                                          </p>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setReassignModalOrder(order);
                                              setSelectedNewPartnerId(AVAILABLE_PARTNERS_POOL[0]?.id || '');
                                            }}
                                            className="w-full py-1.5 px-3 rounded-lg bg-[#0B5FD9] hover:bg-[#094FB6] text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
                                          >
                                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                                            <span>Assign Partner Now</span>
                                          </button>
                                        </div>
                                      )}
                                    </td>

                                    {/* Schedule & OTP */}
                                    <td className="py-4 px-4 align-top">
                                      <p className="font-bold text-[#0A1F5C] flex items-center gap-1">
                                        <Calendar className="w-3.5 h-3.5 text-[#0B5FD9]" />
                                        <span>{order.scheduledTime}</span>
                                      </p>
                                      <div className="mt-2 p-2 rounded-xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-1">
                                        <div className="flex items-center justify-between text-[11px]">
                                          <span className="text-[#5B6B8C]">Completion OTP:</span>
                                          <span className="font-mono font-bold text-[#0A1F5C] tracking-wider bg-white px-1.5 py-0.2 rounded border">
                                            {order.otpCode}
                                          </span>
                                        </div>
                                        <div className="text-[10px] font-semibold flex items-center gap-1">
                                          {order.isOtpVerified ? (
                                            <span className="text-emerald-700 flex items-center gap-1">
                                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                              <span>Verified & Complete</span>
                                            </span>
                                          ) : (
                                            <span className="text-amber-700 flex items-center gap-1">
                                              <Clock className="w-3 h-3 text-amber-600" />
                                              <span>Awaiting field entry</span>
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </td>

                                    {/* Payout Math */}
                                    <td className="py-4 px-4 align-top">
                                      <div className="space-y-1">
                                        <div className="flex items-center justify-between text-xs">
                                          <span className="text-[#5B6B8C]">Gross:</span>
                                          <span className="font-bold text-[#0A1F5C]">{formatInr(order.amountPaise)}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[11px] text-blue-700">
                                          <span>SERVA (10%):</span>
                                          <span className="font-semibold">+{formatInr(order.commissionPaise)}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[11px] font-bold text-emerald-700 pt-1 border-t border-[#EAF2FF]">
                                          <span>Partner Net:</span>
                                          <span>{formatInr(order.partnerPayoutPaise)}</span>
                                        </div>
                                      </div>
                                    </td>

                                    {/* Status */}
                                    <td className="py-4 px-4 align-top">
                                      <span
                                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${order.status === 'COMPLETED'
                                          ? 'bg-emerald-100 text-emerald-800'
                                          : order.status === 'IN_PROGRESS'
                                            ? 'bg-indigo-100 text-indigo-800'
                                            : order.status === 'ASSIGNED'
                                              ? 'bg-blue-100 text-[#0B5FD9]'
                                              : 'bg-amber-100 text-amber-800'
                                          }`}
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                        <span>
                                          {order.status === 'PENDING_ASSIGNMENT'
                                            ? 'Unassigned'
                                            : order.status.replace('_', ' ')}
                                        </span>
                                      </span>

                                      {/* Quick Status Dropdown */}
                                      <div className="mt-2">
                                        <select
                                          value={order.status}
                                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as AdminOrder['status'])}
                                          className="text-[11px] font-semibold text-[#5B6B8C] bg-white border border-[#DCE7F9] rounded-lg px-2 py-1 focus:outline-none focus:border-[#0B5FD9]"
                                        >
                                          <option value="PENDING_ASSIGNMENT">Unassigned</option>
                                          <option value="ASSIGNED">Assigned</option>
                                          <option value="IN_PROGRESS">In Progress</option>
                                          <option value="COMPLETED">Completed</option>
                                        </select>
                                      </div>
                                    </td>

                                    {/* Action Button */}
                                    <td className="py-4 px-4 align-top text-right">
                                      <button
                                        type="button"
                                        onClick={() => setSelectedOrderForDetail(order)}
                                        className="px-3 py-1.5 rounded-xl border border-[#DCE7F9] bg-white text-[#0A1F5C] hover:bg-[#F1F6FF] text-xs font-bold shadow-2xs transition-all flex items-center gap-1.5 ml-auto cursor-pointer"
                                      >
                                        <Eye className="w-3.5 h-3.5 text-[#0B5FD9]" />
                                        <span>Details</span>
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Mobile & Tablet Card View (lg:hidden) */}
                      <div className="lg:hidden space-y-3.5">
                        {filtered.map((order) => {
                          const isAssigned = Boolean(order.assignedPartnerId);
                          return (
                            <div
                              key={order.id}
                              className="bg-white rounded-2xl p-4 border border-[#DCE7F9] shadow-sm space-y-3"
                            >
                              {/* Top Bar: Order ID & Status */}
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="font-extrabold text-[#0B5FD9] bg-[#EBF2FE] px-2.5 py-0.5 rounded-md font-mono text-xs">
                                    #{order.id}
                                  </span>
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-[#5B6B8C]">
                                    {order.category}
                                  </span>
                                </div>
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${order.status === 'COMPLETED'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : order.status === 'IN_PROGRESS'
                                      ? 'bg-indigo-100 text-indigo-800'
                                      : order.status === 'ASSIGNED'
                                        ? 'bg-blue-100 text-[#0B5FD9]'
                                        : 'bg-amber-100 text-amber-800'
                                    }`}
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                  <span>
                                    {order.status === 'PENDING_ASSIGNMENT' ? 'Unassigned' : order.status.replace('_', ' ')}
                                  </span>
                                </span>
                              </div>

                              {/* Service Name */}
                              <div>
                                <h3 className="text-sm font-bold text-[#0A1F5C] leading-snug">{order.serviceName}</h3>
                                <p className="text-xs text-[#5B6B8C] mt-1 flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5 text-[#0B5FD9]" />
                                  <span>{order.scheduledTime}</span>
                                </p>
                              </div>

                              {/* Customer Box */}
                              <div className="p-3 rounded-xl bg-[#F8FAFD] border border-[#DCE7F9] text-xs space-y-1">
                                <div className="flex items-center justify-between">
                                  <span className="font-bold text-[#0A1F5C]">{order.customerName}</span>
                                  <a
                                    href={`tel:${order.customerMobile}`}
                                    className="text-[11px] font-bold text-[#0B5FD9] flex items-center gap-1"
                                  >
                                    <Phone className="w-3 h-3" />
                                    <span>{order.customerMobile}</span>
                                  </a>
                                </div>
                                <p className="text-[11px] text-[#5B6B8C] leading-relaxed flex items-start gap-1">
                                  <MapPin className="w-3 h-3 text-[#5B6B8C] shrink-0 mt-0.5" />
                                  <span>{order.customerAddress}</span>
                                </p>
                              </div>

                              {/* ASSIGNED PARTNER SECTION (Primary user requirement) */}
                              <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B5FD9]">
                                    Assigned Partner
                                  </span>
                                  {isAssigned ? (
                                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-[#0B5FD9]">
                                      #{order.assignedPartnerId}
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                                      Pending Dispatch
                                    </span>
                                  )}
                                </div>

                                {isAssigned ? (
                                  <div className="space-y-1">
                                    <p className="text-xs font-black text-[#0A1F5C]">{order.assignedPartnerName}</p>
                                    <p className="text-[11px] text-[#5B6B8C]">{order.assignedPartnerBusiness}</p>
                                    <div className="flex items-center justify-between pt-1">
                                      <a
                                        href={`tel:${order.assignedPartnerMobile}`}
                                        className="text-xs font-bold text-emerald-700 flex items-center gap-1"
                                      >
                                        <Phone className="w-3 h-3 text-emerald-600" />
                                        <span>+91 {order.assignedPartnerMobile}</span>
                                      </a>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setReassignModalOrder(order);
                                          setSelectedNewPartnerId(order.assignedPartnerId);
                                        }}
                                        className="px-2.5 py-1 rounded-lg bg-white border border-[#DCE7F9] text-[#0B5FD9] font-bold text-xs shadow-2xs hover:bg-[#F1F6FF] flex items-center gap-1 cursor-pointer"
                                      >
                                        <RefreshCw className="w-3 h-3 text-[#0B5FD9]" />
                                        <span>Change</span>
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="space-y-2">
                                    <p className="text-xs text-amber-800 font-semibold">
                                      No partner is currently assigned to this order.
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setReassignModalOrder(order);
                                        setSelectedNewPartnerId(AVAILABLE_PARTNERS_POOL[0]?.id || '');
                                      }}
                                      className="w-full py-2 rounded-xl bg-[#0B5FD9] hover:bg-[#094FB6] text-white text-xs font-bold shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                                      <span>Assign to a Partner</span>
                                    </button>
                                  </div>
                                )}
                              </div>

                              {/* Price Math & OTP Strip */}
                              <div className="flex items-center justify-between pt-2 border-t border-[#EAF2FF] text-xs">
                                <div>
                                  <span className="text-[#5B6B8C] text-[11px]">Gross Total: </span>
                                  <strong className="text-[#0A1F5C] font-extrabold">{formatInr(order.amountPaise)}</strong>
                                </div>
                                <div className="text-[11px]">
                                  <span className="text-[#5B6B8C]">OTP: </span>
                                  <span className="font-mono font-bold text-[#0A1F5C] bg-[#F1F6FF] px-1.5 py-0.5 rounded border border-[#DCE7F9]">
                                    {order.otpCode}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setSelectedOrderForDetail(order)}
                                  className="text-xs font-bold text-[#0B5FD9] hover:underline"
                                >
                                  View Dossier &rarr;
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* ===================== TAB 2: PARTNER KYC VERIFICATION ===================== */}
            {activeTab === 'kyc' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#0A1F5C]">Partner Registration & KYC Verification</h2>
                    <p className="text-xs text-[#5B6B8C]">
                      Verify individual PAN cards, business GST / trade licenses, and approve or request corrections.
                    </p>
                  </div>

                  {/* Status Filter Pills */}
                  <div className="flex items-center gap-1.5 bg-[#F1F6FF] p-1 rounded-xl text-xs font-semibold">
                    <span className="px-2.5 py-1 rounded-lg bg-[#0B5FD9] text-white">All ({kycRequests.length})</span>
                    <span className="px-2.5 py-1 text-[#5B6B8C]">Pending ({pendingKycCount})</span>
                    <span className="px-2.5 py-1 text-[#5B6B8C]">
                      Approved ({kycRequests.filter((k) => k.status === 'APPROVED').length})
                    </span>
                  </div>
                </div>

                {/* List of KYC Applications */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {kycRequests.map((partner) => (
                    <div
                      key={partner.id}
                      className={`bg-white rounded-2xl p-5 border shadow-sm transition-all ${partner.status === 'PENDING'
                        ? 'border-blue-200 ring-1 ring-blue-100'
                        : partner.status === 'APPROVED'
                          ? 'border-emerald-200'
                          : partner.status === 'RESUBMIT'
                            ? 'border-amber-200'
                            : 'border-red-200'
                        }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-sm sm:text-base text-[#0A1F5C]">{partner.businessName}</h3>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${partner.status === 'APPROVED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : partner.status === 'PENDING'
                                  ? 'bg-amber-100 text-amber-800'
                                  : partner.status === 'RESUBMIT'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                            >
                              {partner.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#5B6B8C] mt-0.5 flex items-center flex-wrap gap-1.5">
                            <span>Owner: <strong>{partner.ownerName}</strong> &bull; {partner.partnerType === 'SHOP_BUSINESS' ? 'ðŸª Shop/Business' : 'ðŸ‘¤ Individual Professional'}</span>
                            {(partner.categories.some((c) => c.toLowerCase().includes('agri')) || partner.agriWorkforceType) && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                                <Sprout className="w-3 h-3 text-emerald-600" />
                                <span>{partner.agriWorkforceType === 'TEAM' ? `ðŸŒ¾ Farm Team (${partner.teamSize || 5} Workers)` : 'ðŸŒ¾ Solo Individual'}</span>
                              </span>
                            )}
                          </p>
                        </div>

                        <span className="text-[11px] font-semibold text-[#5B6B8C] shrink-0">{partner.submittedAt}</span>
                      </div>

                      {/* Core Details Grid */}
                      <div className="grid grid-cols-2 gap-2 text-xs text-[#5B6B8C] mb-4 bg-[#F8FAFD] p-3 rounded-xl border border-[#EAF2FF]">
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Contact Info</span>
                          <span className="font-medium text-[#0A1F5C]">{partner.mobile}</span>
                          <span className="block truncate text-[11px]">{partner.email}</span>
                        </div>

                        <div>
                          <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Service Area</span>
                          <span className="font-medium text-[#0A1F5C] truncate block">{partner.serviceArea}</span>
                          <span className="text-[11px]">{partner.experienceYears} yrs experience</span>
                        </div>

                        <div className="col-span-2 pt-2 border-t border-[#EAF2FF] space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">
                              Category & Selected Sub-Categories ({partner.services.length})
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#0B5FD9] border border-blue-200">
                              {partner.categories.join(', ')}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                            {partner.services.map((svc) => (
                              <span
                                key={svc}
                                className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F1F6FF] text-[#0A1F5C] border border-[#DCE7F9]"
                              >
                                âœ“ {svc}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Document details */}
                        <div className="col-span-2 pt-2 border-t border-[#EAF2FF] flex items-center justify-between">
                          <div>
                            <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Verification Docs</span>
                            <p className="text-xs font-semibold text-[#0A1F5C]">
                              {partner.partnerType === 'SHOP_BUSINESS'
                                ? `GST / Trade Lic: ${partner.gstNumber || 'Uploaded Document'}`
                                : `PAN: ${partner.panNumber || 'Uploaded PAN Card'}`}
                            </p>
                          </div>

                          {/* Payout Details */}
                          <div className="text-right">
                            <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Registered Payout</span>
                            <p className="text-xs font-semibold text-[#0A1F5C]">
                              {partner.payoutMode === 'UPI' ? partner.upiId : partner.bankAccount?.accountNumber}
                            </p>
                          </div>
                        </div>
                      </div>

                      {partner.rejectionReason && (
                        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 mb-4">
                          <strong>Admin Correction Request:</strong> {partner.rejectionReason}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EAF2FF]">
                        <button
                          type="button"
                          onClick={() => setSelectedKyc(partner)}
                          className="px-3 py-1.5 rounded-xl border border-[#DCE7F9] bg-white text-xs font-semibold text-[#0A1F5C] hover:bg-[#F1F6FF] flex items-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#0B5FD9]" />
                          <span>View Documents</span>
                        </button>

                        <div className="flex items-center gap-2">
                          {partner.status !== 'APPROVED' && (
                            <button
                              type="button"
                              onClick={() => handleApproveKyc(partner.id)}
                              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 flex items-center gap-1 shadow-sm"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve</span>
                            </button>
                          )}

                          {partner.status === 'PENDING' && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedKyc(partner);
                                  setRejectionActionType('RESUBMIT');
                                  setRejectionModalOpen(true);
                                }}
                                className="px-3 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600"
                              >
                                Re-submit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedKyc(partner);
                                  setRejectionActionType('REJECT');
                                  setRejectionModalOpen(true);
                                }}
                                className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
                              >
                                Reject
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===================== TAB: CATEGORIES & SUB-CATEGORIES MANAGER ===================== */}
            {activeTab === 'categories' && (() => {
              const query = catSearchQuery.trim().toLowerCase();
              const visibleCategories = managedCategories.filter((cat) => {
                if (selectedAdminCategory !== 'ALL' && cat.id !== selectedAdminCategory) {
                  return false;
                }
                if (!query) return true;
                const inName = cat.name.toLowerCase().includes(query);
                const inInd = (cat.subCategories?.INDIVIDUAL || []).some((s) => s.toLowerCase().includes(query));
                const inBiz = (cat.subCategories?.SHOP_BUSINESS || []).some((s) => s.toLowerCase().includes(query));
                return inName || inInd || inBiz;
              });

              return (
                <div className="space-y-6">
                  {/* Simple Header + Controls */}
                  <div className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-black text-[#0A1F5C] tracking-tight">
                          Categories &amp; Sub-Categories
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5B6B8C] mt-1">
                          Each category has its own separate section below. You can add, edit, or remove any option easily.
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                        <button
                          type="button"
                          onClick={() => setNewCatModalOpen(true)}
                          className="px-4 py-2.5 rounded-xl bg-[#0B5FD9] text-white hover:bg-[#094FB6] text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Category</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleResetCategories}
                          className="px-3.5 py-2.5 rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] hover:bg-[#EBF2FE] text-[#0A1F5C] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-[#5B6B8C]" />
                          <span>Reset Defaults</span>
                        </button>
                      </div>
                    </div>

                    {categoryFeedback && (
                      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>{categoryFeedback}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCategoryFeedback(null)}
                          className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Easy Category Filter Pills + Search */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-[#EAF2FF]">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedAdminCategory('ALL')}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                            selectedAdminCategory === 'ALL'
                              ? 'bg-[#0B5FD9] text-white'
                              : 'bg-[#F8FAFD] text-[#0A1F5C] border border-[#DCE7F9] hover:bg-[#EBF2FE]'
                          }`}
                        >
                          All Categories ({managedCategories.length})
                        </button>
                        {managedCategories.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setSelectedAdminCategory(cat.id)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                              selectedAdminCategory === cat.id
                                ? 'bg-[#0B5FD9] text-white'
                                : 'bg-[#F8FAFD] text-[#0A1F5C] border border-[#DCE7F9] hover:bg-[#EBF2FE]'
                            }`}
                          >
                            <span>{cat.icon || 'ðŸ“¦'}</span>
                            <span>{cat.name}</span>
                          </button>
                        ))}
                      </div>

                      <div className="relative w-full lg:w-64 shrink-0">
                        <Search className="w-3.5 h-3.5 text-[#5B6B8C] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search category or option..."
                          value={catSearchQuery}
                          onChange={(e) => setCatSearchQuery(e.target.value)}
                          className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Separate Section Card for Each Category */}
                  {visibleCategories.length === 0 ? (
                    <div className="bg-white rounded-3xl p-10 border border-[#DCE7F9] text-center space-y-2">
                      <p className="text-sm font-bold text-[#0A1F5C]">No matching categories or options found.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAdminCategory('ALL');
                          setCatSearchQuery('');
                        }}
                        className="text-xs font-bold text-[#0B5FD9] hover:underline cursor-pointer"
                      >
                        Show all categories
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {visibleCategories.map((cat) => {
                        const indList = cat.subCategories?.INDIVIDUAL || [];
                        const bizList = cat.subCategories?.SHOP_BUSINESS || [];
                        const isContractorsCat =
                          cat.id === 'contractors' || cat.name.toLowerCase().includes('contractor');

                        return (
                          <section
                            key={cat.id}
                            className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-5"
                          >
                            {/* Category Section Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EAF2FF]">
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="text-3xl p-2 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] shrink-0">
                                  {cat.icon || 'ðŸ“¦'}
                                </span>
                                <div className="min-w-0">
                                  {editingCatId === cat.id ? (
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <input
                                        type="text"
                                        value={editingCatName}
                                        onChange={(e) => setEditingCatName(e.target.value)}
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleSaveCategoryRename(cat.id);
                                          }
                                        }}
                                        className="px-3 py-1.5 text-sm font-bold rounded-xl border border-[#0B5FD9] text-[#0A1F5C] focus:outline-none"
                                        autoFocus
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleSaveCategoryRename(cat.id)}
                                        className="px-3 py-1.5 rounded-lg bg-[#0B5FD9] text-white text-xs font-bold cursor-pointer"
                                      >
                                        Save
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setEditingCatId(null)}
                                        className="px-2.5 py-1.5 rounded-lg border border-[#DCE7F9] text-xs font-semibold text-[#5B6B8C] cursor-pointer"
                                      >
                                        Cancel
                                      </button>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-2">
                                      <h3 className="text-lg font-black text-[#0A1F5C] truncate">{cat.name}</h3>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setEditingCatId(cat.id);
                                          setEditingCatName(cat.name);
                                        }}
                                        className="p-1.5 rounded-lg text-[#5B6B8C] hover:text-[#0B5FD9] hover:bg-[#EBF2FE] cursor-pointer"
                                        title={`Rename ${cat.name}`}
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  )}
                                  <p className="text-xs text-[#5B6B8C] mt-0.5">
                                    {indList.length} Individual Workers &middot; {bizList.length} Shops &amp; Agencies
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleRemoveCategory(cat.id, cat.name)}
                                className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Remove Category</span>
                              </button>
                            </div>

                            {/* Two Clean Columns: Individual Workers vs Shops & Agencies */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                              {(
                                [
                                  {
                                    type: 'INDIVIDUAL' as const,
                                    title: 'Individual Workers',
                                    subtitle: 'Solo technicians & skilled workers',
                                    items: indList,
                                    placeholder: `Add worker option in ${cat.name}...`,
                                    btnClass: 'bg-[#0B5FD9] hover:bg-[#094FB6]',
                                  },
                                  {
                                    type: 'SHOP_BUSINESS' as const,
                                    title: 'Shops & Agencies',
                                    subtitle: 'Service centers, firms & fleet providers',
                                    items: bizList,
                                    placeholder: `Add shop/agency option in ${cat.name}...`,
                                    btnClass: 'bg-[#0A1F5C] hover:bg-[#132E7B]',
                                  },
                                ] as const
                              ).map((col) => {
                                const draftKey = `${cat.id}:${col.type}`;
                                const draftVal = subCatDrafts[draftKey] || '';
                                return (
                                  <div
                                    key={col.type}
                                    className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-3"
                                  >
                                    <div>
                                      <h4 className="text-sm font-bold text-[#0A1F5C]">
                                        {col.title} ({col.items.length})
                                      </h4>
                                      <p className="text-[11px] text-[#5B6B8C]">{col.subtitle}</p>
                                    </div>

                                    <div className="flex gap-2">
                                      <input
                                        type="text"
                                        placeholder={col.placeholder}
                                        value={draftVal}
                                        onChange={(e) =>
                                          setSubCatDrafts((prev) => ({ ...prev, [draftKey]: e.target.value }))
                                        }
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleAddSubCategoryFor(cat.id, col.type);
                                          }
                                        }}
                                        className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-white focus:outline-none focus:border-[#0B5FD9]"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleAddSubCategoryFor(cat.id, col.type)}
                                        className={`px-3.5 py-2 rounded-xl text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer ${col.btnClass}`}
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>Add</span>
                                      </button>
                                    </div>

                                    <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                                      {col.items.map((sub) => {
                                        const subKey = `${cat.id}:${col.type}:${sub}`;
                                        const isEditingThis = editingSubKey === subKey;
                                        return (
                                          <div
                                            key={sub}
                                            className="p-2.5 rounded-xl border border-[#EAF2FF] bg-white flex items-center justify-between gap-2 text-xs"
                                          >
                                            {isEditingThis ? (
                                              <div className="flex items-center gap-1.5 flex-1">
                                                <input
                                                  type="text"
                                                  value={editingSubValue}
                                                  onChange={(e) => setEditingSubValue(e.target.value)}
                                                  onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                      e.preventDefault();
                                                      handleSaveSubCategoryRename(cat.id, col.type, sub);
                                                    }
                                                  }}
                                                  className="flex-1 px-2.5 py-1 text-xs rounded-lg border border-[#0B5FD9] focus:outline-none"
                                                  autoFocus
                                                />
                                                <button
                                                  type="button"
                                                  onClick={() => handleSaveSubCategoryRename(cat.id, col.type, sub)}
                                                  className="px-2.5 py-1 rounded-lg bg-[#0B5FD9] text-white text-[11px] font-bold cursor-pointer"
                                                >
                                                  Save
                                                </button>
                                                <button
                                                  type="button"
                                                  onClick={() => setEditingSubKey(null)}
                                                  className="px-2 py-1 rounded-lg border border-[#DCE7F9] text-[11px] text-[#5B6B8C] cursor-pointer"
                                                >
                                                  Cancel
                                                </button>
                                              </div>
                                            ) : (
                                              <>
                                                <span className="font-semibold text-[#0A1F5C] truncate">{sub}</span>
                                                <div className="flex items-center gap-1 shrink-0">
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      setEditingSubKey(subKey);
                                                      setEditingSubValue(sub);
                                                    }}
                                                    className="p-1 rounded-lg text-[#5B6B8C] hover:text-[#0B5FD9] hover:bg-[#EBF2FE] cursor-pointer"
                                                    title={`Edit "${sub}"`}
                                                  >
                                                    <Edit3 className="w-3.5 h-3.5" />
                                                  </button>
                                                  <button
                                                    type="button"
                                                    onClick={() => handleRemoveSubCategoryFor(cat.id, col.type, sub)}
                                                    className="p-1 rounded-lg text-[#5B6B8C] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                                    title={`Remove "${sub}"`}
                                                  >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                  </button>
                                                </div>
                                              </>
                                            )}
                                          </div>
                                        );
                                      })}
                                      {col.items.length === 0 && (
                                        <p className="text-xs text-center py-5 text-[#5B6B8C]">
                                          No options yet. Add one above.
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                          </section>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ===================== TAB: CUSTOMER WEBSITE (PAGES, FEATURES & DROPDOWNS) ===================== */}
            {activeTab === 'pages' && (() => {
              const page =
                sitePagesConfig.find((p) => p.key === selectedPageControlKey) || sitePagesConfig[0];
              const activeFeaturesCount = page.features.filter((f) => f.enabled).length;

              return (
                <div className="space-y-6">
                  {/* Header + Page Picker */}
                  <div className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-black text-[#0A1F5C] tracking-tight">
                          Customer Website Builder
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5B6B8C] mt-1">
                          Select any page below to edit its text, turn features ON/OFF, or manage its dropdowns and form fields.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetSitePages}
                        className="px-3.5 py-2.5 rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] hover:bg-[#EBF2FE] text-[#0A1F5C] text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-[#5B6B8C]" />
                        <span>Reset All Pages</span>
                      </button>
                    </div>

                    {pageControlFeedback && (
                      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>{pageControlFeedback}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPageControlFeedback(null)}
                          className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Clean 1-Page-at-a-time Selector */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EAF2FF]">
                      {sitePagesConfig.map((p) => (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => setSelectedPageControlKey(p.key)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                            page.key === p.key
                              ? 'bg-[#0B5FD9] text-white shadow-sm'
                              : 'bg-[#F8FAFD] text-[#0A1F5C] border border-[#DCE7F9] hover:bg-[#EBF2FE]'
                          }`}
                        >
                          <span>{p.icon}</span>
                          <span>{p.navLabel}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Single Focused Page Editor Card */}
                  <section className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EAF2FF]">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl p-2 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9]">
                          {page.icon}
                        </span>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-lg font-black text-[#0A1F5C]">{page.navLabel}</h3>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F1F6FF] text-[#0B5FD9] font-semibold">
                              {page.route}
                            </span>
                          </div>
                          <p className="text-xs text-[#5B6B8C] mt-0.5">
                            {activeFeaturesCount} of {page.features.length} features enabled
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleTogglePageEnabled(page.key)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border ${
                            page.enabled
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-gray-100 text-gray-600 border-gray-200'
                          }`}
                        >
                          <Power className="w-3.5 h-3.5" />
                          <span>{page.enabled ? 'Visible in Menu' : 'Hidden from Menu'}</span>
                        </button>
                        <Link
                          to={page.route}
                          className="px-3.5 py-2 rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] hover:bg-[#EBF2FE] text-[#0B5FD9] text-xs font-bold flex items-center gap-1"
                        >
                          <span>Open Page</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* 3 Simple Sub-Tabs inside the Selected Page */}
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'text' as const, label: '1. Page Text & Menu' },
                          { id: 'features' as const, label: `2. Features (${activeFeaturesCount}/${page.features.length})` },
                          { id: 'fields' as const, label: '3. Dropdowns & Fields' },
                        ] as const
                      ).map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setPageSubTab(st.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                            pageSubTab === st.id
                              ? 'bg-[#0A1F5C] text-white'
                              : 'bg-[#F8FAFD] text-[#5B6B8C] border border-[#DCE7F9] hover:text-[#0A1F5C]'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>

                    {/* Sub-Tab 1: Page Text & Menu */}
                    {pageSubTab === 'text' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div>
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Sidebar Menu Name
                          </label>
                          <input
                            type="text"
                            value={page.navLabel}
                            onChange={(e) => handleUpdatePageField(page.key, 'navLabel', e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Main Button Text
                          </label>
                          <input
                            type="text"
                            value={page.ctaLabel}
                            onChange={(e) => handleUpdatePageField(page.key, 'ctaLabel', e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Page Heading
                          </label>
                          <input
                            type="text"
                            value={page.pageTitle}
                            onChange={(e) => handleUpdatePageField(page.key, 'pageTitle', e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Page Subtitle / Description
                          </label>
                          <input
                            type="text"
                            value={page.pageSubtitle}
                            onChange={(e) => handleUpdatePageField(page.key, 'pageSubtitle', e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Top Notice / Announcement Banner (optional â€” leave blank for none)
                          </label>
                          <input
                            type="text"
                            value={page.noticeText}
                            onChange={(e) => handleUpdatePageField(page.key, 'noticeText', e.target.value)}
                            placeholder="e.g. Same-day bookings open until 8:00 PM today!"
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                      </div>
                    )}

                    {/* Sub-Tab 2: Working Features ON/OFF */}
                    {pageSubTab === 'features' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {page.features.map((feat) => (
                          <div
                            key={feat.key}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                              feat.enabled
                                ? 'bg-[#F8FAFD] border-[#DCE7F9]'
                                : 'bg-gray-50 border-gray-200 opacity-75'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0A1F5C]">{feat.label}</p>
                              <p className="text-[11px] text-[#5B6B8C] mt-0.5">{feat.description}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleTogglePageFeature(page.key, feat.key)}
                              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                                feat.enabled
                                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                              }`}
                            >
                              {feat.enabled ? 'ON' : 'OFF'}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Sub-Tab 3: Dropdowns & Form Fields */}
                    {pageSubTab === 'fields' && (
                      <div className="space-y-6 pt-2">
                        {renderDropdownFieldManager(page.key, page.navLabel)}

                        {page.key === 'contractors' && (
                          <div className="pt-5 border-t border-[#EAF2FF] space-y-4">
                            <div className="flex items-center gap-2">
                              <Hammer className="w-4 h-4 text-[#0B5FD9]" />
                              <div>
                                <h4 className="text-sm font-bold text-[#0A1F5C]">
                                  Skilled Construction Workers Page (/contractors/workers)
                                </h4>
                                <p className="text-[11px] text-[#5B6B8C]">
                                  Edit options for &ldquo;What type of workers are needed?&rdquo; and &ldquo;What type of work is needed?&rdquo;.
                                </p>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                              {/* What type of workers are needed? */}
                              <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                  <div>
                                    <h5 className="text-sm font-bold text-[#0A1F5C]">
                                      What type of workers are needed?
                                    </h5>
                                    <p className="text-[11px] text-[#5B6B8C]">
                                      {contractorWorkerTrades.length} worker types
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={handleResetWorkerTrades}
                                    className="px-2.5 py-1 rounded-lg border border-[#DCE7F9] bg-white hover:bg-[#EBF2FE] text-[#0A1F5C] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                                  >
                                    <RefreshCw className="w-3 h-3 text-[#5B6B8C]" />
                                    <span>Reset</span>
                                  </button>
                                </div>

                                <form onSubmit={handleAddWorkerTrade} className="space-y-2 bg-white p-3 rounded-xl border border-[#EAF2FF]">
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    <input
                                      type="text"
                                      value={newWorkerTradeName}
                                      onChange={(e) => setNewWorkerTradeName(e.target.value)}
                                      placeholder="Worker type (e.g. Tile Mason)"
                                      className="sm:col-span-2 min-h-[36px] px-3 rounded-lg border border-[#DCE7F9] text-xs"
                                      required
                                    />
                                    <input
                                      type="number"
                                      min={100}
                                      step={50}
                                      value={newWorkerTradeRate}
                                      onChange={(e) => setNewWorkerTradeRate(e.target.value)}
                                      placeholder="â‚¹ / day"
                                      aria-label="Daily rate in rupees"
                                      className="min-h-[36px] px-3 rounded-lg border border-[#DCE7F9] text-xs font-mono-num"
                                    />
                                  </div>
                                  <div className="flex gap-2">
                                    <input
                                      type="text"
                                      value={newWorkerTradeSpecialty}
                                      onChange={(e) => setNewWorkerTradeSpecialty(e.target.value)}
                                      placeholder="Work description (e.g. Floor & wall tiling)"
                                      className="flex-1 min-h-[36px] px-3 rounded-lg border border-[#DCE7F9] text-xs"
                                    />
                                    <button
                                      type="submit"
                                      className="px-3.5 py-1.5 rounded-lg bg-[#0B5FD9] hover:bg-[#094FB6] text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                                    >
                                      <Plus className="w-3.5 h-3.5" />
                                      <span>Add</span>
                                    </button>
                                  </div>
                                </form>

                                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                                  {contractorWorkerTrades.map((trade) => {
                                    const isEditing = editingWorkerId === trade.id;
                                    return (
                                      <div key={trade.id} className="p-3 rounded-xl bg-white border border-[#EAF2FF]">
                                        {isEditing ? (
                                          <div className="space-y-2">
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                              <input
                                                type="text"
                                                value={editingWorkerName}
                                                onChange={(e) => setEditingWorkerName(e.target.value)}
                                                className="sm:col-span-2 px-2.5 py-1.5 text-xs rounded-lg border border-[#0B5FD9]"
                                              />
                                              <input
                                                type="number"
                                                min={100}
                                                step={50}
                                                value={editingWorkerRate}
                                                onChange={(e) => setEditingWorkerRate(e.target.value)}
                                                className="px-2.5 py-1.5 text-xs rounded-lg border border-[#0B5FD9] font-mono-num"
                                              />
                                            </div>
                                            <input
                                              type="text"
                                              value={editingWorkerSpecialty}
                                              onChange={(e) => setEditingWorkerSpecialty(e.target.value)}
                                              className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-[#DCE7F9]"
                                            />
                                            <div className="flex justify-end gap-1.5">
                                              <button
                                                type="button"
                                                onClick={() => setEditingWorkerId(null)}
                                                className="px-2.5 py-1 rounded-lg border border-[#DCE7F9] text-[11px] font-semibold text-[#5B6B8C] cursor-pointer"
                                              >
                                                Cancel
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => handleSaveWorkerTrade(trade.id)}
                                                className="px-3 py-1 rounded-lg bg-[#0B5FD9] text-white text-[11px] font-bold cursor-pointer"
                                              >
                                                Save
                                              </button>
                                            </div>
                                          </div>
                                        ) : (
                                          <div className="flex items-start justify-between gap-3">
                                            <div className="min-w-0">
                                              <p className="text-xs font-bold text-[#0A1F5C] truncate">{trade.name}</p>
                                              <p className="text-[11px] text-[#5B6B8C] line-clamp-1">{trade.specialty}</p>
                                              <p className="text-[11px] font-mono-num font-bold text-[#0B5FD9] mt-0.5">
                                                â‚¹{Math.round(trade.dailyRatePaise / 100)} / worker / day
                                              </p>
                                            </div>
                                            <div className="flex items-center gap-1 shrink-0">
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setEditingWorkerId(trade.id);
                                                  setEditingWorkerName(trade.name);
                                                  setEditingWorkerRate(String(Math.round(trade.dailyRatePaise / 100)));
                                                  setEditingWorkerSpecialty(trade.specialty);
                                                }}
                                                className="p-1.5 rounded-lg text-[#5B6B8C] hover:text-[#0B5FD9] hover:bg-[#EBF2FE] cursor-pointer"
                                              >
                                                <Edit3 className="w-3.5 h-3.5" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => handleRemoveWorkerTrade(trade.id, trade.name)}
                                                className="p-1.5 rounded-lg text-[#5B6B8C] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                              >
                                                <Trash2 className="w-3.5 h-3.5" />
                                              </button>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* What type of work is needed? */}
                              <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                  <div>
                                    <h5 className="text-sm font-bold text-[#0A1F5C]">
                                      What type of work is needed?
                                    </h5>
                                    <p className="text-[11px] text-[#5B6B8C]">
                                      {contractorWorkTypes.length} work types
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={handleResetWorkTypes}
                                    className="px-2.5 py-1 rounded-lg border border-[#DCE7F9] bg-white hover:bg-[#EBF2FE] text-[#0A1F5C] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                                  >
                                    <RefreshCw className="w-3 h-3 text-[#5B6B8C]" />
                                    <span>Reset</span>
                                  </button>
                                </div>

                                <form onSubmit={handleAddWorkType} className="flex gap-2 bg-white p-3 rounded-xl border border-[#EAF2FF]">
                                  <input
                                    type="text"
                                    value={newWorkTypeName}
                                    onChange={(e) => setNewWorkTypeName(e.target.value)}
                                    placeholder="Work type (e.g. Terrace Waterproofing)"
                                    className="flex-1 min-h-[36px] px-3 rounded-lg border border-[#DCE7F9] text-xs"
                                    required
                                  />
                                  <button
                                    type="submit"
                                    className="px-3.5 py-1.5 rounded-lg bg-[#0B5FD9] hover:bg-[#094FB6] text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Add</span>
                                  </button>
                                </form>

                                <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                                  {contractorWorkTypes.map((wt) => {
                                    const isEditing = editingWorkTypeOld === wt;
                                    return (
                                      <div
                                        key={wt}
                                        className="px-3.5 py-2.5 rounded-xl bg-white border border-[#EAF2FF] flex items-center justify-between gap-2"
                                      >
                                        {isEditing ? (
                                          <div className="flex items-center gap-1.5 flex-1">
                                            <input
                                              type="text"
                                              value={editingWorkTypeValue}
                                              onChange={(e) => setEditingWorkTypeValue(e.target.value)}
                                              onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                  e.preventDefault();
                                                  handleSaveWorkType(wt);
                                                }
                                              }}
                                              className="flex-1 px-2.5 py-1 text-xs rounded-lg border border-[#0B5FD9]"
                                              autoFocus
                                            />
                                            <button
                                              type="button"
                                              onClick={() => handleSaveWorkType(wt)}
                                              className="px-2.5 py-1 rounded-lg bg-[#0B5FD9] text-white text-[11px] font-bold cursor-pointer"
                                            >
                                              Save
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => setEditingWorkTypeOld(null)}
                                              className="px-2 py-1 rounded-lg border border-[#DCE7F9] text-[11px] text-[#5B6B8C] cursor-pointer"
                                            >
                                              Cancel
                                            </button>
                                          </div>
                                        ) : (
                                          <>
                                            <span className="text-xs font-bold text-[#0A1F5C]">{wt}</span>
                                            <div className="flex items-center gap-1 shrink-0">
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setEditingWorkTypeOld(wt);
                                                  setEditingWorkTypeValue(wt);
                                                }}
                                                className="p-1.5 rounded-lg text-[#5B6B8C] hover:text-[#0B5FD9] hover:bg-[#EBF2FE] cursor-pointer"
                                              >
                                                <Edit3 className="w-3.5 h-3.5" />
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => handleRemoveWorkType(wt)}
                                                className="p-1.5 rounded-lg text-[#5B6B8C] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                              >
                                                <Trash2 className="w-3.5 h-3.5" />
                                              </button>
                                            </div>
                                          </>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </section>
                </div>
              );
            })()}

            {/* ===================== TAB: PARTNER PANEL BUILDER ===================== */}
            {activeTab === 'partner-control' && (() => {
              const sec =
                partnerPanelConfig.find((s) => s.key === selectedPartnerSecKey) || partnerPanelConfig[0];
              const activeFeatCount = sec.features.filter((f) => f.enabled).length;

              return (
                <div className="space-y-6">
                  {/* Header + Partner Section Picker */}
                  <div className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-black text-[#0A1F5C] tracking-tight">
                          Partner Panel Builder
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5B6B8C] mt-1">
                          Control every tab, working feature, notice banner, and dropdown inside the SERVA Partner Panel.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetPartnerPanel}
                        className="px-3.5 py-2.5 rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] hover:bg-[#EBF2FE] text-[#0A1F5C] text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-[#5B6B8C]" />
                        <span>Reset Partner Panel</span>
                      </button>
                    </div>

                    {partnerControlFeedback && (
                      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>{partnerControlFeedback}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setPartnerControlFeedback(null)}
                          className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EAF2FF]">
                      {partnerPanelConfig.map((s) => (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => setSelectedPartnerSecKey(s.key)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                            sec.key === s.key
                              ? 'bg-[#0B5FD9] text-white shadow-sm'
                              : 'bg-[#F8FAFD] text-[#0A1F5C] border border-[#DCE7F9] hover:bg-[#EBF2FE]'
                          }`}
                        >
                          <span>{s.icon}</span>
                          <span>{s.tabLabel}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Single Focused Partner Section Card */}
                  <section className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EAF2FF]">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl p-2 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9]">
                          {sec.icon}
                        </span>
                        <div>
                          <h3 className="text-lg font-black text-[#0A1F5C]">{sec.tabLabel}</h3>
                          <p className="text-xs text-[#5B6B8C] mt-0.5">
                            {activeFeatCount} of {sec.features.length} features enabled
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleTogglePartnerSecEnabled(sec.key)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border ${
                            sec.enabled
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-gray-100 text-gray-600 border-gray-200'
                          }`}
                        >
                          <Power className="w-3.5 h-3.5" />
                          <span>{sec.enabled ? 'Visible in Partner Panel' : 'Hidden from Partner Panel'}</span>
                        </button>
                        <Link
                          to="/partner"
                          className="px-3.5 py-2 rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] hover:bg-[#EBF2FE] text-[#0B5FD9] text-xs font-bold flex items-center gap-1"
                        >
                          <span>Open Partner Panel</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* 3 Simple Sub-Tabs */}
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'text' as const, label: '1. Tab Text & Notice' },
                          { id: 'features' as const, label: `2. Features (${activeFeatCount}/${sec.features.length})` },
                          { id: 'fields' as const, label: '3. Partner Dropdowns & Fields' },
                        ] as const
                      ).map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setPartnerBuilderSubTab(st.id)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                            partnerBuilderSubTab === st.id
                              ? 'bg-[#0A1F5C] text-white'
                              : 'bg-[#F8FAFD] text-[#5B6B8C] border border-[#DCE7F9] hover:text-[#0A1F5C]'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>

                    {partnerBuilderSubTab === 'text' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div>
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Partner Tab Name
                          </label>
                          <input
                            type="text"
                            value={sec.tabLabel}
                            onChange={(e) => handleUpdatePartnerSecField(sec.key, 'tabLabel', e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Section Heading
                          </label>
                          <input
                            type="text"
                            value={sec.sectionTitle}
                            onChange={(e) => handleUpdatePartnerSecField(sec.key, 'sectionTitle', e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Section Subtitle
                          </label>
                          <input
                            type="text"
                            value={sec.sectionSubtitle}
                            onChange={(e) => handleUpdatePartnerSecField(sec.key, 'sectionSubtitle', e.target.value)}
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                            Partner Notice Banner (optional â€” shown at top of Partner Panel when on this tab)
                          </label>
                          <input
                            type="text"
                            value={sec.noticeText}
                            onChange={(e) => handleUpdatePartnerSecField(sec.key, 'noticeText', e.target.value)}
                            placeholder="e.g. Weekend bonus â‚¹200 extra on 3+ completed bookings!"
                            className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                          />
                        </div>
                      </div>
                    )}

                    {partnerBuilderSubTab === 'features' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {sec.features.map((feat) => (
                          <div
                            key={feat.key}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                              feat.enabled
                                ? 'bg-[#F8FAFD] border-[#DCE7F9]'
                                : 'bg-gray-50 border-gray-200 opacity-75'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#0A1F5C]">{feat.label}</p>
                              <p className="text-[11px] text-[#5B6B8C] mt-0.5">{feat.description}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleTogglePartnerFeature(sec.key, feat.key)}
                              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                                feat.enabled
                                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                              }`}
                            >
                              {feat.enabled ? 'ON' : 'OFF'}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {partnerBuilderSubTab === 'fields' && (
                      <div className="pt-2">
                        {renderDropdownFieldManager('partner-panel', 'Partner Panel')}
                      </div>
                    )}
                  </section>
                </div>
              );
            })()}

            {/* ===================== TAB: MANAGE BANNERS ===================== */}
            {activeTab === 'banners' && (
              <div className="space-y-6">
                {/* Header & Stats Banner */}
                <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE7F9] shadow-sm space-y-5">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF2FE] text-[#0B5FD9] text-xs font-bold mb-2">
                        <ImageIcon className="w-4 h-4" />
                        <span>Homepage & App Banner Marketing</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-[#0A1F5C] tracking-tight">
                        Promotional Banners Manager
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5B6B8C] mt-1 max-w-2xl">
                        Add, toggle, or remove hero carousel slides and promotional campaign banners visible on the customer homepage and landing pages.
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setBannerModalOpen(true)}
                        className="px-4 py-2.5 rounded-xl bg-[#0B5FD9] text-white hover:bg-[#094FB6] text-xs font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add New Banner</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleResetBanners}
                        className="px-3.5 py-2.5 rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] hover:bg-[#EBF2FE] text-[#0A1F5C] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                        title="Restore default platform banners"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-[#5B6B8C]" />
                        <span className="hidden sm:inline">Reset Defaults</span>
                      </button>
                    </div>
                  </div>

                  {/* Feedback Toast Notification */}
                  {bannerFeedback && (
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{bannerFeedback}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBannerFeedback(null)}
                        className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Stats Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                    <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF]">
                      <span className="text-[10px] uppercase font-bold text-[#8FA0C0] block">Total Banners</span>
                      <span className="text-2xl font-black text-[#0A1F5C] mt-1 block">{bannersList.length}</span>
                      <span className="text-[11px] text-[#5B6B8C]">Platform marketing banners</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF]">
                      <span className="text-[10px] uppercase font-bold text-[#8FA0C0] block">Active On Site</span>
                      <span className="text-2xl font-black text-emerald-600 mt-1 block">
                        {bannersList.filter((b) => b.active).length}
                      </span>
                      <span className="text-[11px] text-[#5B6B8C]">Currently rotating on homepage</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF]">
                      <span className="text-[10px] uppercase font-bold text-[#8FA0C0] block">Hero Carousel</span>
                      <span className="text-2xl font-black text-[#0B5FD9] mt-1 block">
                        {bannersList.filter((b) => b.placement === 'HERO_CAROUSEL').length}
                      </span>
                      <span className="text-[11px] text-[#5B6B8C]">Main top hero slides</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex flex-col justify-center">
                      <span className="text-[10px] uppercase font-bold text-[#0B5FD9] flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#0B5FD9] animate-pulse"></span>
                        Live Customer Sync
                      </span>
                      <p className="text-[11px] text-[#0A1F5C] font-semibold mt-1">
                        Changes here are immediately updated on customer homepage without redeploy.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Banners Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {bannersList.map((banner) => (
                    <div
                      key={banner.id}
                      className={`bg-white rounded-3xl border overflow-hidden shadow-sm flex flex-col justify-between transition-all ${banner.active ? 'border-[#DCE7F9]' : 'border-gray-200 opacity-60 bg-gray-50/50'
                        }`}
                    >
                      <div>
                        {/* Banner Image Preview */}
                        <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
                          <img
                            src={banner.image}
                            alt={banner.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                          {/* Status Pill on Image */}
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span
                              className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${banner.active ? 'bg-emerald-500 text-white shadow-xs' : 'bg-gray-700 text-gray-200'
                                }`}
                            >
                              {banner.active ? 'â— LIVE ACTIVE' : 'PAUSED'}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/20">
                              {banner.placement}
                            </span>
                          </div>

                          {/* CTA Badge on Image */}
                          <div className="absolute bottom-3 right-3">
                            <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-[#0A1F5C]">
                              CTA: {banner.cta} &rarr;
                            </span>
                          </div>
                        </div>

                        {/* Banner Meta Info */}
                        <div className="p-5 space-y-2">
                          <h3 className="font-bold text-sm text-[#0A1F5C] line-clamp-1">{banner.title}</h3>
                          <p className="text-xs text-[#5B6B8C] line-clamp-2">{banner.subtitle}</p>
                          <div className="pt-2 flex items-center gap-1.5 text-[11px] text-[#0B5FD9] font-semibold">
                            <span>Target route:</span>
                            <span className="font-mono bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                              {banner.to}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Actions Footer */}
                      <div className="p-4 bg-[#F8FAFD] border-t border-[#EAF2FF] flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleToggleBanner(banner.id)}
                          className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${banner.active
                            ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                            }`}
                        >
                          {banner.active ? 'Pause Banner' : 'Activate Banner'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteBanner(banner.id, banner.title)}
                          className="p-2 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Delete Banner"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===================== TAB: STAFF & ROLES (RBAC) ===================== */}
            {activeTab === 'roles' && (
              <div className="space-y-6">
                {/* â”€â”€ SUB-VIEW 1: ADD STAFF MEMBER (Exact match with user screenshots) â”€â”€ */}
                {staffViewMode === 'add' ? (
                  <div className="space-y-6">
                    {/* Top Breadcrumb Bar (as in screenshot 1) */}
                    <div className="bg-white rounded-2xl px-5 py-3 border border-[#DCE7F9] shadow-sm flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#5B6B8C]">
                        <span className="text-[#0B5FD9]">Admin</span>
                        <span>&gt;</span>
                        <span>Settings</span>
                        <span>&gt;</span>
                        <span className="text-[#0B5FD9]">Staff &amp; Roles</span>
                        <span>&gt;</span>
                        <span className="text-[#0A1F5C] font-bold">new</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="relative hidden sm:block">
                          <Search className="w-3.5 h-3.5 text-[#5B6B8C] absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            readOnly
                            placeholder="Search anything..."
                            className="pl-8 pr-3 py-1.5 rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] text-xs w-48"
                          />
                        </div>
                        <div className="relative w-8 h-8 rounded-full bg-[#F1F6FF] text-[#0B5FD9] flex items-center justify-center">
                          <Bell className="w-4 h-4" />
                          <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                            3
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Header: Back Arrow + Title */}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStaffViewMode('list')}
                        className="w-9 h-9 rounded-xl bg-white border border-[#DCE7F9] hover:bg-[#F1F6FF] text-[#0A1F5C] flex items-center justify-center shadow-2xs transition-all cursor-pointer"
                        title="Back to Staff List"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-black text-[#0A1F5C] tracking-tight">
                          Add Staff Member
                        </h2>
                        <p className="text-xs text-[#5B6B8C] mt-0.5">
                          Invite a new team member to the admin panel
                        </p>
                      </div>
                    </div>

                    {/* Main Two-Column Layout */}
                    <form onSubmit={handleCreateStaffSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      {/* Left Column (8 cols): Profile Information + Module Permissions */}
                      <div className="lg:col-span-8 space-y-6">
                        {/* 1. Profile Information Card */}
                        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE7F9] shadow-sm space-y-5">
                          <div className="flex items-center gap-2.5 border-b border-[#EAF2FF] pb-3">
                            <User className="w-5 h-5 text-[#0B5FD9]" />
                            <div>
                              <h3 className="font-extrabold text-base text-[#0A1F5C]">Profile Information</h3>
                              <p className="text-xs text-[#5B6B8C]">Personal details and contact info</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                                First Name *
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="Rajesh"
                                value={newStaffFirstName}
                                onChange={(e) => setNewStaffFirstName(e.target.value)}
                                className="w-full p-3 rounded-xl border border-[#DCE7F9] text-xs sm:text-sm bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9] transition-all"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                                Last Name *
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="Kumar"
                                value={newStaffLastName}
                                onChange={(e) => setNewStaffLastName(e.target.value)}
                                className="w-full p-3 rounded-xl border border-[#DCE7F9] text-xs sm:text-sm bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9] transition-all"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                                Email *
                              </label>
                              <div className="relative">
                                <Mail className="w-4 h-4 text-[#5B6B8C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                  type="email"
                                  required
                                  placeholder="rajesh@topdrives.in"
                                  value={newStaffEmail}
                                  onChange={(e) => setNewStaffEmail(e.target.value)}
                                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-[#DCE7F9] text-xs sm:text-sm bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9] transition-all"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                                Phone
                              </label>
                              <div className="relative">
                                <Phone className="w-4 h-4 text-[#5B6B8C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                  type="tel"
                                  placeholder="9985955533"
                                  value={newStaffPhone}
                                  onChange={(e) => setNewStaffPhone(e.target.value)}
                                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-[#DCE7F9] text-xs sm:text-sm bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9] transition-all"
                                />
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                              Initial Password
                            </label>
                            <input
                              type="password"
                              value={newStaffPassword}
                              onChange={(e) => setNewStaffPassword(e.target.value)}
                              className="w-full p-3 rounded-xl border border-[#DCE7F9] text-xs sm:text-sm bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9] font-mono tracking-widest transition-all"
                            />
                            <p className="text-[11px] text-[#5B6B8C] mt-1.5">
                              The user will be asked to change this on first login.
                            </p>
                          </div>
                        </div>

                        {/* 2. Module Permissions Card (Exact match with screenshot 2) */}
                        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE7F9] shadow-sm space-y-5">
                          <div className="flex items-center gap-2.5 border-b border-[#EAF2FF] pb-3">
                            <Key className="w-5 h-5 text-[#0B5FD9]" />
                            <div>
                              <h3 className="font-extrabold text-base text-[#0A1F5C]">Module Permissions</h3>
                              <p className="text-xs text-[#5B6B8C]">Select which admin modules this member can access</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pb-1">
                            <span className="text-xs font-bold text-[#0A1F5C]">
                              {newStaffPermissions.length} of {ADMIN_MODULES.length} modules selected
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                if (newStaffPermissions.length === ADMIN_MODULES.length) {
                                  setNewStaffPermissions([]);
                                } else {
                                  setNewStaffPermissions(ADMIN_MODULES.map((m) => m.id));
                                }
                              }}
                              className="text-xs font-bold text-[#0B5FD9] hover:underline cursor-pointer"
                            >
                              {newStaffPermissions.length === ADMIN_MODULES.length ? 'Deselect All' : 'Select All'}
                            </button>
                          </div>

                          {/* 15 Modules 2-Column Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {ADMIN_MODULES.map((module) => {
                              const isChecked = newStaffPermissions.includes(module.id);
                              return (
                                <div
                                  key={module.id}
                                  onClick={() => {
                                    setNewStaffPermissions((prev) =>
                                      isChecked ? prev.filter((id) => id !== module.id) : [...prev, module.id]
                                    );
                                  }}
                                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${isChecked
                                    ? 'border-[#0B5FD9] bg-[#F1F6FF] shadow-2xs'
                                    : 'border-[#EAF2FF] bg-[#F8FAFD] hover:bg-white hover:border-[#BED5FA]'
                                    }`}
                                >
                                  <div
                                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${isChecked
                                      ? 'bg-[#0B5FD9] text-white border-[#0B5FD9]'
                                      : 'border-gray-300 bg-white text-transparent'
                                      }`}
                                  >
                                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <h4 className="font-bold text-xs sm:text-sm text-[#0A1F5C] leading-snug">
                                      {module.name}
                                    </h4>
                                    <p className="text-[11px] text-[#5B6B8C] mt-0.5 line-clamp-1 leading-snug">
                                      {module.description}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Right Column (4 cols): Role + Summary + Submit */}
                      <div className="lg:col-span-4 space-y-6">
                        {/* Role Card */}
                        <div className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-4">
                          <div className="flex items-center gap-2 border-b border-[#EAF2FF] pb-3">
                            <Shield className="w-5 h-5 text-[#0B5FD9]" />
                            <h3 className="font-extrabold text-base text-[#0A1F5C]">Role</h3>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                              Division *
                            </label>
                            <select
                              value={newStaffDivision}
                              onChange={(e) => setNewStaffDivision(e.target.value)}
                              className="w-full p-3 rounded-xl border border-[#DCE7F9] text-xs sm:text-sm bg-white font-medium focus:outline-none focus:border-[#0B5FD9]"
                            >
                              {STAFF_DIVISIONS.map((d) => (
                                <option key={d} value={d}>
                                  {d}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                              Role *
                            </label>
                            <select
                              value={newStaffRole}
                              onChange={(e) => setNewStaffRole(e.target.value)}
                              className="w-full p-3 rounded-xl border border-[#DCE7F9] text-xs sm:text-sm bg-white font-medium focus:outline-none focus:border-[#0B5FD9]"
                            >
                              {STAFF_ROLES.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Summary Card */}
                        <div className="bg-white rounded-3xl p-6 border border-[#DCE7F9] shadow-sm space-y-3.5">
                          <h3 className="font-extrabold text-base text-[#0A1F5C] border-b border-[#EAF2FF] pb-3">
                            Summary
                          </h3>

                          <div className="space-y-2 text-xs">
                            <div className="flex justify-between py-1 border-b border-[#F8FAFD]">
                              <span className="text-[#5B6B8C]">Name:</span>
                              <strong className="text-[#0A1F5C]">
                                {newStaffFirstName || newStaffLastName ? `${newStaffFirstName} ${newStaffLastName}` : 'â€”'}
                              </strong>
                            </div>

                            <div className="flex justify-between py-1 border-b border-[#F8FAFD]">
                              <span className="text-[#5B6B8C]">Email:</span>
                              <strong className="text-[#0A1F5C] truncate max-w-[170px]">
                                {newStaffEmail || 'â€”'}
                              </strong>
                            </div>

                            <div className="flex justify-between py-1 border-b border-[#F8FAFD]">
                              <span className="text-[#5B6B8C]">Role:</span>
                              <strong className="text-[#0B5FD9]">{newStaffRole || 'â€”'}</strong>
                            </div>

                            <div className="flex justify-between py-1 border-b border-[#F8FAFD]">
                              <span className="text-[#5B6B8C]">Division:</span>
                              <strong className="text-[#0A1F5C]">{newStaffDivision || 'â€”'}</strong>
                            </div>

                            <div className="flex justify-between py-1 pt-2">
                              <span className="text-[#5B6B8C]">Modules:</span>
                              <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                {newStaffPermissions.length} / {ADMIN_MODULES.length}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Submit Action Buttons */}
                        <div className="space-y-2.5">
                          <button
                            type="submit"
                            className="w-full py-3.5 rounded-2xl bg-[#0B5FD9] hover:bg-[#094FB6] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Save Staff Member</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setStaffViewMode('list')}
                            className="w-full py-3 rounded-2xl border border-[#DCE7F9] bg-white hover:bg-gray-50 text-[#5B6B8C] text-xs font-semibold transition-all cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                ) : (
                  /* â”€â”€ SUB-VIEW 2: STAFF DIRECTORY & RBAC ROSTER â”€â”€ */
                  <div className="space-y-6">
                    {/* Header Banner */}
                    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE7F9] shadow-sm space-y-5">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF2FE] text-[#0B5FD9] text-xs font-bold mb-2">
                            <ShieldCheck className="w-4 h-4" />
                            <span>Role-Based Access Control (RBAC)</span>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-black text-[#0A1F5C] tracking-tight">
                            Staff &amp; Role Management
                          </h2>
                          <p className="text-xs sm:text-sm text-[#5B6B8C] mt-1 max-w-2xl">
                            Oversee team members, assign modular access across all {ADMIN_MODULES.length} platform administrative sections, and manage division responsibilities.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setStaffViewMode('add')}
                          className="px-4 py-2.5 rounded-xl bg-[#0B5FD9] text-white hover:bg-[#094FB6] text-xs font-bold flex items-center gap-2 shadow-sm transition-all cursor-pointer shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Staff Member</span>
                        </button>
                      </div>

                      {/* Toast Notification */}
                      {staffFeedback && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-fadeIn">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>{staffFeedback}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setStaffFeedback(null)}
                            className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {/* Stats Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                        <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF]">
                          <span className="text-[10px] uppercase font-bold text-[#8FA0C0] block">Staff Members</span>
                          <span className="text-2xl font-black text-[#0A1F5C] mt-1 block">{staffList.length}</span>
                          <span className="text-[11px] text-[#5B6B8C]">Registered admin users</span>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF]">
                          <span className="text-[10px] uppercase font-bold text-[#8FA0C0] block">Active Access</span>
                          <span className="text-2xl font-black text-emerald-600 mt-1 block">
                            {staffList.filter((s) => s.status === 'ACTIVE').length}
                          </span>
                          <span className="text-[11px] text-[#5B6B8C]">Currently enabled accounts</span>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF]">
                          <span className="text-[10px] uppercase font-bold text-[#8FA0C0] block">Divisions</span>
                          <span className="text-2xl font-black text-purple-600 mt-1 block">
                            {STAFF_DIVISIONS.length}
                          </span>
                          <span className="text-[11px] text-[#5B6B8C]">Operational departments</span>
                        </div>

                        <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex flex-col justify-center">
                          <span className="text-[10px] uppercase font-bold text-[#0B5FD9] flex items-center gap-1">
                            <Key className="w-3.5 h-3.5" />
                            {ADMIN_MODULES.length} Platform Modules
                          </span>
                          <p className="text-[11px] text-[#0A1F5C] font-semibold mt-1">
                            Granular permissions tailored directly to your SERVA platform features.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Filter and Search Bar */}
                    <div className="bg-white rounded-2xl p-4 border border-[#DCE7F9] shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <div className="relative flex-1">
                        <Search className="w-3.5 h-3.5 text-[#5B6B8C] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Search staff by name, email or role..."
                          value={staffSearchQuery}
                          onChange={(e) => setStaffSearchQuery(e.target.value)}
                          className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:bg-white focus:outline-none focus:border-[#0B5FD9]"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#5B6B8C] shrink-0">Division:</span>
                        <select
                          value={staffDivisionFilter}
                          onChange={(e) => setStaffDivisionFilter(e.target.value)}
                          className="px-3 py-2 rounded-xl border border-[#DCE7F9] text-xs bg-white font-medium focus:outline-none focus:border-[#0B5FD9]"
                        >
                          <option value="ALL">All Divisions ({staffList.length})</option>
                          {STAFF_DIVISIONS.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Staff Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {staffList
                        .filter((s) => {
                          const matchesQuery =
                            s.firstName.toLowerCase().includes(staffSearchQuery.toLowerCase()) ||
                            s.lastName.toLowerCase().includes(staffSearchQuery.toLowerCase()) ||
                            s.email.toLowerCase().includes(staffSearchQuery.toLowerCase()) ||
                            s.role.toLowerCase().includes(staffSearchQuery.toLowerCase());
                          const matchesDiv =
                            staffDivisionFilter === 'ALL' || s.division === staffDivisionFilter;
                          return matchesQuery && matchesDiv;
                        })
                        .map((member) => (
                          <div
                            key={member.id}
                            className={`bg-white rounded-3xl p-5 border shadow-sm transition-all flex flex-col justify-between ${member.status === 'ACTIVE' ? 'border-[#DCE7F9]' : 'border-gray-200 opacity-60 bg-gray-50/50'
                              }`}
                          >
                            <div className="space-y-3.5">
                              {/* Member Header */}
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0B5FD9] to-[#0A1F5C] text-white flex items-center justify-center font-bold text-sm shadow-xs">
                                    {member.firstName.charAt(0)}
                                    {member.lastName.charAt(0)}
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <h3 className="font-extrabold text-sm sm:text-base text-[#0A1F5C]">
                                        {member.firstName} {member.lastName}
                                      </h3>
                                      <span
                                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${member.status === 'ACTIVE'
                                          ? 'bg-emerald-100 text-emerald-800'
                                          : 'bg-rose-100 text-rose-800'
                                          }`}
                                      >
                                        {member.status}
                                      </span>
                                    </div>
                                    <p className="text-xs font-semibold text-[#0B5FD9] mt-0.5">{member.role}</p>
                                  </div>
                                </div>

                                <span className="text-[10px] font-semibold text-[#5B6B8C] shrink-0">
                                  {member.lastLogin || 'Recent'}
                                </span>
                              </div>

                              {/* Details Info */}
                              <div className="grid grid-cols-2 gap-2 text-xs bg-[#F8FAFD] p-3 rounded-2xl border border-[#EAF2FF]">
                                <div>
                                  <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Division</span>
                                  <span className="font-semibold text-[#0A1F5C] truncate block">{member.division}</span>
                                </div>

                                <div>
                                  <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Contact Phone</span>
                                  <span className="font-semibold text-[#0A1F5C]">{member.phone}</span>
                                </div>

                                <div className="col-span-2 pt-2 border-t border-[#EAF2FF]">
                                  <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Email Address</span>
                                  <span className="font-medium text-[#0A1F5C]">{member.email}</span>
                                </div>
                              </div>

                              {/* Permissions Count Badge */}
                              <div className="flex items-center justify-between text-xs pt-1">
                                <span className="text-[#5B6B8C] flex items-center gap-1.5">
                                  <Key className="w-3.5 h-3.5 text-[#0B5FD9]" />
                                  <span>Assigned Modules:</span>
                                </span>
                                <span className="font-bold text-[#0B5FD9] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                                  {member.permissions.length} of 15 Enabled
                                </span>
                              </div>
                            </div>

                            {/* Actions Footer */}
                            <div className="pt-4 mt-3 border-t border-[#EAF2FF] flex items-center justify-between">
                              <button
                                type="button"
                                onClick={() => handleToggleStaff(member.id)}
                                className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${member.status === 'ACTIVE'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                  }`}
                              >
                                {member.status === 'ACTIVE' ? 'Suspend Access' : 'Activate Access'}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteStaff(member.id, `${member.firstName} ${member.lastName}`)}
                                className="p-2 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                title="Delete staff member"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ===================== TAB 3: COMMISSION SETUP ===================== */}
            {activeTab === 'commission' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm">
                  <h2 className="text-lg font-bold text-[#0A1F5C]">Commission Setup (Global & Category-wise)</h2>
                  <p className="text-xs text-[#5B6B8C] mt-0.5">
                    Define the percentage of gross booking value retained by SERVA. Partners receive earnings minus this commission.
                  </p>

                  {commissionSavedNotice && (
                    <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Commission rules updated successfully and applied to all upcoming bookings!</span>
                    </div>
                  )}

                  {/* Global Commission Setting */}
                  <div className="mt-6 p-5 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] max-w-xl">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-bold text-[#0A1F5C]">Default Global Commission</label>
                      <span className="text-base font-extrabold text-[#0B5FD9]">{globalCommissionPercent}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="30"
                      step="0.5"
                      value={globalCommissionPercent}
                      onChange={(e) => setGlobalCommissionPercent(parseFloat(e.target.value))}
                      className="w-full accent-[#0B5FD9] cursor-pointer"
                    />
                    <p className="text-[11px] text-[#5B6B8C] mt-2">
                      Applied as default to all service bookings unless overridden by category or partner specific agreements.
                    </p>
                  </div>

                  {/* Category-Wise Overrides */}
                  <div className="mt-8">
                    <h3 className="text-sm font-bold text-[#0A1F5C] uppercase tracking-wider mb-4">
                      Category-Wise Commission Rates
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {Object.entries(categoryCommissions).map(([category, rate]) => (
                        <div key={category} className="p-4 rounded-xl border border-[#DCE7F9] bg-white shadow-sm">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-[#0A1F5C]">{category}</span>
                            <span className="text-xs font-extrabold text-[#0B5FD9] bg-[#EBF2FE] px-2 py-0.5 rounded-full">
                              {rate}%
                            </span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="25"
                            step="1"
                            value={rate}
                            onChange={(e) =>
                              setCategoryCommissions({ ...categoryCommissions, [category]: parseInt(e.target.value, 10) })
                            }
                            className="w-full accent-[#0B5FD9] cursor-pointer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EAF2FF] flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setCommissionSavedNotice(true);
                        setTimeout(() => setCommissionSavedNotice(false), 4000);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#0B5FD9] text-white text-xs sm:text-sm font-semibold hover:bg-[#094FB6] shadow-sm flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>Save & Apply Commission Rules</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ===================== TAB 4: COUPONS & PROMOTIONS ===================== */}
            {activeTab === 'coupons' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#0A1F5C]">Coupons & Promotional Deals</h2>
                    <p className="text-xs text-[#5B6B8C]">
                      Create, activate, expire and manage percentage or flat discount vouchers.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCreateCoupon(true)}
                    className="px-4 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6] flex items-center gap-2 shadow-sm"
                  >
                    <Tag className="w-4 h-4" />
                    <span>+ Create New Coupon</span>
                  </button>
                </div>

                {/* Coupons Table */}
                <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                          <th className="py-3 px-4">Coupon Code</th>
                          <th className="py-3 px-4">Discount</th>
                          <th className="py-3 px-4">Min Order</th>
                          <th className="py-3 px-4">Redemptions / Limit</th>
                          <th className="py-3 px-4">Validity</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAF2FF]">
                        {coupons.map((cpn) => (
                          <tr key={cpn.id} className="hover:bg-[#F9FBFF]">
                            <td className="py-3.5 px-4">
                              <span className="font-extrabold text-[#0B5FD9] bg-[#EBF2FE] px-2.5 py-1 rounded-md border border-[#DCE7F9]">
                                {cpn.code}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[#0A1F5C]">
                              {cpn.discountType === 'FLAT' ? `â‚¹${cpn.discountValue} Flat` : `${cpn.discountValue}% Off`}
                            </td>
                            <td className="py-3.5 px-4 text-[#5B6B8C]">â‚¹{cpn.minOrderValue}</td>
                            <td className="py-3.5 px-4">
                              <span className="font-semibold text-[#0A1F5C]">{cpn.usageCount}</span>
                              <span className="text-[#5B6B8C]"> / {cpn.usageLimit}</span>
                            </td>
                            <td className="py-3.5 px-4 text-[#5B6B8C]">{cpn.validUntil}</td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cpn.status === 'ACTIVE'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-gray-100 text-gray-700'
                                  }`}
                              >
                                {cpn.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => handleToggleCoupon(cpn.id)}
                                className="px-2.5 py-1 rounded-lg border border-[#DCE7F9] text-xs font-semibold hover:bg-[#F1F6FF]"
                              >
                                {cpn.status === 'ACTIVE' ? 'Expire' : 'Activate'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ===================== TAB 5: USERS DIRECTORY ===================== */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#0A1F5C]">User Directory & Control</h2>
                    <p className="text-xs text-[#5B6B8C]">
                      View all registered customer accounts, booking history, lifetime spend, and block/unblock.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-[#5B6B8C] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search user by name or mobile..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-[#DCE7F9] bg-[#F8FAFD] focus:outline-none focus:border-[#0B5FD9]"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                          <th className="py-3 px-4">User</th>
                          <th className="py-3 px-4">Contact</th>
                          <th className="py-3 px-4">City</th>
                          <th className="py-3 px-4">Bookings</th>
                          <th className="py-3 px-4">Total Spend</th>
                          <th className="py-3 px-4">Joined Date</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAF2FF]">
                        {usersList
                          .filter(
                            (u) =>
                              u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              u.mobile.includes(searchQuery)
                          )
                          .map((u) => (
                            <tr key={u.id} className="hover:bg-[#F9FBFF]">
                              <td className="py-3.5 px-4 font-bold text-[#0A1F5C]">{u.name}</td>
                              <td className="py-3.5 px-4 text-[#5B6B8C]">
                                <div>{u.mobile}</div>
                                <div className="text-[11px] text-gray-500">{u.email}</div>
                              </td>
                              <td className="py-3.5 px-4 text-[#5B6B8C]">{u.city}</td>
                              <td className="py-3.5 px-4 font-semibold text-[#0A1F5C]">{u.totalBookings}</td>
                              <td className="py-3.5 px-4 font-bold text-emerald-700">{formatInr(u.totalSpendPaise)}</td>
                              <td className="py-3.5 px-4 text-[#5B6B8C]">{u.joinedDate}</td>
                              <td className="py-3.5 px-4">
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${u.status === 'ACTIVE'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-red-100 text-red-800'
                                    }`}
                                >
                                  {u.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleToggleUserBlock(u.id)}
                                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${u.status === 'ACTIVE'
                                    ? 'border border-red-200 text-red-600 hover:bg-red-50'
                                    : 'border border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                                    }`}
                                >
                                  {u.status === 'ACTIVE' ? 'Block' : 'Unblock'}
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ===================== TAB 6: PARTNERS DIRECTORY ===================== */}
            {activeTab === 'partners' && (
              <div className="space-y-6">
                {/* Header & Sub-tab Switcher */}
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#0A1F5C]">Partner Directory & Performance</h2>
                    <p className="text-xs text-[#5B6B8C]">
                      Manage service partners, commission payouts, and verified interior designer portfolios and consultation inquiries.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to="/partner/panel"
                      className="px-3.5 py-1.5 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6] flex items-center gap-1.5"
                    >
                      <Building2 className="w-4 h-4" />
                      <span>Open Partner Portal</span>
                    </Link>
                  </div>
                </div>

                {/* Wage Profile Update Success Toast */}
                {wageSuccessMsg && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between shadow-xs animate-fade-in">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{wageSuccessMsg}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWageSuccessMsg(null)}
                      className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Sub-Navigation: All Partners vs Wages vs Interior Design Hub */}
                <div className="flex items-center gap-2 border-b border-[#EAF2FF] pb-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setPartnerSubTab('all')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${partnerSubTab === 'all'
                      ? 'bg-[#0B5FD9] text-white shadow-xs'
                      : 'bg-white border border-[#DCE7F9] text-[#5B6B8C] hover:text-[#0A1F5C]'
                      }`}
                  >
                    All Service Partners ({partnersList.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => setPartnerSubTab('wages')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${partnerSubTab === 'wages'
                      ? 'bg-[#16A34A] text-white shadow-xs'
                      : 'bg-white border border-[#DCE7F9] text-[#5B6B8C] hover:text-[#0A1F5C]'
                      }`}
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Worker & Machinery Wage Profiles ({partnersList.filter((p) => p.wageBasis).length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPartnerSubTab('interior_design')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${partnerSubTab === 'interior_design'
                      ? 'bg-[#0A1F5C] text-white shadow-xs'
                      : 'bg-white border border-[#DCE7F9] text-[#5B6B8C] hover:text-[#0A1F5C]'
                      }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Interior Design & Portfolios Hub (6 Designers)</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 text-[10px] font-extrabold">
                      {designerInquiries.length} Leads
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPartnerSubTab('event_planners')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${partnerSubTab === 'event_planners'
                      ? 'bg-purple-800 text-white shadow-xs'
                      : 'bg-white border border-[#DCE7F9] text-[#5B6B8C] hover:text-[#0A1F5C]'
                      }`}
                  >
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    <span>Event Planners &amp; Portfolios Hub (6 Planners)</span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-500 text-white text-[10px] font-extrabold">
                      {eventInquiries.length} Quotes
                    </span>
                  </button>
                </div>

                {/* SUB-VIEW 1: Standard Partner Directory */}
                {partnerSubTab === 'all' && (
                  <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                            <th className="py-3 px-4">Partner / Business</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Wage Structure</th>
                            <th className="py-3 px-4">Completed Jobs</th>
                            <th className="py-3 px-4">Gross Sales</th>
                            <th className="py-3 px-4">Commission Paid</th>
                            <th className="py-3 px-4">Rating</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EAF2FF]">
                          {partnersList.map((p) => (
                            <tr key={p.id} className="hover:bg-[#F9FBFF]">
                              <td className="py-3.5 px-4">
                                <div className="font-bold text-[#0A1F5C]">{p.businessName}</div>
                                <div className="text-[11px] text-[#5B6B8C]">
                                  {p.ownerName} &bull; {p.mobile}
                                </div>
                                {p.category?.toLowerCase().includes('agri') && (
                                  <div className="mt-1">
                                    {p.agriWorkforceType === 'TEAM' || (p.teamSize && p.teamSize > 1) ? (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                        <Users className="w-3 h-3 text-emerald-600" />
                                        <span>ðŸŒ¾ Farm Team ({p.teamSize || 8} Workers)</span>
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-700 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200">
                                        <User className="w-3 h-3 text-slate-500" />
                                        <span>ðŸŒ¾ Solo Individual</span>
                                      </span>
                                    )}
                                  </div>
                                )}
                              </td>
                              <td className="py-3.5 px-4 font-semibold text-[#0B5FD9]">{p.category}</td>
                              <td className="py-3.5 px-4">
                                {p.wageBasis === 'DAILY' ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                    â‚¹{(p.dailyWagePaise ? p.dailyWagePaise / 100 : 600)} / day (Daily)
                                  </span>
                                ) : p.wageBasis === 'HOURLY' ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                                    â‚¹{(p.hourlyWagePaise ? p.hourlyWagePaise / 100 : 900)} / hr (Hourly)
                                  </span>
                                ) : (
                                  <span className="text-[11px] text-[#5B6B8C]">Per Service</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 font-semibold text-[#0A1F5C]">{p.completedJobs}</td>
                              <td className="py-3.5 px-4 font-bold text-gray-900">{formatInr(p.totalSalesPaise)}</td>
                              <td className="py-3.5 px-4 font-bold text-[#0B5FD9]">{formatInr(p.commissionPaidPaise)}</td>
                              <td className="py-3.5 px-4">
                                <span className="inline-flex items-center gap-1 font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                                  <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                                  <span>{p.rating}</span>
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <span
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.status === 'ACTIVE'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-red-100 text-red-800'
                                    }`}
                                >
                                  {p.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenWageModal(p)}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 flex items-center gap-1 cursor-pointer"
                                    title="Edit Wage Profile Independently"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                    <span>Wages</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleTogglePartnerBlock(p.id)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${p.status === 'ACTIVE'
                                      ? 'border border-red-200 text-red-600 hover:bg-red-50'
                                      : 'border border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                                      }`}
                                  >
                                    {p.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* SUB-VIEW 2: Worker & Machinery Wage Profiles */}
                {partnerSubTab === 'wages' && (
                  <div className="space-y-6">
                    {/* Top Wage KPI Scorecards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white rounded-2xl border border-emerald-200 p-4 shadow-sm bg-gradient-to-br from-emerald-50/40 to-white">
                        <span className="text-[10px] font-bold uppercase text-emerald-800">Agricultural Labour Wage</span>
                        <p className="text-2xl font-extrabold text-emerald-700 mt-1 font-mono-num">
                          â‚¹600 <span className="text-xs font-medium text-slate-500">/ worker / day</span>
                        </p>
                        <span className="text-[11px] font-semibold text-emerald-600 mt-1 block">
                          Daily Basis Standard Shift (8 hrs)
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-blue-200 p-4 shadow-sm bg-gradient-to-br from-blue-50/40 to-white">
                        <span className="text-[10px] font-bold uppercase text-[#0B5FD9]">Tractor Machinery Wage</span>
                        <p className="text-2xl font-extrabold text-[#0B5FD9] mt-1 font-mono-num">
                          â‚¹900 <span className="text-xs font-medium text-slate-500">/ hour</span>
                        </p>
                        <span className="text-[11px] font-semibold text-[#5B6B8C] mt-1 block">
                          Hourly Basis + â‚¹300/hr Operator
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-amber-200 p-4 shadow-sm bg-gradient-to-br from-amber-50/40 to-white">
                        <span className="text-[10px] font-bold uppercase text-amber-800">Combine Harvester & Drone</span>
                        <p className="text-2xl font-extrabold text-amber-700 mt-1 font-mono-num">
                          â‚¹1,800 <span className="text-xs font-medium text-slate-500">/ hour</span>
                        </p>
                        <span className="text-[11px] font-semibold text-[#5B6B8C] mt-1 block">
                          Hourly Basis + â‚¹400/hr Operator
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#DCE7F9] p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">Configured Wage Profiles</span>
                        <p className="text-2xl font-extrabold text-[#0A1F5C] mt-1 font-mono-num">
                          {partnersList.length} Profiles
                        </p>
                        <span className="text-[11px] font-bold text-emerald-600 mt-1 block">
                          Real-Time Sync with Customer Booking
                        </span>
                      </div>
                    </div>

                    {/* Table of Partners with Wage Edit Actions */}
                    <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                      <div className="p-5 border-b border-[#EAF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-[#0A1F5C]">Independent Worker & Machinery Wage Settings</h3>
                          <p className="text-xs text-[#5B6B8C]">
                            Configure Daily Basis wages for workers/labourers and Hourly Basis rates for heavy machinery and operators independently.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full w-fit">
                          Live Sync Active
                        </span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                              <th className="py-3 px-4">Worker / Partner</th>
                              <th className="py-3 px-4">Trade & Specialization</th>
                              <th className="py-3 px-4">Wage Model</th>
                              <th className="py-3 px-4">Daily Basis Wage</th>
                              <th className="py-3 px-4">Machinery Hourly Rate</th>
                              <th className="py-3 px-4">Operator Hourly Wage</th>
                              <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAF2FF]">
                            {partnersList.map((p) => (
                              <tr key={p.id} className="hover:bg-[#F9FBFF]">
                                <td className="py-3.5 px-4">
                                  <div className="font-bold text-[#0A1F5C]">{p.ownerName}</div>
                                  <div className="text-[11px] text-[#5B6B8C]">
                                    {p.businessName} &bull; {p.mobile}
                                  </div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="font-semibold text-[#0B5FD9] block">{p.category}</span>
                                  <span className="text-[11px] text-slate-500">{p.skillTrade || 'General Field Services'}</span>
                                </td>
                                <td className="py-3.5 px-4">
                                  {p.wageBasis === 'DAILY' ? (
                                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                                      Daily Basis (Shift)
                                    </span>
                                  ) : p.wageBasis === 'HOURLY' ? (
                                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200">
                                      Hourly Basis (Metered)
                                    </span>
                                  ) : (
                                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-purple-100 text-purple-800 border border-purple-200">
                                      Per Service
                                    </span>
                                  )}
                                </td>
                                <td className="py-3.5 px-4 font-mono font-bold">
                                  {p.dailyWagePaise ? (
                                    <span className="text-emerald-700">
                                      â‚¹{(p.dailyWagePaise / 100).toLocaleString('en-IN')}{' '}
                                      <span className="text-[10px] font-normal text-slate-500">/ day</span>
                                    </span>
                                  ) : (
                                    <span className="text-slate-400 font-normal">--</span>
                                  )}
                                </td>
                                <td className="py-3.5 px-4 font-mono font-bold">
                                  {p.hourlyWagePaise ? (
                                    <span className="text-[#0B5FD9]">
                                      â‚¹{(p.hourlyWagePaise / 100).toLocaleString('en-IN')}{' '}
                                      <span className="text-[10px] font-normal text-slate-500">/ hr</span>
                                    </span>
                                  ) : (
                                    <span className="text-slate-400 font-normal">--</span>
                                  )}
                                </td>
                                <td className="py-3.5 px-4 font-mono font-bold">
                                  {p.operatorHourlyWagePaise ? (
                                    <span className="text-amber-700">
                                      â‚¹{(p.operatorHourlyWagePaise / 100).toLocaleString('en-IN')}{' '}
                                      <span className="text-[10px] font-normal text-slate-500">/ hr</span>
                                    </span>
                                  ) : (
                                    <span className="text-slate-400 font-normal">--</span>
                                  )}
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenWageModal(p)}
                                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5 ml-auto cursor-pointer"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                    <span>Edit Wages</span>
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUB-VIEW 3: Interior Design & Portfolio Hub */}
                {partnerSubTab === 'interior_design' && (
                  <div className="space-y-6">
                    {/* Top KPI Scorecards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white rounded-2xl border border-[#DCE7F9] p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">Verified Designers</span>
                        <p className="text-2xl font-extrabold text-[#0A1F5C] mt-1 font-mono-num">6</p>
                        <span className="text-[11px] font-semibold text-emerald-600 mt-1 block">
                          Hyderabad Top Hubs
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#DCE7F9] p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">Total Handover Works</span>
                        <p className="text-2xl font-extrabold text-blue-600 mt-1 font-mono-num">586</p>
                        <span className="text-[11px] font-semibold text-[#5B6B8C] mt-1 block">
                          Avg. 98.4% On-Time Delivery
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#DCE7F9] p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">Avg. Turnaround</span>
                        <p className="text-2xl font-extrabold text-[#0A1F5C] mt-1 font-mono-num">35 Days</p>
                        <span className="text-[11px] font-semibold text-[#5B6B8C] mt-1 block">
                          3 BHK Full Modular Finish
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#DCE7F9] p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">Customer Inquiries</span>
                        <p className="text-2xl font-extrabold text-[#0B5FD9] mt-1 font-mono-num">
                          {designerInquiries.length}
                        </p>
                        <span className="text-[11px] font-bold text-rose-600 mt-1 block">
                          {designerInquiries.filter(i => i.status === 'NEW').length} Pending Dispatch
                        </span>
                      </div>
                    </div>

                    {/* Section 1: Verified Designers Directory & Portfolios Table */}
                    <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                      <div className="p-5 border-b border-[#EAF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-[#0A1F5C]">Verified Interior Designers & Past Performance</h3>
                          <p className="text-xs text-[#5B6B8C]">
                            Real-time ratings, project completion numbers, pricing, and photo/video portfolios.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#0B5FD9] bg-[#EAF2FF] px-3 py-1 rounded-full">
                          6 Active Designers
                        </span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                              <th className="py-3 px-4">Designer & Studio</th>
                              <th className="py-3 px-4">Operating Area</th>
                              <th className="py-3 px-4">Experience & Rating</th>
                              <th className="py-3 px-4">Completed Projects</th>
                              <th className="py-3 px-4">On-Time %</th>
                              <th className="py-3 px-4">Avg. Turnaround</th>
                              <th className="py-3 px-4">Rates</th>
                              <th className="py-3 px-4">Portfolio Media</th>
                              <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAF2FF]">
                            {INTERIOR_DESIGNERS_DATA.map((d: InteriorDesigner) => (
                              <tr key={d.id} className="hover:bg-[#F9FBFF]">
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-3">
                                    <img
                                      src={d.avatar || d.avatarUrl}
                                      alt={d.name}
                                      className="w-9 h-9 rounded-full object-cover border border-[#DCE7F9]"
                                    />
                                    <div>
                                      <div className="font-bold text-[#0A1F5C]">{d.name}</div>
                                      <div className="text-[11px] text-[#5B6B8C]">{d.businessName || d.firmName}</div>
                                      <span className="text-[10px] text-slate-400 font-mono">{d.partnerId}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-semibold text-[#0A1F5C]">{d.locality || d.area}</div>
                                  <div className="text-[11px] text-[#5B6B8C]">{d.distanceKm} km from center</div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-1 font-bold text-amber-600">
                                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                                    <span>{d.rating}</span>
                                    <span className="text-[11px] text-[#5B6B8C]">({d.reviewCount})</span>
                                  </div>
                                  <span className="text-[11px] text-[#5B6B8C]">{d.experienceYears} Years Exp.</span>
                                </td>
                                <td className="py-3.5 px-4 font-extrabold text-[#0A1F5C] font-mono-num">
                                  {d.completedProjects}
                                </td>
                                <td className="py-3.5 px-4 font-bold text-emerald-600 font-mono-num">
                                  {d.onTimeRate || `${d.onTimeDeliveryRate}%`}
                                </td>
                                <td className="py-3.5 px-4 text-[#5B6B8C] font-medium">
                                  {d.avgTurnaroundDays || d.turnaroundDays} Days
                                </td>
                                <td className="py-3.5 px-4 font-bold text-[#0B5FD9]">
                                  {d.pricePerSqFt}
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0B5FD9] font-bold text-[11px]">
                                    {d.portfolio.length} Projects ({d.portfolio.filter((p: DesignerPortfolioMedia) => p.mediaType === 'VIDEO' || p.type === 'video').length} Videos)
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedDesignerForPortfolioModal(d)}
                                    className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#0B5FD9] font-bold text-xs transition-all cursor-pointer"
                                  >
                                    Inspect Portfolio
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Section 2: Customer Interior Consultation Inquiries & Dispatch Ledger */}
                    <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                      <div className="p-5 border-b border-[#EAF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-[#0A1F5C]">Customer Consultation Inquiries & Dispatch</h3>
                          <p className="text-xs text-[#5B6B8C]">
                            Inquiries captured from the &quot;Contact Designer&quot; customer view, with real-time designer re-assignment.
                          </p>
                        </div>

                        {/* Status Filter */}
                        <div className="flex items-center gap-1.5 overflow-x-auto">
                          {['ALL', 'NEW', 'CONTACTED', 'SITE_VISIT_BOOKED', 'CONVERTED'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setAdminInquiryStatusFilter(st)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${adminInquiryStatusFilter === st
                                ? 'bg-[#0B5FD9] text-white shadow-xs'
                                : 'bg-[#F1F6FF] text-[#5B6B8C] hover:text-[#0A1F5C]'
                                }`}
                            >
                              {st === 'ALL' ? 'All Leads' : st.replace(/_/g, ' ')}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                              <th className="py-3 px-4">Lead ID & Customer</th>
                              <th className="py-3 px-4">Mobile & Area</th>
                              <th className="py-3 px-4">Interior Scope</th>
                              <th className="py-3 px-4">Target Date</th>
                              <th className="py-3 px-4">Budget Range</th>
                              <th className="py-3 px-4">Assigned Designer</th>
                              <th className="py-3 px-4">Status</th>
                              <th className="py-3 px-4 text-right">Contact / Dispatch</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAF2FF]">
                            {designerInquiries
                              .filter((inq: DesignerInquiry) => adminInquiryStatusFilter === 'ALL' || inq.status === adminInquiryStatusFilter)
                              .map((inq: DesignerInquiry) => (
                                <tr key={inq.id} className="hover:bg-[#F9FBFF]">
                                  <td className="py-3.5 px-4">
                                    <div className="font-bold text-[#0A1F5C]">{inq.customerName}</div>
                                    <div className="text-[10px] text-slate-400 font-mono">{inq.id} &bull; {inq.createdAt || inq.submittedAt || 'Recently'}</div>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <div className="font-semibold text-[#0A1F5C]">{inq.customerMobile}</div>
                                    <div className="text-[11px] text-[#5B6B8C]">{inq.customerAddress || inq.customerArea || 'Hyderabad'}</div>
                                  </td>
                                  <td className="py-3.5 px-4 font-bold text-[#0B5FD9]">
                                    {inq.scope || inq.roomType}
                                  </td>
                                  <td className="py-3.5 px-4 text-[#5B6B8C]">
                                    {inq.preferredDate || inq.scheduledDate}
                                  </td>
                                  <td className="py-3.5 px-4 font-mono-num font-bold text-[#0A1F5C]">
                                    {inq.estimatedBudget || inq.budgetRange}
                                  </td>
                                  <td className="py-3.5 px-4">
                                    {/* Real-time Designer Reassignment */}
                                    <select
                                      value={inq.designerId}
                                      onChange={(e) => {
                                        const newDesigner = INTERIOR_DESIGNERS_DATA.find((d: InteriorDesigner) => d.id === e.target.value);
                                        if (newDesigner) {
                                          handleAdminUpdateInquiry(inq.id, {
                                            designerId: newDesigner.id,
                                            designerName: newDesigner.name,
                                          });
                                        }
                                      }}
                                      className="p-1.5 rounded-lg border border-[#DCE7F9] bg-white text-xs font-semibold text-[#0A1F5C]"
                                    >
                                      {INTERIOR_DESIGNERS_DATA.map((d: InteriorDesigner) => (
                                        <option key={d.id} value={d.id}>
                                          {d.name} ({d.businessName || d.firmName})
                                        </option>
                                      ))}
                                    </select>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <select
                                      value={inq.status}
                                      onChange={(e) =>
                                        handleAdminUpdateInquiry(inq.id, {
                                          status: e.target.value as DesignerInquiry['status'],
                                        })
                                      }
                                      className="p-1.5 rounded-lg border border-[#DCE7F9] bg-white text-xs font-bold"
                                    >
                                      <option value="NEW">NEW</option>
                                      <option value="CONTACTED">CONTACTED</option>
                                      <option value="SITE_VISIT_BOOKED">SITE VISIT</option>
                                      <option value="CONVERTED">CONVERTED</option>
                                    </select>
                                  </td>
                                  <td className="py-3.5 px-4 text-right">
                                    <div className="flex items-center justify-end gap-1.5">
                                      <a
                                        href={`tel:${inq.customerMobile}`}
                                        className="p-1.5 rounded-lg border border-blue-200 text-[#0B5FD9] hover:bg-blue-50"
                                        title="Call Customer"
                                      >
                                        <Phone className="w-3.5 h-3.5" />
                                      </a>
                                      <a
                                        href={`https://wa.me/91${inq.customerMobile.replace(/\D/g, '')}?text=${encodeURIComponent(
                                          `Hello ${inq.customerName}, this is SERVA Admin dispatch regarding your interior design consultation with ${inq.designerName}.`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
                                        title="WhatsApp Customer"
                                      >
                                        <Send className="w-3.5 h-3.5" />
                                      </a>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUB-VIEW 4: Event Planners & Portfolios Hub */}
                {partnerSubTab === 'event_planners' && (
                  <div className="space-y-6">
                    {/* Top KPI Scorecards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="bg-white rounded-2xl border border-purple-200 p-4 shadow-sm bg-gradient-to-br from-purple-50/40 to-white">
                        <span className="text-[10px] font-bold uppercase text-purple-800">Verified Event Planners</span>
                        <p className="text-2xl font-extrabold text-purple-900 mt-1 font-mono-num">{EVENT_PLANNERS_DATA.length}</p>
                        <span className="text-[11px] font-semibold text-purple-700 mt-1 block">
                          Hyderabad Top Hubs &bull; Verified
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#DCE7F9] p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">Completed Celebrations</span>
                        <p className="text-2xl font-extrabold text-[#0B5FD9] mt-1 font-mono-num">2,185+</p>
                        <span className="text-[11px] font-semibold text-[#5B6B8C] mt-1 block">
                          Weddings, Sangeet, Galas &amp; Birthdays
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-[#DCE7F9] p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">On-Time Execution Rate</span>
                        <p className="text-2xl font-extrabold text-emerald-600 mt-1 font-mono-num">99.2%</p>
                        <span className="text-[11px] font-semibold text-[#5B6B8C] mt-1 block">
                          Zero Setup Delays Recorded
                        </span>
                      </div>

                      <div className="bg-white rounded-2xl border border-purple-200 p-4 shadow-sm">
                        <span className="text-[10px] font-bold uppercase text-[#5B6B8C]">Customer Quote Inquiries</span>
                        <p className="text-2xl font-extrabold text-purple-700 mt-1 font-mono-num">
                          {eventInquiries.length}
                        </p>
                        <span className="text-[11px] font-bold text-rose-600 mt-1 block">
                          {eventInquiries.filter((i) => i.status === 'NEW').length} Pending Dispatch
                        </span>
                      </div>
                    </div>

                    {/* Section 1: Verified Planners Directory Table */}
                    <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                      <div className="p-5 border-b border-[#EAF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-[#0A1F5C]">
                            Verified Event Planners &amp; Pre-Decided Packages
                          </h3>
                          <p className="text-xs text-[#5B6B8C]">
                            Real-time ratings, project completion numbers, pre-decided pricing, and photo/video portfolios.
                          </p>
                        </div>
                        <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                          6 Active Planners
                        </span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                              <th className="py-3 px-4">Planner &amp; Firm</th>
                              <th className="py-3 px-4">Operating Area</th>
                              <th className="py-3 px-4">Rating &amp; Experience</th>
                              <th className="py-3 px-4">Completed Events</th>
                              <th className="py-3 px-4">Wedding Starting Package</th>
                              <th className="py-3 px-4">Birthday Starting Package</th>
                              <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAF2FF]">
                            {EVENT_PLANNERS_DATA.map((planner: EventPlanner) => (
                              <tr key={planner.id} className="hover:bg-[#F9FBFF]">
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-2.5">
                                    <img
                                      src={planner.avatar}
                                      alt={planner.name}
                                      className="w-8 h-8 rounded-full object-cover border border-[#0B5FD9]"
                                    />
                                    <div>
                                      <div className="font-bold text-[#0A1F5C]">{planner.name}</div>
                                      <div className="text-[11px] text-[#5B6B8C]">{planner.businessName}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="font-semibold text-[#0B5FD9] block">{planner.locality}</span>
                                  <span className="text-[11px] text-slate-500">{planner.distanceKm} km away</span>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-1 font-bold text-amber-600">
                                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                                    <span>{planner.rating}</span>
                                    <span className="text-[11px] text-[#5B6B8C] font-normal">({planner.reviewCount})</span>
                                  </div>
                                  <div className="text-[11px] text-[#5B6B8C]">{planner.experienceYears} Years Exp.</div>
                                </td>
                                <td className="py-3.5 px-4 font-bold text-[#0A1F5C]">
                                  {planner.completedEvents} Events
                                </td>
                                <td className="py-3.5 px-4 font-mono font-bold text-[#0B5FD9]">
                                  {planner.packages['Marriage / Wedding']?.priceDisplay || 'â‚¹1,60,000'}
                                </td>
                                <td className="py-3.5 px-4 font-mono font-bold text-emerald-700">
                                  {planner.packages['Birthday Parties']?.priceDisplay || 'â‚¹25,000'}
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedPlannerForPortfolioModal(planner)}
                                    className="px-3 py-1.5 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs shadow-2xs transition-all flex items-center gap-1.5 ml-auto cursor-pointer"
                                  >
                                    <Eye className="w-3.5 h-3.5 text-purple-600" />
                                    <span>Portfolio &amp; Packages</span>
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Section 2: Customer Event Quote Inquiries */}
                    <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                      <div className="p-5 border-b border-[#EAF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-[#0A1F5C]">Customer Event Quotation Inquiries</h3>
                          <p className="text-xs text-[#5B6B8C]">
                            Track customer requests, pre-decided package rates, event dates, and planner response statuses.
                          </p>
                        </div>

                        {/* Status Filter */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {['ALL', 'NEW', 'CONTACTED', 'QUOTED', 'CONFIRMED'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => setAdminEventInquiryFilter(st)}
                              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${adminEventInquiryFilter === st
                                ? 'bg-purple-700 text-white shadow-2xs'
                                : 'bg-[#F8FAFD] text-[#5B6B8C] border border-[#DCE7F9]'
                                }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                              <th className="py-3 px-4">Inquiry ID</th>
                              <th className="py-3 px-4">Customer Details</th>
                              <th className="py-3 px-4">Event Type &amp; Date</th>
                              <th className="py-3 px-4">Guests</th>
                              <th className="py-3 px-4">Pre-Decided Starting Price</th>
                              <th className="py-3 px-4">Assigned Planner</th>
                              <th className="py-3 px-4">Status</th>
                              <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EAF2FF]">
                            {eventInquiries
                              .filter((inq) =>
                                adminEventInquiryFilter === 'ALL' ? true : inq.status === adminEventInquiryFilter
                              )
                              .map((inq) => (
                                <tr key={inq.id} className="hover:bg-[#F9FBFF]">
                                  <td className="py-3.5 px-4 font-mono font-bold text-[#0B5FD9]">#{inq.id}</td>
                                  <td className="py-3.5 px-4">
                                    <div className="font-bold text-[#0A1F5C]">{inq.customerName}</div>
                                    <div className="text-[11px] text-[#5B6B8C]">{inq.customerMobile}</div>
                                    <div className="text-[10px] text-slate-400">{inq.venueLocation}</div>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <span className="font-semibold text-purple-700 block">{inq.eventType}</span>
                                    <span className="text-[11px] text-[#5B6B8C] flex items-center gap-1">
                                      <Calendar className="w-3 h-3 text-[#0B5FD9]" />
                                      <span>{inq.eventDate}</span>
                                    </span>
                                  </td>
                                  <td className="py-3.5 px-4 font-bold text-[#0A1F5C]">{inq.guestCount} Guests</td>
                                  <td className="py-3.5 px-4 font-mono font-bold text-[#0B5FD9]">
                                    {inq.preDecidedPriceDisplay}
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <span className="font-semibold text-[#0A1F5C] block">{inq.plannerName}</span>
                                    <span className="text-[11px] text-[#5B6B8C]">{inq.plannerBusiness}</span>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <select
                                      value={inq.status}
                                      onChange={(e) =>
                                        handleAdminUpdateEventInquiry(inq.id, {
                                          status: e.target.value as EventInquiry['status'],
                                        })
                                      }
                                      className="p-1.5 rounded-lg border border-[#DCE7F9] bg-white text-xs font-bold"
                                    >
                                      <option value="NEW">NEW</option>
                                      <option value="CONTACTED">CONTACTED</option>
                                      <option value="QUOTED">QUOTED</option>
                                      <option value="CONFIRMED">CONFIRMED</option>
                                      <option value="REJECTED">REJECTED</option>
                                    </select>
                                  </td>
                                  <td className="py-3.5 px-4 text-right">
                                    <div className="flex items-center justify-end gap-1.5">
                                      <a
                                        href={`tel:${inq.customerMobile}`}
                                        className="p-1.5 rounded-lg border border-blue-200 text-[#0B5FD9] hover:bg-blue-50 cursor-pointer"
                                        title="Call Customer"
                                      >
                                        <Phone className="w-3.5 h-3.5" />
                                      </a>
                                      <a
                                        href={`https://wa.me/91${inq.customerMobile.replace(/\D/g, '')}?text=${encodeURIComponent(
                                          `Hello ${inq.customerName}, this is SERVA Admin dispatch regarding your ${inq.eventType} quotation with ${inq.plannerName}.`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                                        title="WhatsApp Customer"
                                      >
                                        <Send className="w-3.5 h-3.5" />
                                      </a>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Modal: Admin Inspect Designer Portfolio Media */}
            {selectedDesignerForPortfolioModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-white rounded-3xl border border-[#DCE7F9] max-w-4xl w-full p-6 sm:p-7 shadow-2xl space-y-5 animate-scale-up max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedDesignerForPortfolioModal.avatar || selectedDesignerForPortfolioModal.avatarUrl}
                        alt={selectedDesignerForPortfolioModal.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#0B5FD9]"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-[#0A1F5C]">
                            {selectedDesignerForPortfolioModal.name}
                          </h3>
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                            {selectedDesignerForPortfolioModal.rating}
                          </span>
                        </div>
                        <p className="text-xs text-[#5B6B8C]">
                          {selectedDesignerForPortfolioModal.businessName || selectedDesignerForPortfolioModal.firmName} &bull; {selectedDesignerForPortfolioModal.locality || selectedDesignerForPortfolioModal.area} ({selectedDesignerForPortfolioModal.distanceKm} km away)
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedDesignerForPortfolioModal(null)}
                      className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Designer Performance Breakdown */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF] text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">Completed Works</span>
                      <span className="font-extrabold text-[#0A1F5C] text-sm">{selectedDesignerForPortfolioModal.completedProjects} Projects</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">On-Time Handover</span>
                      <span className="font-extrabold text-emerald-600 text-sm">{selectedDesignerForPortfolioModal.onTimeRate || `${selectedDesignerForPortfolioModal.onTimeDeliveryRate}%`}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">Avg. Turnaround</span>
                      <span className="font-extrabold text-[#0A1F5C] text-sm">{selectedDesignerForPortfolioModal.avgTurnaroundDays || selectedDesignerForPortfolioModal.turnaroundDays} Days</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">Starting Rate</span>
                      <span className="font-extrabold text-[#0B5FD9] text-sm">{selectedDesignerForPortfolioModal.pricePerSqFt}</span>
                    </div>
                  </div>

                  {/* Portfolio Projects Reel (Photos & Walkthrough Videos) */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#0A1F5C] flex items-center gap-1.5">
                      <ImageIcon className="w-4 h-4 text-[#0B5FD9]" />
                      <span>Verified Media Reel ({selectedDesignerForPortfolioModal.portfolio.length} Projects)</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedDesignerForPortfolioModal.portfolio.map((media: DesignerPortfolioMedia) => (
                        <div
                          key={media.id}
                          className="rounded-2xl border border-[#EAF2FF] overflow-hidden bg-white shadow-xs space-y-2.5 p-3"
                        >
                          <div className="relative aspect-video rounded-xl bg-slate-900 overflow-hidden">
                            {(media.type === 'video' || media.mediaType === 'VIDEO') ? (
                              <video
                                src={media.mediaUrl}
                                poster={media.thumbnailUrl}
                                controls
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <img
                                src={media.mediaUrl}
                                alt={media.title}
                                className="w-full h-full object-cover"
                              />
                            )}

                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-bold flex items-center gap-1">
                              {(media.type === 'video' || media.mediaType === 'VIDEO') ? (
                                <>
                                  <Play className="w-3 h-3 fill-white" />
                                  <span>Walkthrough ({media.videoDuration || media.duration || '2:15'})</span>
                                </>
                              ) : (
                                <>
                                  <ImageIcon className="w-3 h-3" />
                                  <span>Photo</span>
                                </>
                              )}
                            </span>
                          </div>

                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="text-[10px] font-bold text-[#0B5FD9] bg-[#EAF2FF] px-2 py-0.5 rounded-md">
                                {media.roomType}
                              </span>
                              <span className="text-[10px] font-semibold text-[#5B6B8C] bg-slate-100 px-2 py-0.5 rounded-md">
                                {media.style}
                              </span>
                              {(media.budgetEst || media.budget) && (
                                <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                                  {media.budgetEst || media.budget}
                                </span>
                              )}
                            </div>
                            <h5 className="text-xs font-bold text-[#0A1F5C] mt-1">{media.title}</h5>
                            {media.description && (
                              <p className="text-[11px] text-[#5B6B8C] mt-0.5">{media.description}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedDesignerForPortfolioModal(null)}
                      className="px-5 py-2 rounded-xl bg-[#0A1F5C] text-white text-xs font-bold cursor-pointer hover:bg-slate-800"
                    >
                      Close Inspector
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Modal: Admin Inspect Event Planner Portfolio & Pre-Decided Packages */}
            {selectedPlannerForPortfolioModal && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-white rounded-3xl border border-[#DCE7F9] max-w-4xl w-full p-6 sm:p-7 shadow-2xl space-y-5 animate-scale-up max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedPlannerForPortfolioModal.avatar}
                        alt={selectedPlannerForPortfolioModal.name}
                        className="w-12 h-12 rounded-2xl object-cover border-2 border-purple-600"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-[#0A1F5C]">
                            {selectedPlannerForPortfolioModal.name}
                          </h3>
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                            {selectedPlannerForPortfolioModal.rating} ({selectedPlannerForPortfolioModal.reviewCount})
                          </span>
                        </div>
                        <p className="text-xs text-[#5B6B8C]">
                          {selectedPlannerForPortfolioModal.businessName} &bull; {selectedPlannerForPortfolioModal.locality} ({selectedPlannerForPortfolioModal.distanceKm} km away)
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPlannerForPortfolioModal(null)}
                      className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Performance Breakdown */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-[#F8FAFD] border border-[#EAF2FF] text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">Completed Events</span>
                      <span className="font-extrabold text-[#0A1F5C] text-sm">{selectedPlannerForPortfolioModal.completedEvents}+ Celebrations</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">On-Time Execution</span>
                      <span className="font-extrabold text-emerald-600 text-sm">{selectedPlannerForPortfolioModal.onTimeRate}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">Experience</span>
                      <span className="font-extrabold text-[#0A1F5C] text-sm">{selectedPlannerForPortfolioModal.experienceYears} Years in Hyderabad</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#5B6B8C] block">Direct Contact</span>
                      <span className="font-extrabold text-purple-700 text-sm">+91 {selectedPlannerForPortfolioModal.phone}</span>
                    </div>
                  </div>

                  {/* Pre-Decided Event Packages */}
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-bold text-[#0A1F5C] flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-purple-600" />
                      <span>Pre-Decided Event Packages &amp; Pricing (Provided by Planner)</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-56 overflow-y-auto p-1">
                      {Object.values(selectedPlannerForPortfolioModal.packages).map((pkg) => (
                        <div
                          key={pkg.eventType}
                          className="p-3 rounded-2xl bg-gradient-to-br from-purple-50/50 via-white to-white border border-purple-100 shadow-2xs space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded-full">
                                {pkg.eventType}
                              </span>
                              <h5 className="text-xs font-bold text-[#0A1F5C] mt-1">{pkg.packageName}</h5>
                            </div>
                            <span className="text-sm font-black text-purple-700 font-mono-num shrink-0">
                              {pkg.priceDisplay}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {pkg.highlights.slice(0, 2).map((h, i) => (
                              <span key={i} className="text-[10px] text-slate-600 bg-slate-100 px-1.5 py-0.2 rounded">
                                âœ“ {h}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Portfolio Media (Photos & Videos) */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#0A1F5C] flex items-center gap-1.5">
                      <ImageIcon className="w-4 h-4 text-[#0B5FD9]" />
                      <span>Verified Media Reel ({selectedPlannerForPortfolioModal.portfolio.length} Projects)</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedPlannerForPortfolioModal.portfolio.map((media: EventPortfolioMedia) => (
                        <div
                          key={media.id}
                          className="rounded-2xl border border-[#EAF2FF] overflow-hidden bg-white shadow-xs space-y-2.5 p-3"
                        >
                          <div className="relative aspect-video rounded-xl bg-slate-900 overflow-hidden">
                            {media.mediaType === 'VIDEO' ? (
                              <video
                                src={media.mediaUrl}
                                poster={media.thumbnailUrl}
                                controls
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <img
                                src={media.mediaUrl}
                                alt={media.title}
                                className="w-full h-full object-cover"
                              />
                            )}

                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-bold flex items-center gap-1">
                              {media.mediaType === 'VIDEO' ? (
                                <>
                                  <Play className="w-3 h-3 fill-white" />
                                  <span>Walkthrough ({media.videoDuration || '2:15'})</span>
                                </>
                              ) : (
                                <>
                                  <ImageIcon className="w-3 h-3" />
                                  <span>Photo</span>
                                </>
                              )}
                            </span>
                          </div>

                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.2 rounded">
                                {media.eventType}
                              </span>
                              {media.venueName && (
                                <span className="text-[10px] text-[#5B6B8C] truncate max-w-[200px]">
                                  {media.venueName}
                                </span>
                              )}
                            </div>
                            <h5 className="text-xs font-bold text-[#0A1F5C] mt-1">{media.title}</h5>
                            {media.description && (
                              <p className="text-[11px] text-[#5B6B8C] mt-0.5">{media.description}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedPlannerForPortfolioModal(null)}
                      className="px-5 py-2 rounded-xl bg-[#0A1F5C] text-white text-xs font-bold cursor-pointer hover:bg-slate-800"
                    >
                      Close Inspector
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Modal: Edit Partner Wage Profile Independently */}
            {selectedPartnerForWageEdit && (
              <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-white rounded-3xl border border-[#DCE7F9] max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5 animate-scale-up max-h-[90vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-[#0A1F5C] flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-emerald-600" />
                        <span>Configure Worker & Machinery Wages</span>
                      </h3>
                      <p className="text-xs text-[#5B6B8C] mt-0.5">
                        {selectedPartnerForWageEdit.ownerName} &bull; {selectedPartnerForWageEdit.businessName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPartnerForWageEdit(null)}
                      className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveWageProfile} className="space-y-4">
                    {/* Wage Model Selector */}
                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">
                        Wage Billing Model
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setEditWageBasis('DAILY')}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${editWageBasis === 'DAILY'
                            ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                          Daily Basis
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditWageBasis('HOURLY')}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${editWageBasis === 'HOURLY'
                            ? 'bg-blue-600 text-white border-blue-700 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                          Hourly Basis
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditWageBasis('PER_SERVICE')}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${editWageBasis === 'PER_SERVICE'
                            ? 'bg-purple-600 text-white border-purple-700 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                          Per Service
                        </button>
                      </div>
                    </div>

                    {/* Daily Basis Input */}
                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                        Worker Daily Wage (â‚¹ / Day per 8-Hour Shift)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">â‚¹</span>
                        <input
                          type="number"
                          min="200"
                          max="10000"
                          step="50"
                          value={editDailyWage}
                          onChange={(e) => setEditDailyWage(Number(e.target.value))}
                          className="w-full pl-8 pr-4 py-2 border border-[#DCE7F9] rounded-xl text-xs font-bold text-[#0A1F5C] focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Applies to farm labour, field workers, sowing, harvesting and weeding crews.
                      </p>
                    </div>

                    {/* Hourly Basis Machinery Input */}
                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                        Machinery Hourly Rental Rate (â‚¹ / Hour)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">â‚¹</span>
                        <input
                          type="number"
                          min="300"
                          max="25000"
                          step="50"
                          value={editHourlyWage}
                          onChange={(e) => setEditHourlyWage(Number(e.target.value))}
                          className="w-full pl-8 pr-4 py-2 border border-[#DCE7F9] rounded-xl text-xs font-bold text-[#0A1F5C] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Standard hourly rate for tractors (â‚¹900/hr), harvesters (â‚¹1,800/hr) & spray drones (â‚¹800/hr).
                      </p>
                    </div>

                    {/* Operator Hourly Wage Input */}
                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                        Certified Operator Hourly Wage (â‚¹ / Hour)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 font-bold text-sm">â‚¹</span>
                        <input
                          type="number"
                          min="100"
                          max="5000"
                          step="25"
                          value={editOperatorWage}
                          onChange={(e) => setEditOperatorWage(Number(e.target.value))}
                          className="w-full pl-8 pr-4 py-2 border border-[#DCE7F9] rounded-xl text-xs font-bold text-[#0A1F5C] focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Hourly compensation credited to the equipment operator/driver.
                      </p>
                    </div>

                    {/* Agriculture Workforce & Team Size Settings */}
                    {selectedPartnerForWageEdit.category?.toLowerCase().includes('agri') && (
                      <div className="p-3.5 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-2.5">
                        <label className="block text-xs font-bold text-[#0A1F5C] flex items-center gap-1.5">
                          <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Agriculture Workforce Mode & Team Size</span>
                        </label>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditAgriWorkforceType('INDIVIDUAL');
                              setEditTeamSize(1);
                            }}
                            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              editAgriWorkforceType === 'INDIVIDUAL'
                                ? 'bg-[#0B5FD9] text-white border-[#0B5FD9] shadow-xs'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            ðŸ‘¤ Individual Person
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditAgriWorkforceType('TEAM');
                              if (editTeamSize <= 1) setEditTeamSize(8);
                            }}
                            className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              editAgriWorkforceType === 'TEAM'
                                ? 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            ðŸ‘¥ Farm Team / Crew
                          </button>
                        </div>

                        {editAgriWorkforceType === 'TEAM' && (
                          <div className="pt-2 border-t border-[#EAF2FF] flex items-center justify-between">
                            <div>
                              <span className="block text-xs font-bold text-[#0A1F5C]">Configured Team Size:</span>
                              <span className="text-[10px] text-[#5B6B8C]">Field workers available for booking dispatch</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min={2}
                                max={150}
                                value={editTeamSize}
                                onChange={(e) => setEditTeamSize(Math.max(2, parseInt(e.target.value) || 2))}
                                className="w-20 p-1.5 border border-[#DCE7F9] rounded-xl text-xs font-bold text-center bg-white"
                              />
                              <span className="text-xs font-semibold text-[#5B6B8C]">Workers</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Notice Info Box */}
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Instant Real-Time Synchronization</span>
                      </div>
                      <p className="text-[11px] text-emerald-700 leading-relaxed">
                        Saving these changes will immediately update the customer agriculture estimate calculator, farm bookings, and reflect under the partner&apos;s verified wage structure.
                      </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center justify-end gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedPartnerForWageEdit(null)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Check className="w-4 h-4" />
                        <span>Save & Apply Wage Changes</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* ===================== TAB 7: WITHDRAWAL REQUESTS & PAYOUTS ===================== */}
            {activeTab === 'withdrawals' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#0A1F5C]">Partner Withdrawal Requests & Payouts</h2>
                    <p className="text-xs text-[#5B6B8C]">
                      Approve withdrawals, record bank UTR / UPI transaction IDs, and maintain disbursement ledger.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      exportCsv(
                        'serva-partner-withdrawals.csv',
                        'ID,Partner,Amount,Destination,RequestedAt,Status,TransactionRef\n' +
                        withdrawals
                          .map(
                            (w) =>
                              `${w.id},"${w.partnerName}",${w.amountPaise / 100},"${w.destination}","${w.requestedAt}",${w.status},"${w.transactionRef || ''}"`
                          )
                          .join('\n')
                      )
                    }
                    className="px-3.5 py-1.5 rounded-xl border border-[#DCE7F9] text-xs font-semibold text-[#0A1F5C] hover:bg-[#F1F6FF] flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0B5FD9]" />
                    <span>Export Payouts CSV</span>
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-[#DCE7F9] shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#F8FAFD] border-b border-[#EAF2FF] text-[#5B6B8C] font-bold uppercase text-[10px]">
                          <th className="py-3 px-4">Request ID</th>
                          <th className="py-3 px-4">Partner</th>
                          <th className="py-3 px-4">Amount</th>
                          <th className="py-3 px-4">Payout Mode & Destination</th>
                          <th className="py-3 px-4">Requested At</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAF2FF]">
                        {withdrawals.map((wth) => (
                          <tr key={wth.id} className="hover:bg-[#F9FBFF]">
                            <td className="py-3.5 px-4 font-bold text-[#0B5FD9]">{wth.id}</td>
                            <td className="py-3.5 px-4">
                              <div className="font-bold text-[#0A1F5C]">{wth.partnerName}</div>
                              <div className="text-[11px] text-[#5B6B8C]">{wth.partnerMobile}</div>
                            </td>
                            <td className="py-3.5 px-4 font-extrabold text-base text-emerald-700">
                              {formatInr(wth.amountPaise)}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-semibold text-[#0A1F5C]">{wth.destination}</span>
                              <span className="block text-[10px] text-[#5B6B8C] uppercase font-bold">{wth.payoutMode}</span>
                            </td>
                            <td className="py-3.5 px-4 text-[#5B6B8C]">{wth.requestedAt}</td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${wth.status === 'PAID'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : wth.status === 'PENDING'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-red-100 text-red-800'
                                  }`}
                              >
                                {wth.status}
                              </span>
                              {wth.transactionRef && (
                                <span className="block text-[10px] text-gray-500 font-mono mt-0.5">
                                  Ref: {wth.transactionRef}
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              {wth.status === 'PENDING' ? (
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedWithdrawal(wth)}
                                    className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 text-xs shadow-sm"
                                  >
                                    Mark Paid
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRejectPayout(wth.id, 'Invalid bank IFSC or account name mismatch')}
                                    className="px-2.5 py-1 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold"
                                  >
                                    Reject
                                  </button>
                                </div>
                              ) : (
                                <span className="text-gray-400 font-semibold text-[11px]">Processed</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ===================== TAB 8: SUPPORT TICKETS ===================== */}
            {activeTab === 'support' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#0A1F5C]">Support Ticket Helpdesk</h2>
                    <p className="text-xs text-[#5B6B8C]">
                      Customer & Partner support inquiries with direct admin reply and status resolution.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                      {openTicketCount} Open Tickets
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {tickets.map((tkt) => (
                    <div key={tkt.id} className="bg-white rounded-2xl p-5 border border-[#DCE7F9] shadow-sm">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs bg-[#EBF2FE] text-[#0B5FD9] px-2 py-0.5 rounded-md">
                              {tkt.id}
                            </span>
                            <h3 className="font-bold text-sm text-[#0A1F5C]">{tkt.subject}</h3>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tkt.status === 'RESOLVED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : tkt.status === 'OPEN'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-amber-100 text-amber-800'
                                }`}
                            >
                              {tkt.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#5B6B8C] mt-1">
                            Reported by: <strong>{tkt.reporterName}</strong> ({tkt.reporterType}) &bull; Mobile: {tkt.reporterMobile} &bull; {tkt.createdAt}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#F8FAFD] border border-[#EAF2FF] text-xs text-[#0A1F5C] my-3">
                        {tkt.message}
                      </div>

                      {tkt.adminReply && (
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 mb-3">
                          <p className="font-bold text-emerald-800 mb-0.5">Admin Resolution Reply:</p>
                          <p>{tkt.adminReply}</p>
                        </div>
                      )}

                      {tkt.status !== 'RESOLVED' && (
                        <div>
                          {replyTicketId === tkt.id ? (
                            <div className="space-y-2 mt-2">
                              <textarea
                                rows={3}
                                placeholder="Type official admin reply to resolve ticket..."
                                value={replyTicketText}
                                onChange={(e) => setReplyTicketText(e.target.value)}
                                className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setReplyTicketId(null)}
                                  className="px-3 py-1.5 rounded-xl border text-xs font-semibold hover:bg-gray-50"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleReplyTicket(tkt.id)}
                                  className="px-4 py-1.5 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6] flex items-center gap-1.5"
                                >
                                  <Send className="w-3.5 h-3.5" />
                                  <span>Send Reply & Resolve</span>
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setReplyTicketId(tkt.id);
                                setReplyTicketText('');
                              }}
                              className="px-3.5 py-1.5 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6]"
                            >
                              Reply & Resolve
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ===================== TAB 9: BROADCAST ANNOUNCEMENTS ===================== */}
            {activeTab === 'announcements' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm max-w-2xl">
                  <h2 className="text-lg font-bold text-[#0A1F5C]">Broadcast Announcements</h2>
                  <p className="text-xs text-[#5B6B8C] mt-0.5">
                    Dispatch instantaneous in-app push notifications and alerts to all registered users or service partners.
                  </p>

                  {announcementSentNotice && (
                    <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Broadcast alert delivered successfully across mobile apps and web push!</span>
                    </div>
                  )}

                  <form onSubmit={handleSendAnnouncement} className="space-y-4 mt-6">
                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">Target Audience</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'ALL', label: 'Everyone (Users + Partners)' },
                          { id: 'USERS', label: 'Customers Only' },
                          { id: 'PARTNERS', label: 'Partners Only' },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAnnouncementAudience(opt.id as any)}
                            className={`p-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${announcementAudience === opt.id
                              ? 'bg-[#0B5FD9] text-white border-[#0B5FD9] shadow-sm'
                              : 'bg-[#F8FAFD] border-[#DCE7F9] text-[#0A1F5C] hover:bg-white'
                              }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">Announcement Title</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 0% Commission Weekend for all Agricultural Partners!"
                        value={announcementTitle}
                        onChange={(e) => setAnnouncementTitle(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">Message Content</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Write detailed notification body..."
                        value={announcementBody}
                        onChange={(e) => setAnnouncementBody(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6] flex items-center gap-2 shadow-sm"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Broadcast Notification</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* ===================== TAB 10: REPORTS & EXPORTS ===================== */}
            {activeTab === 'reports' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#DCE7F9] shadow-sm">
                  <h2 className="text-lg font-bold text-[#0A1F5C]">Financial & Operational Reports</h2>
                  <p className="text-xs text-[#5B6B8C] mt-0.5">
                    Download comprehensive Excel / CSV spreadsheets for accounting, audit and tax filings.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="p-5 rounded-2xl border border-[#DCE7F9] bg-[#F8FAFD] space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B5FD9] flex items-center justify-center font-bold">
                        <FileSpreadsheet className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#0A1F5C]">Platform Sales & GMV Ledger</h3>
                        <p className="text-xs text-[#5B6B8C] mt-1">
                          Complete transactional ledger including customer details, booking codes, service amounts and discounts.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          exportCsv(
                            'serva-sales-report.csv',
                            'BookingCode,Service,Customer,GrossPaise,CommissionPaise,Date\n' +
                            'SRV-9821,Electrician,Ananya Reddy,149900,14990,2026-11-17\n' +
                            'SRV-9822,AC Repair,Rajesh Goud,89900,8990,2026-11-17\n' +
                            'SRV-9823,House Deep Clean,Pooja Varma,249900,24990,2026-11-16\n'
                          )
                        }
                        className="w-full py-2 rounded-xl bg-white border border-[#DCE7F9] text-xs font-semibold text-[#0B5FD9] hover:bg-[#F1F6FF] flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Sales CSV</span>
                      </button>
                    </div>

                    <div className="p-5 rounded-2xl border border-[#DCE7F9] bg-[#F8FAFD] space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#0A1F5C]">Partner Payouts & Tax Summary</h3>
                        <p className="text-xs text-[#5B6B8C] mt-1">
                          Disbursement breakdown with partner PAN numbers, GSTIN details, bank accounts, and TDS references.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          exportCsv(
                            'serva-payouts-tax-report.csv',
                            'PartnerID,BusinessName,TotalEarnings,CommissionDeducted,NetPayouts\n' +
                            'PTR-501,Sri Balaji Deep Cleaning,284000,28400,255600\n' +
                            'PTR-502,Deccan Machinery Fleet,389000,23340,365660\n'
                          )
                        }
                        className="w-full py-2 rounded-xl bg-white border border-[#DCE7F9] text-xs font-semibold text-emerald-700 hover:bg-emerald-50 flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Tax & Payout CSV</span>
                      </button>
                    </div>

                    <div className="p-5 rounded-2xl border border-[#DCE7F9] bg-[#F8FAFD] space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                        <Percent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#0A1F5C]">Category Commission Audit</h3>
                        <p className="text-xs text-[#5B6B8C] mt-1">
                          Analysis of retained commission across Home Services, Agriculture, Contractors, Events and Moving.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          exportCsv(
                            'serva-commission-audit.csv',
                            'Category,GrossSales,CommissionRate,NetCommissionRetained\n' +
                            'Home Services,1833000,10%,183300\n' +
                            'Agriculture Services,868000,6%,52080\n' +
                            'Contractors & Machinery,1157000,8%,92560\n' +
                            'Event Services,578000,12%,69360\n' +
                            'Moving & Shifting,388000,9%,34920\n'
                          )
                        }
                        className="w-full py-2 rounded-xl bg-white border border-[#DCE7F9] text-xs font-semibold text-amber-700 hover:bg-amber-50 flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Commission CSV</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ===================== MODAL 1: VIEW KYC DOCUMENTS ===================== */}
      {selectedKyc && !rejectionModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-[#DCE7F9]">
            <div className="flex items-center justify-between pb-4 border-b border-[#EAF2FF]">
              <div>
                <h3 className="font-bold text-base text-[#0A1F5C]">{selectedKyc.businessName}</h3>
                <p className="text-xs text-[#5B6B8C]">
                  {selectedKyc.ownerName} &bull; {selectedKyc.partnerType === 'SHOP_BUSINESS' ? 'Business Partner' : 'Individual Partner'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedKyc(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
              >
                <X className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            <div className="space-y-4 py-4 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-[#F8FAFD] p-3 rounded-xl">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Mobile Number</span>
                  <span className="font-bold text-[#0A1F5C]">{selectedKyc.mobile} (OTP Verified)</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Email Address</span>
                  <span className="font-bold text-[#0A1F5C]">{selectedKyc.email}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Service Area</span>
                  <span className="font-bold text-[#0A1F5C]">{selectedKyc.serviceArea}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-[#8FA0C0]">Withdrawal Payout</span>
                  <span className="font-bold text-[#0B5FD9]">
                    {selectedKyc.payoutMode === 'UPI'
                      ? `UPI: ${selectedKyc.upiId}`
                      : `${selectedKyc.bankAccount?.bankName} - ${selectedKyc.bankAccount?.accountNumber}`}
                  </span>
                </div>
              </div>

              {/* Category & Selected Sub-Categories */}
              <div className="bg-[#F8FAFD] p-3.5 rounded-2xl border border-[#DCE7F9] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0A1F5C] flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5 text-[#0B5FD9]" />
                    <span>Applied Category & Sub-Categories ({selectedKyc.services?.length || 0})</span>
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0B5FD9] border border-blue-200">
                    {selectedKyc.categories?.join(', ')} &bull; {selectedKyc.partnerType === 'SHOP_BUSINESS' ? 'ðŸª Shop/Business' : 'ðŸ‘¤ Individual'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1 max-h-32 overflow-y-auto">
                  {selectedKyc.services?.map((svc) => (
                    <span
                      key={svc}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white text-[#0A1F5C] border border-[#DCE7F9] shadow-2xs"
                    >
                      âœ“ {svc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Uploaded Documents */}
              <div>
                <h4 className="font-bold text-xs uppercase text-[#8FA0C0] mb-2">Uploaded Verification Proofs</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedKyc.panImageUrl && (
                    <div className="border border-[#DCE7F9] rounded-xl p-2.5 bg-gray-50">
                      <p className="font-bold text-[#0A1F5C] mb-1">
                        PAN Card ({selectedKyc.panNumber || 'Individual'})
                      </p>
                      <img
                        src={selectedKyc.panImageUrl}
                        alt="PAN Preview"
                        className="w-full h-36 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                  )}

                  {selectedKyc.tradeLicenseUrl && (
                    <div className="border border-[#DCE7F9] rounded-xl p-2.5 bg-gray-50">
                      <p className="font-bold text-[#0A1F5C] mb-1">
                        GST / Trade License ({selectedKyc.gstNumber})
                      </p>
                      <img
                        src={selectedKyc.tradeLicenseUrl}
                        alt="Trade License Preview"
                        className="w-full h-36 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                  )}

                  {selectedKyc.shopPhotoUrl && (
                    <div className="border border-[#DCE7F9] rounded-xl p-2.5 bg-gray-50">
                      <p className="font-bold text-[#0A1F5C] mb-1">Shop / Establishment Photo</p>
                      <img
                        src={selectedKyc.shopPhotoUrl}
                        alt="Shop Photo Preview"
                        className="w-full h-36 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-[#EAF2FF]">
              <button
                type="button"
                onClick={() => setSelectedKyc(null)}
                className="px-4 py-2 rounded-xl border border-[#DCE7F9] text-xs font-semibold hover:bg-gray-50"
              >
                Close
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRejectionActionType('RESUBMIT');
                    setRejectionModalOpen(true);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600"
                >
                  Request Corrections (Re-submit)
                </button>
                <button
                  type="button"
                  onClick={() => handleApproveKyc(selectedKyc.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 flex items-center gap-1 shadow-sm"
                >
                  <Check className="w-4 h-4" />
                  <span>Approve Partner</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL 2: REJECT / RE-SUBMIT WITH REASON ===================== */}
      {rejectionModalOpen && selectedKyc && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#DCE7F9]">
            <h3 className="font-bold text-base text-[#0A1F5C] mb-1">
              {rejectionActionType === 'RESUBMIT' ? 'Request KYC Corrections' : 'Reject Partner Application'}
            </h3>
            <p className="text-xs text-[#5B6B8C] mb-4">
              Enter the reason so <strong>{selectedKyc.ownerName}</strong> receives a notification and can take corrective action.
            </p>

            <textarea
              rows={4}
              required
              placeholder={
                rejectionActionType === 'RESUBMIT'
                  ? 'e.g. Please upload a clear photo of PAN card. The previous upload was blurry.'
                  : 'e.g. Servicing category not currently supported in this geographical area.'
              }
              value={rejectionReasonText}
              onChange={(e) => setRejectionReasonText(e.target.value)}
              className="w-full p-3 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9] mb-4"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRejectionModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#DCE7F9] text-xs font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmRejectionOrResubmit}
                className={`px-4 py-2 rounded-xl text-white text-xs font-semibold ${rejectionActionType === 'RESUBMIT'
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-red-600 hover:bg-red-700'
                  }`}
              >
                Confirm {rejectionActionType === 'RESUBMIT' ? 'Re-submission' : 'Rejection'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL 3: CREATE COUPON ===================== */}
      {showCreateCoupon && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#DCE7F9]">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAF2FF] mb-4">
              <h3 className="font-bold text-base text-[#0A1F5C]">Create New Discount Coupon</h3>
              <button
                type="button"
                onClick={() => setShowCreateCoupon(false)}
                className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#0A1F5C] mb-1">Coupon Code</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MONSOON300"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                  className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs font-mono font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#0A1F5C] mb-1">Discount Type</label>
                  <select
                    value={newCouponType}
                    onChange={(e) => setNewCouponType(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs bg-white"
                  >
                    <option value="FLAT">Flat â‚¹ Amount</option>
                    <option value="PERCENT">Percentage %</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-[#0A1F5C] mb-1">Discount Value</label>
                  <input
                    type="number"
                    required
                    value={newCouponValue}
                    onChange={(e) => setNewCouponValue(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#0A1F5C] mb-1">Min Order (â‚¹)</label>
                  <input
                    type="number"
                    value={newCouponMinOrder}
                    onChange={(e) => setNewCouponMinOrder(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#0A1F5C] mb-1">Total Usage Limit</label>
                  <input
                    type="number"
                    value={newCouponLimit}
                    onChange={(e) => setNewCouponLimit(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#0A1F5C] mb-1">Valid Until</label>
                <input
                  type="text"
                  value={newCouponDate}
                  onChange={(e) => setNewCouponDate(e.target.value)}
                  placeholder="31 Dec 2026"
                  className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#EAF2FF]">
                <button
                  type="button"
                  onClick={() => setShowCreateCoupon(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6]"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== MODAL 4: PROCESS WITHDRAWAL PAYOUT ===================== */}
      {selectedWithdrawal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#DCE7F9]">
            <h3 className="font-bold text-base text-[#0A1F5C] mb-1">Disburse Partner Payout</h3>
            <p className="text-xs text-[#5B6B8C] mb-4">
              Payout of <strong>{formatInr(selectedWithdrawal.amountPaise)}</strong> to{' '}
              {selectedWithdrawal.partnerName}.
            </p>

            <div className="p-3 rounded-xl bg-[#F8FAFD] border border-[#DCE7F9] text-xs space-y-1 mb-4">
              <div>
                <span className="text-[#5B6B8C]">Payout Mode:</span>{' '}
                <strong className="text-[#0A1F5C]">{selectedWithdrawal.payoutMode}</strong>
              </div>
              <div>
                <span className="text-[#5B6B8C]">Destination:</span>{' '}
                <strong className="text-[#0B5FD9]">{selectedWithdrawal.destination}</strong>
              </div>
            </div>

            <div className="space-y-1 mb-4">
              <label className="block text-xs font-bold text-[#0A1F5C]">Bank / UPI Transaction Reference ID</label>
              <input
                type="text"
                required
                placeholder="e.g. UPI/239019284912 or HDFC001283"
                value={payoutTxnRef}
                onChange={(e) => setPayoutTxnRef(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs font-mono font-bold text-[#0A1F5C]"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedWithdrawal(null)}
                className="px-4 py-2 rounded-xl border text-xs font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleApprovePayout(selectedWithdrawal.id)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 shadow-sm"
              >
                Confirm Payout Complete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL 5: ASSIGN / REASSIGN PARTNER MODAL ===================== */}
      {reassignModalOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-[#DCE7F9] max-h-[90vh] flex flex-col">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EAF2FF]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold bg-[#EBF2FE] text-[#0B5FD9] px-2 py-0.5 rounded">
                    #{reassignModalOrder.id}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-[#5B6B8C]">
                    {reassignModalOrder.category}
                  </span>
                </div>
                <h3 className="font-bold text-base text-[#0A1F5C] mt-1">
                  Assign / Reassign Execution Partner
                </h3>
                <p className="text-xs text-[#5B6B8C] mt-0.5">
                  Select a registered, verified SERVA partner to handle this booking.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReassignModalOrder(null)}
                className="p-1.5 rounded-lg text-[#5B6B8C] hover:bg-[#F1F6FF] transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Order Brief */}
            <div className="my-3 p-3 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] text-xs space-y-1 shrink-0">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0A1F5C]">{reassignModalOrder.serviceName}</span>
                <span className="font-extrabold text-[#0B5FD9]">{formatInr(reassignModalOrder.amountPaise)}</span>
              </div>
              <div className="text-[11px] text-[#5B6B8C]">
                Customer: <strong>{reassignModalOrder.customerName}</strong> &bull; {reassignModalOrder.customerAddress}
              </div>
              <div className="text-[11px] text-[#5B6B8C] pt-1 border-t border-[#EAF2FF]">
                Current Assignment:{' '}
                {reassignModalOrder.assignedPartnerId ? (
                  <strong className="text-[#0B5FD9]">
                    {reassignModalOrder.assignedPartnerName} (#{reassignModalOrder.assignedPartnerId})
                  </strong>
                ) : (
                  <strong className="text-amber-600">None (Pending Dispatch)</strong>
                )}
              </div>
            </div>

            {/* Partner Selection List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 my-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B8C]">
                Available Verified Partners ({AVAILABLE_PARTNERS_POOL.length})
              </p>
              {AVAILABLE_PARTNERS_POOL.map((partner) => {
                const isSelected = selectedNewPartnerId === partner.id;
                const isCurrent = reassignModalOrder.assignedPartnerId === partner.id;
                return (
                  <div
                    key={partner.id}
                    onClick={() => setSelectedNewPartnerId(partner.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between gap-3 ${isSelected
                      ? 'border-[#0B5FD9] bg-[#EBF2FE]/60 ring-1 ring-[#0B5FD9]'
                      : 'border-[#DCE7F9] bg-white hover:bg-[#F9FBFF]'
                      }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${isSelected ? 'bg-[#0B5FD9] text-white' : 'bg-blue-50 text-[#0B5FD9]'
                          }`}
                      >
                        {partner.ownerName.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-[#0A1F5C]">{partner.ownerName}</span>
                          <span className="font-mono text-[10px] text-[#0B5FD9] bg-blue-100/70 px-1.5 py-0.2 rounded font-bold">
                            #{partner.id}
                          </span>
                          {isCurrent && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#5B6B8C] truncate">{partner.businessName}</p>
                        <div className="flex items-center gap-2 text-[10px] text-[#5B6B8C] mt-0.5">
                          <span>{partner.category}</span>
                          <span>&bull;</span>
                          <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {partner.rating}
                          </span>
                          <span>&bull;</span>
                          <span className="font-semibold">+91 {partner.mobile}</span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected
                          ? 'border-[#0B5FD9] bg-[#0B5FD9] text-white'
                          : 'border-[#CBD5E1] bg-white'
                          }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#EAF2FF] shrink-0">
              <button
                type="button"
                onClick={() => setReassignModalOrder(null)}
                className="px-4 py-2 rounded-xl border border-[#DCE7F9] text-xs font-semibold text-[#5B6B8C] hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!selectedNewPartnerId}
                onClick={() => handleAssignPartner(reassignModalOrder.id, selectedNewPartnerId)}
                className="px-4 py-2 rounded-xl bg-[#0B5FD9] hover:bg-[#094FB6] disabled:opacity-50 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Assignment</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL 6: ORDER DOSSIER & DETAILS MODAL ===================== */}
      {selectedOrderForDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-[#DCE7F9] max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EAF2FF]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold bg-[#EBF2FE] text-[#0B5FD9] px-2.5 py-0.5 rounded">
                    #{selectedOrderForDetail.id}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-[#5B6B8C]">
                    {selectedOrderForDetail.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${selectedOrderForDetail.status === 'COMPLETED'
                      ? 'bg-emerald-100 text-emerald-800'
                      : selectedOrderForDetail.status === 'IN_PROGRESS'
                        ? 'bg-indigo-100 text-indigo-800'
                        : selectedOrderForDetail.status === 'ASSIGNED'
                          ? 'bg-blue-100 text-[#0B5FD9]'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                  >
                    {selectedOrderForDetail.status.replace('_', ' ')}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-[#0A1F5C] mt-1.5">
                  {selectedOrderForDetail.serviceName}
                </h3>
                <p className="text-xs text-[#5B6B8C]">
                  Booked on {selectedOrderForDetail.createdAt} &bull; Scheduled for{' '}
                  <strong className="text-[#0A1F5C]">{selectedOrderForDetail.scheduledTime}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderForDetail(null)}
                className="p-1.5 rounded-lg text-[#5B6B8C] hover:bg-[#F1F6FF] transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer Details Dossier Card */}
            <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0B5FD9]">
                Customer Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#5B6B8C]">Customer Name:</span>
                  <p className="font-bold text-[#0A1F5C]">{selectedOrderForDetail.customerName}</p>
                </div>
                <div>
                  <span className="text-[#5B6B8C]">Contact Phone:</span>
                  <p className="font-bold text-[#0B5FD9] flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    <span>+91 {selectedOrderForDetail.customerMobile}</span>
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[#5B6B8C]">Service Address:</span>
                  <p className="font-semibold text-[#0A1F5C] flex items-start gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#5B6B8C] shrink-0 mt-0.5" />
                    <span>{selectedOrderForDetail.customerAddress}</span>
                  </p>
                </div>
                {selectedOrderForDetail.customerNote && (
                  <div className="sm:col-span-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 text-amber-900 text-xs">
                    <strong>Customer Instructions:</strong> &ldquo;{selectedOrderForDetail.customerNote}&rdquo;
                  </div>
                )}
              </div>
            </div>

            {/* Assigned Partner Dossier Card (Crucial for the user request) */}
            <div className="p-4 rounded-2xl bg-blue-50/30 border border-blue-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0B5FD9]">
                  Assigned Execution Partner
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    setReassignModalOrder(selectedOrderForDetail);
                    setSelectedNewPartnerId(selectedOrderForDetail.assignedPartnerId);
                    setSelectedOrderForDetail(null);
                  }}
                  className="text-xs font-bold text-[#0B5FD9] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reassign Partner</span>
                </button>
              </div>

              {selectedOrderForDetail.assignedPartnerId ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-[#5B6B8C]">Partner Name & ID:</span>
                    <p className="font-bold text-[#0A1F5C]">
                      {selectedOrderForDetail.assignedPartnerName}{' '}
                      <span className="font-mono text-[10px] text-[#0B5FD9] bg-blue-100 px-1.5 py-0.2 rounded">
                        #{selectedOrderForDetail.assignedPartnerId}
                      </span>
                    </p>
                  </div>
                  <div>
                    <span className="text-[#5B6B8C]">Business Unit:</span>
                    <p className="font-semibold text-[#0A1F5C]">{selectedOrderForDetail.assignedPartnerBusiness}</p>
                  </div>
                  <div>
                    <span className="text-[#5B6B8C]">Partner Phone:</span>
                    <p className="font-bold text-emerald-700 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-emerald-600" />
                      <span>+91 {selectedOrderForDetail.assignedPartnerMobile}</span>
                    </p>
                  </div>
                  <div>
                    <span className="text-[#5B6B8C]">Dispatch Status:</span>
                    <p className="font-bold text-blue-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                      <span>Assigned & Dispatched</span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center space-y-1">
                  <p className="text-xs font-bold text-amber-800">No Partner Assigned Yet</p>
                  <p className="text-[11px] text-amber-700">
                    This order needs to be dispatched to an available registered partner.
                  </p>
                </div>
              )}
            </div>

            {/* Payout & Financial Settlement Breakdown */}
            <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0B5FD9]">
                Financial Commission Breakdown
              </h4>
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#5B6B8C]">Customer Gross Amount:</span>
                  <span className="font-extrabold text-[#0A1F5C]">
                    {formatInr(selectedOrderForDetail.amountPaise)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-blue-700">
                  <span>SERVA Platform Commission (10%):</span>
                  <span className="font-bold">+{formatInr(selectedOrderForDetail.commissionPaise)}</span>
                </div>
                <div className="flex items-center justify-between text-emerald-700 font-bold pt-1.5 border-t border-[#EAF2FF]">
                  <span>Partner Net Payout (90%):</span>
                  <span className="text-sm">{formatInr(selectedOrderForDetail.partnerPayoutPaise)}</span>
                </div>
              </div>
            </div>

            {/* OTP Verification & Field Completion */}
            <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#DCE7F9] flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#0A1F5C]">Job Completion Security OTP</p>
                <p className="text-[11px] text-[#5B6B8C]">
                  {selectedOrderForDetail.isOtpVerified
                    ? 'OTP has been verified by the partner on-site.'
                    : 'Customer must provide this 4-digit code to partner upon service completion.'}
                </p>
              </div>
              <div className="text-right">
                <span className="font-mono text-base font-black text-[#0B5FD9] tracking-widest bg-blue-100/70 px-3 py-1 rounded-xl border border-blue-200">
                  {selectedOrderForDetail.otpCode}
                </span>
                <p className="text-[10px] font-bold text-emerald-700 mt-1">
                  {selectedOrderForDetail.isOtpVerified ? 'Verified âœ“' : 'Pending Verification'}
                </p>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EAF2FF]">
              <button
                type="button"
                onClick={() => setSelectedOrderForDetail(null)}
                className="px-4 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-semibold hover:bg-[#094FB6] cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL 7: ADD NEW PLATFORM CATEGORY ===================== */}
      {newCatModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-[#DCE7F9] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAF2FF]">
              <div>
                <h3 className="font-bold text-base text-[#0A1F5C]">Add New Service Category</h3>
                <p className="text-xs text-[#5B6B8C]">Create a new industry vertical for partner onboarding & customer booking.</p>
              </div>
              <button
                type="button"
                onClick={() => setNewCatModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 cursor-pointer"
              >
                <X className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            <form onSubmit={handleAddCategorySubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Electric Vehicle & Battery Care"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1.5">Choose Icon / Emoji</label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {['ðŸ ', 'ðŸ—ï¸', 'ðŸŒ¾', 'ðŸŽ‰', 'ðŸšš', 'ðŸš—', 'ðŸ›µ', 'ðŸ§°', 'ðŸ’¡', 'ðŸ§¼', 'ðŸ’»', 'ðŸ“±', 'ðŸ©º', 'ðŸŽ¨', 'ðŸ“¦', 'ðŸš²', 'âš¡', 'ðŸ› ï¸'].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setNewCatIcon(emoji)}
                      className={`w-8 h-8 rounded-xl text-base flex items-center justify-center border transition-all cursor-pointer ${newCatIcon === emoji
                        ? 'border-[#0B5FD9] bg-[#EBF2FE] shadow-xs scale-105'
                        : 'border-[#DCE7F9] bg-white hover:bg-gray-50'
                        }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Or enter custom emoji / symbol"
                  value={newCatIcon}
                  onChange={(e) => setNewCatIcon(e.target.value)}
                  className="w-full p-2 rounded-xl border border-[#DCE7F9] text-xs bg-[#F8FAFD]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                  Initial Sub-Categories for Individual Professionals (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={newCatIndividualInit}
                  onChange={(e) => setNewCatIndividualInit(e.target.value)}
                  className="w-full p-2 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1">
                  Initial Sub-Categories for Shop / Business (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={newCatBusinessInit}
                  onChange={(e) => setNewCatBusinessInit(e.target.value)}
                  className="w-full p-2 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EAF2FF]">
                <button
                  type="button"
                  onClick={() => setNewCatModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#DCE7F9] text-xs font-semibold hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-bold hover:bg-[#094FB6] cursor-pointer"
                >
                  Create Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== MODAL 8: ADD NEW BANNER ===================== */}
      {bannerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-[#DCE7F9] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAF2FF]">
              <div>
                <h3 className="font-bold text-base text-[#0A1F5C]">Add New Marketing Banner</h3>
                <p className="text-xs text-[#5B6B8C]">Publish a hero slide or promotional banner on the customer homepage.</p>
              </div>
              <button
                type="button"
                onClick={() => setBannerModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 cursor-pointer"
              >
                <X className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            <form onSubmit={handleAddBannerSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1">Banner Headline / Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Monsoon Home Appliance Servicing - 30% Off"
                  value={newBannerTitle}
                  onChange={(e) => setNewBannerTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1">Subtitle / Marketing Description</label>
                <input
                  type="text"
                  placeholder="e.g. Verified electricians, plumbers & AC repair at your doorstep"
                  value={newBannerSubtitle}
                  onChange={(e) => setNewBannerSubtitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1">Choose Quick Preset Image or Custom URL</label>
                <div className="grid grid-cols-5 gap-2 mb-2">
                  {[
                    { label: 'Home', src: '/src/assets/images/hero_home_services_1794821794674.jpg' },
                    { label: 'Events', src: '/src/assets/images/hero_events_1794821796128.jpg' },
                    { label: 'Agri', src: '/src/assets/images/hero_agriculture_1794821795928.jpg' },
                    { label: 'Moving', src: '/src/assets/images/hero_moving_1794821795552.jpg' },
                    { label: 'Constr.', src: '/src/assets/images/hero_contractors_1794821794462.jpg' },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setNewBannerImage(preset.src)}
                      className={`relative rounded-xl overflow-hidden h-14 border transition-all ${newBannerImage === preset.src ? 'border-[#0B5FD9] ring-2 ring-[#0B5FD9]' : 'border-gray-200 opacity-70 hover:opacity-100'
                        }`}
                    >
                      <img src={preset.src} alt={preset.label} className="w-full h-full object-cover" />
                      <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] font-bold py-0.5 text-center">
                        {preset.label}
                      </span>
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Image URL"
                  value={newBannerImage}
                  onChange={(e) => setNewBannerImage(e.target.value)}
                  className="w-full p-2 rounded-xl border border-[#DCE7F9] text-xs bg-[#F8FAFD] font-mono text-[11px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">Target Route / Link</label>
                  <select
                    value={newBannerTo}
                    onChange={(e) => setNewBannerTo(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs bg-white font-medium focus:outline-none focus:border-[#0B5FD9]"
                  >
                    <option value="/home-services">Home Services (/home-services)</option>
                    <option value="/events">Event Services (/events)</option>
                    <option value="/agriculture">Agriculture (/agriculture)</option>
                    <option value="/moving">Moving &amp; Shifting (/moving)</option>
                    <option value="/contractors">Contractors (/contractors)</option>
                    <option value="/offers">Special Offers (/offers)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A1F5C] mb-1">Button Call To Action</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Book Now"
                    value={newBannerCta}
                    onChange={(e) => setNewBannerCta(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs focus:outline-none focus:border-[#0B5FD9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0A1F5C] mb-1">Banner Placement</label>
                <select
                  value={newBannerPlacement}
                  onChange={(e) => setNewBannerPlacement(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-[#DCE7F9] text-xs bg-white font-medium focus:outline-none focus:border-[#0B5FD9]"
                >
                  <option value="HERO_CAROUSEL">Home Hero Carousel (Top Banner)</option>
                  <option value="PROMO_STRIP">Mid-Page Promotional Strip</option>
                  <option value="TOP_BANNER">Top Notification Bar</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EAF2FF]">
                <button
                  type="button"
                  onClick={() => setBannerModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#DCE7F9] text-xs font-semibold hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0B5FD9] text-white text-xs font-bold hover:bg-[#094FB6] cursor-pointer"
                >
                  Publish Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
