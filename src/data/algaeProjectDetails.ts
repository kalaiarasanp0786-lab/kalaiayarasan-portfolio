export interface DailySeries {
  label: string;
  shortLabel: string;
  color: string;
  dashed?: boolean;
  values: number[];
}

export interface BiomassRow {
  medium: string;
  week1: number;
  week2: number;
  week3: number;
  total: number;
  day15Harvest: string;
}

export interface ChlorophyllRow {
  medium: string;
  chlA: [number, number, number];
  chlB: [number, number, number];
  totalAB: [number, number, number];
}

export const ALGAE_PROJECT_DETAILS = {
  slug: 'algae-co2',
  eyebrow: 'Environmental Biotechnology Research',
  title: 'Indoor Algae-Based CO₂ Absorption System Using Chlorella vulgaris',
  studyTitle:
    'Comparative Evaluation of Natural, Commercial, and Chemically Formulated Nutrient Media for Indoor Cultivation of Chlorella vulgaris Under Ambient Conditions',
  keywords: [
    'Chlorella vulgaris',
    'Nutrient medium optimization',
    'Microalgal cultivation',
    'Biomass productivity',
    'Biological carbon capture',
    'Sustainable biotechnology',
  ],
  acknowledgment:
    'Supported and guided by Dr. N. Kanagam, CEO & Founder of Phycosol Ecotech Pvt. Ltd., Chennai (600040).',
  abstract:
    'Rising atmospheric carbon dioxide (CO₂) concentrations pose critical climate and respiratory health risks, demanding sustainable, space-efficient mitigation technologies. This study evaluates a cost-effective, semi-open indoor photobioreactor system cultivating Chlorella vulgaris under ambient conditions without artificial lighting, external CO₂ dosing, or thermal regulation. Transparent PVC columns (500 mL working volume, 1:1 inoculum-to-medium ratio) tested three nutrient formulations—Natural Source Medium, Commercial Medium, and Chemically Formulated Medium—over 15 days under natural daylight and 25 min/day intermittent aeration. Across pH, EC, TDS, OD₆₂₀, gravimetric biomass, and 90% acetone chlorophyll assays, the Natural Source Medium achieved superior productivity (21.12 g/L Day-15 biomass, 15.9774 mg/L total chlorophyll, 0.45 OD₆₂₀) while maintaining stable alkaline photosynthetic activity.',
  keyMetrics: [
    {
      label: 'Peak Biomass Yield (Day 15)',
      value: '21.12 g/L',
      note: 'Natural Source Medium · vs. 21.06 g/L Chemical & 20.75 g/L Commercial',
    },
    {
      label: 'Total Chlorophyll Content',
      value: '15.9774 mg/L',
      note: 'Day 15 peak · 3.4× higher than Bold’s Basal Medium benchmark (4.684 mg/L)',
    },
    {
      label: 'Peak Optical Density (OD₆₂₀)',
      value: '0.45',
      note: 'Natural Source Medium · vs. 0.41 Chemical & 0.35 Commercial',
    },
    {
      label: 'CO₂ Biofixation Capacity',
      value: '45–50%',
      note: 'Microalgal atmospheric capture potential under ambient daylight',
    },
  ],
  apparatus: {
    imageUrl: '/algae-cultivation-chamber.jpg',
    caption:
      'Figure 1: Indoor Chlorella vulgaris semi-open PVC cultivation chamber showing the three comparative nutrient media (PK1, PK2, PK3) under natural daylight.',
    callouts: [
      { id: '1', label: 'Transparent PVC Sheet Column', detail: 'Sealed vertical chamber (~500 mL working volume)' },
      { id: '2', label: 'Aeration Tube', detail: 'Aquarium air pump feed for 25 min/day intermittent mixing' },
      { id: '3', label: 'Silicone Valve Manifold', detail: 'Balanced air distribution across experimental columns' },
      { id: '4', label: 'Three Nutrient Media (PK1–PK3)', detail: '1:1 algal culture to Natural, Commercial, or Chemical media' },
      { id: '5', label: 'Ambient Daylight Setup', detail: 'Natural indoor window light without artificial supplementation' },
    ],
  },
  ambientConditions: [
    { label: 'Working Volume & Ratio', value: '~500 mL PVC columns · 1:1 culture-to-medium' },
    { label: 'Temperature & Humidity', value: '28–32 °C ambient · 50–70% relative humidity' },
    { label: 'Light & CO₂ Supply', value: '100% natural indoor daylight · zero external CO₂ gas' },
    { label: 'Aeration Regime', value: '25 min/day intermittent aeration via silicone tubes' },
    { label: 'Cultivation Duration', value: '15-day continuous monitoring (Weeks 1–3)' },
    { label: 'Contamination Control', value: 'Semi-closed column architecture; no post-setup nutrient top-up' },
  ],
  methods: [
    {
      title: 'Physicochemical Monitoring (pH, EC, TDS)',
      instrument: 'Handheld Multiparameter Meter (MISHRAINDS CMDM8TM2 / AQUASOL AM-P-AL, India)',
      protocol:
        'Daily measurements per APHA (2017) water quality guidelines. Probes were rinsed with distilled water before and between pH, Electrical Conductivity (µS/cm), and Total Dissolved Solids (mg/L) readings until stabilization.',
    },
    {
      title: 'Cell Proliferation (Optical Density)',
      instrument: 'Digital Photoelectric Colorimeter (Model CIAS, India)',
      protocol:
        '3 mL homogenized culture measured at 620 nm against distilled water blank; dual-wavelength reference (680 nm chlorophyll-a peak & 700 nm background turbidity scattering) tracked daily cell density growth.',
    },
    {
      title: 'Gravimetric Fresh Biomass Estimation',
      instrument: 'Centrifuge (6000 rpm, 3 min, 28 °C) & Analytical Balance',
      protocol:
        '10 mL culture spun in pre-weighed centrifuge tubes (W₁). After decanting supernatant without disturbing the algal pellet, final tube weight (W₂) yielded Fresh Biomass Weight = W₂ − W₁ (mg).',
    },
    {
      title: 'Chlorophyll-a & Chlorophyll-b Assay',
      instrument: '90% Acetone Dark Extraction (24 h) + Spectrophotometry',
      protocol:
        '3 mL culture pelleted at 6000 rpm (3 min), incubated 24 h in the dark with 3 mL 90% acetone, re-centrifuged, and assayed using Chl-a = (12.7 × OD₇₀₀) − (2.69 × OD₆₂₀) and Chl-b = (22.9 × OD₆₂₀) − (4.68 × OD₇₀₀).',
    },
  ],
  days: Array.from({ length: 15 }, (_, i) => `Day ${i + 1}`),
  charts: {
    od: {
      title: 'Measurement of Cell Proliferation (OD at 620 nm)',
      unit: 'OD₆₂₀',
      yMin: 0.1,
      yMax: 0.5,
      series: [
        {
          label: 'Natural Source Medium',
          shortLabel: 'Natural',
          color: '#063B3B',
          values: [0.14, 0.18, 0.19, 0.21, 0.23, 0.24, 0.24, 0.23, 0.26, 0.31, 0.32, 0.36, 0.39, 0.41, 0.45],
        },
        {
          label: 'Chemically Formulated Medium',
          shortLabel: 'Chemical',
          color: '#087F68',
          values: [0.18, 0.12, 0.18, 0.21, 0.21, 0.22, 0.23, 0.24, 0.26, 0.28, 0.32, 0.36, 0.37, 0.38, 0.41],
        },
        {
          label: 'Commercial Medium',
          shortLabel: 'Commercial',
          color: '#73A99A',
          dashed: true,
          values: [0.18, 0.2, 0.24, 0.26, 0.27, 0.26, 0.27, 0.3, 0.24, 0.32, 0.31, 0.31, 0.32, 0.33, 0.35],
        },
      ] as DailySeries[],
    },
    ph: {
      title: 'pH Dynamics of Chlorella vulgaris (Days 1–15)',
      unit: 'pH',
      yMin: 9.5,
      yMax: 10.05,
      series: [
        {
          label: 'Natural Source Medium',
          shortLabel: 'Natural',
          color: '#063B3B',
          values: [9.61, 9.72, 9.75, 9.8, 9.84, 9.87, 9.88, 9.75, 9.73, 9.6, 9.72, 9.74, 9.73, 9.74, 9.77],
        },
        {
          label: 'Chemically Formulated Medium',
          shortLabel: 'Chemical',
          color: '#087F68',
          values: [9.94, 9.62, 9.68, 9.7, 9.72, 9.74, 9.78, 9.75, 9.73, 9.7, 9.73, 9.73, 9.82, 9.83, 9.82],
        },
        {
          label: 'Commercial Medium',
          shortLabel: 'Commercial',
          color: '#73A99A',
          dashed: true,
          values: [9.84, 9.9, 9.92, 9.93, 9.93, 9.94, 9.95, 9.96, 9.87, 9.93, 9.96, 9.93, 9.94, 9.94, 9.81],
        },
      ] as DailySeries[],
    },
    tds: {
      title: 'Total Dissolved Solids — Physiological Activity (TDS)',
      unit: 'mg/L',
      yMin: 3500,
      yMax: 9500,
      series: [
        {
          label: 'Natural Source Medium',
          shortLabel: 'Natural',
          color: '#063B3B',
          values: [4130, 4130, 4390, 4500, 4470, 4470, 4460, 4510, 6585, 5110, 5280, 5530, 5810, 7484, 8618],
        },
        {
          label: 'Chemically Formulated Medium',
          shortLabel: 'Chemical',
          color: '#087F68',
          values: [4090, 4110, 4300, 4410, 4590, 4680, 4860, 4980, 5410, 5640, 5840, 6200, 6630, 7260, 8510],
        },
        {
          label: 'Commercial Medium',
          shortLabel: 'Commercial',
          color: '#73A99A',
          dashed: true,
          values: [6910, 7010, 7370, 7640, 7750, 7680, 7980, 7980, 8110, 8400, 8550, 8600, 8900, 8916, 8799],
        },
      ] as DailySeries[],
    },
  },
  biomassTable: [
    {
      medium: 'Natural Sources Medium',
      week1: 6.99,
      week2: 7.12,
      week3: 7.24,
      total: 21.35,
      day15Harvest: '21.12 g/L',
    },
    {
      medium: 'Chemically Formulated Medium',
      week1: 6.85,
      week2: 6.95,
      week3: 7.18,
      total: 20.98,
      day15Harvest: '21.06 g/L',
    },
    {
      medium: 'Commercial Media',
      week1: 6.64,
      week2: 6.72,
      week3: 6.06,
      total: 19.42,
      day15Harvest: '20.75 g/L',
    },
  ] as BiomassRow[],
  chlorophyllTable: [
    {
      medium: 'Natural Sources Medium',
      chlA: [1.0758, 1.41164, 6.6472],
      chlB: [3.5136, 0.3532, 2.3704],
      totalAB: [4.5894, 1.76484, 9.0176],
    },
    {
      medium: 'Chemically Formulated Medium',
      chlA: [3.4872, 1.0354, 2.749],
      chlB: [1.344, 0.3858, 5.466],
      totalAB: [4.8312, 1.4212, 8.215],
    },
    {
      medium: 'Commercial Medium',
      chlA: [1.4283, 0.2456, 1.655],
      chlB: [2.3218, 1.0046, 2.3704],
      totalAB: [3.7501, 1.2502, 4.0254],
    },
  ] as ChlorophyllRow[],
  discussionBenchmarks: [
    {
      parameter: 'Biomass Accumulation',
      thisStudy: '21.12 g/L (Day-15 Natural Source Medium)',
      literature: '4.465 ± 0.008 g/L in diced food-waste medium (Ramandani et al.)',
      insight:
        'Natural nutrient formulation supported steady cell division across all 3 weeks, achieving nearly 4.7× higher final biomass density under passive indoor daylight.',
    },
    {
      parameter: 'Chlorophyll Biosynthesis',
      thisStudy: '15.9774 mg/L Total Chlorophyll (Day-15 Natural Source Medium)',
      literature: "4.684 ± 0.023 mg/L Chl-a in synthetic Bold's Basal Medium (Wong et al.)",
      insight:
        'Higher pigment synthesis demonstrates superior nutrient bioavailability for photosynthetic light harvesting and cellular metabolism compared to synthetic media.',
    },
    {
      parameter: 'pH & Carbon Utilization',
      thisStudy: 'Alkaline rise 9.61 → 9.77 (Natural) & 9.61 → 9.82 (Chemical)',
      literature: 'Positive pH–biomass correlation via CO₂ drawdown (Otim et al.)',
      insight:
        'As Chlorella vulgaris consumes dissolved CO₂ during photosynthesis, carbonic acid concentration drops—confirming active carbon biofixation.',
    },
    {
      parameter: 'Optical Density (OD₆₂₀)',
      thisStudy: '0.45 (Natural) vs. 0.41 (Chemical) vs. 0.35 (Commercial)',
      literature: 'OD₆₂₀ linearly tracks algal cell proliferation & pigment density',
      insight:
        'Continuous 15-day OD increase confirms sustained exponential cell proliferation without external nutrient supplementation.',
    },
  ],
  conclusion:
    'The natural-source nutrient medium proved to be the most productive, economical, and ecologically sustainable formulation for indoor cultivation of Chlorella vulgaris, outperforming commercial and chemically formulated media in biomass yield (21.12 g/L), total chlorophyll concentration (15.9774 mg/L), and optical density (0.45). This compact, semi-open vertical PVC photobioreactor demonstrates a viable blueprint for indoor CO₂ mitigation and renewable biomass generation in urban, academic, residential, and small-scale industrial settings. Future work will incorporate direct inline CO₂ gas-flux sensors and pilot-scale nutrient optimization.',
};
