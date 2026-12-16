import type { ServicePageData } from "./service-pages";

export const wayfindingPage: ServicePageData = {
  slug: "wayfinding-signage",
  title: "Wayfinding & Signage Design for Venues | Smith & Devil",
  description: "Wayfinding and creative signage design for hospitality, leisure venues and visitor attractions. Make it easy to arrive, explore and get more out of a visit.",
  kicker: "Wayfinding & Creative Signage",
  heroTitle: "Wayfinding and creative signage for venues and attractions.",
  standfirst: "Help guests find their way and give your venue more character along the way. We design the signs, graphics and information people need, from spotting the entrance to finding their next game or ordering a drink.",
  actions: [
    { className: "service-module__T4otXW__primaryAction", href: "#project-enquiry", label: "Talk to us about your venue" },
    { className: "service-module__T4otXW__secondaryAction", href: "#wayfinding-signage-projects", label: "See the work" },
  ],
  heroImage: {
    src: "/images/work/mighty-adventures/04.webp",
    alt: "Dinosaur scale graphic at Mighty Adventures with a child reaching up towards it",
  },
  proofLine: "",
  featuredProjects: [
    {
      title: "Mighty Adventures",
      href: "/work/mighty-adventures/",
      image: { src: "/images/work/mighty-adventures/signage-kids.jpg", alt: "Children exploring branded signage at Mighty Adventures" },
      description: "Course signs gave families dinosaur facts and stories to discover as they played.",
    },
    {
      title: "Pop Playrooms",
      href: "/work/pop-playrooms/",
      image: { src: "/images/work/pop-playrooms/01.webp", alt: "Neon typography inside Pop Playrooms" },
      description: "Neon lettering carried the music-led identity into the space.",
    },
  ],
  argument: {
    label: "The guest journey",
    title: "The right sign at the right moment.",
    paragraphs: [
      "Guests make quick decisions at the entrance, at the bar and between activities. Where do we check in? Which way is our lane? Can we get food here? We work out what people need to know, where they’ll look for it and what will make it easy to understand.",
      "The same system can carry the personality of the place. A big welcome, a line that makes people laugh or a graphic that rewards a closer look all give guests something to remember.",
    ],
  },
  capabilities: {
    label: "What we design",
    title: "From the front door to the last round.",
    items: [
      { number: "01", title: "Arrival and identification", body: "Make entrances, reception and check-in easy to spot, with a welcome that feels like your venue." },
      { number: "02", title: "Guest routes and information", body: "Map the points where people choose a direction, join a queue or move between activities. Design the signs, maps and directories they need at each point." },
      { number: "03", title: "Creative signage and graphics", body: "Bring the brand to life with feature signs, wall graphics, illustrated information, rules of play and in-venue promotions." },
      { number: "04", title: "Sign systems for rollout", body: "Set a clear hierarchy for messages, numbering, typography and materials, with a family of signs that can adapt site by site." },
    ],
  },
  process: {
    label: "Process",
    title: "How we find the right route.",
    items: [
      { number: "1", title: "Walk the visit", body: "Review the site, floor plans and operating needs to understand what guests need to find and where they make decisions." },
      { number: "2", title: "Design the system", body: "Define sign locations, messages and visual hierarchy, then test them against the needs of different guests and the realities of the space." },
      { number: "3", title: "Prepare it for production", body: "Develop agreed artwork and sign schedules, working with your architects, fit-out teams or fabricators where needed." },
    ],
  },
  caseStudy: {
    image: { src: "/images/work/mighty-adventures/05.webp", alt: "Families reading an outdoor course sign at Mighty Adventures" },
    label: "Mighty Adventures",
    title: "Something to discover at every turn.",
    paragraphs: [
      "We made the course signs part of the family attraction. Dinosaur facts and stories gave children something to discover between holes, carrying the brand’s learning-through-play idea into the visit itself.",
    ],
    link: { href: "/work/mighty-adventures/", label: "See the Mighty Adventures project" },
    related: [],
  },
  fit: {
    label: "When to bring us in",
    title: "A new opening, a refit or a confusing corner.",
    items: [
      "You’re opening a venue and need a signage system that works from day one.",
      "Guests keep asking your team where to go or how things work.",
      "The signs across your venues need a consistent design that can adapt to each location.",
    ],
  },
  faq: {
    label: "Common questions",
    title: "Planning a signage project?",
    items: [
      { question: "Can you work with our existing brand and venue?", answer: "Yes. We can review how guests use an existing site and build on your identity, refurbishing individual touchpoints or designing a complete system." },
      { question: "Can you work with our architect or sign maker?", answer: "Yes. We can coordinate creative design and artwork with your architect, fit-out team or fabricator so the signs work in the space and can be made as intended." },
    ],
  },
  enquiry: {
    label: "Start a conversation",
    title: "Show us where guests get stuck.",
    intro: "Send us a floor plan, a few photos or a note on what you’re opening. We can work out where signage will make the biggest difference.",
  },
};

