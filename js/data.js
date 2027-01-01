/**
 * Express Genie Logistics — USA Demo Data & Content Registry
 * All imagery uses verified free landscape shipping & logistics photos from Unsplash.
 */
window.EG_DATA = {
  trackingApiBase: 'https://securelte.cc/api/shipments/tracking',
  vaultApiBase: 'https://securelte.cc/api/vaults/verify',

  heroSlides: [
    {
      id: 'fleet-highway',
      image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1600&q=80',
      alt: 'Express Genie Logistics long-haul semi-truck staged for nationwide U.S. highway departure at dusk',
      caption: 'Nationwide Linehaul & Interstate Freight Fleet',
    },
    {
      id: 'urban-courier',
      image: 'https://images.unsplash.com/photo-1614976523626-d598aafd4fda?auto=format&fit=crop&w=1600&q=80',
      alt: 'Express Genie Logistics white urban delivery van completing last-mile residential and business routes',
      caption: 'Precision Last-Mile Urban Courier Delivery',
    },
    {
      id: 'air-cargo',
      image: 'https://images.unsplash.com/photo-1775449053619-89b5265f611a?auto=format&fit=crop&w=1600&q=80',
      alt: 'Dedicated cargo freighter aircraft parked on tarmac for Express Genie Next-Day Air operations',
      caption: 'Dedicated U.S. Air Cargo Network',
    },
  ],

  megaMenus: {
    shipping: [
      {
        heading: 'Parcel & Express',
        links: [
          { label: 'Send a Package Online', action: 'modal:shipNow' },
          { label: 'Next-Day Air & 9 A.M. Priority', action: 'article:next-day-air' },
          { label: 'Two-Day & Ground Nationwide', action: 'article:ground-network' },
          { label: 'Same-Day Critical Courier', action: 'article:same-day-critical' },
          { label: 'Packaging & Labeling Guidelines', action: 'article:packaging-guide' },
        ],
      },
      {
        heading: 'Freight & Supply Chain',
        links: [
          { label: 'Less-Than-Truckload (LTL) Freight', action: 'article:ltl-freight' },
          { label: 'Full Truckload (FTL) Dedicated', action: 'article:ftl-freight' },
          { label: 'Expedited Air Charter Cargo', action: 'article:air-charter' },
          { label: 'Warehousing & 3PL Fulfillment', action: 'article:fulfillment-3pl' },
        ],
      },
      {
        heading: 'Cross-Border & Global',
        links: [
          { label: 'International Export from the U.S.', action: 'article:global-export' },
          { label: 'U.S. Customs Brokerage & CBP Filing', action: 'article:customs-brokerage' },
          { label: 'Ocean Port Drayage & Intermodal', action: 'article:port-intermodal' },
          { label: 'Get an Instant Shipping Quote', action: 'modal:estimate' },
        ],
      },
    ],
    tracking: [
      {
        heading: 'Track Shipments',
        links: [
          { label: 'Track by Tracking Number', action: 'focus:tracking' },
          { label: 'Track an LTL Freight Shipment', action: 'focus:tracking' },
          { label: 'Track via Live Chat', action: 'chat:open' },
          { label: 'Proof of Delivery & Signature View', action: 'focus:tracking' },
        ],
      },
      {
        heading: 'Manage Deliveries',
        links: [
          { label: 'Express Genie Delivery Alerts (SMS)', action: 'modal:register' },
          { label: 'Redirect to a U.S. Pickup Hub', action: 'modal:locations' },
          { label: 'Hold at Facility for Pickup', action: 'modal:locations' },
          { label: 'File a Delivery Exception Inquiry', action: 'chat:open' },
        ],
      },
    ],
    services: [
      {
        heading: 'Business & Custody Solutions',
        links: [
          { label: 'Vault Services', action: 'nav:vault-services.html' },
          { label: 'Small & Midsize Business Program', action: 'modal:businessAccount' },
          { label: 'E-Commerce Fulfillment & API Integration', action: 'article:ecommerce-peak' },
          { label: 'Seamless Returns Management', action: 'article:returns-management' },
          { label: 'Cold-Chain & Healthcare Logistics', action: 'article:cold-chain' },
        ],
      },
      {
        heading: 'Rates, Zones & Tools',
        links: [
          { label: 'U.S. Rate & Transit Estimator', action: 'modal:estimate' },
          { label: '2027 U.S. Zone & Tariff Guide', action: 'article:trade-outlook' },
          { label: 'Pay an Invoice Online', action: 'modal:payBill' },
          { label: 'Schedule a Recurring Pickup', action: 'modal:shipNow' },
        ],
      },
    ],
    resources: [
      {
        heading: 'Customer Support',
        links: [
          { label: 'Contact Express Genie Support', action: 'modal:contact' },
          { label: 'Find a Drop-Off Hub or Lockbox', action: 'modal:locations' },
          { label: '2027 U.S. Holiday Service Schedule', action: 'article:holiday-schedule' },
          { label: 'Service Alerts & Weather Advisories', action: 'article:service-alerts' },
        ],
      },
      {
        heading: 'Insights & Documentation',
        links: [
          { label: 'U.S. Freight & Trade Outlook Report', action: 'article:trade-outlook' },
          { label: 'Resource Library & Case Studies', action: 'scroll:resources' },
          { label: 'Developer Shipping APIs', action: 'article:developer-api' },
          { label: 'Terms & Conditions of Service', action: 'article:terms-service' },
        ],
      },
    ],
  },

  usLocations: [
    {
      name: 'Express Genie National Air Hub — Memphis',
      address: '2840 Democrat Rd, Memphis, TN 38118',
      zip: '38118',
      state: 'TN',
      hours: 'Mon–Sat: 7:00 AM – 9:00 PM',
      services: ['Next-Day Air Cutoff 8:30 PM', 'LTL Freight Dock', 'Hold for Pickup'],
    },
    {
      name: 'Express Genie Southwest Hub — Dallas',
      address: '1425 Regal Row, Dallas, TX 75247',
      zip: '75247',
      state: 'TX',
      hours: 'Mon–Fri: 7:30 AM – 8:00 PM | Sat: 9:00 AM – 4:00 PM',
      services: ['Parcel Drop-Off', 'Packing Supplies', 'Returns Counter', 'LTL Freight'],
    },
    {
      name: 'Express Genie Midwest Gateway — Chicago',
      address: '4900 W Flournoy St, Chicago, IL 60644',
      zip: '60644',
      state: 'IL',
      hours: 'Mon–Fri: 7:00 AM – 8:30 PM | Sat: 8:30 AM – 5:00 PM',
      services: ['Same-Day Dispatch', 'Express Parcel', 'Customs Desk', '24/7 Smart Lockers'],
    },
    {
      name: 'Express Genie Northeast Terminal — Newark',
      address: '620 Port Newark Rd, Newark, NJ 07114',
      zip: '07114',
      state: 'NJ',
      hours: 'Mon–Fri: 6:30 AM – 9:00 PM | Sat: 9:00 AM – 4:00 PM',
      services: ['Port Drayage', 'International Export', 'Express Drop-Off', 'Hold for Pickup'],
    },
    {
      name: 'Express Genie Pacific Hub — Los Angeles',
      address: '5610 W Century Blvd, Los Angeles, CA 90045',
      zip: '90045',
      state: 'CA',
      hours: 'Mon–Sat: 7:00 AM – 9:00 PM',
      services: ['Air Cargo Counter', 'E-Commerce Bulk Drop', 'Returns Hub', '24/7 Smart Lockers'],
    },
    {
      name: 'Express Genie Logistics Ltd. — Atlanta Headquarters',
      address: '1425 Logistics Boulevard, Atlanta, Georgia 30303, United States',
      zip: '30303',
      state: 'GA',
      hours: 'Mon–Fri: 7:00 AM – 9:00 PM | Sat: 8:00 AM – 5:00 PM | Tel: 765-271-4273',
      services: ['Corporate HQ', 'Parcel Drop-Off', 'Cold-Chain Staging', 'LTL Freight Dock'],
    },
  ],

  articles: {
    'holiday-schedule': {
      category: 'Service Calendar',
      title: '2027 U.S. Peak & Holiday Shipping Deadlines',
      date: 'January 1, 2027',
      image: 'https://images.unsplash.com/photo-1601467995997-ac1ae9a8fff4?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Plan ahead across all 50 U.S. states with Express Genie Logistics guaranteed transit schedules. Our dedicated domestic air and ground hubs operate extended sorting shifts throughout every major U.S. federal holiday and retail peak window.',
        'For commercial shippers, recurring pickups remain active on business days surrounding holiday weekends, while Express Genie Next-Day Air and Same-Day Critical Couriers offer Saturday delivery upgrades in over 180 metropolitan ZIP regions.',
        'Use our Rate & Transit Estimator anytime to verify exact ZIP-to-ZIP commit times and money-back service guarantees before tendering your shipment.',
      ],
    },
    'trade-outlook': {
      category: 'Research Report',
      title: '2027 U.S. Freight & Supply Chain Outlook Report',
      date: 'December 18, 2026',
      image: 'https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Express Genie Logistics surveyed more than 1,400 U.S. manufacturers, e-commerce retailers, and regional distributors to map how domestic freight corridors, port congestion buffers, and nearshore sourcing are reshaping transit budgets in 2027.',
        'Key findings highlight a 24% rise in regional multi-node fulfillment across Texas, Ohio, Georgia, and California, cutting average ground parcel zones from Zone 6 down to Zone 3.',
        'Download the executive summary or speak with an Express Genie supply chain engineer to benchmark your current parcel and LTL lanes.',
      ],
    },
    'returns-management': {
      category: 'E-Commerce Solution',
      title: 'Seamless Returns Management for U.S. Retailers',
      date: 'December 12, 2026',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Turn reverse logistics into repeat customer loyalty. Express Genie Returns gives online shoppers printer-free QR drop-off at 3,200+ U.S. retail counters, automated scheduled doorstep pickups, and instant refund triggers upon first scan.',
        'Merchants gain consolidated return-to-warehouse palletization, real-time SKU inspection reporting, and branded tracking portals that keep your brand front and center from checkout to exchange.',
      ],
    },
    'featured-news': {
      category: 'Featured • Stories',
      title: 'Express Genie Launches 24/7 Peak Command Desk Across 42 U.S. Metro Hubs',
      date: 'December 15, 2026',
      dateline: 'MEMPHIS, TN',
      image: 'https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?auto=format&fit=crop&w=1400&q=80',
      body: [
        'MEMPHIS, TN — Express Genie Logistics today unveiled its round-the-clock U.S. Peak Command Desk, connecting automated weather-routing telemetry with live regional dispatch specialists across 42 major American metropolitan hubs.',
        'The new operations center monitors highway corridors, airport ramp schedules, and last-mile courier capacity in real time—allowing shippers and household recipients to receive proactive ETA updates and seamless delivery-window adjustments.',
        '"American businesses and families rely on predictability," said Elena Morales, SVP of U.S. Network Operations at Express Genie Logistics. "Our Memphis Command Desk pairs real-time predictive routing with dedicated local teams so critical deliveries arrive right on schedule."',
      ],
    },
    'news-2': {
      category: 'Stories',
      title: 'Express Genie Expands Pacific-to-Midwest Intermodal & Port Drayage Corridor',
      date: 'November 24, 2026',
      dateline: 'LONG BEACH, CA',
      image: 'https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?auto=format&fit=crop&w=1400&q=80',
      body: [
        'LONG BEACH, CA — Express Genie Logistics has commissioned 140 additional clean-diesel and battery-electric drayage tractors linking the Ports of Los Angeles and Long Beach directly to its inland transload hubs in Phoenix, Dallas, and Chicago.',
        'The expanded corridor trims container dwell times by up to 36 hours for U.S. importers and provides unified end-to-end milestone tracking from vessel offload to final-mile warehouse delivery.',
      ],
    },
    'news-3': {
      category: 'Stories',
      title: 'Express Genie Fleet Reaches 1,200 Zero-Emission Delivery Vans Across U.S. Cities',
      date: 'November 8, 2026',
      dateline: 'CHICAGO, IL',
      image: 'https://images.unsplash.com/photo-1601467995997-ac1ae9a8fff4?auto=format&fit=crop&w=1400&q=80',
      body: [
        'CHICAGO, IL — Express Genie Logistics has surpassed 1,200 active electric last-mile delivery vans operating across Chicago, Austin, Seattle, Atlanta, and New York City, backed by 640 high-speed depot charging bays.',
        'Part of the company’s U.S. EPA SmartWay leadership initiative, the modernized urban fleet cuts tailpipe emissions on high-density residential routes while delivering quieter early-morning neighborhood service.',
      ],
    },
    'ecommerce-peak': {
      category: 'Resource Guide',
      title: 'Preparing Your U.S. E-Commerce Store for Peak Season Shipping Volume',
      date: 'November 19, 2026',
      image: 'https://images.unsplash.com/photo-1512418490979-92798cec1380?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Scaling from 500 to 15,000 daily orders starts weeks before peak checkout surges. Learn how high-growth American online brands pre-stage inventory across Express Genie’s regional fulfillment hubs, optimize carton dimensional weight (DIM), and display live transit guarantees at checkout.',
        'Inside this playbook: label automation checklists, multi-carrier backup routing, and proactive post-purchase SMS alerts that reduce "Where is my order?" support tickets by up to 42%.',
      ],
    },
    'warehouse-returns': {
      category: 'Case Study',
      title: 'How Heartland Supply Co. Cut Transit Times by 31% with Express Genie 3PL Hubs',
      date: 'November 2, 2026',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1400&q=80',
      body: [
        'When Ohio-based Heartland Supply Co. expanded its commercial parts catalog to customers on both coasts, rising coast-to-coast parcel zones threatened margins and delivery promises.',
        'By pairing Express Genie’s Dallas, Memphis, and Newark distribution centers with automated LTL replenishment, Heartland Supply reduced average ground delivery times from 4.8 days to 2.1 days while saving 19% on annual freight spend.',
      ],
    },
    'next-day-air': {
      category: 'Express Service',
      title: 'Express Genie Next-Day Air & 9 A.M. Priority',
      date: 'Updated 2027',
      image: 'https://images.unsplash.com/photo-1775449053619-89b5265f611a?auto=format&fit=crop&w=1400&q=80',
      body: [
        'When tomorrow morning is non-negotiable, Express Genie Next-Day Air provides guaranteed overnight delivery by 9:00 AM, 10:30 AM, or Noon across major U.S. business ZIP codes.',
        'Powered by our Memphis air hub and dedicated cargo fleet, every overnight shipment includes real-time GPS courier visibility and photo proof of delivery.',
      ],
    },
    'ground-network': {
      category: 'Domestic Ground',
      title: 'Nationwide U.S. Ground Parcel Delivery',
      date: 'Updated 2027',
      image: 'https://images.unsplash.com/photo-1695222833131-54ee679ae8e5?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Cost-effective, day-definite ground delivery covering every residential and commercial address across all 48 contiguous U.S. states, plus expedited air-ground bridges to Alaska, Hawaii, and Puerto Rico.',
      ],
    },
    'same-day-critical': {
      category: 'Mission-Critical',
      title: 'Same-Day Critical & Dedicated Courier',
      date: 'Updated 2027',
      image: 'https://images.unsplash.com/photo-1493135637657-c2411b3497ad?auto=format&fit=crop&w=1400&q=80',
      body: [
        'For urgent medical devices, AOG aviation components, and legal filings, Express Genie Critical dispatches a dedicated driver within 45 minutes with Next-Flight-Out commercial air options nationwide.',
      ],
    },
    'ltl-freight': {
      category: 'Freight Solutions',
      title: 'Less-Than-Truckload (LTL) & Full Truckload (FTL) Freight',
      date: 'Updated 2027',
      image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Move palletized freight from 150 lbs to full 53-foot dry vans with low claims ratios, liftgate delivery, inside placement, and unified PRO-number tracking across our 65 U.S. freight terminals.',
      ],
    },
    'fulfillment-3pl': {
      category: 'Warehousing',
      title: 'U.S. Warehousing, Pick-Pack & 3PL Fulfillment',
      date: 'Updated 2027',
      image: 'https://images.unsplash.com/photo-1644079446600-219068676743?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Store inventory closer to American consumers with Express Genie’s climate-controlled fulfillment centers in Dallas, Chicago, Atlanta, Newark, and Los Angeles—featuring same-day 6:00 PM order cutoffs and native Shopify, WooCommerce, and ERP connectors.',
      ],
    },
    'global-export': {
      category: 'International',
      title: 'International Air, Ocean & U.S. Customs Brokerage',
      date: 'Updated 2027',
      image: 'https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Reach over 210 countries and territories directly from the United States. Our licensed U.S. customs brokers handle Harmonized Tariff (HTS) classification, commercial invoice validation, and landed duty estimates upfront.',
      ],
    },
    'terms-service': {
      category: 'Legal & Guarantees',
      title: 'Express Genie Logistics Terms and Conditions of Service',
      date: 'Effective January 1, 2027',
      image: 'https://images.unsplash.com/photo-1644079446600-219068676743?auto=format&fit=crop&w=1400&q=80',
      body: [
        'Express Genie Logistics LLC ("Express Genie") provides domestic U.S. parcel, expedited air, LTL/FTL freight, and international shipping services subject to published Service Guarantees, declared value limits, and DOT/FMCSA compliance standards.',
        'Money-back delivery guarantees apply to eligible Express Genie Next-Day Air and Two-Day Priority shipments tendered within published hub cutoff windows, excluding severe weather advisories and customs holds.',
      ],
    },
  },

  extraNews: [
    {
      id: 'fulfillment-3pl',
      category: 'Stories',
      title: 'New 450,000 Sq. Ft. Automated Fulfillment Center Opens in Dallas-Fort Worth',
      date: 'October 21, 2026',
      image: 'https://images.unsplash.com/photo-1644079446600-219068676743?auto=format&fit=crop&w=1400&q=80',
    },
    {
      id: 'same-day-critical',
      category: 'Stories',
      title: 'Express Genie Healthcare Division Launches Cold-Chain Express Across 30 U.S. Metros',
      date: 'October 4, 2026',
      image: 'https://images.unsplash.com/photo-1493135637657-c2411b3497ad?auto=format&fit=crop&w=1400&q=80',
    },
  ],

  extraResources: [
    {
      id: 'ltl-freight',
      title: 'LTL vs. Parcel Consolidation: How U.S. Shippers Cut Dimensional Weight Fees',
      image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1400&q=80',
    },
    {
      id: 'global-export',
      title: 'Navigating U.S. Export Documentation & CBP Electronic Filing in 2027',
      image: 'https://images.unsplash.com/photo-1775449053619-89b5265f611a?auto=format&fit=crop&w=1400&q=80',
    },
    {
      id: 'fulfillment-3pl',
      title: 'Multi-Node 3PL Blueprint: Reaching 94% of U.S. Shoppers in 2 Days or Less',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
    },
  ],

  searchIndex: [
    { title: 'Track a Shipment (Parcel & LTL Freight)', subtitle: 'Live milestone tracking for Express Genie parcel and freight shipments', action: 'focus:tracking' },
    { title: 'Vault Services & Custody Verification', subtitle: 'Verify high-security vault deposits, assay certificates, and maturity dates', action: 'nav:vault-services.html' },
    { title: 'Get an Instant U.S. Shipping Estimate', subtitle: 'Compare Next-Day Air, 2-Day Priority, and Ground rates by ZIP Code', action: 'modal:estimate' },
    { title: 'Ship Now — Create a Label Online', subtitle: 'Login, register, or ship immediately as a guest', action: 'modal:shipNow' },
    { title: 'Find an Express Genie U.S. Location', subtitle: 'Memphis, Dallas, Chicago, Newark, Los Angeles, and Atlanta hubs', action: 'modal:locations' },
    { title: 'Contact Us — Express Genie Logistics Ltd.', subtitle: '1425 Logistics Boulevard, Atlanta Georgia 30303 • 765-271-4273 • info@express-genie.com', action: 'modal:contact' },
    { title: 'Pay an Express Genie Invoice', subtitle: 'Secure commercial billing and invoice settlement', action: 'modal:payBill' },
    { title: 'Open an Express Genie Business Account', subtitle: 'Volume shipping discounts & dedicated U.S. account support', action: 'modal:businessAccount' },
    { title: '2027 U.S. Freight & Supply Chain Outlook Report', subtitle: 'Domestic freight corridor and tariff research report', action: 'article:trade-outlook' },
    { title: 'Seamless Returns Management', subtitle: 'QR drop-off and reverse logistics for U.S. e-commerce', action: 'article:returns-management' },
    { title: '2027 U.S. Holiday Service Schedule', subtitle: 'Federal holiday operating hours and cutoff deadlines', action: 'article:holiday-schedule' },
    { title: 'Warehousing & 3PL Fulfillment Centers', subtitle: 'Nationwide inventory storage and same-day pick-pack', action: 'article:fulfillment-3pl' },
  ],
};
