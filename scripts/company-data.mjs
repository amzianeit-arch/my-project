// Central BTP company identity & site content configuration.
// Swap company name, phone, email, address, areas, projects, and reviews here
// and run `node scripts/build-site.mjs` to regenerate every static page cleanly.

export const COMPANY = {
  name: 'BTP Spaces',
  legalName: 'BTP Spaces — Construction & Civil Engineering',
  shortName: 'BTP Spaces',
  tagline: 'Construction & Civil Engineering',
  phoneDisplay: '+33 (0)1 40 00 00 00',
  phoneHref: 'tel:+33140000000',
  whatsappDisplay: '+33 (0)6 00 00 00 00',
  whatsappHref: 'https://wa.me/33600000000',
  email: 'contact@btp-spaces.com',
  emailHref: 'mailto:contact@btp-spaces.com',
  addressLine: 'Head Office — Industrial & Engineering Park, Your City',
  regionName: 'Your Region',
  hours: 'Monday to Friday, 8am to 6pm',
  year: '2026',
  leadDirector: 'our project director',
  siteDirector: 'our site engineering lead',
  socials: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/'
  }
};

export const AREAS_GROUPS = [
  {
    heading: 'Metropolitan hub and primary zone',
    places: ['Central District', 'North Industrial Park', 'West Business Quarter', 'East Logistics Zone', 'South Urban Sector', 'Riverside Tech Park']
  },
  {
    heading: 'Northern corridor & industrial valleys',
    places: ['Northern Corridor', 'Saint-Denis Sector', 'Roissy Logistics Belt', 'Cergy Enterprise Zone']
  },
  {
    heading: 'Western & southern engineering zones',
    places: ['La Défense Perimeter', 'Versailles Basin', 'Saclay Innovation Plateau', 'Massy Hub', 'Évry Industrial Park']
  },
  {
    heading: 'Eastern infrastructure & growth municipalities',
    places: ['Marne Valley', 'Créteil Sector', 'Meaux Basin', 'Melun Agglomeration']
  }
];

export const ALL_AREAS = AREAS_GROUPS.flatMap((g) => g.places);