export const crmPage: ServicePageData = {
  slug: "crm-email-marketing",
  title: "CRM & Email Marketing for Hospitality & Leisure | Smith & Devil",
  description: "CRM strategy and managed email marketing for hospitality, leisure and attractions. See how Draughts attributed £14,125 to its first three email flows.",
  kicker: "Hospitality, leisure & attractions",
  heroTitle: "CRM & email marketing for the experience economy",
  standfirst: "We help operators increase visit frequency and spend per head. We plan your customer marketing, develop the creative and manage the campaigns, from the first booking through to the next visit.",
  actions: [
    { className: "service-module__T4otXW__primaryAction", href: "#project-enquiry", label: "Discuss a CRM audit" },
    { className: "service-module__T4otXW__secondaryAction", href: "/work/draughts/", label: "See our work for Draughts" },
  ],
  heroImage: {
    src: "/images/work/draughts/draughts-lead.jpg",
    alt: "Smith & Devil’s email campaign designs for Draughts",
  },
  proofLine: "Draughts attributed £14,125 in revenue to the first three email flows.",
  featuredProjects: [
    {
      title: "Draughts",
      href: "/work/draughts/",
      image: { src: "/images/work/draughts/draughts-lead.jpg", alt: "Draughts email creative across devices" },
      description: "A phased email programme for a dormant database of 18,000 contacts.",
    },
    {
      title: "Allstars Sports Bars",
      href: "/work/allstars-sports-bars/",
      image: { src: "/images/work/allstars-sports-bars/pool-player.jpg", alt: "A customer playing pool at Allstars Sports Bars" },
      description: "Local campaigns and automated emails for four sports bars, each with its own programme of fixtures and offers.",
    },
  ],
  argument: {
    label: "Our sector experience",
    title: "Specialist knowledge of hospitality, leisure and attractions",
    paragraphs: [
      "We design brands, venues and booking websites for the same businesses we market. One of the first things we look at is who organises a visit. A party of twelve might give you a single name in your booking system. That person has just persuaded eleven friends to spend an evening with you.",
      "For a group organiser, an email with a choice of packages, a price per person and a link they can share could save a dozen messages in the group chat. That’s the kind of detail we look for when planning your campaigns.",
    ],
  },
  capabilities: {
    label: "CRM services",
    title: "Customer lifecycle strategy",
    items: [
      { number: "01", title: "Customer data & segmentation", body: "We look at who books, what they buy and how often they visit. A family returning every summer may be as loyal as a pool player who books a table every Thursday. Each needs a different timetable for follow-up." },
      { number: "02", title: "Pre-visit marketing", body: "We review what guests receive between booking and arrival. For a group that’s booked bowling, that could be the best time to offer a second game or arrange food for the whole party." },
      { number: "03", title: "CRM management & automation", body: "We build and run welcome, birthday and rebooking campaigns alongside your seasonal programme. For an annual event, we can time an invitation around the date a customer booked last year." },
      { number: "04", title: "Performance analysis", body: "We look at second bookings, time between visits and spend per booking. Where your systems allow, we report the bookings and revenue attributed to each campaign by venue." },
    ],
  },
  process: {
    label: "Campaign creative",
    title: "Brand-led email marketing",
    items: [
      { number: "1", title: "Campaign ideas", body: "We develop ideas around the experience you’re selling. A Boxing Day campaign for a sports bar might lead with the pleasure of getting everyone out of the house, with the fixture list there to help people pick a time." },
      { number: "2", title: "Copy, design & photography", body: "Our writers, designers and photographers work together on the email. For a private karaoke room, a shot of the whole group mid-song can tell you far more about the night than a photograph of an empty booth." },
      { number: "3", title: "Integrated campaigns", body: "We can carry the idea through to social ads, booking pages and in-venue print. For Draughts, we developed campaign creative for email, social and point of sale." },
    ],
  },
  caseStudy: {
    image: { src: "/images/work/draughts/reactivation-clean-desktop.png", alt: "Draughts reactivation email with venue photography and booking links" },
    label: "Draughts",
    title: "£14,125 in attributed revenue from three email flows",
    paragraphs: [
      "Draughts had 18,000 customer records and a problem getting emails into inboxes. We fixed the delivery issues, redesigned the emails and contacted customers in stages, grouped by venue and how recently they’d visited.",
      "Hundreds of customers engaged with the emails again. We then built automated welcome and birthday campaigns for Draughts.",
    ],
    link: { href: "/work/draughts/", label: "See the Draughts case study" },
    related: [],
  },
  fit: {
    label: "Independent review",
    title: "CRM audits & consultancy",
    items: [
      "We review how customer details pass from your booking system to your mailing list and check which audiences you can reach.",
      "We read the emails a guest receives from sign-up onwards, looking for gaps, duplication and missed opportunities to take a booking.",
      "You receive a prioritised plan covering what to fix, which campaigns to test first and how to measure the results.",
    ],
  },
  faq: {
    label: "Common questions",
    title: "Platforms & reporting",
    items: [
      { question: "Can you work with our existing email platform?", answer: "Yes. We check what your current platform can do and which booking details it receives before recommending any changes." },
      { question: "Can you measure bookings and revenue from email?", answer: "We check whether we can follow a click through to a completed booking. If tracking stops at the booking site, we’ll explain what needs to change and which figures you can rely on in the meantime." },
    ],
  },
  enquiry: {
    label: "Get in touch",
    title: "Discuss your CRM with us",
    intro: "Tell us which booking and email platforms you use and what you’d like to improve. If you have a recent campaign to hand, bring it to the call and we’ll talk it through together.",
  },
};
