export const company = {
  name: 'Preconsu / PCES N.V.',
  product: 'SitePulse™',
  tagline: 'Where construction, sustainability and project transparency meet.',
};

export const projects = [
  {
    id: 'p1',
    name: 'Paramaribo Waterfront Residences',
    location: 'Paramaribo, Suriname',
    client: 'Suri Capital Holdings',
    status: 'Active',
    progress: 64,
    budget: 4_200_000,
    spent: 2_650_000,
    co2Tons: 184.2,
    workersOnSite: 42,
    startDate: '2025-09-01',
    endDate: '2026-12-15',
    riskLevel: 'Medium',
  },
  {
    id: 'p2',
    name: 'Nickerie Solar & Cold Storage Hub',
    location: 'Nickerie, Suriname',
    client: 'AgroFresh Suriname N.V.',
    status: 'Active',
    progress: 38,
    budget: 2_800_000,
    spent: 980_000,
    co2Tons: 76.5,
    workersOnSite: 27,
    startDate: '2026-01-12',
    endDate: '2027-03-01',
    riskLevel: 'Low',
  },
  {
    id: 'p3',
    name: 'Lelydorp Logistics Park - Phase 1',
    location: 'Lelydorp, Suriname',
    client: 'Caribbean Freight Group',
    status: 'Active',
    progress: 81,
    budget: 6_100_000,
    spent: 4_980_000,
    co2Tons: 311.8,
    workersOnSite: 58,
    startDate: '2025-03-20',
    endDate: '2026-08-30',
    riskLevel: 'High',
  },
  {
    id: 'p4',
    name: 'Wanica Community School Renovation',
    location: 'Wanica, Suriname',
    client: 'Ministry of Education',
    status: 'Planning',
    progress: 8,
    budget: 950_000,
    spent: 62_000,
    co2Tons: 4.1,
    workersOnSite: 6,
    startDate: '2026-05-01',
    endDate: '2027-01-15',
    riskLevel: 'Low',
  },
  {
    id: 'p5',
    name: 'Commewijne Bridge Retrofit',
    location: 'Commewijne, Suriname',
    client: 'Ministry of Public Works',
    status: 'Completed',
    progress: 100,
    budget: 1_750_000,
    spent: 1_710_000,
    co2Tons: 92.0,
    workersOnSite: 0,
    startDate: '2024-10-01',
    endDate: '2025-11-20',
    riskLevel: 'Low',
  },
];

export const siteLogs = [
  { id: 'l1', projectId: 'p1', date: '2026-06-08 07:42', author: 'M. Karijopawiro (Site Supervisor)', type: 'Safety Check', note: 'Daily toolbox talk completed. PPE compliance 100% on east tower.', photo: true },
  { id: 'l2', projectId: 'p1', date: '2026-06-08 11:15', author: 'R. Joe (Foreman)', type: 'Progress Update', note: 'Concrete pour completed for level 6 slab. Curing started.', photo: true },
  { id: 'l3', projectId: 'p3', date: '2026-06-08 09:05', author: 'S. Amirkhanyan (Project Manager)', type: 'Material Delivery', note: 'Steel rebar shipment received - 40 tons, inspected and approved.', photo: true },
  { id: 'l4', projectId: 'p3', date: '2026-06-07 16:30', author: 'D. Chen (QA Inspector)', type: 'Quality Inspection', note: 'Waterproofing membrane inspection on loading dock - passed.', photo: false },
  { id: 'l5', projectId: 'p2', date: '2026-06-07 13:50', author: 'A. Sumter (Site Supervisor)', type: 'Incident Report', note: 'Minor equipment malfunction on crane unit B - resolved within 2 hours.', photo: false },
  { id: 'l6', projectId: 'p1', date: '2026-06-07 08:00', author: 'M. Karijopawiro (Site Supervisor)', type: 'Site Log', note: 'Weather: clear. Crew of 42 checked in. Scaffolding inspection scheduled.', photo: false },
  { id: 'l7', projectId: 'p2', date: '2026-06-06 14:20', author: 'F. Tjon A Joe (Engineer)', type: 'Progress Update', note: 'Solar panel mounting structure 60% installed on roof section A.', photo: true },
  { id: 'l8', projectId: 'p4', date: '2026-06-05 10:10', author: 'L. Pinas (Project Manager)', type: 'Site Log', note: 'Site survey and soil sampling completed ahead of schedule.', photo: false },
];

