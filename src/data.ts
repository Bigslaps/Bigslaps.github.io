// All site content lives here. Edit this file to update the site.

export type Category = 'Working paper' | 'Assistantship' | 'Policy work'

export type Track = 'spatial' | 'fiscal'

export type Project = {
  id: string
  track: Track
  title: string
  short: string
  summary: string
  status: string
  people: string
  /** Drawer label for `people` (defaults to 'Collaborators'). */
  peopleLabel?: string
  org: string
  category: Category
  /** Which generative visual to show (see ShaderMedia). */
  visual: number
  seed: number
  /** Optional: put an .mp4 in /public/videos and reference it here, e.g. '/videos/wildlife.mp4'. */
  video?: string
  featured?: boolean
}

export const person = {
  name: 'Arnav Singhal',
  first: 'Arnav',
  last: 'Singhal',
  role: 'Research Assistant',
  statement:
    'I study how government policies and infrastructure shape communities, affecting people, wildlife, and the broader economy.',
  emails: {
    stanford: 'arnavsgl@stanford.edu',
    personal: 'arnav.a.singhal@gmail.com',
  },
  linkedin: 'https://www.linkedin.com/in/arnav-singhal-b7b2ab3a6/',
  location: 'Stanford, CA',
  field: 'Economics',
  lenses: 'Spatial economics · Fiscal economics',
}

export const affiliations = [
  { name: 'Stanford Graduate School of Business', short: 'Stanford GSB', role: 'Research Assistant', href: 'https://www.gsb.stanford.edu/' },
  { name: 'Stanford GSB Tax Lab', short: 'Tax Lab', role: 'Local business taxation', href: 'https://stax.stanford.edu/' },
  { name: 'Hoover Institution — State and Local Governance Initiative', short: 'Hoover Institution', role: 'State & local governance', href: 'https://www.hoover.org/research-teams/state-and-local-governance-initiative' },
]

export const about = [
  'I am a research assistant at the Stanford Graduate School of Business, where I work with the Stanford GSB Tax Lab on local business taxation and municipal fiscal policy, and with the Hoover Institution’s State and Local Governance Initiative.',
  'My urban wildlife research draws on sightings, camera traps, and geospatial data to study movement through developed areas of Silicon Valley. I also work on municipal finance and housing policy projects with local governments.',
]

export const projects: Project[] = [
  {
    id: 'urban-wildlife',
    track: 'spatial',
    title: 'Gaps in Habitat Connectivity and Green Infrastructure Exposed by Urban Wildlife Occurrence',
    short: 'Where pavement and missing green space break wildlife corridors, from 18,249 coyote sightings in nine North American regions.',
    summary:
      'Using wildlife-agency and community records of 18,249 coyote sightings across nine North American urban regions, this paper models how urban density, pavement, and green space relate to where people and wildlife meet. Sighting odds fall below half their peak beyond 57% impervious cover and peak within 50 m of creeks or green spaces in all nine regions. These findings inform maps of 1,001 potential connectivity corridors, showing where greening would close gaps, for cities and wildlife agencies to prioritize.',
    status: 'Submitted to Nature Cities',
    people: 'Mohsen Bayati, Rodolfo Dirzo, and Gretchen Daily',
    org: 'Stanford',
    category: 'Working paper',
    visual: 1,
    seed: 0.0,
    featured: true,
  },
  {
    id: 'muni-volatility',
    track: 'fiscal',
    title: 'The Granular Origins of Fiscal Risk',
    short: 'A Monte Carlo power analysis for municipal finance research, calibrated on San Francisco data.',
    summary:
      'Uses a San Francisco pilot dataset to calibrate a Monte Carlo power analysis for municipal finance research.',
    status: 'Working paper · In progress',
    people: 'Mentored by Xavier Gabaix',
    org: 'Harvard',
    category: 'Working paper',
    visual: 2,
    seed: 0.0,
    featured: true,
  },
  {
    id: 'wildlife-movement',
    track: 'spatial',
    title: 'Wildlife Behavior in Response to Urbanization, Santa Clara County',
    short: 'How transportation infrastructure and development shape wildlife movement and connectivity.',
    summary:
      'Geospatial research examining how transportation infrastructure and urban development shape wildlife movement and ecological connectivity.',
    status: 'Research in progress',
    people: 'Mentored by Neville Tarapoorvala',
    org: 'UC Berkeley',
    category: 'Working paper',
    visual: 3,
    seed: 0.0,
    featured: true,
  },
  {
    id: 'local-business-tax',
    track: 'fiscal',
    title: 'Firm Behavior in Response to Local Business Taxation',
    short: 'How firms respond to local business taxes. Paper by Alina Pfrang and Becky Lester.',
    summary: 'A paper on how firms respond to local business taxation, by Alina Pfrang and Becky Lester. I am acknowledged for research assistance.',
    status: 'Research assistantship · Acknowledged',
    people: 'Alina Pfrang and Becky Lester',
    peopleLabel: 'Authors',
    org: 'Stanford GSB',
    category: 'Assistantship',
    visual: 4,
    seed: 0.0,
  },
  {
    id: 'optimal-tax-estimator',
    track: 'fiscal',
    title: 'Optimal Taxation Estimator',
    short: 'Advised by Scott Masterson, Becky Lester, and Ben Lockwood (UPenn Wharton).',
    summary: 'An optimal taxation estimator, advised by Scott Masterson, Becky Lester, and Ben Lockwood of the Wharton School at the University of Pennsylvania.',
    status: 'Project',
    people: 'Scott Masterson, Becky Lester, and Ben Lockwood (UPenn Wharton)',
    peopleLabel: 'Advisors',
    org: 'Stanford GSB · UPenn Wharton',
    category: 'Policy work',
    visual: 2,
    seed: 6.4,
  },
  {
    id: 'lbt-dashboard',
    track: 'fiscal',
    title: 'Local Business Tax Dashboard',
    short: 'Presented to the head of the CDTFA and brought to the California State Capitol in Sacramento.',
    summary:
      'A local business tax (LBT) dashboard, presented to the head of the California Department of Tax and Fee Administration (CDTFA) and brought to the California State Capitol in Sacramento.',
    status: 'Presented to CDTFA · California State Capitol',
    people: 'Stanford GSB Tax Lab',
    org: 'Stanford GSB',
    category: 'Policy work',
    visual: 4,
    seed: 8.1,
  },
  {
    id: 'los-gatos',
    track: 'fiscal',
    title: 'Municipal Finance Strategy for Los Gatos',
    short: 'Revenue and financing options for the Town of Los Gatos.',
    summary:
      'Evaluated municipal revenue and financing options, including business taxes, parcel taxes, regional public-safety arrangements, and municipal bonds.',
    status: 'Policy research',
    people: 'With Justin Marlowe, for the Town of Los Gatos',
    org: 'University of Chicago',
    category: 'Policy work',
    visual: 5,
    seed: 0.0,
    featured: true,
  },
  {
    id: 'housing-finance',
    track: 'fiscal',
    title: 'Affordable Housing Finance in Santa Clara County',
    short: 'Long-term funding mechanisms for affordable housing.',
    summary: 'Evaluated long-term funding mechanisms for affordable housing with student collaborators.',
    status: 'Policy research',
    people: 'Santa Clara County, District 5 Supervisor’s Office',
    org: 'Abe-Koga Office, D5',
    category: 'Policy work',
    visual: 5,
    seed: 3.7,
  },
]

