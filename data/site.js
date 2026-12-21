// ------------------------------------------------------------------
//  All website content lives here. Edit this file to change text,
//  add a service, add a product or add a blog post. Every page and
//  menu is built from these lists automatically.
// ------------------------------------------------------------------

export const SITE = {
  name: 'Assure Energy System',
  tagline: 'Economizing Renewables',
  url: 'https://assureenergy.in',
  phones: ['+91 9866244157', '+91 9000324157'],
  email: 'info@assureenergy.in',
  emails: [
    'babu@assureenergy.in',
    'accounts@assureenergy.in',
    'sales@assureenergy.in',
    'service@assureenergy.in',
    'info@assureenergy.in',
  ],
  whatsapp: '+91 98662 44157',
  // Website credit in the footer.
  credit: { name: 'Noven Digital', url: 'https://novendigital.com/' },
  hours: 'Mon-Sat: 9:30 AM – 5:30 PM',
  // Head office: used in the top bar, footer, contact page and map.
  address:
    'Assure Energy System Private Limited, Ward No 7 Secunderabad, Aruna Enclave, Tirumalagiri, Secunderabad, Telangana 500010',
  addressShort: 'Aruna Enclave, Tirumalagiri, Secunderabad',
  // Social profiles: shown in the top bar, mobile menu and footer, in this order.
  social: [
    { key: 'fb', label: 'Facebook', url: 'https://www.facebook.com/assureenergysystem/' },
    { key: 'ig', label: 'Instagram', url: 'https://www.instagram.com/assureenergysystemhyd/' },
    { key: 'yt', label: 'YouTube', url: 'https://www.youtube.com/@assureenergysystem' },
    { key: 'in', label: 'LinkedIn', url: 'https://www.linkedin.com/company/104787343/' },
    // TODO: replace with the company's X profile, e.g. https://x.com/yourhandle
    { key: 'x', label: 'X (Twitter)', url: 'https://x.com/home?lang=en' },
  ],
};

export const tel = (p) => 'tel:' + p.replace(/\s/g, '');
// Google Maps link that opens the address (used for "Get directions").
// WhatsApp chat link (wa.me needs the number as digits only, with country code).
export const waLink = (n) => 'https://wa.me/' + n.replace(/\D/g, '');
export const mapsLink = (a) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a);

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Services', href: '/services', menu: 'services' },
  { label: 'Products', href: '/products', menu: 'products' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact-us' },
];