export const materials = [
  { id: 'm1', projectId: 'p1', name: 'Portland Cement (50kg bags)', category: 'Concrete', stock: 1240, unit: 'bags', threshold: 500, status: 'OK' },
  { id: 'm2', projectId: 'p1', name: 'Steel Rebar (12mm)', category: 'Steel', stock: 86, unit: 'tons', threshold: 100, status: 'Low' },
  { id: 'm3', projectId: 'p3', name: 'Concrete Blocks', category: 'Masonry', stock: 5400, unit: 'units', threshold: 2000, status: 'OK' },
  { id: 'm4', projectId: 'p3', name: 'Diesel Fuel (Generators)', category: 'Fuel', stock: 320, unit: 'liters', threshold: 400, status: 'Low' },
  { id: 'm5', projectId: 'p2', name: 'Solar Panels (450W)', category: 'Electrical', stock: 612, unit: 'units', threshold: 100, status: 'OK' },
  { id: 'm6', projectId: 'p2', name: 'Insulation Panels', category: 'Insulation', stock: 48, unit: 'pallets', threshold: 50, status: 'Critical' },
  { id: 'm7', projectId: 'p1', name: 'PVC Piping (110mm)', category: 'Plumbing', stock: 940, unit: 'meters', threshold: 300, status: 'OK' },
  { id: 'm8', projectId: 'p4', name: 'Roofing Sheets', category: 'Roofing', stock: 210, unit: 'sheets', threshold: 150, status: 'OK' },
];

export const assets = [
  { id: 'a1', qr: 'SP-AC-0142', name: 'Daikin VRV-IV Airco Unit', category: 'HVAC / Airco', projectId: 'p1', location: 'Tower A - Roof', installDate: '2025-12-02', lastService: '2026-05-14', nextService: '2026-08-14', status: 'Operational' },
  { id: 'a2', qr: 'SP-AC-0143', name: 'Mitsubishi Split Unit 18000BTU', category: 'HVAC / Airco', projectId: 'p1', location: 'Site Office', installDate: '2025-09-20', lastService: '2026-04-02', nextService: '2026-07-02', status: 'Operational' },
  { id: 'a3', qr: 'SP-CR-0091', name: 'Tower Crane TC-7032', category: 'Heavy Equipment', projectId: 'p3', location: 'Block C', installDate: '2025-03-25', lastService: '2026-05-30', nextService: '2026-06-30', status: 'Maintenance Due' },
  { id: 'a4', qr: 'SP-GN-0205', name: 'Diesel Generator 250kVA', category: 'Power', projectId: 'p3', location: 'Yard 2', installDate: '2025-04-10', lastService: '2026-05-20', nextService: '2026-08-20', status: 'Operational' },
  { id: 'a5', qr: 'SP-AC-0144', name: 'Daikin Sky Air Ceiling Unit', category: 'HVAC / Airco', projectId: 'p2', location: 'Cold Storage Block B', installDate: '2026-02-18', lastService: '2026-06-01', nextService: '2026-09-01', status: 'Operational' },
  { id: 'a6', qr: 'SP-PM-0033', name: 'Concrete Pump CP-500', category: 'Heavy Equipment', projectId: 'p1', location: 'Tower B - Ground', installDate: '2025-10-05', lastService: '2026-03-15', nextService: '2026-06-15', status: 'Maintenance Due' },
  { id: 'a7', qr: 'SP-SC-0061', name: 'Solar Inverter Bank SI-12', category: 'Electrical', projectId: 'p2', location: 'Roof Section A', installDate: '2026-01-30', lastService: '2026-05-25', nextService: '2026-08-25', status: 'Operational' },
  { id: 'a8', qr: 'SP-AC-0145', name: 'LG Multi-Split System', category: 'HVAC / Airco', projectId: 'p4', location: 'Admin Wing', installDate: '2024-11-12', lastService: '2025-11-12', nextService: '2026-05-12', status: 'Overdue' },
];

