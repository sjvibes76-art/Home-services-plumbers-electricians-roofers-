export type TradeCategory = 'plumbing' | 'electrical' | 'roofing';

export interface ServiceItem {
  slug: string;
  trade: TradeCategory;
  tradeLabel: string;
  title: string;
  shortDesc: string;
  heroImage: string;
  startingPrice: number;
  estimatedDuration: string;
  warranty: string;
  included: string[];
  warningSigns: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  trade: TradeCategory;
  tradeLabel: string;
  neighborhood: string;
  duration: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  specs: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  neighborhood: string;
  trade: TradeCategory;
  tradeLabel: string;
  rating: number;
  platform: 'Google' | 'Yelp' | 'Angi' | 'BBB';
  date: string;
  servicePerformed: string;
  quote: string;
  projectImage?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Maintenance Tips' | 'Warning Signs' | 'Storm Prep' | 'Energy Saving';
  tradeLabel: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export interface MaintenancePlan {
  id: string;
  name: string;
  priceAnnual: number;
  priceMonthly: number;
  tagline: string;
  recommended?: boolean;
  features: string[];
}

// =============================================================================
// EASY-TO-EDIT BRAND CONFIGURATION
// Swap the fields below to customize this website for your local company.
// =============================================================================
export const BRAND_CONFIG = {
  businessName: 'Ironclad Home Services',
  shortName: 'Ironclad',
  tagline: 'Fast. Fair. Fixed Right.',
  businessTypeLabel: 'Plumbing · Electrical · Roofing',
  cityState: 'Austin, TX',
  serviceAreaHeadline: 'Austin, TX and Surrounding Central Texas Areas',
  phoneDisplay: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  smsHref: 'sms:+15551234567',
  email: 'dispatch@ironcladhomeservices.com',
  emailHref: 'mailto:dispatch@ironcladhomeservices.com',
  officeAddress: '4820 S Congress Ave, Suite 210, Austin, TX 78745',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=4820+S+Congress+Ave+Austin+TX+78745',
  officeHours: 'Office Mon–Sat 7:00 AM – 7:00 PM',
  emergencyHours: 'Emergency Service 24/7',
  licenseNumber: 'TX Plumbing #M-41092 · Electrical #TECL-34819 · Roofing #RCAT-08312',
  insuranceStatement: 'Licensed, Bonded & $2M Insured',
  promoBanner: {
    discountAmount: '$50 Off',
    discountCode: 'SAVE50',
    discountTitle: '$50 Off Your First Service',
    discountDetails: 'Valid on any plumbing, electrical, or roofing repair over $250.',
    financingHeadline: '0% APR Financing Available for 12 Months',
    financingDetails:
      'Fast soft-credit approval for water heaters, panel upgrades, repiping, and full roof replacements.',
  },
  socialLinks: [
    { name: 'Google Business', url: 'https://www.google.com/maps', short: 'Google' },
    { name: 'Yelp', url: 'https://www.yelp.com', short: 'Yelp' },
    { name: 'Angi', url: 'https://www.angi.com', short: 'Angi' },
    { name: 'Facebook', url: 'https://www.facebook.com', short: 'Facebook' },
    { name: 'Instagram', url: 'https://www.instagram.com', short: 'Instagram' },
    { name: 'YouTube', url: 'https://www.youtube.com', short: 'YouTube' },
  ],
};

export const SITE_IMAGES = {
  heroTechnician: '/src/assets/images/hero_technician_team_1797533250628.jpg',
  plumbingBathroom: '/src/assets/images/plumbing_modern_bathroom_1797533250166.jpg',
  electricalPanel: '/src/assets/images/electrical_panel_upgrade_1797533252245.jpg',
  roofingExterior: '/src/assets/images/roofing_architectural_shingles_1797533250943.jpg',
  beforeWaterHeater: '/src/assets/images/project_before_repair_1797533253791.jpg',
  afterWaterHeater: '/src/assets/images/project_after_upgrade_1797533250363.jpg',
};

export const STATS_COUNTERS = [
  { label: 'Jobs Completed', value: 18400, suffix: '+' },
  { label: '5-Star Reviews', value: 2340, suffix: '+' },
  { label: 'Years in Business', value: 22, suffix: ' yrs' },
  { label: 'Avg. Emergency Response', value: 54, suffix: ' min' },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'leak-detection-repair',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    title: 'Leak Detection & Pipe Repair',
    shortDesc:
      'Acoustic slab leak tracing, pinhole copper repair, and main shutoff valve replacements with zero guesswork.',
    heroImage: SITE_IMAGES.plumbingBathroom,
    startingPrice: 165,
    estimatedDuration: '1–3 hours',
    warranty: '1-Year Parts & Labor Warranty',
    included: [
      'Electronic acoustic and thermal moisture leak pinpointing',
      'Pressure testing of hot and cold residential supply lines',
      'Precision copper, PEX-A, or brass fitting repair',
      'Drywall access cut protection and full area cleanup',
    ],
    warningSigns: [
      'Unexplained spike in your monthly Austin Water bill',
      'Warm spots on tile or hardwood flooring',
      'Sound of running water when all fixtures are turned off',
      'Musty odors or bubbling paint near baseboards',
    ],
    process: [
      { step: '01. Isolate & Test', detail: 'We test static water pressure and isolate zones to locate the active line loss.' },
      { step: '02. Non-Invasive Pinpoint', detail: 'Acoustic sensors and thermal imaging mark the exact repair point before any opening.' },
      { step: '03. Upfront Flat Quote', detail: 'You approve a written dollar-exact repair quote before tools touch the pipe.' },
      { step: '04. Permanent Repair', detail: 'Code-compliant repair tested at operating pressure and backed by our 1-year guarantee.' },
    ],
    faqs: [
      {
        q: 'Can you locate a slab leak without tearing up my floors?',
        a: 'Yes. Our ultrasonic and thermal diagnostic tools isolate leaks within inches before we recommend a spot repair or targeted reroute.',
      },
      {
        q: 'Do you carry brass shutoff valves on the truck?',
        a: 'Every Ironclad plumbing truck stocks quarter-turn ball valves, Type L copper, and expansion PEX-A fittings for same-day completion.',
      },
    ],
  },
  {
    slug: 'drain-cleaning-hydro-jetting',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    title: 'Drain Cleaning & Hydro-Jetting',
    shortDesc:
      'Heavy-duty cabling, sewer camera inspections, and 4,000 PSI hydro-jetting to clear stubborn roots and grease.',
    heroImage: SITE_IMAGES.afterWaterHeater,
    startingPrice: 129,
    estimatedDuration: '1–2 hours',
    warranty: '90-Day Clear Drain Guarantee',
    included: [
      'Full cleanout access inspection and flow diagnostics',
      'Motorized auger clearing or high-pressure hydro-jetting',
      'HD sewer line video inspection on main line backups',
      'Shoe covers, floor mats, and sanitized work zone',
    ],
    warningSigns: [
      'Multiple drains gurgling or backing up simultaneously',
      'Recurring sink or shower clogs within weeks of snaking',
      'Sewage odor coming from floor drains or yard cleanouts',
      'Slow drainage throughout the lowest floor of the home',
    ],
    process: [
      { step: '01. Access & Assess', detail: 'Locate main cleanout or fixture trap and evaluate blockage severity.' },
      { step: '02. Camera Scope', detail: 'When needed, we feed a live fiber-optic camera to see roots, scale, or bellies.' },
      { step: '03. Clear & Scour', detail: 'Mechanical rooter or hydro-jet scours pipe walls back to full diameter.' },
      { step: '04. Flow Verification', detail: 'Final camera pass and multi-fixture flush verify smooth drainage.' },
    ],
    faqs: [
      {
        q: 'Is hydro-jetting safe for older residential pipes?',
        a: 'We always camera-inspect older cast iron or clay lines first to verify pipe wall integrity and dial in safe PSI.',
      },
      {
        q: 'Do you offer emergency same-day backup clearing?',
        a: 'Yes, our drain dispatch operates 24/7 for active main sewer backups.',
      },
    ],
  },
  {
    slug: 'water-heaters-tankless',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    title: 'Water Heaters & Tankless Systems',
    shortDesc:
      'Same-day gas and electric tank replacements plus high-efficiency Navien & Rinnai tankless installations.',
    heroImage: SITE_IMAGES.afterWaterHeater,
    startingPrice: 245,
    estimatedDuration: '2–5 hours',
    warranty: 'Up to 12-Year Manufacturer + 2-Year Labor',
    included: [
      'Code-compliant thermal expansion tank and drip pan installation',
      'New brass shutoff valve, sediment trap, and braided stainless lines',
      'Full City of Austin permit filing and haul-away of old unit',
      'Descaling flush service and temperature calibration',
    ],
    warningSigns: [
      'Rust-tinted hot water or metallic taste from taps',
      'Popping or rumbling sediment noises inside the tank',
      'Moisture pooling around the base pan or T&P relief pipe',
      'Tank age exceeding 9–11 years with inconsistent temperatures',
    ],
    process: [
      { step: '01. Load Sizing', detail: 'Calculate household peak GPM flow and recovery needs.' },
      { step: '02. Code Review', detail: 'Check venting, gas line capacity, and pan drain compliance.' },
      { step: '03. Clean Installation', detail: 'Install unit with neat copper manifold and isolation valves.' },
      { step: '04. Haul-Away & Walkthrough', detail: 'Dispose of old tank and walk you through digital controls.' },
    ],
    faqs: [
      {
        q: 'Can you replace a failed water heater the same day?',
        a: 'Yes. We stock standard 40- and 50-gallon units and tankless systems locally for same-day installation.',
      },
      {
        q: 'Is switching to tankless worth it?',
        a: 'Tankless units provide endless hot water, last 18–20 years, and reduce standby gas heating losses.',
      },
    ],
  },
  {
    slug: 'whole-home-repiping',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    title: 'Whole-Home Repiping (PEX & Copper)',
    shortDesc:
      'Replace aging galvanized or polybutylene plumbing with clean, quiet Type-A PEX or Type-L copper piping.',
    heroImage: SITE_IMAGES.plumbingBathroom,
    startingPrice: 3800,
    estimatedDuration: '2–4 days',
    warranty: '25-Year Piping & Workmanship Warranty',
    included: [
      'Complete removal or abandonment of failing supply lines',
      'New PEX-A expansion manifold or soldered Type-L copper system',
      'New quarter-turn angle stops at every sink and toilet',
      'Drywall patching, texture matching, and municipal inspection',
    ],
    warningSigns: [
      'Low water pressure whenever two showers run at once',
      'Repeated pinhole leaks in copper or rusty galvanized water',
      'Homes built before 1995 with original polybutylene gray pipes',
      'Visible green corrosion on exposed utility room joints',
    ],
    process: [
      { step: '01. Home Walk-Through', detail: 'Map all wet walls, fixture counts, and main service entry.' },
      { step: '02. Protected Prep', detail: 'Floor runners, plastic zip-walls, and daily water restoration plans.' },
      { step: '03. Precision Repipe', detail: 'Install new color-coded lines with dedicated shutoffs.' },
      { step: '04. Patch & Inspect', detail: 'Pressure test to 80+ PSI, pass city inspection, and patch drywall.' },
    ],
    faqs: [
      {
        q: 'Will we be without water overnight during a repipe?',
        a: 'Never. We restore cold and hot water to your kitchen and primary bath by the end of each workday.',
      },
      {
        q: 'PEX-A or copper — which is better for Texas water?',
        a: 'Both perform great, though Uponor PEX-A resists hard-water scale and freeze expansion remarkably well.',
      },
    ],
  },
  {
    slug: 'electrical-panel-upgrades',
    trade: 'electrical',
    tradeLabel: 'Electrical',
    title: '200A Electrical Panel Upgrades',
    shortDesc:
      'Safe heavy-ups, Federal Pacific / Zinsco replacements, whole-home surge protection, and NEC code compliance.',
    heroImage: SITE_IMAGES.electricalPanel,
    startingPrice: 1850,
    estimatedDuration: '4–8 hours',
    warranty: '5-Year Panel Workmanship Warranty',
    included: [
      'Load calculation and utility coordination with Austin Energy',
      'New 200-amp copper busbar main breaker load center',
      'Two 8-foot copper ground rods and water-main bonding',
      'Type 1/2 whole-home surge protector and typed circuit directory',
    ],
    warningSigns: [
      'Breakers tripping frequently when appliances or AC start',
      'Outdated 60A/100A panel with no room for new circuits',
      'Warm panel cover, buzzing sounds, or scorched busbars',
      'Legacy Federal Pacific (FPE), Zinsco, or fuse box panels',
    ],
    process: [
      { step: '01. Load & Permit', detail: 'Perform NEC load calculation and pull electrical permit.' },
      { step: '02. Safe Disconnect', detail: 'Coordinate utility meter pull and secure work boundary.' },
      { step: '03. Clean Panel Build', detail: 'Terminate labeled conductors neatly with torque-verified lugs.' },
      { step: '04. City Inspection', detail: 'Pass municipal inspection and restore full power same day.' },
    ],
    faqs: [
      {
        q: 'How long is my power turned off during a panel upgrade?',
        a: 'Usually 4 to 6 hours during the daytime while our Master Electrician team builds and inspects the new gear.',
      },
      {
        q: 'Does a 200A panel support an EV charger and future heat pump?',
        a: 'Yes, 200 amps gives ample capacity for EV charging, modern HVAC, and kitchen induction ranges.',
      },
    ],
  },
  {
    slug: 'wiring-lighting-ev-generators',
    trade: 'electrical',
    tradeLabel: 'Electrical',
    title: 'Wiring, Lighting, EV Chargers & Generators',
    shortDesc:
      'Level 2 EV wall connectors, recessed LED lighting, GFCI/AFCI safety wiring, and standby generator transfer switches.',
    heroImage: SITE_IMAGES.electricalPanel,
    startingPrice: 185,
    estimatedDuration: '1–4 hours',
    warranty: '2-Year Electrical Workmanship Warranty',
    included: [
      'Dedicated 50A/60A circuit wiring for Tesla, Rivian, or universal EVSE',
      'Recessed wafer LED installation and dimmer switch upgrades',
      'Whole-home interlock kits or automatic standby transfer switches',
      'Thermal breaker testing and outlet polarity verification',
    ],
    warningSigns: [
      'Flickering lights when HVAC compressor or microwave cycles',
      'Two-prong ungrounded outlets or loose wall receptacles',
      'Using extension cords for garage EV charging or space heaters',
      'No GFCI protection in bathrooms, kitchens, or exterior outlets',
    ],
    process: [
      { step: '01. Circuit Audit', detail: 'Inspect panel capacity and route path from panel to garage/living space.' },
      { step: '02. Upfront Estimate', detail: 'Transparent flat-rate quote covering wire gauge, breakers, and hardware.' },
      { step: '03. Tidy Installation', detail: 'Concealed routing or neat EMT conduit with clean wall finishes.' },
      { step: '04. Load Test', detail: 'Verify voltage drop, ground fault trip response, and charger operation.' },
    ],
    faqs: [
      {
        q: 'Do you install customer-supplied EV chargers?',
        a: 'Yes, we install Tesla Wall Connectors, ChargePoint, Wallbox, and Rivian chargers or supply them directly.',
      },
      {
        q: 'Can you add a portable generator inlet plug to my panel?',
        a: 'Yes! A 50-amp generator inlet with an approved mechanical interlock safely powers essential circuits during outages.',
      },
    ],
  },
  {
    slug: 'roof-repair-replacement',
    trade: 'roofing',
    tradeLabel: 'Roofing',
    title: 'Roof Repair, Replacement & Storm Restoration',
    shortDesc:
      'Class 4 impact-resistant architectural shingles, standing-seam metal roofs, leak flashing repair, and seamless gutters.',
    heroImage: SITE_IMAGES.roofingExterior,
    startingPrice: 325,
    estimatedDuration: '2 hours – 2 days',
    warranty: '10-Year Workmanship + Manufacturer Lifetime Shingle',
    included: [
      '21-point photo-documented roof, attic decking, and flashing audit',
      'Ice & water shield in valleys, synthetic underlayment, and ridge venting',
      'Pipe boot, chimney step-flashing, and wind-lifted shingle repair',
      'Magnetic nail sweep across driveways, walkways, and lawn',
    ],
    warningSigns: [
      'Ceiling water rings, damp attic rafters, or daylight around vents',
      'Shingle granules piling up inside gutter downspouts',
      'Curling shingle tabs, hail bruises, or missing ridge caps',
      'Roof system over 15–18 years old after Texas hailstorms',
    ],
    process: [
      { step: '01. Photo Inspection', detail: 'Detailed drone and physical roof inspection with clear photos.' },
      { step: '02. Scope & Options', detail: 'Honest comparison between targeted repair and full replacement.' },
      { step: '03. Weather-Tight Build', detail: 'Tear-off, decking check, synthetic felt, and Precision nailing.' },
      { step: '04. Clean Sweep', detail: 'Multi-pass magnetic nail sweep and gutter cleanout.' },
    ],
    faqs: [
      {
        q: 'Will you tell me honestly if a repair will fix my leak instead of a full roof?',
        a: 'Always. Over 40% of our roofing calls are solved with a targeted flashing, valley, or boot repair under $650.',
      },
      {
        q: 'Do you help document storm or hail damage for insurance?',
        a: 'Yes. We provide complete date-stamped photo documentation and meet adjusters on-site to verify every slope.',
      },
    ],
  },
  {
    slug: 'seamless-gutters-inspections',
    trade: 'roofing',
    tradeLabel: 'Roofing',
    title: 'Seamless Gutters, Guards & Roof Tune-Ups',
    shortDesc:
      'Custom-extruded 6-inch seamless aluminum gutters, leaf guards, fascia repair, and annual preventative roof tune-ups.',
    heroImage: SITE_IMAGES.roofingExterior,
    startingPrice: 195,
    estimatedDuration: '2–6 hours',
    warranty: '5-Year Gutter & Seam Warranty',
    included: [
      'On-site roll-formed 6-inch seamless aluminum gutter fabrication',
      'Hidden heavy-duty structural hangers spaced every 24 inches',
      'Resealing exposed roof nail heads, vents, and skylight curbs',
      'Downspout extension routing away from foundation slabs',
    ],
    warningSigns: [
      'Water spilling over eaves during heavy Central Texas rainstorms',
      'Soil erosion or pooling right next to your home foundation',
      'Sagging gutter sections or leaking mitered corners',
      'Cracked neoprene pipe boots visible from the ground',
    ],
    process: [
      { step: '01. Pitch Measurement', detail: 'Laser-level slope check along fascia boards.' },
      { step: '02. Custom Extrusion', detail: 'Continuous seamless runs extruded to exact wall lengths.' },
      { step: '03. Secure Mounting', detail: 'Hidden bracket screws into rafter tails for high storm loads.' },
      { step: '04. Flow Test', detail: 'Hose test every corner and downspout outlet.' },
    ],
    faqs: [
      {
        q: 'Why 6-inch gutters instead of standard 5-inch?',
        a: 'Texas downpours dump high volume fast; 6-inch gutters with 3x4 downspouts handle roughly 40% more water.',
      },
      {
        q: 'Do gutter guards work with live oak leaves?',
        a: 'Micro-mesh stainless guards block oak tassels and leaves while allowing heavy rainwater straight through.',
      },
    ],
  },
];