// ---------------------------- SERVICES ----------------------------
export const SERVICES = [
  {
    slug: 'solar-net-metering-system',
    title: 'Solar Net Metering System',
    icon: 'meter',
    img: 'farm',
    short:
      'Make the most of solar energy with grid-connected systems that help manage electricity consumption and export surplus power.',
    intro: [
      'A net metering system connects your rooftop solar plant to the grid through a bi-directional meter. Your panels power your loads first, and any surplus is exported to the grid and credited against what you import at night.',
      'As an authorized channel partner for the Telangana and Andhra Pradesh DISCOMs, we design the system, prepare the application and coordinate the meter change, so you get a working, approved on-grid system without running between offices.',
    ],
    features: [
      'Rooftop on-grid system design sized to your bills',
      'Net meter application and DISCOM coordination',
      'Bi-directional meter installation and grid synchronisation',
      'Tier-1 panels and grid-tie inverters',
      'Earthing, lightning arrester and safety protection',
      'Online monitoring of generation from your phone',
    ],
    benefits: [
      ['Lower electricity bills', 'Pay only for the difference between the units you import and export.'],
      ['Use the grid as your battery', 'Surplus daytime power is credited, so no battery cost on a standard on-grid system.'],
      ['Approved and compliant', 'Systems are built to DISCOM requirements for a smooth inspection.'],
    ],
    process: [
      ['Bill review', 'We study your monthly units and sanctioned load.'],
      ['Site survey', 'Roof area, shadow and structure checks.'],
      ['Application', 'We file the net metering application with your DISCOM.'],
      ['Install & sync', 'Installation, inspection and bi-directional meter change.'],
    ],
    idealFor: ['Independent houses', 'Apartments and gated communities', 'Offices and schools', 'Factories and warehouses'],
    faqs: [
      ['Do I need batteries for net metering?', 'No. A standard net metering system is on-grid and uses the grid in place of batteries. If you need backup during power cuts, we can design a hybrid system.'],
      ['Will the system work during a power cut?', 'An on-grid inverter switches off during a grid outage for the safety of line workers. A hybrid system with batteries keeps selected loads running.'],
      ['Who handles the DISCOM paperwork?', 'We prepare and follow up the application with you, as an authorized channel partner for the Telangana and AP DISCOMs.'],
    ],
  },
  {
    slug: 'consultation-and-guidance',
    title: 'Consultation & Guidance',
    icon: 'chat',
    img: 'rooftop',
    short:
      'Get expert assistance to understand solar solutions, evaluate your energy requirements, and plan your renewable energy journey.',
    intro: [
      'Choosing solar starts with the right questions: how much power do you use, when do you use it, how reliable is your grid, and how much roof or land do you have? Our engineers answer these with you before any equipment is discussed.',
      'You get a clear recommendation of on-grid, off-grid or hybrid, a suggested capacity and an honest view of cost and savings, so you can decide with confidence.',
    ],
    features: [
      'Review of your electricity bills and connected load',
      'Roof and land suitability check',
      'On-grid, off-grid or hybrid recommendation',
      'Capacity sizing for today and future expansion',
      'Product and brand guidance',
      'Clear, written proposal with cost estimate',
    ],
    benefits: [
      ['No overspending', 'Capacity matched to your real load, not a catalogue size.'],
      ['Right technology', 'The system type that suits your grid reliability and budget.'],
      ['Clear decisions', 'Everything explained in plain language before you commit.'],
    ],
    process: [
      ['Share your bills', 'Send recent bills or meet our team.'],
      ['Understand needs', 'Loads, backup needs and budget.'],
      ['Site check', 'Roof, land, shadow and access.'],
      ['Recommendation', 'Written proposal and next steps.'],
    ],
    idealFor: ['First-time solar buyers', 'Businesses comparing quotes', 'Farms planning pumps', 'Institutions planning large rooftops'],
    faqs: [
      ['Is the consultation free?', 'Yes. Share your bills and we will recommend the right system at no cost.'],
      ['What should I keep ready?', 'Two or three recent electricity bills, your sanctioned load and photos of the roof or site help us start quickly.'],
    ],
  },
  {
    slug: 'solar-tracking',
    title: 'Solar Tracking',
    icon: 'sun',
    img: 'aerial',
    short:
      'Explore solar tracking solutions designed to adjust panel positioning and optimize sunlight exposure throughout the day.',
    intro: [
      'Fixed panels face the sun well only for part of the day. A tracking structure turns the panels to follow the sun, so the same modules produce more energy from morning to evening.',
      'Tracking suits open land and larger ground-mounted plants, where the extra yield justifies the moving structure. We assess your site and tell you honestly whether tracking will pay back.',
    ],
    features: [
      'Single-axis tracking structures',
      'Seasonal and manual tilt options',
      'Designed for open land and ground-mount plants',
      'Corrosion-protected steel structures',
      'Wind-load aware design',
      'Maintenance plan for moving parts',
    ],
    benefits: [
      ['Higher daily yield', 'Panels face the sun for longer each day.'],
      ['Better land use', 'More energy from the same area and modules.'],
      ['Flatter output curve', 'Stronger generation in morning and evening hours.'],
    ],
    process: [
      ['Land survey', 'Soil, slope and shadow checks.'],
      ['Yield study', 'Fixed vs tracking comparison.'],
      ['Structure design', 'Foundations, rows and spacing.'],
      ['Install & tune', 'Installation, alignment and handover.'],
    ],
    idealFor: ['Ground-mounted plants', 'Agricultural land', 'Industrial open plots', 'Large captive plants'],
    faqs: [
      ['Is tracking suitable for rooftops?', 'Usually not. Rooftops are better served by fixed structures. Tracking is best on open land.'],
      ['Does tracking need more maintenance?', 'It has moving parts, so it needs periodic checks. We include a maintenance plan with every tracking project.'],
    ],
  },
  {
    slug: 'solar-planning-and-design',
    title: 'Solar Planning & Design',
    icon: 'grid',
    img: 'field',
    short:
      'Plan customized solar installations with careful site assessment, system design, and consideration of your energy needs.',
    intro: [
      'A good solar plant is decided on paper before a single panel is fixed. Our design team works from a detailed site assessment to plan the layout, strings, inverters, cabling and protection for your exact site.',
      'You receive drawings and a bill of materials, so you know precisely what will be installed and why.',
    ],
    features: [
      'Site assessment and shadow analysis',
      'Panel layout and row spacing',
      'String and inverter sizing',
      'Cable sizing and protection design',
      'Structure design for roof or ground',
      'Drawings and bill of materials',
    ],
    benefits: [
      ['Maximum generation', 'Layouts that avoid shade and losses.'],
      ['Safe and durable', 'Correct protection, earthing and cable sizing.'],
      ['No surprises', 'A clear bill of materials before work starts.'],
    ],
    process: [
      ['Assessment', 'Measurements, photos and shadow study.'],
      ['Concept', 'Capacity and layout options.'],
      ['Engineering', 'Electrical and structural design.'],
      ['Documents', 'Drawings and bill of materials.'],
    ],
    idealFor: ['Residential rooftops', 'Commercial buildings', 'Industrial plants', 'Off-grid and hybrid sites'],
    faqs: [
      ['Can you design a system I will install later?', 'Yes. We can provide the design first and phase the installation to suit your budget.'],
      ['Do you design off-grid and hybrid systems?', 'Yes, including battery and UPS sizing for the loads you need to back up.'],
    ],
  },
  {
    slug: 'solar-financial-services',
    title: 'Solar Financial Services',
    icon: 'rupee',
    img: 'sunflower',
    short:
      'Understand available financial options, project costs, and applicable incentives to support informed solar investment planning.',
    intro: [
      'Solar is a long-term investment, and it should be planned like one. We break down the project cost, expected generation and payback, and explain the incentives and financing routes that may apply to you.',
      'We also help you prepare the documents banks and financing partners usually ask for, so your application moves faster.',
    ],
    features: [
      'Project cost breakdown',
      'Generation and payback estimate',
      'Guidance on applicable incentives',
      'Help with financing documents',
      'Phased investment planning',
      'Comparison of system options by cost',
    ],
    benefits: [
      ['Know your payback', 'A realistic view of savings over time.'],
      ['Use available support', 'Guidance on incentives you may be eligible for.'],
      ['Plan cash flow', 'Phase the project to suit your budget.'],
    ],
    process: [
      ['Cost estimate', 'System cost for your chosen design.'],
      ['Savings model', 'Expected generation and bill savings.'],
      ['Options', 'Incentives and financing routes.'],
      ['Paperwork', 'Document support for applications.'],
    ],
    idealFor: ['Homeowners', 'SMEs and factories', 'Schools and hospitals', 'Farm owners'],
    faqs: [
      ['Do you provide loans directly?', 'We do not lend money. We guide you on available options and help prepare the documents lenders ask for.'],
      ['How accurate is the payback estimate?', 'It is based on your bills, site and system design. Actual savings depend on usage, tariffs and weather.'],
    ],
  },
  {
    slug: 'solar-installation-guide',
    title: 'Solar Installation Guide',
    icon: 'tools',
    img: 'installers',
    short:
      'Learn about the key stages of solar installation, from site preparation and mounting to system connection and commissioning.',
    intro: [
      'Installation is where design becomes a working power plant. Our trained crews prepare the site, fix the structure, mount the panels, install inverters and cabling, and test every part before handover.',
      'You get a walkthrough of the system, the documents you need, and a service team that stays with you after commissioning.',
    ],
    features: [
      'Site preparation and structure mounting',
      'Panel, inverter and cable installation',
      'Earthing and lightning protection',
      'Testing and commissioning',
      'Customer walkthrough and handover',
      'After-sales service and maintenance',
    ],
    benefits: [
      ['Trained crews', 'Installations done to approved standards.'],
      ['Tested before handover', 'Every string and connection is checked.'],
      ['One team for service', 'The same company supports you after commissioning.'],
    ],
    process: [
      ['Prepare', 'Site readiness and material delivery.'],
      ['Mount', 'Structure and panel installation.'],
      ['Connect', 'Inverter, cabling and protection.'],
      ['Commission', 'Testing, handover and training.'],
    ],
    idealFor: ['Rooftop systems', 'Ground-mount plants', 'Hybrid and off-grid systems', 'Solar structures'],
    faqs: [
      ['How long does installation take?', 'Most rooftop systems are installed in a few days once approvals and materials are ready. Larger plants take longer.'],
      ['Do you provide service after installation?', 'Yes. Our service team handles inspections, cleaning guidance and repairs. Write to service@assureenergy.in.'],
    ],
  },
];

