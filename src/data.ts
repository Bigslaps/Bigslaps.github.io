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
    'My research is in public and urban economics. I study how local taxation and public infrastructure shape firm behavior, fiscal stability, and the use of urban space.',
  emails: {
    stanford: 'arnavsgl@stanford.edu',
    personal: 'arnav.a.singhal@gmail.com',
  },
  linkedin: 'https://www.linkedin.com/in/arnav-singhal-b7b2ab3a6/',
  location: 'Stanford, CA',
  field: 'Economics',
  lenses: 'Public economics · Urban and spatial economics',
}

export const affiliations = [
  { name: 'Stanford Graduate School of Business', short: 'Stanford GSB', role: 'Research Assistant', href: 'https://www.gsb.stanford.edu/' },
  { name: 'Stanford GSB Tax Lab', short: 'Tax Lab', role: 'Local business taxation', href: 'https://stax.stanford.edu/' },
  { name: 'Hoover Institution — State and Local Governance Initiative', short: 'Hoover Institution', role: 'State & local governance', href: 'https://www.hoover.org/research-teams/state-and-local-governance-initiative' },
]

export const about = [
  'I am a research assistant at the Stanford Graduate School of Business, affiliated with the Stanford GSB Tax Lab and the Hoover Institution’s State and Local Governance Initiative. My research sits in public and urban economics, and asks how local governments raise revenue and how the built environment allocates space among people, firms, and wildlife.',
  'On the fiscal side, I study how concentrated municipal tax bases transmit firm-level shocks into revenue volatility, how firms respond to local taxation on the intensive and extensive margins, and how local business tax structures can be designed under uncertainty about those responses. On the spatial side, I combine large-scale occurrence records with geospatial modeling to measure how impervious cover and green infrastructure shape habitat connectivity across metropolitan regions. My policy work has been presented to the California Department of Tax and Fee Administration and the California Department of Finance.',
]