export const PRICING_CARDS = [
  {
    trade: 'plumbing' as TradeCategory,
    tradeLabel: 'Plumbing',
    items: [
      { service: 'Drain Clearing (Standard Sink/Tub)', price: '$129', note: 'Includes cleanout snake & flow test' },
      { service: 'Leak Detection & Spot Pipe Repair', price: '$165', note: 'Acoustic pinpoint + copper/PEX repair' },
      { service: 'Toilet / Faucet / Disposal Install', price: '$185', note: 'Upfront labor + new supply line' },
      { service: 'Water Heater Tune-Up & Flush', price: '$149', note: 'Sediment flush + anode & valve check' },
      { service: '50-Gal Water Heater Replacement', price: '$1,690', note: 'Unit, pan, expansion tank & haul-away' },
    ],
  },
  {
    trade: 'electrical' as TradeCategory,
    tradeLabel: 'Electrical',
    items: [
      { service: 'Outlet / GFCI / Switch Diagnostic', price: '$119', note: 'Safety test + device replacement' },
      { service: 'Ceiling Fan or Chandelier Install', price: '$185', note: 'Fan-rated brace check included' },
      { service: 'Whole-Home Surge Protection', price: '$349', note: 'Type 1/2 surge suppressor installed' },
      { service: 'Level 2 EV Charger Circuit (240V)', price: '$695', note: 'Dedicated 50A/60A breaker & conduit' },
      { service: '200-Amp Main Panel Upgrade', price: '$1,850', note: 'Permit, grounding & utility coordination' },
    ],
  },
  {
    trade: 'roofing' as TradeCategory,
    tradeLabel: 'Roofing',
    items: [
      { service: '21-Point Roof & Attic Inspection', price: '$0', note: 'Free with repair or storm claim' },
      { service: 'Roof Tune-Up & Pipe Boot Reseal', price: '$195', note: 'Replaces cracked boots & seals nails' },
      { service: 'Targeted Shingle / Flashing Repair', price: '$325', note: 'Color-matched shingles + ice/water shield' },
      { service: '6-Inch Seamless Gutters (per ft)', price: '$14', note: 'Custom extruded on-site with hangers' },
      { service: 'Architectural Roof Replacement', price: '$8,900', note: 'Class 4 impact shingles + full warranty' },
    ],
  },
];

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'basic',
    name: 'Ironclad Basic',
    priceAnnual: 149,
    priceMonthly: 14,
    tagline: 'Essential annual checkups for one core system.',
    features: [
      '1 annual comprehensive inspection (Plumbing OR Electrical OR Roof)',
      '10% member discount on all standard repairs',
      'Waived dispatch fee during normal office hours',
      'Digital inspection report with photo log',
    ],
  },
  {
    id: 'plus',
    name: 'Ironclad Plus',
    priceAnnual: 249,
    priceMonthly: 22,
    tagline: 'Full-home protection across Plumbing, Electrical & Roofing.',
    recommended: true,
    features: [
      'Annual Plumbing, Electrical panel, AND Roof tune-up visits',
      'Priority same-day scheduling ahead of non-members',
      '15% member discount on repairs and upgrades',
      'Annual tank water heater sediment flush included',
      'Zero after-hours emergency dispatch surcharge',
    ],
  },
  {
    id: 'premium',
    name: 'Ironclad Shield Premium',
    priceAnnual: 399,
    priceMonthly: 35,
    tagline: 'Maximum coverage with drain cleaning & extended warranty.',
    features: [
      'All Ironclad Plus benefits for up to 2 HVAC/utility zones',
      '20% member discount on repairs and installations',
      '1 complimentary main sewer camera & drain clearing per year',
      'Guaranteed 45-minute priority emergency dispatch window',
      'Extended 3-year workmanship warranty on all covered work',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-tankless-barton',
    title: 'Corroded Tank to Navien Tankless Conversion',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    neighborhood: 'Barton Hills · Austin 78704',
    duration: '5 Hours',
    summary:
      'Replaced a failing 14-year-old leaking tank heater with a condensing tankless system, parallel copper manifold, sediment filter, and expansion tank.',
    beforeImage: SITE_IMAGES.beforeWaterHeater,
    afterImage: SITE_IMAGES.afterWaterHeater,
    beforeLabel: 'Rusted 50-Gal Tank & Oxidized Copper',
    afterLabel: 'Navien Tankless + Neat Copper Manifold',
    specs: ['96% Thermal Efficiency', '11.0 GPM Peak Flow', 'City Permit #PLM-90412'],
  },
  {
    id: 'proj-panel-mueller',
    title: '200-Amp Heavy-Up & Garage EV Charger',
    trade: 'electrical',
    tradeLabel: 'Electrical',
    neighborhood: 'Mueller · Austin 78723',
    duration: '6 Hours',
    summary:
      'Replaced an overloaded 100A legacy breaker box with a 200A Eaton copper-bus panel, whole-home surge protector, and hardwired 48A Level 2 EV charger.',
    beforeImage: SITE_IMAGES.beforeWaterHeater,
    afterImage: SITE_IMAGES.electricalPanel,
    beforeLabel: 'Overcrowded Legacy Utility Hookup',
    afterLabel: '200A Labeled Panel & EV Wall Connector',
    specs: ['200A Copper Busbar', '60A Dedicated EV Circuit', 'Whole-Home Type 2 Surge'],
  },
  {
    id: 'proj-roof-westlake',
    title: 'Class 4 Impact Roof & Matte Black Gutters',
    trade: 'roofing',
    tradeLabel: 'Roofing',
    neighborhood: 'West Lake Hills · 78746',
    duration: '2 Days',
    summary:
      'Completed hail-damage tear-off, replaced 4 sheets of rotted decking, and installed Class 4 charcoal architectural shingles with 6-inch seamless gutters.',
    beforeImage: SITE_IMAGES.beforeWaterHeater,
    afterImage: SITE_IMAGES.roofingExterior,
    beforeLabel: 'Storm-Damaged Eaves & Aging Roofline',
    afterLabel: 'Class 4 Shingles & Seamless 6" Gutters',
    specs: ['UL 2218 Class 4 Rated', '130 MPH Wind Rating', '6" Seamless Aluminum'],
  },
  {
    id: 'proj-bath-tarrytown',
    title: 'Primary Bath PEX Repipe & Fixture Finish',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    neighborhood: 'Tarrytown · Austin 78703',
    duration: '2 Days',
    summary:
      'Eliminated low water pressure and recurring pinhole leaks by repiping the bath suite in Uponor PEX-A and installing matte black rough-in valves.',
    beforeImage: SITE_IMAGES.beforeWaterHeater,
    afterImage: SITE_IMAGES.plumbingBathroom,
    beforeLabel: 'Galvanized Supply & Low Pressure',
    afterLabel: 'Full PEX-A Repipe & Modern Fixtures',
    specs: ['Uponor PEX-A Expansion', 'Pressure-Balanced Valves', '25-Year Piping Warranty'],
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Marcus & Elena Delgado',
    neighborhood: 'Circle C Ranch, Austin',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    rating: 5,
    platform: 'Google',
    date: 'October 2026',
    servicePerformed: 'Emergency Tankless Water Heater Install',
    quote:
      'Our old water heater burst at 6:30 AM before work. Ironclad shut the main off within 45 minutes, gave us an exact flat price on the tablet, and had our new tankless system running by 2 PM.',
    projectImage: SITE_IMAGES.afterWaterHeater,
  },
  {
    id: 'rev-2',
    name: 'Hannah Lindqvist',
    neighborhood: 'Hyde Park, Austin',
    trade: 'electrical',
    tradeLabel: 'Electrical',
    rating: 5,
    platform: 'Yelp',
    date: 'November 2026',
    servicePerformed: '200A Panel Upgrade + EV Charger',
    quote:
      'Two other contractors quoted vague ranges and 3-week waits. Ironclad pulled the permit, coordinated the Austin Energy disconnect, and left the neatest breaker wiring I have ever seen.',
    projectImage: SITE_IMAGES.electricalPanel,
  },
  {
    id: 'rev-3',
    name: 'David & Carla Whitfield',
    neighborhood: 'Round Rock, TX',
    trade: 'roofing',
    tradeLabel: 'Roofing',
    rating: 5,
    platform: 'Angi',
    date: 'September 2026',
    servicePerformed: 'Storm Roof Replacement & Gutters',
    quote:
      'After the spring hailstorm, they walked us through every photo from the attic and roof deck without pushy sales tactics. Crew finished in two days and swept the driveway clean.',
    projectImage: SITE_IMAGES.roofingExterior,
  },
  {
    id: 'rev-4',
    name: 'Trevor Callahan',
    neighborhood: 'Cedar Park, TX',
    trade: 'plumbing',
    tradeLabel: 'Plumbing',
    rating: 5,
    platform: 'BBB',
    date: 'August 2026',
    servicePerformed: 'Main Sewer Hydro-Jetting',
    quote:
      'They showed us the live sewer camera feed showing oak roots 40 feet out, cleared the line completely in under an hour, and honored the exact quote from the phone estimate.',
    projectImage: SITE_IMAGES.plumbingBathroom,
  },
  {
    id: 'rev-5',
    name: 'Priya Nair',
    neighborhood: 'South Lamar, Austin',
    trade: 'electrical',
    tradeLabel: 'Electrical',
    rating: 5,
    platform: 'Google',
    date: 'November 2026',
    servicePerformed: 'Generator Interlock & Recessed LEDs',
    quote:
      'Super respectful crew—wore boot covers, labeled every new switch cleanly, and walked me through testing the generator transfer interlock step by step.',
  },
  {
    id: 'rev-6',
    name: 'Greg Holloway',
    neighborhood: 'Dripping Springs, TX',
    trade: 'roofing',
    tradeLabel: 'Roofing',
    rating: 5,
    platform: 'Google',
    date: 'October 2026',
    servicePerformed: 'Chimney Flashing & Boot Repair',
    quote:
      'Another roofer told me I needed a $14,000 roof. Ironclad showed me a cracked lead pipe boot and separated flashing, fixed both for $345, and stopped the leak cold.',
  },
];