export const co2History = [
  { month: 'Jan', emissions: 142, offset: 38 },
  { month: 'Feb', emissions: 158, offset: 41 },
  { month: 'Mrt', emissions: 171, offset: 47 },
  { month: 'Apr', emissions: 165, offset: 52 },
  { month: 'Mei', emissions: 180, offset: 58 },
  { month: 'Jun', emissions: 174, offset: 64 },
];

export const co2BySource = [
  { name: 'Zware machines', value: 38 },
  { name: 'Transport & logistiek', value: 27 },
  { name: 'Energieverbruik site', value: 19 },
  { name: 'Materiaalproductie', value: 16 },
];

export const progressHistory = [
  { week: 'Wk 18', planned: 30, actual: 27 },
  { week: 'Wk 19', planned: 36, actual: 33 },
  { week: 'Wk 20', planned: 43, actual: 41 },
  { week: 'Wk 21', planned: 50, actual: 49 },
  { week: 'Wk 22', planned: 56, actual: 58 },
  { week: 'Wk 23', planned: 62, actual: 64 },
];

export const sustainabilityScore = {
  overall: 78,
  energy: 72,
  waste: 81,
  water: 75,
  carbon: 80,
};

export const reports = [
  { id: 'r1', title: 'Maandelijks Voortgangsrapport - Mei 2026', type: 'Voortgang', project: 'Paramaribo Waterfront Residences', date: '2026-06-01', status: 'Gepubliceerd' },
  { id: 'r2', title: 'CO₂ & Duurzaamheidsrapportage Q2 2026', type: 'Duurzaamheid', project: 'Alle projecten', date: '2026-06-05', status: 'Gepubliceerd' },
  { id: 'r3', title: 'Compliance & Audit Overzicht - Lelydorp Logistics', type: 'Compliance', project: 'Lelydorp Logistics Park', date: '2026-05-28', status: 'In review' },
  { id: 'r4', title: 'Materiaal- & Voorraadrapport - Mei 2026', type: 'Materiaal', project: 'Alle projecten', date: '2026-06-02', status: 'Gepubliceerd' },
  { id: 'r5', title: 'Asset Onderhoudsrapport Q2 2026', type: 'Assets', project: 'Alle projecten', date: '2026-06-04', status: 'Concept' },
  { id: 'r6', title: 'Investeerdersrapport - Nickerie Solar Hub', type: 'Financieel', project: 'Nickerie Solar & Cold Storage Hub', date: '2026-05-20', status: 'Gepubliceerd' },
];

export const alerts = [
  { id: 'al1', level: 'critical', message: 'Isolatiepanelen voorraad kritiek laag op Nickerie Solar Hub (48 pallets, drempel 50)', time: '12 min geleden' },
  { id: 'al2', level: 'warning', message: 'Onderhoud Tower Crane TC-7032 vervalt over 22 dagen (Lelydorp Logistics Park)', time: '1 uur geleden' },
  { id: 'al3', level: 'critical', message: 'LG Multi-Split System (Wanica) - onderhoud is overdue sinds 27 dagen', time: '3 uur geleden' },
  { id: 'al4', level: 'info', message: 'Nieuwe site log met foto toegevoegd door M. Karijopawiro (Paramaribo Waterfront)', time: '4 uur geleden' },
  { id: 'al5', level: 'warning', message: 'Dieselvoorraad onder drempelwaarde op Lelydorp Logistics Park', time: '6 uur geleden' },
];
