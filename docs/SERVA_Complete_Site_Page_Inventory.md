# SERVA — Complete Site & Page Inventory (Customer, Partner & Admin)

> **Baseline:** Branch `main` (`0473d2e`) · Generated December 2026  
> **Companion PDFs:**  
> - `docs/SERVA_Detailed_Work_Report_All_Panels.pdf` (Detailed Work Completed Page-by-Page & Category-by-Category)  
> - `docs/SERVA_Complete_Site_Page_Inventory.pdf` (Word-formatted PDF version of What Is Present on Every Page of Every Site)

---

## Global Layout Shells

- **Customer Site (`AppShell.tsx`):** Sticky top navbar (SERVA logo, `Home`, `Services`, `Bookings`, `Wallet`, `Support`, 6-city selector, English/Telugu language selector, Notifications bell, Profile dropdown / Sign In, Mobile Hamburger Menu), conditional Left Service Sidebar on service category routes, 5-tab Mobile Bottom Navigation (`Home`, `Bookings`, `Search`, `Offers`, `Profile`), Footer (Quick Links, Categories, Policies), and global `EnquiryModal`.
- **Moving Page (`/moving`):** Dedicated standalone Porter-style top bar, city switcher, and booking container.
- **Partner Portal (`/partner`, `/partner/panel`, `/partner/register`):** Standalone portal outside `AppShell` with On-Duty/Off-Duty toggle, Quick Support, Wallet pill, 7 desktop sub-navigation tabs, 5 mobile bottom tabs, and Partner Identity card.
- **Admin Console (`/admin`, `/admin/dashboard`):** Standalone restricted console outside `AppShell` with 14 sidebar module tabs, live pending counters, desktop sidebar, and responsive mobile hamburger drawer.

---

## Part A — Customer Web & Mobile Site

### A.1 Discovery Pages
- **Homepage (`/`):** Autocomplete Search Bar, Hero Card ("All Your Service Needs in One Platform"), Auto-Rotating Promotional Banner Carousel (synced with Admin *Manage Banners*), 5 Mobile / 6 Desktop Core Category Tiles, All Doorstep Services filtered directory, Popular Services, Offers Strip, How It Works (4 steps), Trust Guarantees, Customer Testimonials, Partner Recruitment CTA.
- **Services Directory (`/services`):** Complete category-grouped catalog directory across Home Services, Contractors, Events, Agriculture, and Moving.
- **Global Search (`/search`):** Autocomplete search bar, category filters, Most Popularly Searched chips, matching Categories & Services results.

### A.2 Home Services (10 Isolated Pages)
- **Home Services Landing (`/home-services`):** Hero, Category Filter Pills (`All Categories`, `Repairs (4)`, `Cleaning & Wash (2)`, `Painting (1)`, `Cooking (1)`, `Vehicle (2)`), separated cards for **Home Cleaning & Washing** and **Vehicle Cleaning & Washing**, Wall Painting Portfolio Gallery, Seeded Services Grid, Sticky CTA.
- **Plumbing (`/home-services/plumbing`):** Strictly 6 Plumbing tasks only (Tap/Mixer, Drainage Blockage, Flush Tank, Concealed Pipe Seepage, Overhead Tank Float Valve, Water Motor Pump), units stepper, problem notes, schedule, address, price summary sidebar.
- **Electrical (`/home-services/electrical`):** Strictly 6 Electrical tasks only (Light Bulb/Tube, Ceiling Fan, Short Circuit/MCB, Switchboard/Socket, Inverter/UPS Wiring, Electrical Audit), units stepper, schedule, address, summary.
- **AC Service (`/home-services/ac-service`):** Strictly 5 AC tasks only (Deep Jet Foam Wash, AC Gas Top-up & Leak Check, Cooling Diagnostic, Uninstallation & Re-install, Water Leakage/Drain Pipe De-clog).
- **Appliance Repair (`/home-services/appliance-repair`):** Strictly 6 Appliance tasks only (RO Purifier, Washing Machine, Refrigerator, Microwave/OTG, Kitchen Sink Waste Pipe, Kitchen Chimney & Hob).
- **Vehicle Repair (`/home-services/vehicle-repair`):** Strictly 8 Vehicle Mechanic tasks only (Two-Wheeler General Service, Car Jumpstart, Tubeless Puncture Fix, Brake Pad/Cable, Chain Lube, Engine Tuning, Car Foam Wash, 30-Point Vehicle Health Inspection).
- **Home Cleaning & Washing (`/home-services/cleaning`):** Strictly 10 residential & laundry tasks (Full Home Deep Clean, Bathroom Descaling, Kitchen Chimney, Sofa Shampooing, Floor Scrubbing, Balcony & Window Glass, Overhead Water Tank, Clothes Laundry, Curtains Steam Wash, Blanket/Quilt Wash), Cleaning Workers stepper (1–6), Required Cleaning Items checklist.
- **Vehicle Cleaning & Washing (`/home-services/vehicle-wash`):** Strictly 6 vehicle detailing tasks (Hatchback/Sedan Foam Wash, SUV Deep Foam Wash, Bike Pressure Wash, Car Interior Vacuum, Engine Bay Degreasing, Glass Watermark Polish), Wash Technicians stepper (1–6), Vehicle Wash Site Checklist.
- **Home Cooking (`/home-services/cooking`):** Veg/Non-Veg preference, Cooking Type (`Home`, `Event`, `Bulk`), 8 dish category filters, dish cards, People stepper (1–200), interactive Ingredients & Kitchen Tools checklists, mandatory **Online Payment Only (No COD)**.
- **Wall Painting & 3D Wall Art (`/home-services/painting`):** Painter Showcase PortfolioGallery (photos & videos), Wall Area (sq ft), Rooms/Walls count, 4 Finish options (`Matte`, `Satin`, `Royal Washable`, `3D Wall Art/Texture`), Reference photo upload, mandatory Online Payment Only.