export const REVIEW_PLATFORMS = [
  { name: 'Google Reviews', score: '4.9 / 5.0', count: '1,480+ reviews' },
  { name: 'Yelp Verified', score: '4.8 / 5.0', count: '390+ reviews' },
  { name: 'Angi Super Service', score: '4.9 / 5.0', count: '320+ reviews' },
  { name: 'BBB Accredited', score: 'A+ Rating', count: 'Zero unresolved' },
];

export const SERVICE_AREAS_DATA = [
  {
    city: 'Central & South Austin',
    responseTime: '35–50 min dispatch',
    zips: ['78701', '78702', '78703', '78704', '78745', '78748', '78749'],
    highlights: 'Zilker, Barton Hills, South Congress, Circle C, Tarrytown, Travis Heights',
  },
  {
    city: 'North Austin & Mueller',
    responseTime: '40–55 min dispatch',
    zips: ['78723', '78751', '78752', '78756', '78757', '78758', '78759'],
    highlights: 'Hyde Park, Allandale, Mueller, Crestview, Arboretum, Domain',
  },
  {
    city: 'West Lake Hills & Lakeway',
    responseTime: '40–60 min dispatch',
    zips: ['78731', '78733', '78734', '78735', '78738', '78746'],
    highlights: 'Westlake, Rollingwood, Bee Cave, Barton Creek, Lakeway',
  },
  {
    city: 'Round Rock & Pflugerville',
    responseTime: '45–60 min dispatch',
    zips: ['78660', '78664', '78665', '78681'],
    highlights: 'Forest Creek, Teravista, Brushy Creek, Blackhawk',
  },
  {
    city: 'Cedar Park & Leander',
    responseTime: '45–65 min dispatch',
    zips: ['78613', '78641'],
    highlights: 'Twin Creeks, Buttercup Creek, Crystal Falls, Avery Ranch',
  },
  {
    city: 'Dripping Springs, Buda & Kyle',
    responseTime: '50–70 min dispatch',
    zips: ['78610', '78620', '78640'],
    highlights: 'Belterra, Headwaters, Sunfield, Plum Creek',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Sarah Morales',
    role: 'Lead Master Plumber',
    credentials: 'TX Master Plumber #M-41092 · 16 Years Experience',
    bio: 'Specializes in slab leak diagnostics, tankless manifolds, and residential whole-home repipes.',
    image: SITE_IMAGES.heroTechnician,
  },
  {
    name: 'Derrick Vance',
    role: 'Master Electrician & EV Lead',
    credentials: 'TX Master Electrician #ME-29841 · NEC Code Specialist',
    bio: 'Leads 200A service heavy-ups, standby generator transfer switches, and residential EV charging.',
    image: SITE_IMAGES.electricalPanel,
  },
  {
    name: 'Caleb Dawson',
    role: 'Roofing Operations Director',
    credentials: 'RCAT Licensed Roofer #08-312 · HAAG Certified Inspector',
    bio: 'Oversees storm restoration, Class 4 shingle installations, and seamless gutter engineering.',
    image: SITE_IMAGES.roofingExterior,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: '5-signs-your-water-heater-is-about-to-fail',
    title: '5 Early Warning Signs Your Water Heater Is About to Fail',
    category: 'Warning Signs',
    tradeLabel: 'Plumbing',
    date: 'November 18, 2026',
    readTime: '4 min read',
    author: 'Sarah Morales',
    authorRole: 'Lead Master Plumber',
    image: SITE_IMAGES.beforeWaterHeater,
    excerpt:
      'Catching sediment rumbling, rusty anode rods, and damp drip pans early prevents costly garage and hallway water damage.',
    sections: [
      {
        heading: '1. Popping or Knocking Sounds During Heating',
        body: 'Central Texas hard water leaves calcium deposits at the bottom of tank heaters. When water boils beneath hardened scale, you hear popping noises—meaning the tank steel is overheating and stressing welds.',
      },
      {
        heading: '2. Rust-Tinted Hot Water Only',
        body: 'If cold taps run clear while hot taps look brownish, your sacrificial anode rod is depleted and the interior steel lining is corroding.',
      },
      {
        heading: '3. Moisture Around the Drain Pan or T&P Valve',
        body: 'Even a slow drip from the temperature-and-pressure relief valve or base seam signals internal tank expansion stress or gasket failure.',
      },
    ],
  },
  {
    slug: 'do-you-need-a-200-amp-panel-for-an-ev-charger',
    title: 'Do You Need a 200-Amp Panel Upgrade for a Home EV Charger?',
    category: 'Energy Saving',
    tradeLabel: 'Electrical',
    date: 'November 4, 2026',
    readTime: '5 min read',
    author: 'Derrick Vance',
    authorRole: 'Master Electrician',
    image: SITE_IMAGES.electricalPanel,
    excerpt:
      'How a NEC load calculation determines whether your existing 100A/150A panel can support a 48A charger—or when a heavy-up makes sense.',
    sections: [
      {
        heading: 'Understanding Continuous Load Rules',
        body: 'EV chargers count as a continuous load under NEC Article 625, meaning a 48-amp wall connector requires a dedicated 60-amp breaker and 6 AWG copper wiring.',
      },
      {
        heading: 'When Load Management Solves It Without a Full Upgrade',
        body: 'If your home has gas heat and gas water heating, you may qualify for a smart load-management controller. If you have electric dryers, ranges, and heat pumps, a 200A upgrade keeps everything running safely.',
      },
    ],
  },
  {
    slug: 'texas-hail-storm-roof-checklist',
    title: 'Post-Storm Roof Checklist: What to Inspect From the Ground',
    category: 'Storm Prep',
    tradeLabel: 'Roofing',
    date: 'October 22, 2026',
    readTime: '4 min read',
    author: 'Caleb Dawson',
    authorRole: 'Roofing Operations Director',
    image: SITE_IMAGES.roofingExterior,
    excerpt:
      'Never climb a wet roof after hail or wind gusts. Check these five safe ground-level clues first before calling a certified inspector.',
    sections: [
      {
        heading: 'Check Downspout Splash Blocks for Granules',
        body: 'Heavy shingle grit washing out of downspouts after a storm indicates impact bruising that exposes asphalt to UV cracking.',
      },
      {
        heading: 'Inspect Soft Metal Vents and Gutters',
        body: 'Dents on aluminum ridge vents, turtle vents, and fascia trim provide clear proof of hail size and impact direction.',
      },
    ],
  },
  {
    slug: 'seasonal-pipe-freeze-and-shutoff-guide',
    title: 'How to Winterize Hose Bibs & Locate Your Main Water Shutoff',
    category: 'Maintenance Tips',
    tradeLabel: 'Plumbing',
    date: 'October 5, 2026',
    readTime: '3 min read',
    author: 'Sarah Morales',
    authorRole: 'Lead Master Plumber',
    image: SITE_IMAGES.afterWaterHeater,
    excerpt:
      'A 10-minute fall routine protects exterior copper bibs, attic tankless lines, and main shutoffs before sudden Texas cold snaps.',
    sections: [
      {
        heading: 'Disconnect Garden Hoses Every November',
        body: 'Even frost-free sillcocks burst inside wall cavities if water stays trapped behind a connected garden hose.',
      },
      {
        heading: 'Test Your Quarter-Turn Main Valve Twice a Year',
        body: 'If your home still has an older gate valve wheel that sticks, upgrading to a brass quarter-turn ball valve ensures you can stop water in two seconds.',
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Pricing & Estimates',
    q: 'Do you charge by the hour or upfront by the job?',
    a: 'We use flat-rate, upfront pricing—never open-ended hourly billing. After diagnosing the issue, your technician presents an exact written quote for your approval before starting work.',
  },
  {
    category: 'Pricing & Estimates',
    q: 'Is there a diagnostic fee for service calls?',
    a: 'Our standard dispatch and diagnostic visit is $69, which is completely waived when you approve the repair or are an Ironclad Plus/Shield maintenance member. Roof inspections and major project estimates are always free.',
  },
  {
    category: 'Warranties & Licensing',
    q: 'What warranty covers your plumbing, electrical, and roofing work?',
    a: 'Every standard repair includes our written 1-Year Parts & Labor Workmanship Warranty. Repipes carry a 25-year warranty, panel upgrades carry a 5-year workmanship warranty, and full roofs carry a 10-year workmanship warranty plus manufacturer coverage.',
  },
  {
    category: 'Warranties & Licensing',
    q: 'Are your technicians licensed, background-checked, and insured?',
    a: 'Yes. Every lead technician holds active Texas state trade licenses, passes nationwide background and drug screening, and is covered under our $2M general liability and workers’ compensation policies.',
  },
  {
    category: 'Emergency Response',
    q: 'How fast can you arrive for a 24/7 emergency?',
    a: 'Our average arrival time across Austin and surrounding suburbs is under 60 minutes for active water leaks, sparking electrical panels, or storm-breached roofs.',
  },
  {
    category: 'Permits & Payments',
    q: 'Do you pull city permits for water heaters, panels, and roofs?',
    a: 'Yes. We handle all municipal permit filings and coordinate city inspections directly so your home stays fully compliant for resale and insurance.',
  },
  {
    category: 'Permits & Payments',
    q: 'What payment options and financing do you accept?',
    a: 'We accept all major credit/debit cards, ACH bank transfer, checks, Apple Pay, and offer 0% APR financing for 12 months on qualifying projects over $1,000.',
  },
];

export const CAREERS_OPENINGS = [
  {
    id: 'job-journeyman-plumber',
    title: 'Licensed Journeyman / Master Plumber',
    department: 'Plumbing Division',
    type: 'Full-Time · Austin, TX',
    pay: '$85,000 – $135,000 / yr + Bonuses',
    summary:
      'Run residential service, slab leak repairs, and tankless installs in a fully stocked company Sprinter van with zero on-call burnout.',
  },
  {
    id: 'job-service-electrician',
    title: 'Residential Service Electrician (Journeyman)',
    department: 'Electrical Division',
    type: 'Full-Time · Austin, TX',
    pay: '$80,000 – $125,000 / yr + Spiffs',
    summary:
      'Perform 200A panel heavy-ups, EV charger installations, troubleshooting, and generator interlocks with clean tablet dispatching.',
  },
  {
    id: 'job-roof-technician',
    title: 'Roof Repair & Inspection Specialist',
    department: 'Roofing Division',
    type: 'Full-Time · Central Texas',
    pay: '$70,000 – $110,000 / yr',
    summary:
      'Conduct photo-documented roof inspections, flashing repairs, and storm restoration quality control.',
  },
  {
    id: 'job-apprentice-helper',
    title: 'Trade Apprentice (Plumbing / Electrical)',
    department: 'Apprenticeship Program',
    type: 'Full-Time · Paid Training',
    pay: '$22 – $28 / hr + License Sponsorship',
    summary:
      'Pair directly with Master technicians, earn paid hours toward your Texas license, and receive annual tool allowances.',
  },
  {
    id: 'job-dispatcher',
    title: 'Customer Care & Dispatch Coordinator',
    department: 'Office Operations',
    type: 'Full-Time · South Congress HQ',
    pay: '$23 – $29 / hr + Benefits',
    summary:
      'Answer homeowner calls with empathy, schedule urgent repairs efficiently, and keep customers updated with arrival texts.',
  },
];

export const MAINTENANCE_CHECKLIST_ITEMS = [
  { id: 'chk-1', season: 'Spring', trade: 'Roofing', task: 'Inspect attic ceilings after spring storms for damp rafters or staining' },
  { id: 'chk-2', season: 'Spring', trade: 'Roofing', task: 'Clear winter leaves from seamless gutters and check downspout extensions' },
  { id: 'chk-3', season: 'Spring', trade: 'Electrical', task: 'Press TEST and RESET on every bathroom, kitchen, and garage GFCI outlet' },
  { id: 'chk-4', season: 'Summer', trade: 'Plumbing', task: 'Inspect under-sink supply valves and washing machine braided hoses for bulges' },
  { id: 'chk-5', season: 'Summer', trade: 'Electrical', task: 'Verify whole-home surge protector indicator light in main breaker panel' },
  { id: 'chk-6', season: 'Fall', trade: 'Plumbing', task: 'Flush tank water heater sediment and test T&P relief valve operation' },
  { id: 'chk-7', season: 'Fall', trade: 'Plumbing', task: 'Locate and exercise main house water shutoff valve (quarter-turn check)' },
  { id: 'chk-8', season: 'Fall', trade: 'Roofing', task: 'Check neoprene plumbing vent boots and chimney flashing for sun cracks' },
  { id: 'chk-9', season: 'Winter', trade: 'Plumbing', task: 'Disconnect exterior garden hoses and install insulated hose bib covers' },
  { id: 'chk-10', season: 'Winter', trade: 'Electrical', task: 'Test smoke/carbon monoxide detectors and replace backup batteries' },
];