export const projects: Project[] = [
  {
    id: 'urban-wildlife',
    track: 'spatial',
    title: 'Gaps in Habitat Connectivity and Green Infrastructure Exposed by Urban Wildlife Occurrence',
    short: 'Where pavement and missing green space break wildlife corridors, from 18,249 coyote sightings in nine North American regions.',
    summary:
      'Using wildlife-agency and community records of 18,249 coyote sightings across nine North American urban regions, this paper models how urban density, pavement, and green space relate to where people and wildlife meet. Sighting odds fall below half their peak beyond 57% impervious cover and peak within 50 m of creeks or green spaces in all nine regions. These findings inform maps of 1,001 potential connectivity corridors, showing where greening would close gaps, for cities and wildlife agencies to prioritize.',
    status: 'Under review, Nature Cities',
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
    short: 'Whether concentration in municipal business-tax bases drives revenue volatility, across six U.S. cities.',
    summary:
      'Examines whether concentration within municipal business-tax bases contributes to fiscal instability. Using an original dataset built from public records requests, municipal financial reports, and work with local finance departments, the paper studies six municipalities from 2019 to 2024: Los Angeles and San Francisco, CA; Kent, WA; Wilmington, DE; and Blue Ash and Kettering, OH. Concentration is measured by the top ten taxpayers\' combined payment share and cross-checked against 12 municipality-year Herfindahl-Hirschman Index observations. Preliminary estimates across the five cities with comparable taxpayer-level measures show a positive correlation (ρ = 0.695) between initial concentration and subsequent revenue volatility, though the relationship is sensitive to sample composition. Los Angeles shows low volatility despite heavy concentration within certain business classifications, pointing to a distinction between taxpayer and sectoral concentration. The findings suggest tax-base diversification matters for fiscal resilience and revenue forecasting.',
    status: 'Work in progress · Preliminary results',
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
      'Examines how transportation infrastructure and the intensity of urban development shape wildlife movement and ecological connectivity in Santa Clara County, using geospatial occurrence data and spatial modeling.',
    status: 'Work in progress',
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
    id: 'optimal-tax-structures',
    track: 'fiscal',
    title: 'Optimal Taxation Structures',
    short: 'An optimal-tax framework that weighs firms\' total tax burden, location policy, and movement through ETI analysis.',
    summary:
      'An optimal-tax framework built from the policymaker\'s perspective: pick one policy and find how to optimize it. It looks at the total tax burden on businesses and estimates the elasticity of taxable income (ETI) on two margins, the intensive margin of how firms respond in place and the extensive margin of whether they move, taking local policy into account. Rather than relying on a single baseline elasticity (around 0.3), it treats each parameter as uncertain, drawing from an assumed multivariate distribution with a covariance matrix informed by published firm-elasticity estimates. It then distills the resulting distribution of revenue and policy outcomes into usable bounds, such as the 5th and 95th percentiles across the joint distribution, to show how likely a given structure is to deliver.',
    status: 'Project',
    people: 'Scott Masterson, Becky Lester, and Ben Lockwood (UPenn Wharton)',
    peopleLabel: 'Advisors',
    org: 'Stanford GSB · UPenn Wharton',
    category: 'Policy work',
    visual: 2,
    seed: 6.4,
  },
  {
    id: 'tax-sentiment',
    track: 'fiscal',
    title: 'Tax Sentiment Analysis',
    short: 'Sentiment analysis of 10,000+ hours of tax-related data on the Stanford GPU cluster (Yens).',
    summary:
      'Ran a tax sentiment analysis on more than 10,000 hours of data using the Stanford GSB GPU cluster (Yens), fine-tuning FinBERT and RoBERTa models. Built on the Stanford GSB DARC program, which covered SLURM batch jobs, GPU workflows, Python, and LLM APIs.',
    status: 'AI & computational research',
    people: 'Stanford GSB, Yens GPU cluster',
    peopleLabel: 'Resources',
    org: 'Stanford GSB',
    category: 'Policy work',
    visual: 5,
    seed: 3.3,
  },
  {
    id: 'lbt-dashboard',
    track: 'fiscal',
    title: 'Local Business Tax Dashboard',
    short: 'Covers 100 Central California municipalities. Presented to CDTFA Director Nick Maduros and brought to Sacramento.',
    summary:
      'A municipal finance dashboard covering 100 municipalities in Central California, with tools for estimating taxation structures and comparing how confidential tax structures are used in other municipalities. Presented to Nick Maduros, Director of the California Department of Tax and Fee Administration (CDTFA), and brought to Sacramento to advise the California Department of Finance.',
    status: 'Presented to CDTFA Director Nick Maduros · Brought to Sacramento',
    people: 'Arnav Singhal, lead researcher · Stanford GSB Tax Lab',
    peopleLabel: 'Team',
    org: 'Stanford GSB',
    category: 'Policy work',
    visual: 4,
    seed: 8.1,
  },
  {
    id: 'los-gatos',
    track: 'fiscal',
    title: 'Taxation Modeling for the Town of Los Gatos',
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
    summary: 'An evaluation of long-term funding mechanisms for affordable housing, prepared for the Santa Clara County District 5 Supervisor’s Office.',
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

export const media = [
  {
    outlet: 'NPR',
    title: 'Where Do Coyotes Live in Silicon Valley? These Teens Are Mapping Their Movements',
    when: 'December 5, 2025',
    url: 'https://www.kqed.org/science/1999491/where-do-coyotes-live-in-silicon-valley-these-teens-are-mapping-their-movements',
  },
  {
    outlet: 'NBC Bay Area',
    title: 'Television segment on the Silicon Valley Wildlife Group',
    when: 'Video clip',
    url: 'https://drive.google.com/file/d/1686h6ivw0MAwC6dePY0jAlNb1IJWLRa8/view',
  },
  {
    outlet: 'SFGate',
    title: 'Blue-eyed coyotes photographed in the Bay Area',
    when: 'Article',
    url: 'https://www.sfgate.com/local/article/blue-eyed-coyotes-bay-area-photography-sighting-21089560.php',
  },
  {
    outlet: 'The Mercury News',
    title: 'Los Gatos teenagers use photos, website to track wildlife and educate public',
    when: 'July 23, 2025',
    url: 'https://www.mercurynews.com/2025/07/23/los-gatos-teenagers-use-photos-website-to-track-wildlife-and-educate-public/',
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
    title: 'Urban and Spatial Economics',
    kicker: 'Infrastructure, land use & the environment',
    body: 'How the built environment allocates space. I use large-scale occurrence data and geospatial models to measure how impervious cover, transportation networks, and green infrastructure shape connectivity across metropolitan regions.',
    methods: ['Geospatial modeling', 'Occurrence data', 'Connectivity analysis', 'Econometrics'],
  },
  {
    id: 'fiscal',
    num: '02',
    title: 'Public Economics',
    kicker: 'Local taxation, fiscal risk & firm behavior',
    body: 'How local governments raise revenue and how firms respond. I study tax-base concentration and revenue volatility, estimate firm responses to local taxation, and design tax structures that account for uncertainty in those responses.',
    methods: ['Administrative tax data', 'ETI estimation', 'Monte Carlo simulation', 'Concentration indices'],
  },
]