export const SERVICES = [
  {
    slug: 'building-construction',
    navLabel: 'Building construction',
    shortTitle: 'Building Construction',
    heroTitle: 'Building construction for residential, commercial & industrial sites',
    heroSub: 'Complete main-contractor execution from deep foundations to turnkey handover',
    img: 'svc-building.jpg',
    imgAlt: 'Contemporary multi-storey brick, concrete and glazed building completed to specification',
    cardDesc: 'Deliver new residential, commercial, and industrial buildings engineered for long-term durability, thermal efficiency, and operational performance.',
    hubShortDesc: 'New-build residential blocks, commercial offices and industrial facilities built from foundations to handover.',
    bullets: [
      'Residential, commercial & industrial buildings',
      'Reinforced concrete & masonry superstructures',
      'Turnkey delivery from foundations to finishes'
    ],
    lede: 'A successful new-build project relies on disciplined site engineering, accurate structural execution, and seamless coordination across every construction trade.',
    introP1: 'At BTP Spaces, we deliver complete building construction works for private developers, commercial operators, public authorities, and property owners. Whether constructing multi-unit residential buildings, corporate facilities, or industrial units, our team manages every technical phase from ground preparation through to final commissioning.',
    introP2: 'Because primary structural works and envelope quality dictate how a building performs for decades, we focus on rigorous workmanship, transparent scheduling, and proactive site supervision at every milestone.',
    openingText: 'BTP Spaces executes new-build residential, commercial, and industrial construction projects across our operating regions. Reinforced concrete superstructures, structural masonry, building envelopes, and full internal fit-outs managed by one engineering-led contractor from technical survey to handover. Free site visit and detailed quotation.',
    scopeBullets: [
      'Preliminary site feasibility and technical survey',
      'Design coordination with architects and structural engineers',
      'Regulatory permits and technical control liaison',
      'Excavation, deep foundations and ground slabs',
      'Reinforced concrete frames, columns and floor slabs',
      'Structural masonry, facades and external cladding',
      'Roofing systems, waterproofing and high-performance glazing',
      'MEP first-fix and second-fix technical installations',
      'Internal partitions, screeds, finishes and external works',
      'Quality inspections, testing and turnkey handover'
    ],
    subTypes: [
      { title: 'Multi-Unit Residential Buildings', desc: 'Collective housing and residential developments built to modern acoustic, structural, and energy-efficiency standards.' },
      { title: 'Commercial & Office Facilities', desc: 'Flexible floorplates, architectural facades, and durable cores tailored to modern commercial operations.' },
      { title: 'Industrial & Logistics Units', desc: 'High-load floor slabs, wide-span steel or concrete portals, loading bays, and technical service yards.' },
      { title: 'Extensions & Vertical Additions', desc: 'Structural expansions and floor additions engineered to integrate safely with existing occupied buildings.' }
    ],
    stagesBullets: [
      'Topographical setting-out and earthworks',
      'Footings, piles, ground beams and drainage',
      'Vertical concrete cores, columns and load-bearing walls',
      'Weather-tight envelope, roofing and curtain walling',
      'Technical networks (electrical, HVAC, plumbing)',
      'Architectural finishes and commissioning sign-off'
    ],
    faqs: [
      { q: 'Can you build directly from our architect’s and structural engineer’s drawings?', a: 'Yes. Where architectural plans and structural calculations are already prepared, we price directly from your bill of quantities and technical drawings, while reviewing buildability with your design team.' },
      { q: 'Do you also offer complete design-and-build coordination?', a: 'Yes. If you are at the concept stage, we coordinate architectural drafting, structural engineering calculations, soil studies, and technical inspections under a single point of contact.' },
      { q: 'How do you price a new building construction project?', a: 'We never guess figures over the phone. Following a site visit and review of drawings or ground conditions, we issue a clear, itemised written quotation broken down by construction trade and stage.' },
      { q: 'How are timelines and site safety managed during construction?', a: 'Before breaking ground, you receive a phased construction programme with key structural milestones, dedicated site supervision, and strict HSE protocols across every crew on site.' }
    ],
    projectFilterTag: 'construction'
  },
  {
    slug: 'civil-engineering',
    navLabel: 'Civil engineering',
    shortTitle: 'Civil Engineering',
    heroTitle: 'Civil engineering structures & heavy concrete works',
    heroSub: 'Engineered retaining structures, bridges, culverts, basins and industrial foundations',
    img: 'svc-civil.jpg',
    imgAlt: 'Engineered concrete and steel civil structure showing precision geometry and span',
    cardDesc: 'Execute complex civil engineering structures, reinforced concrete works, retaining walls, and heavy foundations built to exacting tolerances.',
    hubShortDesc: 'Reinforced concrete civil structures, retaining walls, culverts, tanks and heavy industrial foundations.',
    bullets: [
      'Reinforced & prestressed concrete works',
      'Retaining walls, culverts & civil structures',
      'Engineered to strict Eurocode tolerances'
    ],
    lede: 'Civil engineering works demand absolute precision in formwork, steel reinforcement, concrete specification, and geotechnical execution.',
    introP1: 'BTP Spaces delivers dedicated civil engineering packages for infrastructure operators, industrial sites, municipalities, and commercial developments. From heavy machinery foundations and retaining walls to stormwater retention basins, culverts, and crossing structures, we execute demanding concrete and steel civil works.',
    introP2: 'Every civil structure begins with verified calculations, controlled material specifications, and methodical on-site quality assurance from excavation to curing.',
    openingText: 'BTP Spaces delivers civil engineering and heavy reinforced concrete works across our operating regions. Retaining structures, industrial foundations, culverts, water-retaining basins, and civil crossings executed with full engineering supervision and quality documentation. Free technical site visit.',
    scopeBullets: [
      'Geotechnical and structural interface verification',
      'Precision engineered formwork and falsework systems',
      'High-density rebar scheduling, fixing and inspection',
      'Pumped and architectural structural concrete pours',
      'Gravity, cantilever and anchored retaining walls',
      'Underground reinforced concrete tanks and retention basins',
      'Heavy plant foundations, pits and industrial slabs',
      'Bridge abutments, box culverts and access ramps',
      'Waterproofing membranes, expansion joints and protection',
      'As-built documentation and quality test records'
    ],
    subTypes: [
      { title: 'Retaining Walls & Slope Stabilisation', desc: 'Reinforced concrete L-walls, counterfort walls, gabions, and earth-retaining systems for split-level sites and infrastructure corridors.' },
      { title: 'Industrial & Heavy Plant Foundations', desc: 'High-capacity rafts, machine plinths, dynamic load foundations, and reinforced service trenches.' },
      { title: 'Hydraulic & Underground Structures', desc: 'Watertight stormwater attenuation tanks, pumping chambers, box culverts, and utility galleries.' },
      { title: 'Crossing Structures & Abutments', desc: 'Reinforced concrete bridge abutments, footbridge supports, underpasses, and structural decks.' }
    ],
    stagesBullets: [
      'Survey setting-out and formation verification',
      'Blinding concrete and waterproofing preparation',
      'Reinforcement cage assembly and cover checks',
      'Engineered shuttering and alignment verification',
      'Controlled concrete placement, compaction and curing',
      'Cube/cylinder strength verification and backfill'
    ],
    faqs: [
      { q: 'Do you coordinate concrete testing and structural sign-offs?', a: 'Yes. Reinforcement inspections prior to pouring, concrete slump checks, and compressive strength sampling are tracked and documented in coordination with the project’s structural engineer and technical controller.' },
      { q: 'Can you execute civil engineering packages within active industrial sites?', a: 'Yes. We frequently phase civil works around live industrial logistics, maintaining strict perimeter safety, traffic segregation, and scheduled shutdown windows.' },
      { q: 'What information do you need to quote a civil engineering package?', a: 'Structural drawings, geotechnical soil reports (where available), and a site inspection allow us to prepare an accurate bill of quantities and programme.' },
      { q: 'Do you handle both the earthworks and the concrete structure?', a: 'Yes. Executing excavation, temporary shoring, drainage, and reinforced concrete with one integrated BTP team eliminates interface delays between earthworks and civil trades.' }
    ],
    projectFilterTag: 'civil'
  },
  {
    slug: 'structural-works',
    navLabel: 'Structural works',
    shortTitle: 'Structural Works',
    heroTitle: 'Primary structural frames, steelwork & load-bearing alterations',
    heroSub: 'Safe propping, structural steel installation, underpinning and heavy masonry modifications',
    img: 'svc-structural.jpg',
    imgAlt: 'Multi-storey reinforced concrete structural frame and perimeter scaffolding during construction',
    cardDesc: 'Carry out primary concrete and steel structural works, load-bearing wall openings, underpinning, and structural strengthening safely.',
    hubShortDesc: 'Concrete and steel frames, load-bearing openings, temporary propping and underpinning.',
    bullets: [
      'Reinforced concrete & structural steel frames',
      'Load-bearing openings & temporary propping',
      'Underpinning & structural reinforcement'
    ],
    lede: 'Modifying or erecting the load-bearing structure of a building is the critical phase where engineering rigour matters most.',
    introP1: 'Whether erecting a new reinforced concrete superstructure or opening up load-bearing walls inside an existing commercial or residential building, BTP Spaces executes structural works with engineered temporary propping, certified steelwork, and full technical oversight.',
    introP2: 'We coordinate directly with structural engineers and technical inspection bodies so load paths, bearings, padstones, connections, and fire protection meet every regulatory requirement.',
    openingText: 'BTP Spaces specialises in primary structural works, steel beam installations, concrete framing, underpinning, and load-bearing alterations. Temporary shoring, structural engineering coordination, and certified execution managed under one team. Free technical site visit.',
    scopeBullets: [
      'Structural survey and load-path verification',
      'Temporary propping, needling and shoring design',
      'Controlled demolition of load-bearing masonry or concrete',
      'Fabricated structural steel beams, columns and portal frames',
      'Padstones, bearing plates and bolted/welded connections',
      'In-situ reinforced concrete columns, beams and transfer slabs',
      'Foundation underpinning and micropile coordination',
      'Carbon-fibre or steel structural floor strengthening',
      'Fire-rated encasement and corrosion protection',
      'Making good and structural completion documentation'
    ],
    subTypes: [
      { title: 'Reinforced Concrete Superstructures', desc: 'Cast-in-place columns, shear walls, beams, and composite floor slabs for multi-storey structures.' },
      { title: 'Structural Steel Framing & Portals', desc: 'Heavy RSJ/HEA/HEB steel beam installations, box frames, mezzanines, and wide-span roof structures.' },
      { title: 'Load-Bearing Alterations & Knock-Throughs', desc: 'Creating wide open-plan spans in existing masonry or concrete buildings with zero compromise on stability.' },
      { title: 'Underpinning & Foundation Strengthening', desc: 'Deepening or reinforcing existing foundations for vertical extensions, basements, or settlement remediation.' }
    ],
    stagesBullets: [
      'On-site structural verification and service isolation',
      'Installation and pre-loading of temporary structural props',
      'Controlled cutting and removal of load-bearing elements',
      'Crane or mechanical lifting of steel/concrete members',
      'Grouting, torqueing, load transfer and prop removal',
      'Fire protection boarding and plaster/masonry finishes'
    ],
    faqs: [
      { q: 'How do you know if a wall or column is load-bearing before work starts?', a: 'We inspect floor joist directions, slab bearings, upper-floor alignments, and original drawings during our site visit, and have a structural engineer verify calculations before any structural element is touched.' },
      { q: 'Can structural alterations be carried out in an occupied building?', a: 'In many cases, yes. Dust containment, phased propping, acoustic protection, and clearly scheduled breakthrough days keep disruption controlled and predictable.' },
      { q: 'Do you supply and lift the structural steelwork yourselves?', a: 'Yes. We procure fabricated steel to the engineer’s specification, manage lifting equipment and temporary works on site, and complete all bearings and fire protection.' },
      { q: 'Are structural calculations and compliance sign-offs included?', a: 'We work seamlessly with your appointed structural engineer or coordinate one on your behalf so calculations and completion inspections are fully documented.' }
    ],
    projectFilterTag: 'structural'
  },
  {
    slug: 'infrastructure-earthworks',
    navLabel: 'Infrastructure & earthworks',
    shortTitle: 'Infrastructure & Earthworks',
    heroTitle: 'Earthworks, utilities, drainage & site infrastructure (VRD)',
    heroSub: 'Bulk excavation, ground stabilisation, underground utility networks, roads and external works',
    img: 'svc-infra.jpg',
    imgAlt: 'Hydraulic excavator carrying out bulk earthworks and trenching on an infrastructure site',
    cardDesc: 'Prepare and connect development sites with precision earthworks, utility networks, stormwater drainage, access roads, and external works (VRD).',
    hubShortDesc: 'Bulk excavation, platform grading, underground utilities, drainage networks and road surfacing (VRD).',
    bullets: [
      'Bulk excavation, grading & soil stabilisation',
      'Stormwater, foul drainage & utility trenches',
      'Access roads, kerbing, paving & VRD works'
    ],
    lede: 'Every reliable building or civil asset rests on properly engineered groundworks, dry drainage, and durable site infrastructure.',
    introP1: 'BTP Spaces executes complete earthworks and VRD (Voirie et Réseaux Divers — roads and utility networks) packages for new developments, industrial yards, commercial parks, and residential plots. By handling ground preparation, underground services, and surfacing in house, we hand over clean, level, fully serviced platforms ready for superstructure teams or immediate operation.',
    introP2: 'Careful level control, proper sub-base compaction, and compliant utility separation prevent settlement and drainage failures down the line.',
    openingText: 'BTP Spaces executes bulk earthworks, site grading, underground drainage, utility trenches, and road infrastructure (VRD) across our operating regions. From initial topsoil strip to compacted road sub-bases and finished external surfacing, managed by one BTP team. Free site visit.',
    scopeBullets: [
      'Site clearance, topsoil stripping and bulk cut-and-fill',
      'Laser-guided platform grading and sub-base compaction',
      'Deep trenching with certified trench support systems',
      'Foul and stormwater sewer networks, manholes and interceptors',
      'Attenuation tanks, soakaways and sustainable drainage (SuDS)',
      'Ducting and trenches for water, power, telecoms and lighting',
      'Roadway sub-bases, heavy-duty yards and car parks',
      'Kerbing, channels, concrete hardstandings and asphalt surfacing',
      'Perimeter retaining edges, fencing and external landscaping prep',
      'Testing, CCTV drainage checks and as-laid network plans'
    ],
    subTypes: [
      { title: 'Bulk Earthworks & Building Platforms', desc: 'Cut-and-fill profiling, soil improvement, engineered fill compaction, and foundation excavation.' },
      { title: 'Drainage & Stormwater Management', desc: 'Gravity sewers, oil separators, attenuation basins, and high-capacity surface water drainage.' },
      { title: 'Underground Utility Networks', desc: 'Multi-utility trenching, draw pits, and compliant duct installations for power, water, gas, and fibre.' },
      { title: 'Roads, Yards & External Surfacing', desc: 'Access roads, heavy HGV turning yards, kerbs, pedestrian walkways, and permeable or asphalt paving.' }
    ],
    stagesBullets: [
      'Underground service detection and topographical survey',
      'Site strip, bulk excavation and spoil management',
      'Deep drainage installation and gradient testing',
      'Utility ducting, bedding and warning mesh placement',
      'Capping layer and granular sub-base compaction tests',
      'Kerbing, binder course and final wearing surface'
    ],
    faqs: [
      { q: 'How do you handle existing underground cables and pipes before digging?', a: 'Before any excavation starts, we review utility records, perform on-site cable and pipe scanning, and excavate trial holes safely where existing networks cross the works.' },
      { q: 'Do you manage spoil removal and aggregate supply?', a: 'Yes. We optimise cut-and-fill reuse on site where soil quality permits, and manage licensed haulage of surplus spoil alongside certified quarry aggregate deliveries.' },
      { q: 'Can you build heavy-duty yards for HGV and industrial traffic?', a: 'Yes. Sub-base thickness, reinforcement, concrete slab joints, or heavy-duty asphalt layers are specified according to your axle loads and traffic frequency.' },
      { q: 'Do you take care of main sewer and utility connection preparation?', a: 'We execute all private-side VRD networks up to the boundary connection chambers and coordinate directly with local utility providers for final tie-ins.' }
    ],
    projectFilterTag: 'infrastructure'
  },
  {
    slug: 'renovation-rehabilitation',
    navLabel: 'Renovation & rehabilitation',
    shortTitle: 'Renovation & Rehabilitation',
    heroTitle: 'Full building renovation & structural rehabilitation',
    heroSub: 'Transforming ageing residential, commercial and heritage structures into modern, high-performing buildings',
    img: 'svc-renovation.jpg',
    imgAlt: 'Rehabilitated multi-storey brick and contemporary balcony building in warm daylight',
    cardDesc: 'Rehabilitate and modernise complete buildings—combining structural reconfiguration, envelope upgrades, MEP renewal, and architectural finishes.',
    hubShortDesc: 'Heavy structural rehabilitation, facade upgrades, thermal retrofits and complete internal refurbishments.',
    bullets: [
      'Heavy structural & envelope rehabilitation',
      'Thermal insulation, facades & roof renewal',
      'Complete MEP & interior refurbishment'
    ],
    lede: 'Rehabilitating an existing building requires an experienced eye for how older structures behave—and how to integrate modern performance cleanly inside them.',
    introP1: 'BTP Spaces undertakes full-scale building renovations, structural rehabilitations, and change-of-use conversions across residential blocks, commercial properties, and older industrial or heritage assets. Rather than patching surfaces, we address the structure, envelope, technical services, and interior architecture together.',
    introP2: 'With one main contractor managing strip-out, structural alterations, facade thermal upgrades, new MEP systems, and interior finishes, owners avoid the friction and delays of juggling separate trades.',
    openingText: 'BTP Spaces delivers complete building renovation and structural rehabilitation projects. Strip-out, load-bearing reconfiguration, facade and roof thermal upgrades, full electrical and plumbing renewal, and high-specification interior finishes managed by one turnkey BTP team. Free site visit.',
    scopeBullets: [
      'Building pathology survey and strip-out back to structure',
      'Structural repairs, floor strengthening and layout openings',
      'Roof structure overhaul, weatherproofing and roof glazing',
      'External wall insulation (EWI), render and facade restoration',
      'High-performance window, curtain wall and door replacement',
      'Complete electrical rewiring, lighting and data networks',
      'Plumbing, heating, ventilation and sanitary installations',
      'Acoustic and fire-compartmentation upgrades',
      'Plasterboarding, screeds, joinery, flooring and decoration',
      'Snag-free commissioning and turnkey handover'
    ],
    subTypes: [
      { title: 'Whole-Building Refurbishment', desc: 'Taking tired or vacant properties back to bare structure and rebuilding them as modern, compliant spaces.' },
      { title: 'Change-of-Use & Adaptive Reuse', desc: 'Converting commercial, hospitality, or industrial buildings into multi-unit apartments or modern workspaces.' },
      { title: 'Facade & Thermal Envelope Upgrades', desc: 'External insulation, masonry restoration, cladding, and glazing upgrades that cut energy loss and transform kerb appeal.' },
      { title: 'Commercial & Interior Fit-Out', desc: 'Reconfiguring active or newly acquired commercial premises with structural openings, partitions, MEP, and bespoke joinery.' }
    ],
    stagesBullets: [
      'Controlled strip-out and structural exposure',
      'Primary structural repairs and new steel/concrete openings',
      'Roofing, external envelope insulation and glazing',
      'First-fix mechanical, electrical and plumbing networks',
      'Acoustic linings, drylining, screeds and plastering',
      'Joinery, architectural finishes, testing and handover'
    ],
    faqs: [
      { q: 'Is it better to rehabilitate an existing building or demolish and rebuild?', a: 'When the primary structure and foundations are sound, rehabilitation often saves significant programme time, embodied carbon, and demolition costs while preserving valuable plot footprint. We give you an honest technical assessment during our site visit.' },
      { q: 'How do you handle hidden surprises behind old walls or floors?', a: 'Where appropriate, we recommend targeted opening-up checks early and build clear contingency communication into the programme so any unforeseen structural defect is priced and resolved transparently.' },
      { q: 'Can you upgrade fire safety and acoustic separation during a conversion?', a: 'Yes. Multi-unit conversions and commercial refurbishments include full fire compartmentation, acoustic floor/wall assemblies, and compliant escape route upgrades.' },
      { q: 'Do I have one team managing all finishing and MEP trades?', a: 'Yes. You deal with one dedicated project manager from initial strip-out to the final coat of paint and electrical sign-off.' }
    ],
    projectFilterTag: 'renovation'
  },
  {
    slug: 'project-management',
    navLabel: 'Project management',
    shortTitle: 'Project Management',
    heroTitle: 'Turnkey BTP project management & site coordination',
    heroSub: 'Single-point accountability for programme, budget, engineering interfaces, HSE and quality control',
    img: 'svc-pm.jpg',
    imgAlt: 'Architectural and structural construction drawings with scale rule on site desk',
    cardDesc: 'Keep complex construction works on schedule and on budget with dedicated engineering coordination, trade management, and strict site supervision.',
    hubShortDesc: 'End-to-end site leadership, trade coordination, critical-path scheduling, budget tracking and HSE compliance.',
    bullets: [
      'Single dedicated point of contact',
      'Critical-path scheduling & cost control',
      'Engineering, regulatory & HSE coordination'
    ],
    lede: 'Construction projects succeed or stall on the quality of their planning, trade sequencing, and day-to-day leadership on site.',
    introP1: 'At BTP Spaces, project management is built into every contract we deliver—and available as a dedicated turnkey coordination service. Instead of leaving clients to chase architects, structural engineers, utility providers, and six separate subcontractors, we bring the entire build under one accountable leadership team.',
    introP2: 'You always know who is on site, which milestone is active this week, where the budget stands, and what decision comes next.',
    openingText: 'BTP Spaces provides turnkey construction project management and site supervision. From feasibility, technical drawings, and regulatory approvals through trade sequencing, HSE supervision, cost tracking, and final commissioning, you deal with one accountable engineering team. Free consultation and site visit.',
    scopeBullets: [
      'Pre-construction feasibility, buildability and risk review',
      'Itemised bill of quantities and transparent cost planning',
      'Coordination of architects, structural and geotechnical engineers',
      'Planning, building control and utility connection management',
      'Detailed master programme and weekly trade sequencing',
      'Site set-up, logistics, welfare and HSE enforcement',
      'Quality hold-points across foundations, structure and envelope',
      'Clear written client progress updates and variation control',
      'Pre-handover snagging, testing and commissioning verification',
      'Complete handover file and as-built technical records'
    ],
    subTypes: [
      { title: 'Turnkey Design-and-Build Delivery', desc: 'One contract and one team coordinating technical design, engineering approvals, construction, and commissioning.' },
      { title: 'Main-Contractor Site Supervision', desc: 'Full-time on-site leadership synchronizing in-house BTP crews and specialist technical trades.' },
      { title: 'Programme & Cost Discipline', desc: 'Phased critical-path tracking and transparent written quotations so budgets and handover dates remain predictable.' },
      { title: 'Regulatory, Quality & HSE Control', desc: 'Rigorous enforcement of structural inspections, workplace safety standards, and regulatory sign-offs.' }
    ],
    stagesBullets: [
      'Initial brief, site inspection and feasibility check',
      'Engineering coordination and itemised written quotation',
      'Pre-start programme, permits and site mobilisation',
      'Supervised structural, civil and envelope execution',
      'MEP integration, finishes and quality inspections',
      'Commissioning, documentation and clean handover'
    ],
    faqs: [
      { q: 'Who will be my day-to-day contact once the build begins?', a: 'You have a single dedicated project manager throughout the entire job, backed directly by our site lead on the ground—never passed around a call centre.' },
      { q: 'How often do we receive progress updates?', a: 'We hold scheduled weekly progress check-ins—on site or by phone/video with stage photography—so you always have clear visibility on milestones and upcoming decisions.' },
      { q: 'What happens if we want to adjust something during the project?', a: 'Any requested change is assessed for programme and cost impact in writing before the work is carried out, so there are never unexpected invoice surprises at the end.' },
      { q: 'Can you work alongside our existing architect or client representative?', a: 'Yes. We collaborate constructively with client-appointed architects, project surveyors, and structural engineers on projects of every scale.' }
    ],
    projectFilterTag: 'construction'
  }
];