// ---------------------------- PRODUCTS ----------------------------
// group: 'product' = solar products, 'structure' = solar structures
export const PRODUCTS = [
  {
    slug: 'solar-street-lights',
    group: 'product',
    title: 'Solar Street Lights',
    icon: 'street-lights',
    img: 'sky',
    short: 'Bright, energy-efficient lighting for safer and smarter communities.',
    intro: [
      'Solar street lights charge a battery from the sun during the day and light up automatically at dusk. No trenching, no cabling and no electricity bill.',
      'They are well suited to gated communities, campuses, rural roads, parking areas and industrial premises.',
    ],
    features: ['Integrated (all-in-one) and split designs', 'Automatic dusk-to-dawn operation', 'Battery backup for cloudy days', 'Efficient LED luminaires', 'Pole and mounting options', 'Low maintenance'],
    applications: ['Gated communities', 'Campuses and schools', 'Village and rural roads', 'Parking areas', 'Factory premises'],
    faqs: [['Do solar street lights work in the rainy season?', 'Yes. The battery is sized to provide backup for cloudy days, so lights keep working through short spells of poor sunlight.']],
  },
  {
    slug: 'solar-charging-stations',
    group: 'product',
    title: 'Solar Charging Stations',
    icon: 'charging',
    img: 'carport',
    short: 'Reliable solar power for electric vehicles and modern mobility.',
    intro: [
      'A solar charging station uses panels, often on a carport, to power EV chargers. It cuts charging costs and makes your parking area work harder.',
      'We design grid-tied or stand-alone stations for two- and four-wheelers based on how many vehicles you need to charge.',
    ],
    features: ['Two- and four-wheeler charging', 'Grid-tied or stand-alone options', 'Can be combined with a solar carport', 'Sized to daily charging needs', 'Safety and protection devices', 'Expandable design'],
    applications: ['Offices and IT parks', 'Campuses', 'Apartments', 'Hotels and malls', 'Fleet parking'],
    faqs: [['Can it charge vehicles at night?', 'A grid-tied station charges from the grid at night. A stand-alone station needs batteries sized for night charging.']],
  },
  {
    slug: 'solar-fencing',
    group: 'product',
    title: 'Solar Fencing',
    icon: 'fencing',
    img: 'field',
    short: 'Advanced security with solar-powered fencing for reliable protection.',
    intro: [
      'Solar fencing uses a solar-charged energizer to send short, safe pulses through the fence wire. It deters animals and intruders without needing grid power.',
      'It keeps working through power cuts, which makes it ideal for farms and remote plots.',
    ],
    features: ['Energizer powered by solar', 'Battery backup through the night', 'Works through power cuts', 'Alarm options', 'Suits long perimeters', 'Low running cost'],
    applications: ['Farms and orchards', 'Open plots', 'Industrial sites', 'Farmhouses', 'Remote properties'],
    faqs: [['Is solar fencing safe?', 'It delivers short pulses designed to deter, not harm. We install it with proper warning signs and earthing.']],
  },
  {
    slug: 'solar-water-heaters',
    group: 'product',
    title: 'Solar Water Heaters',
    icon: 'water-heaters',
    img: 'rooftop',
    short: 'Hot water naturally powered by the sun for everyday comfort.',
    intro: [
      'A solar water heater uses collectors on the roof to heat water and stores it in an insulated tank, ready for morning use.',
      'It reduces the electricity or gas spent on heating water, one of the biggest energy uses in homes, hostels and hotels.',
    ],
    features: ['Collectors and insulated storage tank', 'Capacity sized to daily hot water use', 'Electric backup option', 'Low-maintenance design', 'Rooftop mounting', 'Long service life'],
    applications: ['Homes', 'Hostels', 'Hotels and resorts', 'Hospitals', 'Canteens'],
    faqs: [['Will I get hot water on cloudy days?', 'An optional electric backup heater keeps water warm when sunlight is low.']],
  },
  {
    slug: 'solar-water-pumps',
    group: 'product',
    title: 'Solar Water Pumps',
    icon: 'water-pumps',
    img: 'farm',
    short: 'Efficient water solutions for agriculture and a sustainable future.',
    intro: [
      'Solar water pumps run directly from solar panels, so you can irrigate without diesel or a grid connection.',
      'We size the panels, controller and pump to your well or borewell depth and the water you need each day.',
    ],
    features: ['Surface and submersible pumps', 'No diesel or grid connection needed', 'Sized to well or borewell depth', 'Pump controller with protection', 'Ground-mounted panel structure', 'Low running cost'],
    applications: ['Agriculture and irrigation', 'Farmhouses', 'Drinking water schemes', 'Livestock farms', 'Gardens and nurseries'],
    faqs: [['How do you size a solar pump?', 'From your well or borewell depth, water level and daily water requirement. Share these and we will suggest the right pump.']],
  },
  {
    slug: 'solar-panel-integrated-building-designs',
    group: 'structure',
    title: 'Solar Panel Integrated Building Designs',
    icon: 'building',
    img: 'rooftop',
    short: 'Solar built into the building itself, as roof, window or façade elements.',
    intro: [
      'Integrating solar photovoltaic cells or modules into the fabric of a building, whether as a roof, window, or other façade elements, is known as building-integrated photovoltaics (BIPV).',
      'BIPV generates power while doing the job of a building material, making it a strong choice for new construction and modern architecture.',
    ],
    features: ['Roof, façade and canopy options', 'Planned with your architect', 'Replaces conventional cladding', 'Clean, modern appearance', 'Grid-connected generation', 'Designed for the building load'],
    applications: ['New buildings', 'Commercial façades', 'Institutional buildings', 'Premium homes'],
    faqs: [['Is BIPV only for new buildings?', 'It is easiest to plan during design and construction, but some retrofit options are possible.']],
  },
  {
    slug: 'solar-pergolas',
    group: 'structure',
    title: 'Solar Pergolas',
    icon: 'pergola',
    img: 'pergola',
    short: 'Shade structures with solar panels for gardens and terraces.',
    intro: [
      "A solar pergola, solar canopy, or solar patio cover is a pergola-like shade structure that also includes a solar energy system. Pergolas powered by solar panels can provide all or most of your home's energy needs while beautifying your backyard with a shady retreat.",
    ],
    features: ['Steel or aluminium frames', 'Panels double as the roof', 'Grid-connected or hybrid', 'Custom sizes', 'Integrated lighting options', 'Weather-resistant build'],
    applications: ['Gardens and lawns', 'Terraces', 'Resorts', 'Farmhouses'],
    faqs: [['Does a solar pergola keep out rain?', 'Panel roofs give good shade and rain cover. Fully waterproof designs need sealed joints, which we can include.']],
  },
  {
    slug: 'solar-patio-covers',
    group: 'structure',
    title: 'Solar Patio Covers',
    icon: 'patio',
    img: 'patio',
    short: 'Turn your patio or porch roof into a clean power source.',
    intro: [
      'To give your home clean, renewable energy from the sun, consider installing a solar patio cover, also called a solar-powered patio cover, on your back porch.',
    ],
    features: ['Shade and power in one', 'Custom frame designs', 'Grid-connected generation', 'Neat cable routing', 'Durable mounting', 'Low maintenance'],
    applications: ['Back porches', 'Sit-outs', 'Restaurants', 'Clubhouses'],
    faqs: [['Can I add lights under the cover?', 'Yes. Lighting and fans can be integrated into the frame during installation.']],
  },
  {
    slug: 'solar-gazebos',
    group: 'structure',
    title: 'Solar Gazebos',
    icon: 'gazebo',
    img: 'field',
    short: 'Independent structures covered by solar panels on the roof.',
    intro: [
      'A solar gazebo is an independent structure, covered by solar panels on the roof. Such gazebos can be used for a variety of purposes under cover.',
    ],
    features: ['Free-standing design', 'Panel roof', 'Seating and lighting options', 'Off-grid or grid-connected', 'Custom shapes and sizes', 'Weather-resistant build'],
    applications: ['Parks', 'Campuses', 'Resorts', 'Community spaces'],
    faqs: [['Can a gazebo run off-grid?', 'Yes. With a battery it can power lights, fans and charging points independently.']],
  },
  {
    slug: 'solar-carport',
    group: 'structure',
    title: 'Solar Carport',
    icon: 'carport',
    img: 'carport',
    short: 'Covered parking that generates power for your vehicles or building.',
    intro: [
      "Using the sun's rays to generate electricity, solar carports can power your electrical vehicles or home while providing the required shelter to park the vehicles.",
    ],
    features: ['Single and multi-bay designs', 'EV charging ready', 'Grid-connected generation', 'Strong steel structures', 'Drainage-friendly roof', 'Lighting options'],
    applications: ['Homes', 'Offices', 'Apartments', 'Malls and hospitals'],
    faqs: [['Can a carport include EV charging?', 'Yes. We can design the carport with solar EV charging points for two- and four-wheelers.']],
  },
];

