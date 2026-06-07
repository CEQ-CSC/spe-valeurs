// src/lib/defaultData.js
// Initial state for all form fields

export const DEFAULT_FORM_DATA = {
  // Step 1 — Profile
  name: '',
  org: '',
  region: '',
  type: '',
  years: 3,
  budget: 50000,

  // Step 2 — Scope
  sites: 5,
  geo: 1,
  freq: 1,
  protocol: 0,

  // Step 3 — Data
  obs: 500,
  params: [],
  qc: 1,
  share: 'Non',

  // Step 4 — Engagement
  vol: 20,
  hours: 400,
  training: 1,
  engagement: 1,
  divers: [],

  // Step 5 — Impacts
  envImpacts: [],
  socImpacts: [],
  policy: 0,
  media: 0,
}

export const DEFAULT_ECO_DATA = {
  // Volunteer value
  volHourlyRate: 28,

  // Data replacement value
  costPerObs: 75,

  // Avoided costs
  avoidWater: 0,
  avoidHealth: 0,
  avoidMonitor: 0,

  // Ecosystem services
  ecoValue: 0,

  // Education / capacity
  eduValue: 0,

  // Total investment (auto-calculated from budget×years but user can override)
  totalInvest: 0,

  // Swing weights (0–100)
  sw_vol: 80,
  sw_data: 100,
  sw_avoid: 90,
  sw_eco: 70,
  sw_edu: 60,
}