export const PROJECTS = [
  {
    slug: 'multi-storey-commercial-structural-build',
    title: 'Multi-storey commercial hub: deep foundations to glazed facade',
    shortDesc: 'Full main-contractor delivery of a reinforced concrete commercial building, from bulk excavation and crane erection to curtain-wall handover.',
    heroSub: 'An urban commercial plot taken from raw groundworks and tower-crane concrete framing through to a finished high-performance architectural building.',
    tags: ['construction', 'structural', 'civil'],
    tagLabels: ['Building construction', 'Structural works', 'Civil engineering'],
    beforeImg: 'p1-before.jpg',
    beforeAlt: 'Multi-storey reinforced concrete frame wrapped in perimeter scaffolding with tower cranes on site',
    afterImg: 'p1-after.jpg',
    afterAlt: 'Completed commercial building exterior with crisp architectural facade and glazing',
    heroImg: 'p1-after.jpg',
    facts: [
      ['Initial state', 'Cleared urban brownfield plot requiring deep foundations and crane logistics'],
      ['Completed asset', 'Multi-storey commercial and office building with ground-level reception'],
      ['Primary structure', 'Cast-in-place reinforced concrete core, columns and post-tensioned floorplates'],
      ['Envelope & MEP', 'High-performance unitised glazing, thermal facade cladding and full HVAC/electrical plant'],
      ['External works', 'Underground utility tie-ins, stormwater attenuation and paved perimeter access']
    ],
    story: [
      'Delivering a multi-storey commercial building on a constrained urban footprint demands tight coordination between geotechnical foundations, structural concrete pours, and crane logistics from day one.',
      'Our BTP team managed the complete structural sequence—starting with site clearance, contiguous perimeter retention, and reinforced raft foundations before erecting the vertical slip-formed core and floor-by-floor column grids.',
      'As the lower levels reached full concrete strength, weather-tight facade framing and mechanical/electrical first-fix installations followed directly behind the structural crew, compressing the overall programme without crowding trades.',
      'The completed building was handed over on schedule with clean open-plan floorplates, abundant natural daylight, and full technical documentation.'
    ],
    stages: [
      { no: '01', title: 'Site establishment, excavation and foundation prep', photos: [['svc-infra.jpg', 'Bulk excavation and ground preparation on site'], ['phero-projects.jpg', 'Engineering team inspecting foundation formation and reinforcement']] },
      { no: '02', title: 'Reinforced concrete slabs and column cages', photos: [['phero-services.jpg', 'Concrete slab reinforcement and site crew preparation']] },
      { no: '03', title: 'Multi-storey superstructure and crane operations', photos: [['p1-before.jpg', 'Superstructure rising under scaffolding and crane coverage'], ['svc-structural.jpg', 'Reinforced concrete structural frame across upper levels'], ['p6-before.jpg', 'Tower crane operations during upper floor pours']] },
      { no: '04', title: 'Technical plant, MEP services and internal fit-out', photos: [['stage-mep.jpg', 'Electrical distribution and building systems installation'], ['stage-plant.jpg', 'Primary mechanical and hydraulic plant installation']] },
      { no: '05', title: 'Completed building and facade handover', photos: [['p1-after.jpg', 'Finished commercial facade and exterior handover']] }
    ],
    nextTitle: 'Planning a new commercial or residential build?',
    nextText: 'Every build starts with a technical conversation and a free site inspection to review access, ground conditions, and structural options.'
  },
  {
    slug: 'contemporary-residential-concrete-timber-build',
    title: 'Contemporary architectural residence: reinforced frame & envelope',
    shortDesc: 'Engineered reinforced concrete frame combined with architectural render, warm timber cladding, and wide-span structural glazing.',
    heroSub: 'From raw rebar cages and cast-in-place structural columns to a tranquil, light-filled contemporary architectural home.',
    tags: ['construction', 'structural'],
    tagLabels: ['Building construction', 'Structural works'],
    beforeImg: 'p2-before.jpg',
    beforeAlt: 'Reinforced concrete columns and vertical steel rebar assembly during structural phase',
    afterImg: 'p2-after.jpg',
    afterAlt: 'Finished contemporary building in crisp white render, warm timber accents and wide glazing',
    heroImg: 'p2-after.jpg',
    facts: [
      ['Initial state', 'Sloping plot requiring stepped foundations and long cantilevered spans'],
      ['Completed asset', 'Two-storey contemporary architectural building with landscaped terrace'],
      ['Primary structure', 'In-situ reinforced concrete columns, transfer beams and cantilevered roof slab'],
      ['External finishes', 'Through-colour silicone render, architectural timber cladding and minimal-frame sliding glass'],
      ['Site infrastructure', 'Perimeter drainage, utility trenches and paved forecourt']
    ],
    story: [
      'Clean contemporary architecture relies entirely on hidden structural work: slim roof lines and wide pillar-free glass corners require precise steel and concrete engineering behind the scenes.',
      'Working closely with the architectural and structural drawings, our team cast stepped strip and pad foundations, erected dense vertical rebar cages, and poured cantilevered transfer beams to carry the upper level cleanly over the main living terrace.',
      'Once the primary frame cured and passed structural inspection, external wall insulation, crisp through-colour render, and natural cedar detailing were installed to tight tolerances.',
      'The result is a calm, solid modern structure where indoor and outdoor spaces flow seamlessly together.'
    ],
    stages: [
      { no: '01', title: 'Technical drawings and setting out', photos: [['svc-pm.jpg', 'Architectural plans and structural setting-out review']] },
      { no: '02', title: 'Rebar cages and vertical concrete framing', photos: [['p2-before.jpg', 'Workers assembling reinforced concrete column rebar cages'], ['phero-services.jpg', 'Floor slab steel mesh and concrete preparation']] },
      { no: '03', title: 'Internal framing, MEP and joinery preparation', photos: [['feature-craft.jpg', 'Internal partition framing and service routing'], ['stage-carpentry.jpg', 'Precision timber cutting and architectural joinery work']] },
      { no: '04', title: 'Finished building, render and landscaping', photos: [['p2-after.jpg', 'Completed contemporary concrete, render and timber residence'], ['hero-main.jpg', 'Architectural exterior lit warmly at dusk']] }
    ],
    nextTitle: 'Building a bespoke architectural project?',
    nextText: 'Bring us your architect’s drawings—or talk to us early so we can advise on structural spans, groundworks, and build costs.'
  },
  {
    slug: 'wide-span-structural-steel-workspace',
    title: 'Wide-span structural steel frame & commercial workspace conversion',
    shortDesc: 'Heavy fabricated steel portal framing, on-site structural welding, and full glazed fit-out creating a column-free workspace.',
    heroSub: 'Replacing compartmentalised load-bearing bays with a wide-span structural steel frame and acoustic glazed interior.',
    tags: ['structural', 'renovation', 'construction'],
    tagLabels: ['Structural works', 'Renovation', 'Building construction'],
    beforeImg: 'p3-before.jpg',
    beforeAlt: 'On-site structural steel cutting and welding sparks during frame assembly',
    afterImg: 'p3-after.jpg',
    afterAlt: 'Completed open-span commercial workspace with exposed structural steel and full-height glazing',
    heroImg: 'p3-after.jpg',
    facts: [
      ['Initial state', 'Divided structural bays restricting floorplate layout and natural daylight'],
      ['Completed asset', 'Open-span commercial workspace, collaborative zones and acoustic meeting rooms'],
      ['Structural package', 'Temporary propping, load-bearing removals, fabricated steel beams and welded connections'],
      ['Interior & MEP', 'Exposed architectural steelwork, acoustic glazing, HVAC ductwork and LED task lighting'],
      ['Programme', 'Phased structural and fit-out execution managed by one site team']
    ],
    story: [
      'The brief called for a bright, column-free commercial floorplate inside a structure originally divided by heavy internal supports.',
      'After verifying foundation capacities and installing pre-loaded temporary shoring towers, our structural crew removed the redundant masonry bays and craned fabricated steel sections into place, completing all bolted and welded moment connections on site.',
      'Rather than hiding the new structure, the steel frame was treated with intumescent fire protection and architectural matte coating, becoming the defining visual feature of the workspace.',
      'Full mechanical ventilation, electrical distribution, acoustic glass partitions, and durable flooring completed the transformation.'
    ],
    stages: [
      { no: '01', title: 'Structural engineering review and temporary shoring', photos: [['stage-cad.jpg', 'Structural CAD frame verification'], ['phero-about.jpg', 'Site engineer checking connection details on drawings']] },
      { no: '02', title: 'Steel fabrication, lifting and on-site welding', photos: [['p3-before.jpg', 'Structural steel fabrication and welding on site']] },
      { no: '03', title: 'Electrical, HVAC and partition installation', photos: [['stage-mep.jpg', 'Electrical panel and building services first-fix']] },
      { no: '04', title: 'Completed open-span workspace', photos: [['p3-after.jpg', 'Finished commercial interior with exposed structural frame and glazing']] }
    ],
    nextTitle: 'Need structural openings or a steel frame package?',
    nextText: 'We handle calculations, temporary propping, steel fabrication, lifting, and full finishing under one roof.'
  },
  {
    slug: 'civic-facility-earthworks-civil-structure',
    title: 'Civic & technical facility: earthworks, civil concrete & metal envelope',
    shortDesc: 'Complete platform earthworks, VRD underground drainage, reinforced concrete substructure, and geometric metal facade.',
    heroSub: 'From bulk platform grading and crane substructure works to an angular, durable public and technical facility.',
    tags: ['civil', 'infrastructure', 'construction'],
    tagLabels: ['Civil engineering', 'Infrastructure & VRD', 'Building construction'],
    beforeImg: 'p4-before.jpg',
    beforeAlt: 'Tower crane and early site groundworks silhouette at dusk during substructure construction',
    afterImg: 'p4-after.jpg',
    afterAlt: 'Completed angular architectural concrete and metal-clad civic structure against clear sky',
    heroImg: 'p4-after.jpg',
    facts: [
      ['Initial state', 'Unserviced greenfield parcel requiring full platform grading and VRD tie-ins'],
      ['Completed asset', 'Public-facing technical facility with cantilevered upper volume and forecourt'],
      ['Earthworks & VRD', 'Bulk cut-and-fill, compacted granular platform, stormwater attenuation and utility ducts'],
      ['Civil & frame', 'Reinforced concrete retaining substructure supporting a long-span steel truss upper envelope'],
      ['Surfacing', 'Heavy-duty access road, kerbing and durable external hardstanding']
    ],
    story: [
      'Before a single column could rise on this site, extensive ground preparation and underground infrastructure were required to stabilise the platform and manage surface water runoff.',
      'Our earthworks crew stripped and graded the plot, installed deep stormwater attenuation networks and multi-utility ducting, and compacted the structural sub-base to verified bearing capacity.',
      'Above the reinforced concrete substructure and underground service basement, we erected a faceted structural frame clad in durable architectural metal panels designed for decades of low-maintenance service.',
      'Executing both the VRD civil package and the building superstructure with one BTP team eliminated handover gaps between groundworks and framing.'
    ],
    stages: [
      { no: '01', title: 'Platform earthworks and VRD trenching', photos: [['svc-infra.jpg', 'Excavator grading platform and digging utility trenches'], ['svc-vrd.jpg', 'Completed reinforced concrete basement and paved access deck']] },
      { no: '02', title: 'Substructure concrete and crane erection', photos: [['p4-before.jpg', 'Crane positioned over substructure works'], ['svc-civil.jpg', 'Precision curved and angular civil engineering concrete geometry']] },
      { no: '03', title: 'Completed angular envelope and external works', photos: [['p4-after.jpg', 'Finished civic building envelope and clean architectural lines']] }
    ],
    nextTitle: 'Planning earthworks, VRD or a civil structure?',
    nextText: 'Talk to our engineering team for a free site walkover and an integrated groundworks-to-superstructure quotation.'
  },
  {
    slug: 'full-building-structural-rehabilitation',
    title: 'Full structural strip-out, floor strengthening & interior rehabilitation',
    shortDesc: 'Complete internal strip-out back to bare structure, load-bearing openings, thermal envelope upgrade, and turnkey interior rebuild.',
    heroSub: 'Taking an ageing, compartmentalised property right back to its primary frame and rebuilding every technical and architectural layer.',
    tags: ['renovation', 'structural'],
    tagLabels: ['Renovation & rehabilitation', 'Structural works'],
    beforeImg: 'p5-before.jpg',
    beforeAlt: 'Builder cutting structural timber framing on site during full building strip-out',
    afterImg: 'p5-after.jpg',
    afterAlt: 'Finished bright open-plan rehabilitated living and working space with architectural finishes',
    heroImg: 'p5-after.jpg',
    facts: [
      ['Initial state', 'Outdated layout with structural partitions, ageing wiring/plumbing and poor thermal performance'],
      ['Completed asset', 'Open-plan, thermally upgraded property with renewed structure and bespoke finishes'],
      ['Structural works', 'Full strip-out, load-bearing wall removals, steel lintels and floor joist strengthening'],
      ['Technical renewal', 'Complete electrical rewire, modern heating/plumbing network and acoustic insulation'],
      ['Finishes', 'Drylining, plastering, architectural joinery, flooring and external glazing']
    ],
    story: [
      'Surface cosmetics achieve very little when a building’s layout, insulation, and technical services have reached the end of their life. The right approach here was a clean strip-out back to the load-bearing frame.',
      'Once the original structure was exposed and inspected, we installed engineered steel beams to open up the main floor, reinforced the upper timber and masonry bearings, and upgraded thermal and acoustic insulation across the entire envelope.',
      'New electrical, heating, and plumbing networks were routed cleanly inside the new framing before plastering, flooring, and custom joinery brought the interior to completion.',
      'Every trade was sequenced by one project manager from day one of strip-out through to final handover.'
    ],
    stages: [
      { no: '01', title: 'Full strip-out and structural framing', photos: [['p5-before.jpg', 'On-site framing work during primary strip-out'], ['feature-craft.jpg', 'Wall framing and structural partition preparation']] },
      { no: '02', title: 'First-fix electrical, plumbing and carpentry', photos: [['stage-mep.jpg', 'Complete electrical distribution renewal'], ['stage-carpentry.jpg', 'Joinery and sub-floor preparation']] },
      { no: '03', title: 'Completed interior and architectural finishes', photos: [['p5-after.jpg', 'Finished open-plan interior following full rehabilitation'], ['stage-finish.jpg', 'Completed exterior architectural presentation']] }
    ],
    nextTitle: 'Considering a full building renovation?',
    nextText: 'We will inspect the existing structure with you and set out a clear, realistic scope and written quotation.'
  },
  {
    slug: 'multi-unit-residential-redevelopment',
    title: 'Multi-unit residential redevelopment: concrete core & masonry facade',
    shortDesc: 'Heavy structural redevelopment delivering modern multi-unit apartments with brick-and-stone masonry facades and upgraded thermal performance.',
    heroSub: 'Coordinating multi-storey concrete frame works, crane logistics, and durable masonry envelope construction.',
    tags: ['construction', 'renovation', 'large'],
    tagLabels: ['Large projects', 'Building construction', 'Renovation'],
    beforeImg: 'p6-before.jpg',
    beforeAlt: 'Multi-storey concrete structure under construction with tower cranes at sunrise',
    afterImg: 'p6-after.jpg',
    afterAlt: 'Completed multi-unit residential facade in dark architectural brick, stone and recessed windows',
    heroImg: 'p6-after.jpg',
    facts: [
      ['Project type', 'Multi-unit residential construction and envelope redevelopment'],
      ['Primary structure', 'Reinforced concrete floor slabs, party walls and lift/stair cores'],
      ['Envelope', 'Insulated cavity masonry in dark architectural brick, stone upper courses and thermally broken windows'],
      ['Compliance', 'Full acoustic separation, fire compartmentation and modern energy performance'],
      ['Management', 'Turnkey BTP main-contractor delivery with single-point client reporting']
    ],
    story: [
      'Multi-unit residential developments demand rigorous repetition of quality across structure, acoustic separation, fire stopping, and weatherproofing.',
      'Our team executed the primary concrete frame and vertical circulation cores under full tower-crane logistics before closing the building envelope with insulated brickwork, dressed stone detailing, and high-performance acoustic glazing.',
      'Inside, each unit received independent metered MEP services, certified fire and sound compartmentation, and durable contemporary finishes ready for occupation.',
      'Strict milestone tracking kept structure, facade, and internal fit-out crews moving smoothly floor by floor.'
    ],
    stages: [
      { no: '01', title: 'Foundations and primary concrete superstructure', photos: [['phero-projects.jpg', 'Foundation inspection by site engineering team'], ['p6-before.jpg', 'Concrete superstructure and crane phase']] },
      { no: '02', title: 'Scaffolding, masonry facade and thermal envelope', photos: [['phero-why.jpg', 'Multi-crane and perimeter scaffolding envelope phase'], ['svc-renovation.jpg', 'Completed residential complex brickwork and balconies']] },
      { no: '03', title: 'Completed multi-unit masonry and glazing facade', photos: [['p6-after.jpg', 'Finished dark brick and stone multi-unit facade']] }
    ],
    nextTitle: 'Planning a multi-unit or commercial development?',
    nextText: 'Speak directly with our project engineering team to review drawings, site logistics, and tender pricing.'
  }
];