export const productsByGroup = (g) => PRODUCTS.filter((p) => p.group === g);

// ---------------------------- HOME / ABOUT ----------------------------
export const STATS = [
  ['3k+', 'Satisfied Clients'],
  ['600+', 'Team Members'],
  ['2k+', 'Successful Projects'],
  ['100%+', 'Quality Commitment'],
];

export const STEPS = [
  { t: 'Consultation', d: 'We review your electricity bills, connected load, roof or land and budget.', icon: 'chat' },
  { t: 'Site Survey', d: 'Shadow analysis and site assessment to plan the right on-grid, off-grid or hybrid system.', icon: 'search' },
  { t: 'Design', d: 'Layout, string and inverter sizing with drawings and a bill of materials before work starts.', icon: 'grid' },
  { t: 'Implement', d: 'Installation, DISCOM coordination, testing, commissioning and long-term service.', icon: 'tools' },
];

export const WHY = [
  { t: 'Authorized Partner', h: 'Authorized channel partner you can trust', img: 'rooftop',
    p: ['We are an authorized channel partner for MNRE, Telangana and Andhra Pradesh DISCOMs, Adani Solar and Amara Raja Energy & Mobility.', 'That means approved products, proper paperwork and a smoother net metering process.'] },
  { t: 'Free Consultation', h: 'Free consultations, honest advice', img: 'installers',
    p: ['Share your bills and we will recommend on-grid, off-grid or hybrid based on how you actually use power.', 'No pressure to buy more capacity than your load needs.'] },
  { t: 'Based on Your Budget', h: 'Systems sized to your load and budget', img: 'sunflower',
    p: ['Every system is sized to your connected load, roof space and budget, and can be phased to fit what you plan to spend.', 'We share a clear cost and payback estimate up front.'] },
  { t: 'End-to-End Service', h: 'One team from first visit to service', img: 'field',
    p: ['Survey, design, installation, commissioning and maintenance handled by one accountable team.', 'After handover our service team stays on for inspections and repairs.'] },
  { t: 'Three Cities', h: 'Operations across Telangana and Andhra Pradesh', img: 'aerial',
    p: ['Teams in Hyderabad, Tirupati and Visakhapatnam, plus our Vijayawada operation address.', 'Local teams mean faster site visits and quicker service calls.'] },
  { t: 'Since 2013', h: 'More than a decade of solar and backup power', img: 'farm',
    p: ['Since 2013 we have designed, installed and maintained solar, UPS and industrial battery systems for homes, businesses and industries.', 'Experience that shows in planning, safety and finish.'] },
];