/** @deprecated kept for reference; the site now uses `tracks`. */
export const focusAreas = [
  {
    title: 'Public Finance & Local Taxation',
    body: 'Local business taxation and municipal fiscal policy with the Stanford GSB Tax Lab, including municipal tax data and tools for studying tax competitiveness and how firms respond to policy.',
  },
  {
    title: 'Municipal Finance',
    body: 'Revenue and financing options for local governments (business taxes, parcel taxes, regional public-safety arrangements, and municipal bonds) and power analysis for municipal finance research.',
  },
  {
    title: 'Spatial Analysis',
    body: 'Geospatial methods that combine sightings, camera traps, and infrastructure data to study how people and animals move through developed landscapes.',
  },
  {
    title: 'Urban Wildlife',
    body: 'How neighborhood density, wealth, and transportation infrastructure shape wildlife movement and ecological connectivity across Silicon Valley.',
  },
  {
    title: 'Housing Policy',
    body: 'Long-term funding mechanisms for affordable housing, developed with Santa Clara County’s District 5 Supervisor’s Office.',
  },
  {
    title: 'Research Computing & AI',
    body: 'GPU computing and language models for research on Stanford GSB’s Yen servers, taught through the DARC Yens Onboarding course.',
  },
]

export const conferences = [
  {
    title: 'SITE 2026: Public Economics',
    where: 'Stanford Institute for Theoretical Economics · Stanford University',
    when: 'August 10–11, 2026 · Session 8',
  },
  {
    title: 'Urban Wildlife Information Network',
    where: 'Milwaukee, Wisconsin',
    when: 'Meeting',
  },
]

export const course = {
  org: 'Stanford GSB DARC',
  title: 'Yens Onboarding 2026',
  body: 'A two-day, hands-on course in research computing and artificial intelligence on Stanford GSB’s Yen servers.',
  modules: [
    { title: 'GPU computing for research', body: 'Using the Yen cluster and submitting GPU jobs with Slurm.' },
    { title: 'Artificial intelligence on GPUs', body: 'Working with language models and GPU resources for research.' },
  ],
}

/** Two lenses on one discipline: economics. */
export const tracks: { id: Track; num: string; title: string; kicker: string; body: string; methods: string[] }[] = [
  {
    id: 'spatial',
    num: '01',
    title: 'Spatial Economics',
    kicker: 'Infrastructure & environment, through spatial modeling',
    body: 'How roads, development, and land use shape where people and wildlife move. I combine sightings, camera traps, and geospatial data to study how infrastructure affects communities and ecosystems.',
    methods: ['GIS', 'Spatial modeling', 'Camera trapping', 'Statistics'],
  },
  {
    id: 'fiscal',
    num: '02',
    title: 'Fiscal Economics',
    kicker: 'Public finance, local taxation & firm behavior',
    body: 'How local governments raise and spend money, and how firms respond. I build municipal tax data and tools, study tax competition, and evaluate revenue and financing options with cities and counties.',
    methods: ['Municipal tax data', 'Monte Carlo', 'Revenue analysis', 'Policy evaluation'],
  },
]

/** The progression tree: one root, two branches that converge. */
export const path = {
  root: 'Boy Scouts',
  branches: [
    { label: 'Spatial', steps: ['Outdoor curiosity', 'Wildlife photography', 'Camera trapping', 'Ecological data', 'GIS + spatial analysis', 'Statistics & modeling'] },
    { label: 'Fiscal', steps: ['Civic service', 'Youth government', 'Municipal governance', 'Budgets / revenue', 'Fiscal policy', 'Tax competition'] },
  ],
  trunk: ['Spatial Economics', 'Firm behavior + public finance', 'Economics / Investment'],
}