### A.3 Contractors & Construction
- **Contractors Landing (`/contractors`):** 5 main section cards, seeded directory, portfolio gallery.
- **Interior Design (`/contractors/interior-design`) & Designer Detail (`/contractors/interior-design/designer/:id`):** Nearby 6 Verified Interior Designers directory with dedicated profile/portfolio pages, project photo galleries, specialty tags, and Consultation EnquiryModal.
- **Furniture Design (`/contractors/furniture`):** 7 furniture categories (`Chair`, `Sofa`, `Bed`, `Table`, `Wardrobe`, `TV Unit`, `Modular Kitchen`), portfolio gallery, estimate calculator.
- **Skilled Site Workers (`/contractors/workers`):** Trade selection + worker count & shift days estimator.
- **Vehicles & Machinery (`/contractors/vehicles`):** Heavy construction equipment selector (JCB, Excavator, Crane, Mixer, Tipper) + duration estimator.
- **Home Construction (`/contractors/home-construction`):** Completed build showcase gallery + Free Project Enquiry form (no payment required).

### A.4 Event Services
- **Events Landing (`/events`):** Event type filter pills, 6 Verified Event Planners Directory, Six Launch Services, Add-on Event Services, Advance Payment Policy notice (30% / 40% / 30%), Live Reels Gallery.
- **Event Planner Detail (`/events/planner/:id`):** Studio profile, portfolio gallery, pre-decided packages, Quote Enquiry form.
- **Standalone DJ (`/events/dj`):** Direct DJ booking (no subcategories) with DJ profiles, experience, equipment, genres, availability, video reels.
- **Individual Event Services (`/events/:slug`) & Multi-Service Planner (`/events/plan`):** Combine up to all 6 launch services into one itemized quote with 30/40/30 advance payment breakdown.

### A.5 Agriculture Services (3 Separated Entry Flows)
- **Agriculture Landing (`/agriculture`):** Category Hero, "Three Ways to Book" visual entry cards, seeded services & machinery grid.
- **Book Agricultural Workers Crew (`/agriculture/workers`):** Dedicated crew flow ONLY — Crop Type (9 options + custom), Work Type (8 bilingual English/Telugu operations), Farm Plot Size + Unit (`1 Acre = 40 Guntas = 0.405 Hectare` live converter), Worker Team Size Dropdown (`Min 5 to Max 20`) + quick pills, Plot-Size & Team-Size Contract Package card, Village/Mandal/District & Schedule.
- **Book Agricultural Farm Services (`/agriculture/services`):** Dedicated farm operations flow ONLY — Operation dropdown (Drone Spraying with DGCA safety notice, Paddy Harvesting, Ploughing/Rotavator, Drip Irrigation, Cotton Picking, Dairy Farm Cleaning), Crop & Land Size converter.
- **Rent Agricultural Machinery (`/agriculture/machinery`):** Dedicated machinery rental ONLY — Machine model selector, Billing Basis (`Hourly Recommended`, `Daily`, `Per Acre`), Duration selector, Trained Machine Operator toggle, Crop & Acres summary.