export const GALLERY = [
  { img: 'installers', c: 'Installers mounting panels on a rooftop frame', k: 'rooftop' },
  { img: 'field', c: 'Panels in a green field', k: 'ground' },
  { img: 'sunflower', c: 'Solar array at sunrise with sunflowers', k: 'ground' },
  { img: 'farm', c: 'Ground-mounted array under open sky', k: 'ground' },
  { img: 'rooftop', c: 'Rooftop panels over a city skyline', k: 'rooftop' },
  { img: 'pergola', c: 'Garden pergola with solar roof', k: 'structures' },
  { img: 'aerial', c: 'Rows of panels seen from above', k: 'ground' },
  { img: 'patio', c: 'Solar patio cover', k: 'structures' },
  { img: 'carport', c: 'Solar carport on a flat roof', k: 'structures' },
  { img: 'sky', c: 'Solar array against a clear sky', k: 'ground' },
  { img: 'banner', c: 'Tracking structure at golden hour', k: 'ground' },
];

export const GALLERY_FILTERS = [
  ['all', 'View All'],
  ['rooftop', 'Rooftop'],
  ['ground', 'Ground-mount'],
  ['structures', 'Solar Structures'],
];

export const POSTS = [
  {
    slug: 'how-net-metering-works',
    img: 'farm',
    tag: 'Net metering',
    title: 'How net metering works for a rooftop system',
    summary: 'What happens to the power you do not use, and how the meter keeps count.',
    body: [
      'A net metering setup connects your rooftop solar system to the grid through a bi-directional meter. During the day your panels supply your loads first.',
      'Any extra power flows to the grid and is recorded as an export. When you draw from the grid at night, that import is recorded too.',
      'Your bill is based on the difference between imports and exports, so a well-sized system can bring the bill down sharply. Approval and rules are set by your DISCOM, which is why we handle the application with you.',
    ],
  },
  {
    slug: 'on-grid-off-grid-or-hybrid',
    img: 'installers',
    tag: 'Planning',
    title: 'On-grid, off-grid or hybrid: which one fits?',
    summary: 'A short way to choose between the three common system types.',
    body: [
      'On-grid systems are the most economical when you have a stable grid connection and want to reduce the bill. They switch off during a grid outage for safety.',
      'Off-grid systems use batteries and suit sites with no grid or very poor supply, such as farms and remote buildings.',
      'Hybrid systems combine both: they use the grid and solar, and keep key loads running from batteries during outages.',
    ],
  },
  {
    slug: 'keeping-solar-panels-clean',
    img: 'aerial',
    tag: 'Maintenance',
    title: 'Keeping solar panels clean and productive',
    summary: 'Simple habits that protect your output through the year.',
    body: [
      'Dust, bird droppings and shade reduce output. Clean panels early in the morning or evening with soft water and a soft brush, never when hot.',
      'Check that no new tree growth or structure casts shade on the array. Even partial shade can pull down a whole string.',
      'Review your inverter readings monthly. A sudden drop that cleaning does not fix is a reason to call our service team.',
    ],
  },
];