export const REVIEWS = [
  {
    title: 'Rigorous Site Management & Structural Quality',
    paragraphs: [
      'Finding a BTP contractor that genuinely respects both engineering drawings and agreed milestones makes all the difference. From the initial site survey through foundation pours and structural framing, communication was clear, direct, and well organised.',
      'Every phase—from temporary propping and steel installation to final envelope finishes—was supervised carefully on site. Having one dedicated project contact meant questions were answered the same day and the handover was clean and on schedule.'
    ],
    author: 'M. Laurent, Commercial Property Owner',
    featuredHome: true
  },
  {
    title: 'Transparent Quotation & Reliable Earthworks Team',
    paragraphs: [
      'We engaged the team for site earthworks, underground drainage, and reinforced concrete slab construction. The itemised quotation was straightforward with zero hidden extras, and the groundworks crew arrived on the exact morning scheduled.',
      'Levels, compaction, and drainage falls were checked methodically before pouring. A thoroughly professional civil and building team that we will gladly work with on our next phase.'
    ],
    author: 'R. Bernard, Industrial Operations Manager',
    featuredHome: true
  },
  {
    title: 'Turnkey Building Rehabilitation Without the Stress',
    paragraphs: [
      'Our building needed complete structural reconfiguration, new electrical and heating networks, external insulation, and interior finishes. Having previously struggled with separate trades blaming each other, having one accountable BTP team under one roof changed everything.',
      'The structural openings were handled cleanly, the site was kept safe and tidy, and weekly progress updates kept our budget and timeline completely predictable.'
    ],
    author: 'S. Moreau, Residential Development Client',
    featuredHome: true
  },
  {
    title: 'Dependable Engineering & First-Class Workmanship',
    paragraphs: [
      'We called them in after another contractor let us down prior to breaking ground. From the very first site meeting, their technical grasp of the foundations, retaining wall, and superstructure gave us total confidence.',
      'They coordinated seamlessly with our structural engineer and delivered solid, precise concrete and masonry work right through to completion. We have already asked them to quote our upcoming extension.'
    ],
    author: 'D. Petit, Project Director',
    featuredHome: true
  },
  {
    title: 'Complex Structural Steel Opening Delivered Cleanly',
    paragraphs: [
      'Removing primary load-bearing walls across the ground floor of an older building naturally made us nervous, so we wanted an engineering-led contractor rather than a casual builder.',
      'Temporary shoring, padstones, steel beam lifting, fire boarding, and making good were all completed methodically and signed off without a hitch. The new open span completely transformed the building.'
    ],
    author: 'C. Garnier, Building Owner',
    featuredHome: false
  },
  {
    title: 'Complete Accountability From Groundworks To Handover',
    paragraphs: [
      'What stood out across our six-month build was consistency. Whenever they said a crew or a concrete delivery would be on site, it was there.',
      'Whenever a technical detail could be improved on site—whether around waterproofing, drainage access, or acoustic detailing—the site lead flagged it early and talked us through the options honestly. Proper BTP professionals who take real pride in the structure behind the finish.',
      'Every certificate, inspection sign-off, and as-built detail was handed over neatly at completion. Highly recommended for any serious construction or renovation project.'
    ],
    author: 'A. Haddad, Property Developer',
    featuredHome: false,
    isLong: true
  },
  {
    title: 'Clean VRD Infrastructure & Heavy Concrete Yard',
    paragraphs: [
      'Our logistics yard required deep stormwater attenuation, utility ducting, kerbing, and a reinforced heavy-duty concrete slab capable of taking daily HGV movements.',
      'The work was phased cleanly so our adjacent warehouse stayed operational throughout. Excellent site safety and durable civil workmanship.'
    ],
    author: 'T. Mercier, Logistics Facility Manager',
    featuredHome: false
  },
  {
    title: 'Honest Technical Advice Before Spending a Penny',
    paragraphs: [
      'During the free site visit, they gave us straightforward advice on what was structurally practical and where we could simplify the foundation design without losing floor area.',
      'The written estimate came back clear and itemised, and the finished build matched every promise made at that first meeting.'
    ],
    author: 'N. Lefèvre, Private Client',
    featuredHome: false
  }
];