### A.6 Moving & Shifting (`/moving`)
- **Porter-Style Logistics Platform:** City dropdown (8 cities), Personal/Business toggle, 3 service modes (`Mini-Trucks`, `2-Wheeler Courier`, `Full Packers & Movers`), Pickup & Drop modal editors, 9-vehicle fleet catalog with Light/Medium/Heavy filters, Packers property size / helper count / packing quality options, live fare breakdown & confirmation screen.

### A.7 Checkout, Bookings, Account & Policies
- **Booking Create (`/book/:cat/:svc`), Pay (`/book/pay`, `/book/summary`), My Bookings (`/bookings`), Booking Detail (`/bookings/:id`):** Status timeline, quote review & approval, completion OTP, scope updates, rating/review.
- **Account (`/wallet`, `/offers`, `/profile`, `/support`) & Auth/Static (`/login`, `/about`, `/terms`, `/privacy`, `/refund-policy`, `404`).**

---

## Part B — Partner Portal (`/partner/register`, `/partner/panel`)

- **Onboarding & KYC Registration:** Toggle **Individual Professional** vs. **Shop / Business**; searchable checkboxed **Sub-Categories Dropdown** tailored by role; **Agriculture Individual Person vs. Farm Team (2–150 workers)** selector; PAN/GST document preview; Bank/UPI payout setup.
- **7 Dashboard Tabs:**
  1. **Overview:** KPI cards, Online/Off-Duty switch, Urgent requests, Active job snapshot.
  2. **Service Jobs:** Filterable job queue, Accept/Decline, Quotations, OTP completion, Detailed Job view.
  3. **Portfolios & Leads:** Portfolio showcase & synced Interior Designer / Event Planner leads inbox.
  4. **Wallet & Withdrawals:** Available balance, payout history ledger, instant withdrawal request form.
  5. **Partner Profile & KYC:** KYC & Bank/UPI cards, **Workforce & Team Capacity Settings** (live Individual vs. Team & worker count editor), Edit Profile modal.
  6. **Reviews:** Overall rating summary & customer review cards.
  7. **Support & Helpdesk:** Raise ticket form & ticket status history.

---

## Part C — Admin Control Console (`/admin`, `/admin/dashboard`)

1. **Dashboard:** 4 KPI cards, Weekly GMV vs. Commission chart, Category Share breakdown, Pending KYC & Payout shortcuts.
2. **Orders & Dispatch:** 5 status filters, Assign/Reassign Partner modal, commission split display, 14-column CSV Export.
3. **Partner KYC:** Review submissions (incl. Agriculture Solo/Team size & sub-categories), Approve or Reject with reason.
4. **Categories & Sub-Categories:** Full CRUD to add/delete Categories and Individual/Business Sub-Categories + Reset Defaults.
5. **Manage Banners:** Add/Pause/Activate/Delete promotional banners + live homepage carousel sync.
6. **Staff & Roles (RBAC):** Staff Directory + Add Staff Member screen with Division, Role, live Summary, and 13 native SERVA Module Permissions.
7. **Commission Setup:** Global commission % + Category-wise overrides.
8. **Coupons & Deals:** Create, toggle, and manage promotional codes.
9. **Users:** Customer directory, spend & booking history, status controls.
10. **Partners:** 4 sub-tabs (*All Partners*, *Worker & Machinery Wage Profiles + Global Agri Wage Controls*, *Interior Design Hub (6 Designers)*, *Event Planners Hub (6 Planners)*).
11. **Withdrawals:** Approve/Disburse or Reject partner payout requests.
12. **Support Tickets:** Triage & resolve tickets across categories.
13. **Broadcast:** Instant push notifications to Everyone, Customers Only, or Partners Only.
14. **Reports:** Downloadable Financial, Commission, KYC & Order CSV spreadsheets.