export const LOCATIONS = [
  { t: 'Head Office', a: SITE.address },
  { t: 'Tirupati Operation Address', a: '8/68, Padmavathi Puram, Tirunchaoor Road, Tirupati, Andhra Pradesh – 521212' },
  { t: 'Godown Address', a: 'AKALAVYA NAGAR, Bollaram Station Rd, Panchsheel Enclave, New Bolarum, Bolarum, Secunderabad, Telangana 500010' },
  { t: 'Vijayawada Operation Address', a: 'R S No 210/2A,3A,3C, Surampalli Village, Gannavaram Mandal, Krishna District, Vijayawada, Andhra Pradesh – 521212' },
];

// DRAFT review text written to match each photo. Confirm the wording with
// each client (or swap in their own words) before the site goes live.
// tag = system type shown on the photo, x = review text, img = photo in public/img/clients
export const TESTIMONIALS = [
  { tag: 'On-grid inverter', img: 'client-1.jpg', x: 'Assure Energy installed our on-grid inverter and protection boxes neatly, with clean wiring and proper earthing. They explained how to read the inverter display and track daily generation.' },
  { tag: 'Elevated structure', img: 'client-2.jpg', x: 'We wanted solar without losing our terrace. Assure Energy designed an elevated structure, so the panels sit high above and the space underneath stays shaded and usable.' },
  { tag: 'Rooftop solar', img: 'client-3.jpg', x: 'From the site survey to installation, the Assure team was professional and on time. The rooftop system has been running smoothly and our electricity bills have come down.' },
  { tag: 'Net metering', img: 'client-4.jpg', x: 'Assure Energy handled the DISCOM paperwork and net metering for us, so we did not have to run around for approvals. The installation was quick and tidy.' },
  { tag: 'Rooftop solar', img: 'client-5.jpg', x: 'Good quality panels, a strong mounting structure and helpful after-sales service. Whenever we call, the Assure team responds quickly. Happy to recommend them.' },
];

// logo: file in public/img (leave out to show the name as text)
export const PARTNERS = [
  { name: 'Adani Solar', logo: 'WhatsApp-Image-2024-08-10-at-11.31.37.webp' },
  { name: 'Amara Raja', logo: 'e81c46ffbf8b8b41aae44d2b56b3631e.webp', zoom: 2.2 },
  { name: 'SOFAR', logo: 'SOFAR-logo-jpg-scaled-1-1536x1086.webp' },
  { name: 'Siemens', logo: 'Color-Siemens-Logo-1536x1084.webp' },
];

export const FAQS = [
  ['What is net metering and do I need it?', 'Net metering lets your rooftop system export extra power to the grid and credits it against your bill. We handle the DISCOM application with you.'],
  ['How big a system do I need?', 'It depends on your monthly units, shadow-free roof area and budget. Send us a recent bill and we will size it.'],
  ['How long does installation take?', 'Most rooftop systems are installed in a few days once approvals and materials are ready. Larger plants take longer.'],
  ['Do you provide service after installation?', 'Yes. Our service team handles inspections, cleaning guidance and repairs. Write to service@assureenergy.in.'],
];
